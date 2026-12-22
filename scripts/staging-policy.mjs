// @ts-check
/**
 * Staging vs Hetzner production signals.
 *
 * The Hetzner image is built with DEPLOY_TARGET=docker and does not set
 * VERCEL, VERCEL_ENV, or STAGING_DISABLE_OUTBOUND at runtime. Those signals
 * mark every other host (Vercel preview, the staging branch, a local Vercel
 * build) as non-production: noindex, and no outbound intake delivery.
 *
 * HubSpot is not called anywhere in this repository. Resend is called only
 * from scripts/deliver-mission-briefs.mjs, and only after guardOutbound().
 */

export const ROBOTS_HEADER = "noindex, nofollow";

export const DISCOURAGED_ROBOTS = "User-agent: *\nDisallow: /\n";

/** Hosts that must not be contacted when outbound delivery is disabled. */
export const OUTBOUND_HOSTS = ["api.resend.com", "api.hubapi.com", "api.hubspot.com"];

/**
 * @param {NodeJS.ProcessEnv} [env]
 * @returns {boolean}
 */
export function outboundDisabled(env = process.env) {
  if (env.STAGING_DISABLE_OUTBOUND === "1") return true;
  if (env.DEPLOY_TARGET === "vercel") return true;
  if (typeof env.VERCEL_ENV === "string" && env.VERCEL_ENV.trim() !== "") return true;
  if (env.VERCEL === "1") return true;
  return false;
}

/**
 * Runtime response policy. Unset means the Hetzner production process:
 * do not add a robots header and do not replace robots.txt.
 * @param {NodeJS.ProcessEnv} [env]
 * @returns {boolean}
 */
export function discourageIndexing(env = process.env) {
  return outboundDisabled(env);
}

/**
 * @param {NodeJS.ProcessEnv} [env]
 * @returns {"vercel" | "node-server" | "cloudflare-module"}
 */
export function nitroPreset(env = process.env) {
  const target = typeof env.DEPLOY_TARGET === "string" ? env.DEPLOY_TARGET.trim() : "";
  if (target === "" || target === "vercel") return "vercel";
  if (target === "docker") return "node-server";
  if (target === "cloudflare") return "cloudflare-module";
  throw new Error(`Unsupported DEPLOY_TARGET "${target}"`);
}

/**
 * Headers and robots.txt baked into a build. The docker/Hetzner artifact
 * stays indexable even if a Vercel variable leaked into the build environment.
 * Runtime discourageIndexing() still covers a process that is actually on Vercel.
 * @param {NodeJS.ProcessEnv} [env]
 * @returns {boolean}
 */
export function bakeDiscouragedIndexing(env = process.env) {
  if (nitroPreset(env) === "node-server") return false;
  return discourageIndexing(env);
}

/**
 * @param {NodeJS.ProcessEnv} [env]
 */
export function nitroBuildOptions(env = process.env) {
  const preset = nitroPreset(env);
  /** @type {{ preset: string, serverDir: string, cloudflare?: { deployConfig: boolean, nodeCompat: boolean }, routeRules?: Record<string, { headers: Record<string, string> }> }} */
  const options = {
    preset,
    serverDir: "./server",
  };
  if (preset === "cloudflare-module") {
    options.cloudflare = { deployConfig: true, nodeCompat: true };
  }
  if (bakeDiscouragedIndexing(env)) {
    options.routeRules = {};
    options.routeRules["/**"] = { headers: { "X-Robots-Tag": ROBOTS_HEADER } };
  }
  return options;
}

/**
 * @param {string} scope Fixed subsystem name. Never pass request data.
 * @param {NodeJS.ProcessEnv} [env]
 * @param {{ info: (message: string) => void }} [log]
 * @returns {{ allowed: boolean }}
 */
export function guardOutbound(scope, env = process.env, log = console) {
  if (!outboundDisabled(env)) return { allowed: true };
  log.info(`[${scope}] outbound disabled`);
  return { allowed: false };
}

/**
 * @param {NodeJS.ProcessEnv} env
 * @param {string} pathname
 * @returns {{ tag: string | null, robots: string | null }}
 */
export function indexingDecision(env, pathname) {
  if (!discourageIndexing(env)) return { tag: null, robots: null };
  return {
    tag: ROBOTS_HEADER,
    robots: pathname === "/robots.txt" ? DISCOURAGED_ROBOTS : null,
  };
}
