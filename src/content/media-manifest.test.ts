import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { describe, it } from "node:test";
import { z } from "zod";
import { activeHero, heroRange, selectHero } from "./hero-playback.ts";
import { mediaCheckPlan, renditionKeys } from "./media-check-plan.ts";
import { alts, assignments, renditions, slots } from "./media-map/catalog.ts";
import { columnNames } from "./media-map/columns.ts";
import { resolveSlot } from "./media-map/resolve.ts";
import { IMAGE_WIDTHS } from "./media-map/rendition.ts";
import { referencedSlotIds } from "./site-slots.ts";

const imageKeys = z.object({
  avif: z.object({ "640": z.string().min(1), "1280": z.string().min(1), "1920": z.string().min(1) }),
  webp: z.object({ "640": z.string().min(1), "1280": z.string().min(1), "1920": z.string().min(1) }),
  jpeg: z.object({ "640": z.string().min(1), "1280": z.string().min(1), "1920": z.string().min(1) }),
});
const videoKeys = z.object({
  mp4_720: z.string().min(1),
  mp4_1080: z.string().min(1),
  mobile_720: z.string().min(1),
  mobile_1080: z.string().min(1),
  poster: imageKeys,
});

describe("media manifest", () => {
  it("keeps every slot used by the site in the manifest", () => {
    const ids = new Set(slots.map((slot) => slot.id));
    for (const id of referencedSlotIds()) {
      if (id === "hero.current" || id === "hero.range") {
        assert.ok(renditions[id], id);
        continue;
      }
      assert.ok(ids.has(id), id);
    }
  });

  it("requires image or video renditions on every entry", () => {
    for (const slot of slots) {
      const entry = renditions[slot.id];
      assert.ok(entry, slot.id);
      if (slot.type === "video" || slot.type === "hero") videoKeys.parse(entry.video);
      else {
        imageKeys.parse(entry.image);
        for (const width of IMAGE_WIDTHS) {
          assert.match(entry.image!.webp[width], new RegExp(`w${width}\\.webp$`));
        }
      }
    }
    for (const id of ["hero.current", "hero.range"] as const) {
      videoKeys.parse(renditions[id]?.video);
    }
  });

  it("falls back to the current hero when the range cut is not ready", () => {
    assert.equal(selectHero("range", false), "hero.current");
    assert.equal(selectHero("range", true), "hero.range");
    assert.equal(selectHero("current", true), "hero.current");
    assert.equal(selectHero("", false), "hero.current");
    assert.equal(heroRange.ready, false);
    assert.equal(activeHero().id, "hero.current");
    assert.match(activeHero().film, /hero-v4\.1-full-1080p\.mp4$/);
  });

  it("does not build an R2 URL unless MEDIA_SOURCE=r2 and the PPI row is approved", () => {
    const slot = slots.find((item) => item.id === "home.hero.1");
    const assignment = assignments.find((item) => item.slotId === "home.hero.1");
    assert.ok(slot && assignment);
    const ppi = [
      "pp_id,r2_key,kevin_approved,original_filename",
      "pp-1,test/renditions/home.hero.1/1080.mp4,yes,",
    ].join("\n");
    const context = {
      slots: [slot],
      assignments: [{ ...assignment, refKind: "pp_id" as const, refId: "pp-1" }],
      ppiCsv: ppi,
      provisionalCsv: "",
      columns: columnNames,
    };
    const local = resolveSlot("home.hero.1", {
      ...context,
      env: { MEDIA_SOURCE: "local", R2_PUBLIC_BASE: "https://media.example.com" },
    });
    assert.notEqual(local.origin, "r2");
    assert.equal(local.url.startsWith("https://"), false);
    const remote = resolveSlot("home.hero.1", {
      ...context,
      env: { MEDIA_SOURCE: "r2", R2_PUBLIC_BASE: "https://media.example.com" },
    });
    assert.equal(remote.origin, "r2");
    assert.equal(remote.url, "https://media.example.com/test/renditions/home.hero.1/1080.mp4");
    assert.throws(() =>
      resolveSlot("home.hero.1", {
        ...context,
        env: { MEDIA_SOURCE: "r2", R2_PUBLIC_BASE: "" },
      }),
    );
  });

  it("skips the object check when R2_PUBLIC_BASE is unset", () => {
    const skipped = mediaCheckPlan(undefined, ["test/renditions/hero.current/1080.mp4"]);
    assert.equal(skipped.skip, true);
    assert.deepEqual(skipped.urls, []);
    const planned = mediaCheckPlan("https://media.example.com/", ["test/renditions/hero.current/1080.mp4"]);
    assert.equal(planned.skip, false);
    assert.deepEqual(planned.urls, ["https://media.example.com/test/renditions/hero.current/1080.mp4"]);
    assert.ok(renditionKeys().length > slots.length);
  });

  it("keeps public alt text and keys free of source identifiers", () => {
    const catalog = readFileSync(new URL("./media-map/catalog.ts", import.meta.url), "utf8");
    const slotsFile = readFileSync(new URL("./site-slots.ts", import.meta.url), "utf8");
    for (const text of [catalog, slotsFile, JSON.stringify(alts)]) {
      assert.equal(/shoprite/i.test(text), false);
      assert.equal(/onedrive/i.test(text), false);
      assert.equal(/dji_/i.test(text), false);
    }
  });
});
