import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import {
  DEFAULT_BRIEF_OUTBOX_INTERVAL_SECONDS,
  briefOutboxIntervalSeconds,
  deliverBrief,
  runOutbox,
} from "./mission-brief-outbox.mjs";

const secret = "super-secret-value";
const briefId = "11111111-1111-4111-8111-111111111111";
const readyEnv = {
  DATABASE_URL: "postgresql://staging.example/bam",
  RESEND_API_KEY: secret,
  MISSION_BRIEF_FROM: "Baron Aerial Media <missions@example.com>",
  MISSION_BRIEF_TO: "inbox@example.com",
};

function recordingLog() {
  /** @type {string[]} */
  const lines = [];
  return {
    lines,
    info(message) {
      lines.push(message);
    },
    error(message) {
      lines.push(message);
    },
  };
}

function queuedItem() {
  return {
    id: briefId,
    payload: { email: "person@example.com", notes: secret },
    attempts: 1,
    created_at: "2026-12-10T00:00:00.000Z",
  };
}

test("immediate delivery marks the brief sent", async () => {
  const log = recordingLog();
  /** @type {string[]} */
  const statements = [];
  /** @type {unknown} */
  let sent;
  const pool = {
    async query(sql, params) {
      statements.push(sql);
      if (sql.includes("WHERE id=$1 AND delivered_at IS NULL")) {
        assert.deepEqual(params, [briefId]);
        return { rows: [queuedItem()] };
      }
      assert.match(sql, /delivered_at=now()/);
      assert.deepEqual(params, [briefId]);
      return { rows: [] };
    },
  };
  const result = await deliverBrief({
    id: briefId,
    env: readyEnv,
    fetchImpl: async (url, init) => {
      sent = { url, init };
      return { ok: true, status: 200 };
    },
    pool,
    log,
  });
  assert.deepEqual(result, { delivered: 1, blocked: false, skipped: false });
  assert.equal(sent.url, "https://api.resend.com/emails");
  const body = JSON.parse(sent.init.body);
  assert.match(body.text, /Reference: 11111111-1111-4111-8111-111111111111/);
  assert.equal(body.text.includes("person@example.com"), false);
  assert.equal(sent.init.headers["Idempotency-Key"], `mission-${briefId}`);
  assert.equal(
    statements.some((sql) => sql.includes("delivered_at=now()")),
    true,
  );
  assert.deepEqual(log.lines, [`[mission-brief] Delivered notification ${briefId}`]);
  assert.equal(log.lines.join("\n").includes(secret), false);
});

test("immediate delivery failure leaves the brief queued", async () => {
  const log = recordingLog();
  /** @type {{ sql: string, params: unknown[] }[]} */
  const updates = [];
  const pool = {
    async query(sql, params) {
      if (sql.includes("WHERE id=$1 AND delivered_at IS NULL")) {
        return { rows: [queuedItem()] };
      }
      updates.push({ sql, params });
      return { rows: [] };
    },
  };
  const result = await deliverBrief({
    id: briefId,
    env: readyEnv,
    fetchImpl: async () => ({ ok: false, status: 503 }),
    pool,
    log,
  });
  assert.deepEqual(result, { delivered: 0, blocked: false, skipped: false });
  assert.equal(updates.length, 1);
  assert.match(updates[0].sql, /last_error=\$2/);
  assert.equal(updates[0].sql.includes("delivered_at=now()"), false);
  assert.equal(updates[0].params[0], briefId);
  assert.match(String(updates[0].params[1]), /Provider HTTP 503/);
  assert.deepEqual(log.lines, [`[mission-brief] Notification retained for retry ${briefId}`]);
});

test("the sweep skips already-sent briefs", async () => {
  const log = recordingLog();
  let called = false;
  const pool = {
    async query(sql) {
      assert.match(sql, /delivered_at IS NULL/);
      return { rows: [] };
    },
    async end() {},
  };
  const result = await runOutbox({
    env: readyEnv,
    fetchImpl: async () => {
      called = true;
      throw new Error("fetch should not run");
    },
    createPool: () => pool,
    log,
  });
  assert.deepEqual(result, { delivered: 0, blocked: false });
  assert.equal(called, false);
  assert.deepEqual(log.lines, []);
});

test("submit delivery skips a brief the sweep already marked sent", async () => {
  let called = false;
  const pool = {
    async query(sql, params) {
      assert.match(sql, /delivered_at IS NULL/);
      assert.deepEqual(params, [briefId]);
      return { rows: [] };
    },
  };
  const result = await deliverBrief({
    id: briefId,
    env: readyEnv,
    fetchImpl: async () => {
      called = true;
      throw new Error("fetch should not run");
    },
    pool,
  });
  assert.deepEqual(result, { delivered: 0, blocked: false, skipped: true });
  assert.equal(called, false);
});

test("the default retry-sweep interval is 900 seconds", () => {
  assert.equal(DEFAULT_BRIEF_OUTBOX_INTERVAL_SECONDS, 900);
  assert.equal(briefOutboxIntervalSeconds({}), 900);
  assert.equal(briefOutboxIntervalSeconds({ BRIEF_OUTBOX_INTERVAL_SECONDS: "" }), 900);
  assert.equal(briefOutboxIntervalSeconds({ BRIEF_OUTBOX_INTERVAL_SECONDS: "1200" }), 1200);
  const compose = readFileSync("compose.production.yml", "utf8");
  assert.match(compose, /BRIEF_OUTBOX_INTERVAL_SECONDS: \$\{BRIEF_OUTBOX_INTERVAL_SECONDS:-900\}/);
  assert.match(compose, /\$\$\{BRIEF_OUTBOX_INTERVAL_SECONDS:-900\}/);
  assert.equal(compose.includes("sleep 60"), false);
});
