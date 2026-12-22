import assert from "node:assert/strict";
import { readdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, it } from "node:test";
import { HOME_TITLE, pageTitle, QUOTE_TITLE, seo } from "../lib/seo.ts";

const tagline = "Altitude Changes Everything™";
const altTagline = "From Rooftops to Bottomlines™";

function read(path: string) {
  return readFileSync(new URL(path, import.meta.url), "utf8");
}

const site = read("./site.ts");
const manifest = JSON.parse(read("../../public/site.webmanifest")) as { description: string };

describe("locked slogans", () => {
  it("stores each slogan once, with no exclamation mark and no split Bottom Lines", () => {
    assert.equal(site.split(tagline).length - 1, 1);
    assert.equal(site.split(altTagline).length - 1, 1);
    assert.equal(site.includes("Altitude Changes Everything!"), false);
    assert.equal(site.includes("Everything!"), false);
    assert.equal(site.includes("Bottom Lines"), false);
    assert.equal(site.includes("Bottom lines"), false);
  });

  it("stores the confirmed public number in one format", () => {
    assert.match(site, /phone: "\+1 \(551\) 332-9929"/);
    assert.equal(site.includes("551-332-9929"), false);
    assert.equal(/tel:/.test(site), false);
  });

  it("keeps header nav as Work, Services, About", () => {
    const nav = site.slice(site.indexOf("export const nav"), site.indexOf("] as const;", site.indexOf("export const nav")));
    assert.match(nav, /to: "\/work", label: "Work"/);
    assert.match(nav, /to: "\/capabilities", label: "Services"/);
    assert.match(nav, /to: "\/about", label: "About"/);
    assert.equal(nav.includes("/trust"), false);
    assert.equal(nav.includes("Capabilities"), false);
    assert.ok(nav.indexOf("/work") < nav.indexOf("/capabilities"));
    assert.ok(nav.indexOf("/capabilities") < nav.indexOf("/about"));
  });

  it("locks the quote CTA label in site data", () => {
    assert.equal(site.split('label: "Get a Quote"').length - 1, 1);
    assert.match(site, /to: "\/contact"/);
  });

  it("puts the plain tagline in the web manifest", () => {
    assert.equal(manifest.description.includes(tagline), true);
    assert.equal(manifest.description.includes("Everything!"), false);
  });
});

describe("site chrome copies", () => {
  const chrome = [
    "../components/site-header.tsx",
    "../components/site-footer.tsx",
    "../components/cta-band.tsx",
    "../components/mobile-quote-bar.tsx",
  ];

  it("uses the shared quote CTA and does not keep Plan a Mission", () => {
    for (const file of chrome) {
      const text = read(file);
      assert.equal(text.includes("primaryCta"), true, file);
      assert.equal(text.includes("Plan a Mission"), false, file);
      assert.equal(text.includes("Plan a Drone Mission"), false, file);
    }
  });

  it("moves Airspace + Compliance into the footer and drops staff, insured, and price copy", () => {
    const footer = read("../components/site-footer.tsx");
    assert.equal(footer.includes("Airspace + Compliance"), true);
    assert.equal(footer.includes("Trust + Safety"), true);
    assert.equal(footer.includes("Insured"), false);
    assert.equal(footer.includes("/staff/"), false);
    assert.equal(/\$\d/.test(footer), false);
  });
});

const waiverLine =
  "If your site needs an FAA waiver or airspace authorization, the request goes in before flight day.";

function walk(dir: string): string[] {
  const out: string[] = [];
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) out.push(...walk(path));
    else if (/\.(ts|tsx)$/.test(name) && !name.endsWith(".test.ts")) out.push(path);
  }
  return out;
}

const srcDir = join(dirname(fileURLToPath(import.meta.url)), "..");
const srcFiles = walk(srcDir);

describe("public phone", () => {
  it("uses only the confirmed format outside tel hrefs", () => {
    const formatted = "+1 (551) 332-9929";
    const phoneFiles = srcFiles.filter(
      (file) =>
        file.endsWith("/data/site.ts") ||
        file.endsWith("/lib/seo.ts") ||
        file.endsWith("/lib/quote-form.ts") ||
        file.includes("/routes/") ||
        file.includes("/components/"),
    );
    for (const file of phoneFiles) {
      const stripped = readFileSync(file, "utf8")
        .replaceAll("tel:+15513329929", "")
        .replaceAll(formatted, "");
      assert.equal(/551[\s)._-]*332/.test(stripped), false, file);
    }
    assert.equal(read("../components/site-header.tsx").includes("tel:+15513329929"), true);
    assert.equal(read("../components/site-header.tsx").includes("{brand.phone}"), true);
    assert.equal(read("../components/site-footer.tsx").includes("tel:+15513329929"), true);
    assert.equal(read("../components/site-footer.tsx").includes("{brand.phone}"), true);
    assert.equal(read("../lib/seo.ts").includes(`telephone: "${formatted}"`), true);
    assert.equal(read("../components/mobile-quote-bar.tsx").includes(">Call<"), true);
  });
});

