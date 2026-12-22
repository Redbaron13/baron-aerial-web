import { setResponseHeader } from "h3";
import { defineHandler } from "nitro";
import { indexingDecision } from "../../scripts/staging-policy.mjs";

/**
 * On Vercel (and any other non-Hetzner process), send X-Robots-Tag on every
 * response and serve a disallow robots.txt. The Hetzner process has none of
 * those signals, so this returns before it touches the response.
 */
export default defineHandler((event) => {
  const decision = indexingDecision(process.env, event.url.pathname);
  if (!decision.tag) return;
  setResponseHeader(event, "X-Robots-Tag", decision.tag);
  if (decision.robots) {
    setResponseHeader(event, "content-type", "text/plain; charset=utf-8");
    return new Response(decision.robots, {
      status: 200,
      headers: {
        "content-type": "text/plain; charset=utf-8",
        "X-Robots-Tag": decision.tag,
      },
    });
  }
});
