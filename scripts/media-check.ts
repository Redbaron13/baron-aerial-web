import { mediaCheckPlan, renditionKeys } from "../src/content/media-check-plan.ts";

const plan = mediaCheckPlan(process.env.R2_PUBLIC_BASE, renditionKeys());
if (plan.skip) {
  console.log("media:check skipped: R2_PUBLIC_BASE is not set");
  process.exit(0);
}

const missing: string[] = [];
const queue = [...plan.urls];

async function worker() {
  for (;;) {
    const url = queue.pop();
    if (!url) return;
    try {
      const response = await fetch(url, { method: "HEAD" });
      if (!response.ok) missing.push(`${response.status} ${url}`);
    } catch (error) {
      const message = error instanceof Error ? error.message : "request failed";
      missing.push(`${message} ${url}`);
    }
  }
}

await Promise.all(Array.from({ length: 8 }, () => worker()));
if (missing.length > 0) {
  console.error(`media:check found ${missing.length} missing object(s)`);
  for (const line of missing) console.error(line);
  process.exit(1);
}
console.log(`media:check ok: ${plan.urls.length} object(s)`);
