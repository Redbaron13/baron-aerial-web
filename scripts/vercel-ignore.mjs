// @ts-check
/**
 * Vercel Ignored Build Step. Exit 0 skips the build. Exit 1 continues it.
 *
 * git.deploymentEnabled cannot say "pull requests yes, other branches no":
 * a preview is a deployment of the pull request's head branch, unspecified
 * branches default to enabled, and a single matching true rule deploys.
 * main is disabled in vercel.json so it never creates a deployment.
 * This command then builds only the staging branch and pull-request heads.
 */
import { pathToFileURL } from "node:url";

/**
 * @param {NodeJS.ProcessEnv} env
 * @returns {boolean} true when Vercel should continue the build
 */
export function shouldContinueVercelBuild(env) {
  const branch = String(env.VERCEL_GIT_COMMIT_REF || "").trim();
  if (branch === "main") return false;
  if (branch === "staging") return true;
  if (String(env.VERCEL_GIT_PULL_REQUEST_ID || "").trim()) return true;
  return false;
}

function isDirectRun() {
  const entry = process.argv[1];
  if (!entry) return false;
  return import.meta.url === pathToFileURL(entry).href;
}

if (isDirectRun()) {
  process.exit(shouldContinueVercelBuild(process.env) ? 1 : 0);
}
