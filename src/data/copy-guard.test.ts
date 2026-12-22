import assert from "node:assert/strict";
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { describe, it } from "node:test";

function files(dir: string): string[] {
  const out: string[] = [];
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) out.push(...files(path));
    else if (path.endsWith(".tsx") || path.endsWith(".ts")) out.push(path);
  }
  return out;
}

const src = new URL("..", import.meta.url);
const targets = [
  ...files(new URL("routes/", src).pathname),
  ...files(new URL("components/", src).pathname),
  new URL("data/site.ts", src).pathname,
];

const patterns: [RegExp, string][] = [
  [/\b[Ww]e\b/g, "we"],
  [/\b[Oo]ur\b/g, "our"],
  [/Matterport/g, "Matterport"],
  [/walkthrough/g, "walkthrough"],
  [/SGI/g, "SGI"],
  [/Insured/g, "Insured"],
  [/claim file/gi, "claim file"],
  [/—/g, "emdash"],
];

describe("proofed visible copy", () => {
  it("has no we, our, em dash, Matterport, walkthrough, SGI, Insured, or claim file outside the rule table", () => {
    const hits: string[] = [];
    for (const file of targets) {
      const full = readFileSync(file, "utf8");
      let text = full;
      if (file.endsWith("site.ts"))
        text = text.replace(/export const part107Rules = \[[\s\S]*?\] as const;/, "");
      for (const [pattern, label] of patterns) {
        const scanned = label === "emdash" ? full : text;
        pattern.lastIndex = 0;
        for (const match of scanned.matchAll(pattern)) {
          const line = scanned.slice(0, match.index).split("\n").length;
          const snippet = scanned.split("\n")[line - 1].trim();
          hits.push(`${label} ${file.split("/src/")[1]}:${line} ${snippet}`);
        }
      }
    }
    assert.deepEqual(hits, [], hits.join("\n"));
  });

  it("fails if an em dash appears in user-visible strings", () => {
    const hits: string[] = [];
    for (const file of targets) {
      const text = readFileSync(file, "utf8");
      for (const match of text.matchAll(/—/g)) {
        const line = text.slice(0, match.index).split("\n").length;
        hits.push(`${file.split("/src/")[1]}:${line}`);
      }
      for (const match of text.matchAll(/–/g)) {
        const before = text[match.index! - 1] ?? "";
        const after = text[match.index! + 1] ?? "";
        if (/\d/.test(before) && /\d/.test(after)) continue;
        const line = text.slice(0, match.index).split("\n").length;
        hits.push(`en-dash ${file.split("/src/")[1]}:${line}`);
      }
    }
    assert.deepEqual(hits, [], hits.join("\n"));
  });

  it("fails on held names, 662-unit, 247 townhouse, entirely oblique, or 1973", () => {
    const banned = [
      /NJDOT/g,
      /Embark/g,
      /ShopRite/g,
      /Freeway Drive/g,
      /662-unit/g,
      /247 townhouse/g,
      /entirely oblique/g,
      /1973/g,
      /Repeatable viewpoints/g,
      /not a new angle every visit/g,
    ];
    const hits: string[] = [];
    for (const file of targets) {
      const text = readFileSync(file, "utf8");
      for (const pattern of banned) {
        pattern.lastIndex = 0;
        for (const match of text.matchAll(pattern)) {
          const line = text.slice(0, match.index).split("\n").length;
          hits.push(`${match[0]} ${file.split("/src/")[1]}:${line}`);
        }
      }
    }
    assert.deepEqual(hits, [], hits.join("\n"));
  });
});