describe("Part 107 chrome wording", () => {
  it("keeps the data label and swaps only the eyebrow and footer lines", () => {
    assert.match(site, /part107: "FAA Part 107 Remote Pilot"/);
    const home = read("../routes/index.tsx").replace(/\s+/g, " ");
    const footer = read("../components/site-footer.tsx").replace(/\s+/g, " ");
    assert.equal(home.includes("{brand.part107}"), false);
    assert.equal(
      home.includes("FAA Part 107 certified pilot · Serving New Jersey, New York, and the Northeast"),
      true,
    );
    assert.equal(
      home.includes("FAA Part 107 certified pilot · Serving New Jersey, New York, and the Northeast."),
      false,
    );
    assert.equal(footer.includes("{brand.part107}"), false);
    assert.equal(
      footer.includes(
        "Planned aerial media and visual documentation. Owner-operated. Flights are supervised by Kevin M. Baron, an FAA Part 107 certified remote pilot. Serving New Jersey, New York, and the Northeast.",
      ),
      true,
    );
    assert.equal(
      footer.includes("FAA Part 107 certified pilot · Serving New Jersey, New York, and the Northeast."),
      true,
    );
    assert.equal(footer.includes("Baron Aerial Media LLC. All rights reserved."), true);
    assert.equal(
      footer.includes("FAA Part 107 certified pilot · Serving New Jersey, New York, and the Northeast. Baron Aerial Media LLC"),
      false,
    );
  });

  it("keeps the Trust lead exact and uninsured", () => {
    const trustLead =
      "Baron Aerial Media is owner-operated and serves New Jersey, New York, and the Northeast. Kevin M. Baron is an FAA Part 107 certified remote pilot and supervises every flight. Flights go only when the environment, authorization, and requested deliverables line up.";
    const trust = read("../routes/trust.tsx").replace(/\s+/g, " ");
    const start = trust.indexOf("Baron Aerial Media is owner-operated and serves");
    const end = trust.indexOf(" line up.", start);
    assert.equal(trust.slice(start, end + " line up.".length), trustLead);
    assert.equal(/insured/i.test(trustLead), false);
    assert.equal(trust.includes("Fully insured"), false);
    assert.equal(trust.includes("The business is insured"), false);
    assert.equal(/claim file/i.test(site), false);
    assert.equal(/claim file/i.test(trust), false);
  });

  it("sets the JSON-LD legal name without changing the display name", () => {
    const seo = read("../lib/seo.ts");
    assert.equal(seo.includes('legalName: "Baron Aerial Media LLC"'), true);
    assert.equal(seo.includes('name: "Baron Aerial Media"'), true);
  });
});

describe("hero film", () => {
  const hero = read("../components/hero-film.tsx");

  it("keeps the full film as a static file that does not preload", () => {
    assert.match(hero, /src=\{FILM\}|hero-v4\.1-full-1080p\.mp4/);
    assert.match(hero, /preload="none"/);
    assert.match(hero, /preload="metadata"/);
    assert.match(hero, /Watch the Film/);
    assert.equal(hero.toLowerCase().includes("r2"), false);
    assert.equal(hero.includes("muted"), true);
  });
});

describe("claims and titles", () => {
  it("drops held-waiver claims and Insured from client source", () => {
    for (const file of srcFiles) {
      const text = readFileSync(file, "utf8");
      assert.equal(text.includes("SGI Waiver"), false, file);
      assert.equal(text.includes("Part 107 Waiver"), false, file);
      assert.equal(text.includes("Insured"), false, file);
    }
  });

  it("keeps the Part 107 rule table and the approved waiver sentence", () => {
    assert.match(site, /14 CFR 107\.31/);
    assert.match(site, /14 CFR 107\.51/);
    assert.equal(site.includes(waiverLine), true);
    assert.equal(read("../routes/about.tsx").includes(waiverLine), true);
  });

  it("uses the approved document titles and strips em dashes from title and meta", () => {
    assert.equal(HOME_TITLE, "See the Whole Property from Above | Baron Aerial Media");
    assert.equal(QUOTE_TITLE, "Get a Quote | Baron Aerial Media");
    assert.equal(pageTitle("Trust + Safety"), "Trust + Safety | Baron Aerial Media");
    assert.equal(pageTitle("Hainesport Residential Listing"), "Hainesport Residential Listing | Baron Aerial Media");
    const meta = seo({
      title: "Work — Baron Aerial Media",
      description: "Listings — planned against the site.",
      path: "/work",
    });
    assert.equal(meta.meta.find((item) => "title" in item && item.title)?.title, "Work | Baron Aerial Media");
    const description = meta.meta.find((item) => "name" in item && item.name === "description");
    assert.equal(description && "content" in description ? description.content : "", "Listings, planned against the site.");
    assert.equal(JSON.stringify(meta).includes("—"), false);
    for (const file of srcFiles.filter((path) => path.includes("/routes/"))) {
      assert.equal(readFileSync(file, "utf8").includes(" — Baron Aerial Media"), false, file);
    }
  });

  it("renames the listing to Hainesport and keeps a permanent redirect", () => {
    assert.match(site, /slug: "hainesport-listing"/);
    assert.match(site, /jobId: "BAM-HAINESPORT-LISTING"/);
    assert.match(site, /\/media\/hainesport-curb\.webp/);
    assert.equal(/bancroft/i.test(site), false);
    const manifestText = read("./assets.manifest.json");
    assert.match(manifestText, /\/media\/hainesport-curb\.webp/);
    assert.match(manifestText, /\/media\/hainesport-aerial\.webp/);
    assert.equal(/bancroft/i.test(manifestText), false);
    const route = read("../routes/work.$slug.tsx");
    assert.match(route, /"bancroft-listing": "hainesport-listing"/);
    assert.match(route, /statusCode: 301/);
    const sitemap = read("../../public/sitemap.xml");
    assert.equal(sitemap.includes("/work/hainesport-listing"), true);
    assert.equal(/bancroft/i.test(sitemap), false);
    for (const file of srcFiles) {
      if (file.endsWith("work.$slug.tsx")) continue;
      if (file.includes("/content/media-map/") || file.endsWith("/site-slots.ts")) continue;
      assert.equal(/bancroft/i.test(readFileSync(file, "utf8")), false, file);
    }
  });
});

