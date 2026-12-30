/** Server-only outbox worker. Run after configuring the monitored delivery destination. */
import pg from "pg";
import { pathToFileURL } from "node:url";
import { runOutbox } from "./mission-brief-outbox.mjs";

export { runOutbox, deliverBrief, briefOutboxIntervalSeconds } from "./mission-brief-outbox.mjs";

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
