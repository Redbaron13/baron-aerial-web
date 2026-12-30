/** Shared mission-brief outbox delivery. Used by the submit path and the retry sweep. */
import { guardOutbound } from "./staging-policy.mjs";

export const DEFAULT_BRIEF_OUTBOX_INTERVAL_SECONDS = 900;

const CLAIM_NEXT_SQL = `UPDATE mission_briefs SET delivery_lease_until=now()+interval '2 minutes', attempts=attempts+1 WHERE id=(SELECT id FROM mission_briefs WHERE delivered_at IS NULL AND next_attempt_at <= now() AND (delivery_lease_until IS NULL OR delivery_lease_until < now()) ORDER BY created_at FOR UPDATE SKIP LOCKED LIMIT 1) RETURNING id,payload,attempts,created_at`;

const CLAIM_ID_SQL = `UPDATE mission_briefs SET delivery_lease_until=now()+interval '2 minutes', attempts=attempts+1 WHERE id=$1 AND delivered_at IS NULL AND next_attempt_at <= now() AND (delivery_lease_until IS NULL OR delivery_lease_until < now()) RETURNING id,payload,attempts,created_at`;

const MARK_DELIVERED_SQL =
  "UPDATE mission_briefs SET delivered_at=now(),delivery_lease_until=NULL,last_error=NULL WHERE id=$1";

const MARK_RETRY_SQL =
  "UPDATE mission_briefs SET delivery_lease_until=NULL,last_error=$2,next_attempt_at=now()+($3 * interval '1 minute') WHERE id=$1";

/**
 * Retry-sweep interval in seconds. Empty or invalid values keep the 900 s default.
 * @param {NodeJS.ProcessEnv} [env]
 * @returns {number}
 */
export function briefOutboxIntervalSeconds(env = process.env) {
  const raw = env.BRIEF_OUTBOX_INTERVAL_SECONDS;
  if (raw == null || String(raw).trim() === "") return DEFAULT_BRIEF_OUTBOX_INTERVAL_SECONDS;
  const parsed = Number(raw);
  if (!Number.isFinite(parsed) || parsed <= 0) return DEFAULT_BRIEF_OUTBOX_INTERVAL_SECONDS;
  return Math.floor(parsed);
}

/**
 * @param {NodeJS.ProcessEnv} env
 * @param {string[]} names
 */
function requireEnv(env, names) {
  for (const name of names) if (!env[name]?.trim()) throw new Error(`Missing ${name}`);
}

/**
 * @param {{
 *   item: { id: string, attempts: number },
 *   env: NodeJS.ProcessEnv,
 *   fetchImpl: typeof fetch,
 *   pool: { query: Function },
 *   log: { info: (message: string) => void, error: (message: string) => void },
 *   scope: string,
 * }} options
 * @returns {Promise<boolean>}
 */
async function deliverClaimed({ item, env, fetchImpl, pool, log, scope }) {
  try {
    // Notifications contain no project locations, hazards, or personal details.
    const res = await fetchImpl("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${env.RESEND_API_KEY}`,
        "Content-Type": "application/json",
        "Idempotency-Key": `mission-${item.id}`,
      },
      body: JSON.stringify({
        from: env.MISSION_BRIEF_FROM,
        to: [env.MISSION_BRIEF_TO],
        subject: "New Baron Aerial Media mission brief",
        text: `A new brief is stored securely. Reference: ${item.id}. Review it through your authorized database access.`,
      }),
      signal: AbortSignal.timeout(10000),
    });
    if (!res.ok) throw new Error(`Provider HTTP ${res.status}`);
    await pool.query(MARK_DELIVERED_SQL, [item.id]);
    log.info(`[${scope}] Delivered notification ${item.id}`);
    return true;
  } catch (error) {
    await pool.query(MARK_RETRY_SQL, [
      item.id,
      String(error instanceof Error ? error.message : error).slice(0, 100),
      Math.min(1440, 2 ** Math.min(item.attempts, 10)),
    ]);
    log.error(`[${scope}] Notification retained for retry ${item.id}`);
    return false;
  }
}

/**
 * Sweep undelivered briefs. Claims use the existing lease so a submit-path
 * delivery and this worker cannot send the same brief twice.
 * @param {{
 *   env: NodeJS.ProcessEnv,
 *   fetchImpl: typeof fetch,
 *   createPool: (connectionString: string) => { query: Function, end: () => Promise<void> },
 *   log?: { info: (message: string) => void, error: (message: string) => void },
 * }} options
 */
export async function runOutbox({ env, fetchImpl, createPool, log = console }) {
  if (!guardOutbound("brief-outbox", env, log).allowed) {
    return { delivered: 0, blocked: true };
  }
  requireEnv(env, ["DATABASE_URL", "RESEND_API_KEY", "MISSION_BRIEF_FROM", "MISSION_BRIEF_TO"]);
  const databaseUrl = env.DATABASE_URL?.trim();
  if (!databaseUrl) throw new Error("Missing DATABASE_URL");
  const pool = createPool(databaseUrl);
  let delivered = 0;
  try {
    for (let n = 0; n < 25; n++) {
      const { rows } = await pool.query(CLAIM_NEXT_SQL);
      const item = rows[0];
      if (!item) break;
      if (await deliverClaimed({ item, env, fetchImpl, pool, log, scope: "brief-outbox" })) {
        delivered += 1;
      }
    }
  } finally {
    await pool.end();
  }
  return { delivered, blocked: false };
}

/**
 * Attempt delivery of one stored brief. A missing claim (already sent, leased,
 * or not yet due) is a no-op so the sweep and submit path can race safely.
 * @param {{
 *   id: string,
 *   env: NodeJS.ProcessEnv,
 *   fetchImpl: typeof fetch,
 *   pool: { query: Function },
 *   log?: { info: (message: string) => void, error: (message: string) => void },
 * }} options
 */
export async function deliverBrief({ id, env, fetchImpl, pool, log = console }) {
  if (!guardOutbound("mission-brief", env, log).allowed) {
    return { delivered: 0, blocked: true, skipped: false };
  }
  requireEnv(env, ["RESEND_API_KEY", "MISSION_BRIEF_FROM", "MISSION_BRIEF_TO"]);
  const { rows } = await pool.query(CLAIM_ID_SQL, [id]);
  const item = rows[0];
  if (!item) return { delivered: 0, blocked: false, skipped: true };
  const ok = await deliverClaimed({ item, env, fetchImpl, pool, log, scope: "mission-brief" });
  return { delivered: ok ? 1 : 0, blocked: false, skipped: false };
}
