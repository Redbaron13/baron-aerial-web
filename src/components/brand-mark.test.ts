import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { describe, it } from "node:test";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../..", import.meta.url));
const darkSvg = join(root, "public/brand/baron-aerial-logo-dark.svg");
const lightSvg = join(root, "public/brand/baron-aerial-logo-light.svg");
const lockupWebp = join(root, "public/brand/logo-lockup.webp");

function read(rel: string) {
  return readFileSync(join(root, rel), "utf8");
}

function walk(dir: string): string[] {
  const out: string[] = [];
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) out.push(...walk(path));
    else out.push(path);
  }
  return out;
}

describe("final horizontal SVG logos", () => {
  it("ships outlined dark and light lockups with the approved viewBox", () => {
    for (const file of [darkSvg, lightSvg]) {
      assert.equal(existsSync(file), true, file);
      const svg = readFileSync(file, "utf8");
      assert.match(svg, /viewBox="0 0 2924\.5 1026\.41"/);
      assert.equal(svg.includes("<text"), false, file);
      assert.equal(/font-family|@font-face/.test(svg), false, file);
      assert.equal(svg.includes("<image"), false, file);
    }
  });

  it("wires BrandMark to the theme SVGs and preserves the lockup aspect ratio", () => {
    const mark = read("src/components/brand-mark.tsx");
    assert.equal(mark.includes("/brand/baron-aerial-logo-dark.svg"), true);
    assert.equal(mark.includes("/brand/baron-aerial-logo-light.svg"), true);
    assert.equal(mark.includes("logo-nav"), false);
    assert.equal(mark.includes("logo-horizontal"), false);
    assert.equal(mark.includes("logo-mark"), false);
    assert.match(mark, /2924\.5/);
    assert.match(mark, /1026\.41/);
    assert.match(mark, /data-theme|brand-logo-dark|brand-logo-light/);
  });

  it("lets the header keep passing theme into BrandMark", () => {
    const header = read("src/components/site-header.tsx");
    assert.equal(header.includes("<BrandMark compact onDark={!light} />"), true);
  });

  it("replaces the corrupted About lockup and drops unused logo-lockup.webp", () => {
    const about = read("src/routes/about.tsx");
    assert.equal(about.includes("/brand/logo-lockup.webp"), false);
    assert.equal(
      about.includes("BrandMark") || about.includes("/brand/baron-aerial-logo-"),
      true,
    );
    assert.equal(about.includes("256"), false);
    assert.equal(about.includes("226"), false);

    const hits: string[] = [];
    for (const dir of ["src", "public", "scripts", "docs"]) {
      const abs = join(root, dir);
      if (!existsSync(abs)) continue;
      for (const file of walk(abs)) {
        if (!/\.(ts|tsx|js|mjs|css|md|json|html|xml|svg)$/.test(file)) continue;
        if (file.endsWith(".test.ts") || file.endsWith(".test.mjs")) continue;
        if (readFileSync(file, "utf8").includes("/brand/logo-lockup.webp")) hits.push(file);
      }
    }
    assert.deepEqual(hits, []);
    assert.equal(existsSync(lockupWebp), false);
  });
});
