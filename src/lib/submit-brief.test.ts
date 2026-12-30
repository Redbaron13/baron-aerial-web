import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { describe, it } from "node:test";
import {
  completeBriefIntake,
  parseMissionBriefSubmission,
  SubmissionRateLimiter,
} from "./submit-brief.ts";

const validBrief = {
  missionType: "Aerial survey",
  location: "Newark, NJ",
  timing: "Flexible window",
  siteDetail: "",
  airspace: "",
  targetDate: "",
  deliverables: ["Photos"],
  usage: "",
  budget: "",
  name: "Jane Doe",
  email: "jane@example.com",
  phone: "",
  company: "",
};

describe("parseMissionBriefSubmission", () => {
  it("silently ignores an incomplete honeypot submission", () => {
    assert.equal(parseMissionBriefSubmission({ gotcha: "bot" }), null);
  });

  it("validates legitimate submissions", () => {
    assert.deepEqual(parseMissionBriefSubmission(validBrief), validBrief);
  });

  it("accepts an empty optional project section", () => {
    const brief = parseMissionBriefSubmission({
      ...validBrief,
      timing: "",
      deliverables: [],
      usage: "",
      targetDate: "",
      company: "",
      phone: "",
      mission: "real-estate",
      package: "",
    });
    assert.equal(brief?.timing, "");
    assert.deepEqual(brief?.deliverables, []);
    assert.equal(brief?.mission, "real-estate");
  });
});

describe("completeBriefIntake", () => {
  const briefId = "11111111-1111-4111-8111-111111111111";

  it("returns success and logs a redacted line when outbound delivery is disabled", async () => {
    const lines: string[] = [];
    let delivered = false;
    const result = await completeBriefIntake(
      briefId,
      {
        STAGING_DISABLE_OUTBOUND: "1",
        RESEND_API_KEY: "super-secret-value",
        DATABASE_URL: "postgresql://person@example.com:super-secret-value@db.example/bam",
      },
      { info: (message) => lines.push(message) },
      async () => {
        delivered = true;
      },
    );
    assert.deepEqual(result, { ok: true });
    assert.equal(delivered, false);
    assert.deepEqual(lines, ["[mission-brief] outbound disabled"]);
    assert.equal(lines.join("\n").includes("super-secret-value"), false);
    assert.equal(lines.join("\n").includes("person@example.com"), false);
  });

  it("attempts immediate delivery on the Hetzner path and still returns success", async () => {
    const lines: string[] = [];
    const deliveredIds: string[] = [];
    const result = await completeBriefIntake(
      briefId,
      { DEPLOY_TARGET: "docker" },
      { info: (message) => lines.push(message) },
      async (id) => {
        deliveredIds.push(id);
      },
    );
    assert.deepEqual(result, { ok: true });
    assert.deepEqual(deliveredIds, [briefId]);
    assert.deepEqual(lines, []);
  });

  it("keeps the form successful when immediate delivery fails", async () => {
    const errors: string[] = [];
    const result = await completeBriefIntake(
      briefId,
      { DEPLOY_TARGET: "docker" },
      {
        info: () => undefined,
        error: (message) => errors.push(message),
      },
      async () => {
        throw new Error("synthetic delivery failure");
      },
    );
    assert.deepEqual(result, { ok: true });
    assert.deepEqual(errors, ["[mission-brief] Notification retained for retry"]);
    assert.equal(errors.join("\n").includes("synthetic delivery failure"), false);
  });

  it("keeps the contact handler on the outbound guard and off provider APIs", () => {
    const source = readFileSync(new URL("./submit-brief.ts", import.meta.url), "utf8");
    assert.match(source, /return completeBriefIntake\(submissionId\)/);
    assert.equal(/api\.resend\.com|hubapi|api\.hubspot\.com/i.test(source), false);
  });
});

describe("SubmissionRateLimiter", () => {
  it("permits only five submissions per client in fifteen minutes", () => {
    const limiter = new SubmissionRateLimiter();
    const start = 1_000_000;
    for (let attempt = 0; attempt < 5; attempt += 1) {
      assert.equal(limiter.allows("203.0.113.1", start + attempt), true);
    }
    assert.equal(limiter.allows("203.0.113.1", start + 6), false);
    assert.equal(limiter.allows("203.0.113.1", start + 15 * 60 * 1000 + 1), true);
  });
});
