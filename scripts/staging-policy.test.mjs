import assert from "node:assert/strict";
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import test from "node:test";
import { shouldContinueVercelBuild } from "./vercel-ignore.mjs";
import {
  bakeDiscouragedIndexing,
  DISCOURAGED_ROBOTS,
  discourageIndexing,
  indexingDecision,
  nitroBuildOptions,
  nitroPreset,
  outboundDisabled,
  ROBOTS_HEADER,
} from "./staging-policy.mjs";

const hetzner = { DEPLOY_TARGET: "docker", NODE_ENV: "production" };

test("DEPLOY_TARGET=vercel selects the Nitro vercel preset", () => {
  assert.equal(nitroPreset({ DEPLOY_TARGET: "vercel" }), "vercel");
  assert.equal(nitroPreset({}), "vercel");
  assert.equal(nitroPreset({ DEPLOY_TARGET: "  vercel  " }), "vercel");
  assert.equal(nitroPreset(hetzner), "node-server");
  assert.equal(nitroPreset({ DEPLOY_TARGET: "cloudflare" }), "cloudflare-module");
  assert.throws(() => nitroPreset({ DEPLOY_TARGET: "fly" }), /Unsupported DEPLOY_TARGET/);
});

test("indexing stays open for the Hetzner build and closes on Vercel", () => {
  assert.equal(discourageIndexing(hetzner), false);
  assert.equal(discourageIndexing({}), false);
  assert.equal(discourageIndexing({ NODE_ENV: "production" }), false);
  assert.equal(discourageIndexing({ VERCEL_ENV: "" }), false);
  assert.equal(discourageIndexing({ DEPLOY_TARGET: "vercel" }), true);
  assert.equal(discourageIndexing({ VERCEL_ENV: "preview" }), true);
  assert.equal(discourageIndexing({ VERCEL_ENV: "production" }), true);
  assert.equal(discourageIndexing({ VERCEL_ENV: "development" }), true);
  assert.equal(discourageIndexing({ VERCEL: "1" }), true);
  assert.equal(discourageIndexing({ STAGING_DISABLE_OUTBOUND: "1" }), true);
  assert.equal(bakeDiscouragedIndexing(hetzner), false);
  assert.equal(bakeDiscouragedIndexing({ DEPLOY_TARGET: "docker", VERCEL: "1" }), false);
  assert.equal(bakeDiscouragedIndexing({ DEPLOY_TARGET: "vercel" }), true);
  assert.equal(bakeDiscouragedIndexing({ VERCEL: "1" }), true);
});

test("non-Hetzner responses are noindex and robots.txt disallows crawling", () => {
  assert.deepEqual(indexingDecision(hetzner, "/robots.txt"), { tag: null, robots: null });
  assert.deepEqual(indexingDecision(hetzner, "/contact"), { tag: null, robots: null });
  const preview = indexingDecision({ VERCEL_ENV: "preview" }, "/work");
  assert.equal(preview.tag, ROBOTS_HEADER);
  assert.equal(preview.robots, null);
  const robots = indexingDecision({ DEPLOY_TARGET: "vercel" }, "/robots.txt");
  assert.equal(robots.tag, "noindex, nofollow");
  assert.equal(robots.robots, DISCOURAGED_ROBOTS);
  assert.match(DISCOURAGED_ROBOTS, /^User-agent: \*\nDisallow: \/\n$/);
});

