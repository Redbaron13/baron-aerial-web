/** Server-only outbox worker. Run after configuring the monitored delivery destination. */
import pg from "pg";
import { pathToFileURL } from "node:url";
import { guardOutbound } from "./staging-policy.mjs";

/**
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
  const required = ["DATABASE_URL", "RESEND_API_KEY", "MISSION_BRIEF_FROM", "MISSION_BRIEF_TO"];
  for (const name of required) if (!env[name]?.trim()) throw new Error(`Missing ${name}`);
  const pool = createPool(env.DATABASE_URL);
  let delivered = 0;
  try {
    for (let n = 0; n < 25; n++) {
      const { rows } = await pool.query(
        `UPDATE mission_briefs SET delivery_lease_until=now()+interval '2 minutes', attempts=attempts+1 WHERE id=(SELECT id FROM mission_briefs WHERE delivered_at IS NULL AND next_attempt_at <= now() AND (delivery_lease_until IS NULL OR delivery_lease_until < now()) ORDER BY created_at FOR UPDATE SKIP LOCKED LIMIT 1) RETURNING id,payload,attempts,created_at`,
      );
      const item = rows[0];
      if (!item) break;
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
        await pool.query(
          "UPDATE mission_briefs SET delivered_at=now(),delivery_lease_until=NULL,last_error=NULL WHERE id=$1",
          [item.id],
        );
        log.info(`[brief-outbox] Delivered notification ${item.id}`);
        delivered += 1;
      } catch (error) {
        await pool.query(
          "UPDATE mission_briefs SET delivery_lease_until=NULL,last_error=$2,next_attempt_at=now()+($3 * interval '1 minute') WHERE id=$1",
          [
            item.id,
            String(error.message).slice(0, 100),
            Math.min(1440, 2 ** Math.min(item.attempts, 10)),
          ],
        );
        log.error(`[brief-outbox] Notification retained for retry ${item.id}`);
      }
    }
  } finally {
    await pool.end();
  }
  return { delivered, blocked: false };
}

function isDirectRun() {
  const entry = process.argv[1];
  if (!entry) return false;
  return import.meta.url === pathToFileURL(entry).href;
}

if (isDirectRun()) {
  await runOutbox({
    env: process.env,
    fetchImpl: globalThis.fetch,
    createPool: (connectionString) =>
      new pg.Pool({
        connectionString,
        max: 1,
        connectionTimeoutMillis: 5000,
      }),
    log: console,
  });
}