describe("proofed bridge, Kuzuri, and poster alt", () => {
  const bridge =
    "A 7.5-second overhead hold on the North Munn Avenue bridge work over I-280 shows the steel, an orange barrier, and live interstate lanes. Daylight aerial stills show the apartments and grocery store near Brick Church station. Both were shot in the same neighborhood.";
  const kuzuri = "Kuzuri Kijiji, East Orange: July 6, 2026, 123 frames, 99.7% coverage, 1.24 in/px.";
  const posterAlt =
    "Overhead view of the North Munn Avenue bridge over I-280, with its steel span, an orange barrier, and interstate traffic below.";

  it("uses the final homepage bridge blurb", () => {
    const home = read("../components/deliverables-section.tsx").replace(/\s+/g, " ");
    assert.equal(home.includes(bridge), true);
    assert.equal(home.includes("NJDOT"), false);
    assert.equal(home.includes("$20.3"), false);
    assert.equal(home.includes("Embark"), false);
    assert.equal(home.includes("ShopRite"), false);
    assert.equal(home.includes("spring 2028"), false);
  });

  it("uses the proofed Kuzuri line and drops the street address from that page", () => {
    const work = read("../routes/work.$slug.tsx").replace(/\s+/g, " ");
    assert.equal(work.includes(kuzuri), true);
    assert.equal(work.includes("19 Freeway Drive East"), false);
    assert.equal(site.includes('value: "Kuzuri Kijiji, East Orange"'), true);
    assert.equal(site.includes("19 Freeway Dr E"), false);
  });

  it("uses Eddy's proofed sentences with Bri's claim rulings", () => {
    const film = read("../components/field-film.tsx").replace(/\s+/g, " ");
    const capabilities = read("../routes/capabilities.$slug.tsx").replace(/\s+/g, " ");
    const collapsed = site.replace(/\s+/g, " ");
    assert.equal(
      film.includes(
        "A planned nadir hold over the North Munn Avenue bridge work over I-280, and a daylight flyover of the apartments and grocery store near Brick Church station. Select a film to play it.",
      ),
      true,
    );
    assert.equal(
      film.includes("Daylight aerial flyover of the apartments and grocery store near Brick Church station"),
      true,
    );
    assert.equal(
      capabilities.includes(
        "Dated aerial views of the North Munn Avenue bridge work over I-280, alongside daylight aerial context of The Crossings at Brick Church Station. Repeat visits can support comparison sets when capture dates and viewpoints are matched.",
      ),
      true,
    );
    assert.equal(
      capabilities.includes(
        "Daylight footage of the apartments and grocery store near Brick Church station. Listing film is a deliverable, not a leftover clip from stills. Ground photography cannot show how a property sits in its block. Altitude can.",
      ),
      true,
    );
    assert.equal(
      collapsed.includes(
        "Dated visits show how steel, staging, and haul roads change over time. From the air: the North Munn Avenue bridge work over I-280, and the apartments and grocery store at The Crossings at Brick Church Station. Stakeholders can read the site without walking the mud.",
      ),
      true,
    );
    assert.equal(
      collapsed.includes(
        "Dated visits let progress, staging, and site context be compared over time. The sample packet is the North Munn Avenue bridge work over I-280 and the nearby Crossings at Brick Church Station.",
      ),
      true,
    );
    assert.equal(collapsed.includes("was flown with overhead and oblique passes"), true);
    assert.equal(collapsed.includes("This maps the existing townhouse complex and surroundings."), true);
    assert.equal(collapsed.includes("247 townhouse"), false);
  });

  it("uses the proofed bridge poster alt wherever that poster is shown", () => {
    for (const path of [
      "../components/deliverables-section.tsx",
      "../components/field-film.tsx",
      "../routes/capabilities.$slug.tsx",
      "../routes/work.$slug.tsx",
    ]) {
      const text = read(path).replace(/\s+/g, " ");
      assert.equal(text.includes("bridge-film-poster.webp"), true, path);
      assert.equal(text.includes(posterAlt), true, path);
    }
  });
});
