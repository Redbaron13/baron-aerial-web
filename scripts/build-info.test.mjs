import assert from "node:assert/strict";
import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import { buildInfo } from "./build-info.mjs";

test("BUILD_SHA is the version sha and short sha", () => {
  const sha = "a".repeat(40);
  const previous = process.env.BUILD_SHA;
  process.env.BUILD_SHA = sha;
  try {
    const info = buildInfo(mkdtempSync(join(tmpdir(), "build-info-")));
    assert.equal(info.sha, sha);
    assert.equal(info.short, "aaaaaaa");
    assert.equal(info.short.startsWith("src-"), false);
  } finally {
    if (previous === undefined) delete process.env.BUILD_SHA;
    else process.env.BUILD_SHA = previous;
  }
});
