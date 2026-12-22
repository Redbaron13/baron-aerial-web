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
  it("returns success and logs a redacted line when outbound delivery is disabled", () => {
    const lines: string[] = [];
    const result = completeBriefIntake(
      {
        STAGING_DISABLE_OUTBOUND: "1",
        RESEND_API_KEY: "super-secret-value",
        DATABASE_URL: "postgresql://person@example.com:super-secret-value@db.example/bam",
      },
      { info: (message) => lines.push(message) },
    );
    assert.deepEqual(result, { ok: true });
    assert.deepEqual(lines, ["[mission-brief] outbound disabled"]);
    assert.equal(lines.join("\n").includes("super-secret-value"), false);
    assert.equal(lines.join("\n").includes("person@example.com"), false);
  });

  it("returns success without an outbound log on the Hetzner path", () => {
    const lines: string[] = [];
    const result = completeBriefIntake(
      { DEPLOY_TARGET: "docker" },
      { info: (message) => lines.push(message) },
    );
    assert.deepEqual(result, { ok: true });
    assert.deepEqual(lines, []);
  });

  it("keeps the contact handler on the outbound guard and off provider APIs", () => {
    const source = readFileSync(new URL("./submit-brief.ts", import.meta.url), "utf8");
    assert.match(source, /return completeBriefIntake\(\)/);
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
