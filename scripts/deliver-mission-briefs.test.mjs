import assert from "node:assert/strict";
import test from "node:test";
import { runOutbox } from "./deliver-mission-briefs.mjs";

const secret = "super-secret-value";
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

test("a disabled outbox does not open the database or call Resend", async () => {
  const log = recordingLog();
  let pooled = false;
  let called = false;
  const result = await runOutbox({
    env: {
      ...readyEnv,
      STAGING_DISABLE_OUTBOUND: "1",
      DEPLOY_TARGET: "vercel",
    },
    fetchImpl: async () => {
      called = true;
      throw new Error("fetch should not run");
    },
    createPool: () => {
      pooled = true;
      throw new Error("pool should not open");
    },
    log,
  });
  assert.deepEqual(result, { delivered: 0, blocked: true });
  assert.equal(pooled, false);
  assert.equal(called, false);
  assert.deepEqual(log.lines, ["[brief-outbox] outbound disabled"]);
  assert.equal(log.lines.join("\n").includes(secret), false);
  assert.equal(log.lines.join("\n").includes("inbox@example.com"), false);
});

test("Vercel disables the outbox even without the explicit kill switch", async () => {
  const log = recordingLog();
  const result = await runOutbox({
    env: { VERCEL_ENV: "preview" },
    fetchImpl: async () => {
      throw new Error("fetch should not run");
    },
    createPool: () => {
      throw new Error("pool should not open");
    },
    log,
  });
  assert.equal(result.blocked, true);
  assert.deepEqual(log.lines, ["[brief-outbox] outbound disabled"]);
});

test("the Hetzner outbox still delivers a reference id and not the brief", async () => {
  const log = recordingLog();
  /** @type {string[]} */
  const statements = [];
  /** @type {unknown} */
  let sent;
  const pool = {
    async query(sql, params) {
      statements.push(sql);
      if (sql.includes("delivery_lease_until=now()+interval")) {
        if (statements.length > 1) return { rows: [] };
        return {
          rows: [
            {
              id: "11111111-1111-4111-8111-111111111111",
              payload: { email: "person@example.com", notes: secret },
              attempts: 1,
              created_at: "2026-12-10T00:00:00.000Z",
            },
          ],
        };
      }
      assert.deepEqual(params, ["11111111-1111-4111-8111-111111111111"]);
      return { rows: [] };
    },
    async end() {},
  };
  const result = await runOutbox({
    env: readyEnv,
    fetchImpl: async (url, init) => {
      sent = { url, init };
      return { ok: true, status: 200 };
    },
    createPool: () => pool,
    log,
  });
  assert.deepEqual(result, { delivered: 1, blocked: false });
  assert.equal(sent.url, "https://api.resend.com/emails");
  const body = JSON.parse(sent.init.body);
  assert.equal(body.to[0], "inbox@example.com");
  assert.match(body.text, /Reference: 11111111-1111-4111-8111-111111111111/);
  assert.equal(body.text.includes("person@example.com"), false);
  assert.equal(body.text.includes(secret), false);
  assert.equal(sent.init.headers.Authorization, `Bearer ${secret}`);
  assert.deepEqual(log.lines, [
    "[brief-outbox] Delivered notification 11111111-1111-4111-8111-111111111111",
  ]);
  assert.equal(log.lines.join("\n").includes(secret), false);
  assert.equal(log.lines.join("\n").includes("person@example.com"), false);
});

test("a missing Hetzner mail setting still fails before a send", async () => {
  await assert.rejects(
    () =>
      runOutbox({
        env: { DEPLOY_TARGET: "docker", DATABASE_URL: "postgresql://db.example/bam" },
        fetchImpl: async () => {
          throw new Error("fetch should not run");
        },
        createPool: () => {
          throw new Error("pool should not open");
        },
      }),
    /Missing RESEND_API_KEY/,
  );
});