test("the Hetzner robots.txt source still allows crawling", () => {
  const robots = readFileSync("public/robots.txt", "utf8");
  assert.match(robots, /Allow: \//);
  assert.match(robots, /Sitemap: https:\/\/baronaerial\.com\/sitemap\.xml/);
  assert.equal(robots.includes("Disallow"), false);
});

test("vercel builds bake the robots header and the docker build does not", () => {
  const vercel = nitroBuildOptions({ DEPLOY_TARGET: "vercel" });
  assert.equal(vercel.preset, "vercel");
  assert.equal(vercel.serverDir, "./server");
  assert.equal(vercel.routeRules?.["/**"]?.headers["X-Robots-Tag"], "noindex, nofollow");
  const docker = nitroBuildOptions(hetzner);
  assert.equal(docker.preset, "node-server");
  assert.equal(docker.routeRules, undefined);
  assert.equal(docker.cloudflare, undefined);
  const cloudflare = nitroBuildOptions({ DEPLOY_TARGET: "cloudflare" });
  assert.deepEqual(cloudflare.cloudflare, { deployConfig: true, nodeCompat: true });
  assert.equal(cloudflare.routeRules, undefined);
});

test("outbound delivery is disabled for staging and Vercel, not for Hetzner", () => {
  assert.equal(outboundDisabled({}), false);
  assert.equal(outboundDisabled(hetzner), false);
  assert.equal(outboundDisabled({ STAGING_DISABLE_OUTBOUND: "1" }), true);
  assert.equal(outboundDisabled({ STAGING_DISABLE_OUTBOUND: "0" }), false);
  assert.equal(outboundDisabled({ DEPLOY_TARGET: "vercel" }), true);
  assert.equal(outboundDisabled({ VERCEL_ENV: "preview" }), true);
  assert.equal(outboundDisabled({ VERCEL: "1" }), true);
});

test("Vercel builds staging and pull requests, and never builds main", () => {
  assert.equal(shouldContinueVercelBuild({ VERCEL_GIT_COMMIT_REF: "main" }), false);
  assert.equal(
    shouldContinueVercelBuild({
      VERCEL_GIT_COMMIT_REF: "main",
      VERCEL_GIT_PULL_REQUEST_ID: "9",
    }),
    false,
  );
  assert.equal(shouldContinueVercelBuild({ VERCEL_GIT_COMMIT_REF: "staging" }), true);
  assert.equal(
    shouldContinueVercelBuild({
      VERCEL_GIT_COMMIT_REF: "cursor/vercel-staging-2ebd",
      VERCEL_GIT_PULL_REQUEST_ID: "40",
    }),
    true,
  );
  assert.equal(shouldContinueVercelBuild({ VERCEL_GIT_COMMIT_REF: "cursor/other" }), false);
  assert.equal(shouldContinueVercelBuild({}), false);
});

test("vercel.json keeps main off Vercel and marks every response noindex", () => {
  const config = JSON.parse(readFileSync("vercel.json", "utf8"));
  assert.equal(config.framework, null);
  assert.equal(config.buildCommand, "DEPLOY_TARGET=vercel npm run build");
  assert.equal(config.installCommand, "npm ci --legacy-peer-deps");
  assert.equal(config.ignoreCommand, "node scripts/vercel-ignore.mjs");
  assert.equal(config.git.deploymentEnabled.main, false);
  assert.equal(config.git.deploymentEnabled.staging, true);
  assert.equal(config.git.deploymentEnabled["**"], undefined);
  const header = config.headers[0].headers[0];
  assert.equal(header.key, "X-Robots-Tag");
  assert.equal(header.value, "noindex, nofollow");
});

test("the operations image copies the outbound policy next to the outbox", () => {
  const dockerfile = readFileSync("Dockerfile", "utf8");
  assert.match(
    dockerfile,
    /COPY scripts\/migrate\.mjs scripts\/migration-plan\.mjs scripts\/deliver-mission-briefs\.mjs scripts\/mission-brief-outbox\.mjs scripts\/staging-policy\.mjs \.\/scripts\//,
  );
});

test("live code reaches Resend only from the guarded outbox", () => {
  const skip = new Set([
    "node_modules",
    ".output",
    ".vercel",
    ".git",
    "attachments",
    "dist",
    "public",
    "screenshots",
    "artifacts",
    ".grok",
  ]);
  /** @type {string[]} */
  const hits = [];
  const walk = (dir) => {
    for (const name of readdirSync(dir)) {
      if (skip.has(name)) continue;
      const path = join(dir, name);
      if (statSync(path).isDirectory()) {
        walk(path);
        continue;
      }
      if (/\.test\.(mjs|ts)$/.test(name)) continue;
      if (!/\.(mjs|js|cjs|ts|tsx|yml|yaml|json|md)$/.test(name) && name !== "Dockerfile") continue;
      const text = readFileSync(path, "utf8");
      if (/api\.resend\.com|api\.hubapi\.com|api\.hubspot\.com/i.test(text)) hits.push(path);
    }
  };
  walk(".");
  hits.sort();
  assert.deepEqual(hits, ["scripts/mission-brief-outbox.mjs", "scripts/staging-policy.mjs"]);
  const policy = readFileSync("scripts/staging-policy.mjs", "utf8");
  assert.equal(policy.includes("fetch("), false);
  const outbox = readFileSync("scripts/mission-brief-outbox.mjs", "utf8");
  const runOutbox = outbox.slice(outbox.indexOf("export async function runOutbox"));
  const deliverBrief = outbox.slice(outbox.indexOf("export async function deliverBrief"));
  assert.ok(runOutbox.indexOf('guardOutbound("brief-outbox"') < runOutbox.indexOf("createPool("));
  assert.ok(deliverBrief.indexOf('guardOutbound("mission-brief"') < deliverBrief.indexOf("pool.query"));
  assert.equal(outbox.includes("fetchImpl("), true);
});
