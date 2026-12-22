import type { Assignment, Slot } from "./types.ts";
import type { LocalPlacement, Rendition } from "./rendition.ts";

/** Slot ids mirror Redbaron13/bam-site-media-map PR #1. Rendition keys are the upload contract. */
export const slots: Slot[] = [
  {
    "id": "home.hero.1",
    "route": "/",
    "file": "src/routes/index.tsx",
    "component": "MediaImage",
    "section": "Hero (Altitude Changes Everything)",
    "copy": "",
    "currentAsset": "/media/hero/hero-v4.1-loop-16x9.mp4",
    "poster": "/media/hero/hero-v4.1-poster-16x9.webp",
    "type": "hero",
    "aspect": "1920/1080",
    "presence": "live"
  },
  {
    "id": "home.two-jobs-two-kinds-of-motion.2",
    "route": "/",
    "file": "src/components/field-film.tsx",
    "component": "FieldClip",
    "section": "Two jobs. Two kinds of motion.",
    "copy": "",
    "currentAsset": "/media/bridge-film-poster.webp",
    "poster": null,
    "type": "still",
    "aspect": null,
    "presence": "live"
  },
  {
    "id": "home.two-jobs-two-kinds-of-motion.3",
    "route": "/",
    "file": "src/components/field-film.tsx",
    "component": "FieldClip",
    "section": "Two jobs. Two kinds of motion.",
    "copy": "",
    "currentAsset": "/media/neighborhood-film.webp",
    "poster": null,
    "type": "still",
    "aspect": "1600/900",
    "presence": "live"
  },
  {
    "id": "home.authorize.1",
    "route": "/",
    "file": "src/components/webgl/lazy.tsx",
    "component": "MediaImage",
    "section": "Authorize",
    "copy": "",
    "currentAsset": "/media/laanc-ewr-map.svg",
    "poster": null,
    "type": "still",
    "aspect": null,
    "presence": "live"
  },
  {
    "id": "home.hainesport-residential-listi.1",
    "route": "/",
    "file": "src/data/site.ts",
    "component": "site data",
    "section": "Hainesport Residential Listing",
    "copy": "",
    "currentAsset": "/media/jobsite.webp",
    "poster": null,
    "type": "still",
    "aspect": "1800/1257",
    "presence": "live"
  },
  {
    "id": "home.hainesport-residential-listi.2",
    "route": "/",
    "file": "src/data/site.ts",
    "component": "site data",
    "section": "Hainesport Residential Listing",
    "copy": "",
    "currentAsset": "/media/jobsite.webp",
    "poster": null,
    "type": "still",
    "aspect": "1800/1257",
    "presence": "live"
  },
  {
    "id": "home.hainesport-residential-listi.3",
    "route": "/",
    "file": "src/data/site.ts",
    "component": "site data",
    "section": "Hainesport Residential Listing",
    "copy": "",
    "currentAsset": "/media/hainesport-curb.webp",
    "poster": null,
    "type": "still",
    "aspect": "1600/918",
    "presence": "live"
  },
  {
    "id": "home.hainesport-residential-listi.4",
    "route": "/",
    "file": "src/data/site.ts",
    "component": "site data",
    "section": "Hainesport Residential Listing",
    "copy": "",
    "currentAsset": "/media/work-residential.webp",
    "poster": null,
    "type": "still",
    "aspect": "1600/900",
    "presence": "live"
  },
  {
    "id": "home.kuzuri-kijiji-layer-by-layer.1",
    "route": "/",
    "file": "src/components/deliverables-section.tsx",
    "component": "DeliverablesSection",
    "section": "Kuzuri Kijiji, layer by layer.",
    "copy": "",
    "currentAsset": "/media/kiji-ortho.webp",
    "poster": null,
    "type": "still",
    "aspect": "1086/1304",
    "presence": "live"
  },
  {
    "id": "home.i-280-overhead-brick-church-.1",
    "route": "/",
    "file": "src/components/field-film.tsx",
    "component": "FieldClip",
    "section": "I-280 overhead. Brick Church below it.",
    "copy": "",
    "currentAsset": "/media/bridge-film-poster.webp",
    "poster": null,
    "type": "still",
    "aspect": null,
    "presence": "live"
  },
  {
    "id": "home.i-280-overhead-brick-church-.2",
    "route": "/",
    "file": "src/components/deliverables-section.tsx",
    "component": "DeliverablesSection",
    "section": "I-280 overhead. Brick Church below it.",
    "copy": "",
    "currentAsset": "/media/overpass-oblique.webp",
    "poster": null,
    "type": "still",
    "aspect": "2560/1440",
    "presence": "live"
  },
  {
    "id": "home.i-280-overhead-brick-church-.3",
    "route": "/",
    "file": "src/components/deliverables-section.tsx",
    "component": "DeliverablesSection",
    "section": "I-280 overhead. Brick Church below it.",
    "copy": "",
    "currentAsset": "/media/brick-church-village.webp",
    "poster": null,
    "type": "still",
    "aspect": "1600/1200",
    "presence": "live"
  },
  {
    "id": "home.i-280-overhead-brick-church-.4",
    "route": "/",
    "file": "src/components/deliverables-section.tsx",
    "component": "DeliverablesSection",
    "section": "I-280 overhead. Brick Church below it.",
    "copy": "",
    "currentAsset": "/media/brick-church-apartments.webp",
    "poster": null,
    "type": "still",
    "aspect": "1600/1200",
    "presence": "live"
  },
  {
    "id": "home.listing-stills-and-film.1",
    "route": "/",
    "file": "src/data/site.ts",
    "component": "site data",
    "section": "Listing Stills And Film",
    "copy": "",
    "currentAsset": "/media/jobsite.webp",
    "poster": null,
    "type": "video",
    "aspect": "1800/1257",
    "presence": "live"
  },
  {
    "id": "home.construction-tracking.1",
    "route": "/",
    "file": "src/data/site.ts",
    "component": "site data",
    "section": "Construction Tracking",
    "copy": "",
    "currentAsset": "/media/neighborhood-gold.webp",
    "poster": null,
    "type": "still",
    "aspect": "1800/1200",
    "presence": "live"
  },
  {
    "id": "home.3d-site-models-and-maps.1",
    "route": "/",
    "file": "src/data/site.ts",
    "component": "site data",
    "section": "3D Site Models And Maps",
    "copy": "",
    "currentAsset": "/media/kiji-coverage.webp",
    "poster": null,
    "type": "still",
    "aspect": "1115/1351",
    "presence": "live"
  },
  {
    "id": "home.inspection-packets.1",
    "route": "/",
    "file": "src/data/site.ts",
    "component": "site data",
    "section": "Inspection Packets",
    "copy": "",
    "currentAsset": "/media/work-tower.webp",
    "poster": null,
    "type": "still",
    "aspect": "1600/900",
    "presence": "live"
  },
  {
    "id": "home.real-estate-aerial-media.1",
    "route": "/",
    "file": "src/data/site.ts",
    "component": "site data",
    "section": "Real Estate Aerial Media",
    "copy": "",
    "currentAsset": "/media/jobsite.webp",
    "poster": null,
    "type": "still",
    "aspect": "1800/1257",
    "presence": "live"
  },
  {
    "id": "home.construction-progress.1",
    "route": "/",
    "file": "src/data/site.ts",
    "component": "site data",
    "section": "Construction Progress",
    "copy": "",
    "currentAsset": "/media/neighborhood-gold.webp",
    "poster": null,
    "type": "still",
    "aspect": "1800/1200",
    "presence": "live"
  },
  {
    "id": "home.aerial-inspections.1",
    "route": "/",
    "file": "src/data/site.ts",
    "component": "site data",
    "section": "Aerial Inspections",
    "copy": "",
    "currentAsset": "/media/work-tower.webp",
    "poster": null,
    "type": "still",
    "aspect": "1600/900",
    "presence": "live"
  },
  {
    "id": "home.roof-solar-visual-documentat.1",
    "route": "/",
    "file": "src/data/site.ts",
    "component": "site data",
    "section": "Roof + Solar Visual Documentation",
    "copy": "",
    "currentAsset": "/media/svc-solar.webp",
    "poster": null,
    "type": "still",
    "aspect": "1600/900",
    "presence": "live"
  },
  {
    "id": "home.mapping-3d-site-models.1",
    "route": "/",
    "file": "src/components/deliverables-section.tsx",
    "component": "DeliverablesSection",
    "section": "Mapping + 3D Site Models",
    "copy": "",
    "currentAsset": "/media/kiji-ortho.webp",
    "poster": null,
    "type": "still",
    "aspect": "1086/1304",
    "presence": "live"
  },
  {
    "id": "home.start-with-the-site-and-the-.1",
    "route": "/",
    "file": "src/routes/index.tsx",
    "component": "MediaImage",
    "section": "Start with the site and the goal — not a date on a calendar.",
    "copy": "",
    "currentAsset": "/media/city-dusk.webp",
    "poster": null,
    "type": "still",
    "aspect": "1800/1200",
    "presence": "live"
  },
  {
    "id": "work.hainesport-residential-listi.1",
    "route": "/work",
    "file": "src/data/site.ts",
    "component": "site data",
    "section": "Hainesport Residential Listing",
    "copy": "",
    "currentAsset": "/media/jobsite.webp",
    "poster": null,
    "type": "still",
    "aspect": "1800/1257",
    "presence": "live"
  },
  {
    "id": "work.north-munn-avenue-bridge-ove.1",
    "route": "/work",
    "file": "src/data/site.ts",
    "component": "site data",
    "section": "North Munn Avenue Bridge Over I-280",
    "copy": "",
    "currentAsset": "/media/neighborhood-gold.webp",
    "poster": null,
    "type": "still",
    "aspect": "1800/1200",
    "presence": "live"
  },
  {
    "id": "work.the-crossings-at-brick-churc.1",
    "route": "/work",
    "file": "src/data/site.ts",
    "component": "site data",
    "section": "The Crossings at Brick Church Station",
    "copy": "",
    "currentAsset": "/media/neighborhood-film.webp",
    "poster": null,
    "type": "still",
    "aspect": "1600/900",
    "presence": "live"
  },
  {
    "id": "work.milltown-water-tower.1",
    "route": "/work",
    "file": "src/data/site.ts",
    "component": "site data",
    "section": "Milltown Water Tower",
    "copy": "",
    "currentAsset": "/media/work-tower.webp",
    "poster": null,
    "type": "still",
    "aspect": "1600/900",
    "presence": "live"
  },
  {
    "id": "work.commercial-solar-rooftop.1",
    "route": "/work",
    "file": "src/data/site.ts",
    "component": "site data",
    "section": "Commercial Solar Rooftop",
    "copy": "",
    "currentAsset": "/media/svc-solar.webp",
    "poster": null,
    "type": "still",
    "aspect": "1600/900",
    "presence": "live"
  },
  {
    "id": "work.kuzuri-kijiji-east-orange.1",
    "route": "/work",
    "file": "src/data/site.ts",
    "component": "site data",
    "section": "Kuzuri Kijiji, East Orange",
    "copy": "",
    "currentAsset": "/media/kiji-ortho.webp",
    "poster": null,
    "type": "still",
    "aspect": "1086/1304",
    "presence": "live"
  },
  {
    "id": "work.city-and-infrastructure-cont.1",
    "route": "/work",
    "file": "src/data/site.ts",
    "component": "site data",
    "section": "City and Infrastructure Context",
    "copy": "",
    "currentAsset": "/media/city-dusk.webp",
    "poster": null,
    "type": "still",
    "aspect": "1800/1200",
    "presence": "live"
  },
  {
    "id": "work.highway-light-trails.1",
    "route": "/work",
    "file": "src/data/site.ts",
    "component": "site data",
    "section": "Highway Light Trails",
    "copy": "",
    "currentAsset": "/media/featured-night.webp",
    "poster": null,
    "type": "still",
    "aspect": "1600/900",
    "presence": "live"
  },
  {
    "id": "work.office-and-parking-context.1",
    "route": "/work",
    "file": "src/data/site.ts",
    "component": "site data",
    "section": "Office and Parking Context",
    "copy": "",
    "currentAsset": "/media/work-commercial.webp",
    "poster": null,
    "type": "still",
    "aspect": "1600/900",
    "presence": "live"
  },
  {
    "id": "work.church-and-grounds.1",
    "route": "/work",
    "file": "src/data/site.ts",
    "component": "site data",
    "section": "Church and Grounds",
    "copy": "",
    "currentAsset": "/media/work-civic.jpg",
    "poster": null,
    "type": "still",
    "aspect": "1504/756",
    "presence": "live"
  },
  {
    "id": "about.aerial-work-with-a-purpose-b.1",
    "route": "/about",
    "file": "src/routes/about.tsx",
    "component": "MediaImage",
    "section": "Aerial work with a purpose behind every flight.",
    "copy": "",
    "currentAsset": "/media/hero-city.webp",
    "poster": null,
    "type": "still",
    "aspect": "1920/1080",
    "presence": "live"
  },
  {
    "id": "capabilities.real-estate-aerial-media.1",
    "route": "/capabilities",
    "file": "src/data/site.ts",
    "component": "site data",
    "section": "Real Estate Aerial Media",
    "copy": "",
    "currentAsset": "/media/jobsite.webp",
    "poster": null,
    "type": "still",
    "aspect": "1800/1257",
    "presence": "live"
  },
  {
    "id": "capabilities.construction-progress.1",
    "route": "/capabilities",
    "file": "src/data/site.ts",
    "component": "site data",
    "section": "Construction Progress",
    "copy": "",
    "currentAsset": "/media/neighborhood-gold.webp",
    "poster": null,
    "type": "still",
    "aspect": "1800/1200",
    "presence": "live"
  },
  {
    "id": "capabilities.aerial-inspections.1",
    "route": "/capabilities",
    "file": "src/data/site.ts",
    "component": "site data",
    "section": "Aerial Inspections",
    "copy": "",
    "currentAsset": "/media/work-tower.webp",
    "poster": null,
    "type": "still",
    "aspect": "1600/900",
    "presence": "live"
  },
  {
    "id": "capabilities.roof-solar-visual-documentat.1",
    "route": "/capabilities",
    "file": "src/data/site.ts",
    "component": "site data",
    "section": "Roof + Solar Visual Documentation",
    "copy": "",
    "currentAsset": "/media/svc-solar.webp",
    "poster": null,
    "type": "still",
    "aspect": "1600/900",
    "presence": "live"
  },
  {
    "id": "capabilities.mapping-3d-site-models.1",
    "route": "/capabilities",
    "file": "src/routes/capabilities.$slug.tsx",
    "component": "MediaImage",
    "section": "Mapping + 3D Site Models",
    "copy": "",
    "currentAsset": "/media/kiji-ortho.webp",
    "poster": null,
    "type": "still",
    "aspect": "1086/1304",
    "presence": "live"
  },
  {
    "id": "capabilities-mapping.useful-visual-context-with-c.1",
    "route": "/capabilities/mapping",
    "file": "src/routes/capabilities.$slug.tsx",
    "component": "MediaImage",
    "section": "Useful visual context, with clear boundaries.",
    "copy": "",
    "currentAsset": "/media/kiji-ortho.webp",
    "poster": null,
    "type": "still",
    "aspect": "1086/1304",
    "presence": "live"
  },
  {
    "id": "capabilities-mapping.nadir-lawnmower.1",
    "route": "/capabilities/mapping",
    "file": "src/routes/capabilities.$slug.tsx",
    "component": "MediaImage",
    "section": "Nadir lawnmower",
    "copy": "",
    "currentAsset": "/media/kiji-ortho.webp",
    "poster": null,
    "type": "still",
    "aspect": "1086/1304",
    "presence": "live"
  },
  {
    "id": "capabilities-mapping.coverage-across-the-site.1",
    "route": "/capabilities/mapping",
    "file": "src/routes/capabilities.$slug.tsx",
    "component": "MediaImage",
    "section": "Coverage across the site.",
    "copy": "",
    "currentAsset": "/media/kiji-coverage.webp",
    "poster": null,
    "type": "still",
    "aspect": "1115/1351",
    "presence": "live"
  },
  {
    "id": "capabilities-mapping.kuzuri-kijiji-east-orange.1",
    "route": "/capabilities/mapping",
    "file": "src/routes/capabilities.$slug.tsx",
    "component": "MediaImage",
    "section": "Kuzuri Kijiji, East Orange",
    "copy": "",
    "currentAsset": "/media/kiji-ortho.webp",
    "poster": null,
    "type": "still",
    "aspect": "1086/1304",
    "presence": "live"
  },
  {
    "id": "capabilities-mapping.other-paths.1",
    "route": "/capabilities/mapping",
    "file": "src/data/site.ts",
    "component": "site data",
    "section": "Other paths",
    "copy": "",
    "currentAsset": "/media/jobsite.webp",
    "poster": null,
    "type": "still",
    "aspect": "1800/1257",
    "presence": "live"
  },
  {
    "id": "capabilities-mapping.other-paths.2",
    "route": "/capabilities/mapping",
    "file": "src/data/site.ts",
    "component": "site data",
    "section": "Other paths",
    "copy": "",
    "currentAsset": "/media/neighborhood-gold.webp",
    "poster": null,
    "type": "still",
    "aspect": "1800/1200",
    "presence": "live"
  },
  {
    "id": "capabilities-mapping.other-paths.3",
    "route": "/capabilities/mapping",
    "file": "src/data/site.ts",
    "component": "site data",
    "section": "Other paths",
    "copy": "",
    "currentAsset": "/media/work-tower.webp",
    "poster": null,
    "type": "still",
    "aspect": "1600/900",
    "presence": "live"
  },
  {
    "id": "trust.authorize.1",
    "route": "/trust",
    "file": "src/components/webgl/lazy.tsx",
    "component": "MediaImage",
    "section": "Authorize",
    "copy": "",
    "currentAsset": "/media/laanc-ewr-map.svg",
    "poster": null,
    "type": "still",
    "aspect": null,
    "presence": "live"
  },
  {
    "id": "trust.what-we-review-before-commit.1",
    "route": "/trust",
    "file": "src/routes/trust.tsx",
    "component": "MediaImage",
    "section": "What we review before committing.",
    "copy": "",
    "currentAsset": "/media/featured-night.webp",
    "poster": null,
    "type": "still",
    "aspect": "1600/900",
    "presence": "live"
  },
  {
    "id": "work-bancroft-listing.what-this-capture-was-for.1",
    "route": "/work/bancroft-listing",
    "file": "src/data/site.ts",
    "component": "site data",
    "section": "What this capture was for.",
    "copy": "",
    "currentAsset": "/media/jobsite.webp",
    "poster": null,
    "type": "still",
    "aspect": "1800/1257",
    "presence": "live"
  },
  {
    "id": "work-bancroft-listing.deliverable-stills.1",
    "route": "/work/bancroft-listing",
    "file": "src/data/site.ts",
    "component": "site data",
    "section": "Deliverable stills",
    "copy": "",
    "currentAsset": "/media/jobsite.webp",
    "poster": null,
    "type": "still",
    "aspect": "1800/1257",
    "presence": "live"
  },
  {
    "id": "work-bancroft-listing.deliverable-stills.2",
    "route": "/work/bancroft-listing",
    "file": "src/data/site.ts",
    "component": "site data",
    "section": "Deliverable stills",
    "copy": "",
    "currentAsset": "/media/hainesport-curb.webp",
    "poster": null,
    "type": "still",
    "aspect": "1600/918",
    "presence": "live"
  },
  {
    "id": "work-bancroft-listing.deliverable-stills.3",
    "route": "/work/bancroft-listing",
    "file": "src/data/site.ts",
    "component": "site data",
    "section": "Deliverable stills",
    "copy": "",
    "currentAsset": "/media/work-residential.webp",
    "poster": null,
    "type": "still",
    "aspect": "1600/900",
    "presence": "live"
  },
  {
    "id": "work-bancroft-listing.more-work.1",
    "route": "/work/bancroft-listing",
    "file": "src/data/site.ts",
    "component": "site data",
    "section": "More work",
    "copy": "",
    "currentAsset": "/media/neighborhood-gold.webp",
    "poster": null,
    "type": "still",
    "aspect": "1800/1200",
    "presence": "live"
  },
  {
    "id": "work-bancroft-listing.more-work.2",
    "route": "/work/bancroft-listing",
    "file": "src/components/field-film.tsx",
    "component": "FieldClip",
    "section": "More work",
    "copy": "",
    "currentAsset": "/media/neighborhood-film.webp",
    "poster": null,
    "type": "still",
    "aspect": "1600/900",
    "presence": "live"
  },
  {
    "id": "work-bancroft-listing.more-work.3",
    "route": "/work/bancroft-listing",
    "file": "src/data/site.ts",
    "component": "site data",
    "section": "More work",
    "copy": "",
    "currentAsset": "/media/work-tower.webp",
    "poster": null,
    "type": "still",
    "aspect": "1600/900",
    "presence": "live"
  },
  {
    "id": "work-brick-church-village.what-this-capture-was-for.1",
    "route": "/work/brick-church-village",
    "file": "src/components/field-film.tsx",
    "component": "FieldClip",
    "section": "What this capture was for.",
    "copy": "",
    "currentAsset": "/media/neighborhood-film.webp",
    "poster": null,
    "type": "still",
    "aspect": "1600/900",
    "presence": "live"
  },
  {
    "id": "work-brick-church-village.field-film.1",
    "route": "/work/brick-church-village",
    "file": "src/components/field-film.tsx",
    "component": "FieldClip",
    "section": "Field film",
    "copy": "",
    "currentAsset": "/media/neighborhood-film.mp4",
    "poster": "/media/neighborhood-film.webp",
    "type": "video",
    "aspect": "1600/900",
    "presence": "live"
  },
  {
    "id": "work-brick-church-village.deliverable-stills.1",
    "route": "/work/brick-church-village",
    "file": "src/components/field-film.tsx",
    "component": "FieldClip",
    "section": "Deliverable stills",
    "copy": "",
    "currentAsset": "/media/neighborhood-film.webp",
    "poster": null,
    "type": "still",
    "aspect": "1600/900",
    "presence": "live"
  },
  {
    "id": "work-brick-church-village.deliverable-stills.2",
    "route": "/work/brick-church-village",
    "file": "src/data/site.ts",
    "component": "site data",
    "section": "Deliverable stills",
    "copy": "",
    "currentAsset": "/media/brick-church-village.webp",
    "poster": null,
    "type": "still",
    "aspect": "1600/1200",
    "presence": "live"
  },
  {
    "id": "work-brick-church-village.deliverable-stills.3",
    "route": "/work/brick-church-village",
    "file": "src/data/site.ts",
    "component": "site data",
    "section": "Deliverable stills",
    "copy": "",
    "currentAsset": "/media/brick-church-apartments.webp",
    "poster": null,
    "type": "still",
    "aspect": "1600/1200",
    "presence": "live"
  },
  {
    "id": "work-brick-church-village.deliverable-stills.4",
    "route": "/work/brick-church-village",
    "file": "src/data/site.ts",
    "component": "site data",
    "section": "Deliverable stills",
    "copy": "",
    "currentAsset": "/media/overpass-oblique.webp",
    "poster": null,
    "type": "still",
    "aspect": "2560/1440",
    "presence": "live"
  },
  {
    "id": "work-brick-church-village.more-work.1",
    "route": "/work/brick-church-village",
    "file": "src/data/site.ts",
    "component": "site data",
    "section": "More work",
    "copy": "",
    "currentAsset": "/media/jobsite.webp",
    "poster": null,
    "type": "still",
    "aspect": "1800/1257",
    "presence": "live"
  },
  {
    "id": "work-brick-church-village.more-work.2",
    "route": "/work/brick-church-village",
    "file": "src/data/site.ts",
    "component": "site data",
    "section": "More work",
    "copy": "",
    "currentAsset": "/media/neighborhood-gold.webp",
    "poster": null,
    "type": "still",
    "aspect": "1800/1200",
    "presence": "live"
  },
  {
    "id": "work-brick-church-village.more-work.3",
    "route": "/work/brick-church-village",
    "file": "src/data/site.ts",
    "component": "site data",
    "section": "More work",
    "copy": "",
    "currentAsset": "/media/work-tower.webp",
    "poster": null,
    "type": "still",
    "aspect": "1600/900",
    "presence": "live"
  },
  {
    "id": "work-city-context.what-this-capture-was-for.1",
    "route": "/work/city-context",
    "file": "src/data/site.ts",
    "component": "site data",
    "section": "What this capture was for.",
    "copy": "",
    "currentAsset": "/media/city-dusk.webp",
    "poster": null,
    "type": "still",
    "aspect": "1800/1200",
    "presence": "live"
  },
  {
    "id": "work-city-context.deliverable-stills.1",
    "route": "/work/city-context",
    "file": "src/data/site.ts",
    "component": "site data",
    "section": "Deliverable stills",
    "copy": "",
    "currentAsset": "/media/city-dusk.webp",
    "poster": null,
    "type": "still",
    "aspect": "1800/1200",
    "presence": "live"
  },
  {
    "id": "work-city-context.deliverable-stills.2",
    "route": "/work/city-context",
    "file": "src/data/site.ts",
    "component": "site data",
    "section": "Deliverable stills",
    "copy": "",
    "currentAsset": "/media/hero-city.webp",
    "poster": null,
    "type": "still",
    "aspect": "1920/1080",
    "presence": "live"
  },
  {
    "id": "work-city-context.deliverable-stills.3",
    "route": "/work/city-context",
    "file": "src/data/site.ts",
    "component": "site data",
    "section": "Deliverable stills",
    "copy": "",
    "currentAsset": "/media/work-interchange.webp",
    "poster": null,
    "type": "still",
    "aspect": "1600/900",
    "presence": "live"
  },
  {
    "id": "work-city-context.more-work.1",
    "route": "/work/city-context",
    "file": "src/data/site.ts",
    "component": "site data",
    "section": "More work",
    "copy": "",
    "currentAsset": "/media/jobsite.webp",
    "poster": null,
    "type": "still",
    "aspect": "1800/1257",
    "presence": "live"
  },
  {
    "id": "work-city-context.more-work.2",
    "route": "/work/city-context",
    "file": "src/data/site.ts",
    "component": "site data",
    "section": "More work",
    "copy": "",
    "currentAsset": "/media/neighborhood-gold.webp",
    "poster": null,
    "type": "still",
    "aspect": "1800/1200",
    "presence": "live"
  },
  {
    "id": "work-city-context.more-work.3",
    "route": "/work/city-context",
    "file": "src/components/field-film.tsx",
    "component": "FieldClip",
    "section": "More work",
    "copy": "",
    "currentAsset": "/media/neighborhood-film.webp",
    "poster": null,
    "type": "still",
    "aspect": "1600/900",
    "presence": "live"
  },
  {
    "id": "work-civic-campus.what-this-capture-was-for.1",
    "route": "/work/civic-campus",
    "file": "src/data/site.ts",
    "component": "site data",
    "section": "What this capture was for.",
    "copy": "",
    "currentAsset": "/media/work-civic.jpg",
    "poster": null,
    "type": "still",
    "aspect": "1504/756",
    "presence": "live"
  },
  {
    "id": "work-civic-campus.deliverable-stills.1",
    "route": "/work/civic-campus",
    "file": "src/data/site.ts",
    "component": "site data",
    "section": "Deliverable stills",
    "copy": "",
    "currentAsset": "/media/work-civic.jpg",
    "poster": null,
    "type": "still",
    "aspect": "1504/756",
    "presence": "live"
  },
  {
    "id": "work-civic-campus.more-work.1",
    "route": "/work/civic-campus",
    "file": "src/data/site.ts",
    "component": "site data",
    "section": "More work",
    "copy": "",
    "currentAsset": "/media/jobsite.webp",
    "poster": null,
    "type": "still",
    "aspect": "1800/1257",
    "presence": "live"
  },
  {
    "id": "work-civic-campus.more-work.2",
    "route": "/work/civic-campus",
    "file": "src/data/site.ts",
    "component": "site data",
    "section": "More work",
    "copy": "",
    "currentAsset": "/media/neighborhood-gold.webp",
    "poster": null,
    "type": "still",
    "aspect": "1800/1200",
    "presence": "live"
  },
  {
    "id": "work-civic-campus.more-work.3",
    "route": "/work/civic-campus",
    "file": "src/components/field-film.tsx",
    "component": "FieldClip",
    "section": "More work",
    "copy": "",
    "currentAsset": "/media/neighborhood-film.webp",
    "poster": null,
    "type": "still",
    "aspect": "1600/900",
    "presence": "live"
  },
  {
    "id": "work-commercial-plaza.what-this-capture-was-for.1",
    "route": "/work/commercial-plaza",
    "file": "src/data/site.ts",
    "component": "site data",
    "section": "What this capture was for.",
    "copy": "",
    "currentAsset": "/media/work-commercial.webp",
    "poster": null,
    "type": "still",
    "aspect": "1600/900",
    "presence": "live"
  },
  {
    "id": "work-commercial-plaza.deliverable-stills.1",
    "route": "/work/commercial-plaza",
    "file": "src/data/site.ts",
    "component": "site data",
    "section": "Deliverable stills",
    "copy": "",
    "currentAsset": "/media/work-commercial.webp",
    "poster": null,
    "type": "still",
    "aspect": "1600/900",
    "presence": "live"
  },
  {
    "id": "work-commercial-plaza.more-work.1",
    "route": "/work/commercial-plaza",
    "file": "src/data/site.ts",
    "component": "site data",
    "section": "More work",
    "copy": "",
    "currentAsset": "/media/jobsite.webp",
    "poster": null,
    "type": "still",
    "aspect": "1800/1257",
    "presence": "live"
  },
  {
    "id": "work-commercial-plaza.more-work.2",
    "route": "/work/commercial-plaza",
    "file": "src/data/site.ts",
    "component": "site data",
    "section": "More work",
    "copy": "",
    "currentAsset": "/media/neighborhood-gold.webp",
    "poster": null,
    "type": "still",
    "aspect": "1800/1200",
    "presence": "live"
  },
  {
    "id": "work-commercial-plaza.more-work.3",
    "route": "/work/commercial-plaza",
    "file": "src/components/field-film.tsx",
    "component": "FieldClip",
    "section": "More work",
    "copy": "",
    "currentAsset": "/media/neighborhood-film.webp",
    "poster": null,
    "type": "still",
    "aspect": "1600/900",
    "presence": "live"
  },
  {
    "id": "work-kuzuri-kijiji.what-this-capture-was-for.1",
    "route": "/work/kuzuri-kijiji",
    "file": "src/routes/work.$slug.tsx",
    "component": "MediaImage",
    "section": "What this capture was for.",
    "copy": "",
    "currentAsset": "/media/kiji-ortho.webp",
    "poster": null,
    "type": "still",
    "aspect": "1086/1304",
    "presence": "live"
  },
  {
    "id": "work-kuzuri-kijiji.nadir-lawnmower.1",
    "route": "/work/kuzuri-kijiji",
    "file": "src/routes/work.$slug.tsx",
    "component": "MediaImage",
    "section": "Nadir lawnmower",
    "copy": "",
    "currentAsset": "/media/kiji-ortho.webp",
    "poster": null,
    "type": "still",
    "aspect": "1086/1304",
    "presence": "live"
  },
  {
    "id": "work-kuzuri-kijiji.one-capture-separate-deliver.1",
    "route": "/work/kuzuri-kijiji",
    "file": "src/routes/work.$slug.tsx",
    "component": "MediaImage",
    "section": "One capture. Separate deliverables.",
    "copy": "",
    "currentAsset": "/media/kiji-ortho.webp",
    "poster": null,
    "type": "still",
    "aspect": "1086/1304",
    "presence": "live"
  },
  {
    "id": "work-kuzuri-kijiji.coverage-across-the-captured.1",
    "route": "/work/kuzuri-kijiji",
    "file": "src/routes/work.$slug.tsx",
    "component": "MediaImage",
    "section": "Coverage across the captured site.",
    "copy": "",
    "currentAsset": "/media/kiji-coverage.webp",
    "poster": null,
    "type": "still",
    "aspect": "1115/1351",
    "presence": "live"
  },
  {
    "id": "work-kuzuri-kijiji.deliverable-stills.1",
    "route": "/work/kuzuri-kijiji",
    "file": "src/routes/work.$slug.tsx",
    "component": "MediaImage",
    "section": "Deliverable stills",
    "copy": "",
    "currentAsset": "/media/kiji-ortho.webp",
    "poster": null,
    "type": "still",
    "aspect": "1086/1304",
    "presence": "live"
  },
  {
    "id": "work-kuzuri-kijiji.deliverable-stills.2",
    "route": "/work/kuzuri-kijiji",
    "file": "src/routes/work.$slug.tsx",
    "component": "MediaImage",
    "section": "Deliverable stills",
    "copy": "",
    "currentAsset": "/media/kiji-dem.webp",
    "poster": null,
    "type": "still",
    "aspect": "1022/1325",
    "presence": "live"
  },
  {
    "id": "work-kuzuri-kijiji.deliverable-stills.3",
    "route": "/work/kuzuri-kijiji",
    "file": "src/routes/work.$slug.tsx",
    "component": "MediaImage",
    "section": "Deliverable stills",
    "copy": "",
    "currentAsset": "/media/kiji-coverage.webp",
    "poster": null,
    "type": "still",
    "aspect": "1115/1351",
    "presence": "live"
  },
  {
    "id": "work-kuzuri-kijiji.more-work.1",
    "route": "/work/kuzuri-kijiji",
    "file": "src/data/site.ts",
    "component": "site data",
    "section": "More work",
    "copy": "",
    "currentAsset": "/media/jobsite.webp",
    "poster": null,
    "type": "still",
    "aspect": "1800/1257",
    "presence": "live"
  },
  {
    "id": "work-kuzuri-kijiji.more-work.2",
    "route": "/work/kuzuri-kijiji",
    "file": "src/data/site.ts",
    "component": "site data",
    "section": "More work",
    "copy": "",
    "currentAsset": "/media/neighborhood-gold.webp",
    "poster": null,
    "type": "still",
    "aspect": "1800/1200",
    "presence": "live"
  },
  {
    "id": "work-kuzuri-kijiji.more-work.3",
    "route": "/work/kuzuri-kijiji",
    "file": "src/components/field-film.tsx",
    "component": "FieldClip",
    "section": "More work",
    "copy": "",
    "currentAsset": "/media/neighborhood-film.webp",
    "poster": null,
    "type": "still",
    "aspect": "1600/900",
    "presence": "live"
  },
  {
    "id": "work-night-highway.what-this-capture-was-for.1",
    "route": "/work/night-highway",
    "file": "src/data/site.ts",
    "component": "site data",
    "section": "What this capture was for.",
    "copy": "",
    "currentAsset": "/media/featured-night.webp",
    "poster": null,
    "type": "still",
    "aspect": "1600/900",
    "presence": "live"
  },
  {
    "id": "work-night-highway.deliverable-stills.1",
    "route": "/work/night-highway",
    "file": "src/data/site.ts",
    "component": "site data",
    "section": "Deliverable stills",
    "copy": "",
    "currentAsset": "/media/featured-night.webp",
    "poster": null,
    "type": "still",
    "aspect": "1600/900",
    "presence": "live"
  },
  {
    "id": "work-night-highway.more-work.1",
    "route": "/work/night-highway",
    "file": "src/data/site.ts",
    "component": "site data",
    "section": "More work",
    "copy": "",
    "currentAsset": "/media/jobsite.webp",
    "poster": null,
    "type": "still",
    "aspect": "1800/1257",
    "presence": "live"
  },
  {
    "id": "work-night-highway.more-work.2",
    "route": "/work/night-highway",
    "file": "src/data/site.ts",
    "component": "site data",
    "section": "More work",
    "copy": "",
    "currentAsset": "/media/neighborhood-gold.webp",
    "poster": null,
    "type": "still",
    "aspect": "1800/1200",
    "presence": "live"
  },
  {
    "id": "work-night-highway.more-work.3",
    "route": "/work/night-highway",
    "file": "src/components/field-film.tsx",
    "component": "FieldClip",
    "section": "More work",
    "copy": "",
    "currentAsset": "/media/neighborhood-film.webp",
    "poster": null,
    "type": "still",
    "aspect": "1600/900",
    "presence": "live"
  },
  {
    "id": "work-north-munn-bridge.what-this-capture-was-for.1",
    "route": "/work/north-munn-bridge",
    "file": "src/data/site.ts",
    "component": "site data",
    "section": "What this capture was for.",
    "copy": "",
    "currentAsset": "/media/neighborhood-gold.webp",
    "poster": null,
    "type": "still",
    "aspect": "1800/1200",
    "presence": "live"
  },
  {
    "id": "work-north-munn-bridge.field-film.1",
    "route": "/work/north-munn-bridge",
    "file": "src/routes/work.$slug.tsx",
    "component": "MediaImage",
    "section": "Field film",
    "copy": "",
    "currentAsset": "/media/overpass.mp4",
    "poster": "/media/bridge-film-poster.webp",
    "type": "video",
    "aspect": "1920/1080",
    "presence": "live"
  },
  {
    "id": "work-north-munn-bridge.deliverable-stills.1",
    "route": "/work/north-munn-bridge",
    "file": "src/data/site.ts",
    "component": "site data",
    "section": "Deliverable stills",
    "copy": "",
    "currentAsset": "/media/neighborhood-gold.webp",
    "poster": null,
    "type": "still",
    "aspect": "1800/1200",
    "presence": "live"
  },
  {
    "id": "work-north-munn-bridge.deliverable-stills.2",
    "route": "/work/north-munn-bridge",
    "file": "src/data/site.ts",
    "component": "site data",
    "section": "Deliverable stills",
    "copy": "",
    "currentAsset": "/media/night-street.webp",
    "poster": null,
    "type": "still",
    "aspect": "1800/1200",
    "presence": "live"
  },
  {
    "id": "work-north-munn-bridge.deliverable-stills.3",
    "route": "/work/north-munn-bridge",
    "file": "src/data/site.ts",
    "component": "site data",
    "section": "Deliverable stills",
    "copy": "",
    "currentAsset": "/media/night-lot.webp",
    "poster": null,
    "type": "still",
    "aspect": "1800/1200",
    "presence": "live"
  },
  {
    "id": "work-north-munn-bridge.deliverable-stills.4",
    "route": "/work/north-munn-bridge",
    "file": "src/data/site.ts",
    "component": "site data",
    "section": "Deliverable stills",
    "copy": "",
    "currentAsset": "/media/dusk-lot.webp",
    "poster": null,
    "type": "still",
    "aspect": "1600/900",
    "presence": "live"
  },
  {
    "id": "work-north-munn-bridge.deliverable-stills.5",
    "route": "/work/north-munn-bridge",
    "file": "src/data/site.ts",
    "component": "site data",
    "section": "Deliverable stills",
    "copy": "",
    "currentAsset": "/media/park-twilight.webp",
    "poster": null,
    "type": "still",
    "aspect": "1800/1200",
    "presence": "live"
  },
  {
    "id": "work-north-munn-bridge.more-work.1",
    "route": "/work/north-munn-bridge",
    "file": "src/data/site.ts",
    "component": "site data",
    "section": "More work",
    "copy": "",
    "currentAsset": "/media/jobsite.webp",
    "poster": null,
    "type": "still",
    "aspect": "1800/1257",
    "presence": "live"
  },
  {
    "id": "work-north-munn-bridge.more-work.2",
    "route": "/work/north-munn-bridge",
    "file": "src/components/field-film.tsx",
    "component": "FieldClip",
    "section": "More work",
    "copy": "",
    "currentAsset": "/media/neighborhood-film.webp",
    "poster": null,
    "type": "still",
    "aspect": "1600/900",
    "presence": "live"
  },
  {
    "id": "work-north-munn-bridge.more-work.3",
    "route": "/work/north-munn-bridge",
    "file": "src/data/site.ts",
    "component": "site data",
    "section": "More work",
    "copy": "",
    "currentAsset": "/media/work-tower.webp",
    "poster": null,
    "type": "still",
    "aspect": "1600/900",
    "presence": "live"
  },
  {
    "id": "work-solar-rooftop.what-this-capture-was-for.1",
    "route": "/work/solar-rooftop",
    "file": "src/data/site.ts",
    "component": "site data",
    "section": "What this capture was for.",
    "copy": "",
    "currentAsset": "/media/svc-solar.webp",
    "poster": null,
    "type": "still",
    "aspect": "1600/900",
    "presence": "live"
  },
  {
    "id": "work-solar-rooftop.deliverable-stills.1",
    "route": "/work/solar-rooftop",
    "file": "src/data/site.ts",
    "component": "site data",
    "section": "Deliverable stills",
    "copy": "",
    "currentAsset": "/media/svc-solar.webp",
    "poster": null,
    "type": "still",
    "aspect": "1600/900",
    "presence": "live"
  },
  {
    "id": "work-solar-rooftop.more-work.1",
    "route": "/work/solar-rooftop",
    "file": "src/data/site.ts",
    "component": "site data",
    "section": "More work",
    "copy": "",
    "currentAsset": "/media/jobsite.webp",
    "poster": null,
    "type": "still",
    "aspect": "1800/1257",
    "presence": "live"
  },
  {
    "id": "work-solar-rooftop.more-work.2",
    "route": "/work/solar-rooftop",
    "file": "src/data/site.ts",
    "component": "site data",
    "section": "More work",
    "copy": "",
    "currentAsset": "/media/neighborhood-gold.webp",
    "poster": null,
    "type": "still",
    "aspect": "1800/1200",
    "presence": "live"
  },
  {
    "id": "work-solar-rooftop.more-work.3",
    "route": "/work/solar-rooftop",
    "file": "src/components/field-film.tsx",
    "component": "FieldClip",
    "section": "More work",
    "copy": "",
    "currentAsset": "/media/neighborhood-film.webp",
    "poster": null,
    "type": "still",
    "aspect": "1600/900",
    "presence": "live"
  },
  {
    "id": "work-water-tower.what-this-capture-was-for.1",
    "route": "/work/water-tower",
    "file": "src/data/site.ts",
    "component": "site data",
    "section": "What this capture was for.",
    "copy": "",
    "currentAsset": "/media/work-tower.webp",
    "poster": null,
    "type": "still",
    "aspect": "1600/900",
    "presence": "live"
  },
  {
    "id": "work-water-tower.deliverable-stills.1",
    "route": "/work/water-tower",
    "file": "src/data/site.ts",
    "component": "site data",
    "section": "Deliverable stills",
    "copy": "",
    "currentAsset": "/media/work-tower.webp",
    "poster": null,
    "type": "still",
    "aspect": "1600/900",
    "presence": "live"
  },
  {
    "id": "work-water-tower.more-work.1",
    "route": "/work/water-tower",
    "file": "src/data/site.ts",
    "component": "site data",
    "section": "More work",
    "copy": "",
    "currentAsset": "/media/jobsite.webp",
    "poster": null,
    "type": "still",
    "aspect": "1800/1257",
    "presence": "live"
  },
  {
    "id": "work-water-tower.more-work.2",
    "route": "/work/water-tower",
    "file": "src/data/site.ts",
    "component": "site data",
    "section": "More work",
    "copy": "",
    "currentAsset": "/media/neighborhood-gold.webp",
    "poster": null,
    "type": "still",
    "aspect": "1800/1200",
    "presence": "live"
  },
  {
    "id": "work-water-tower.more-work.3",
    "route": "/work/water-tower",
    "file": "src/components/field-film.tsx",
    "component": "FieldClip",
    "section": "More work",
    "copy": "",
    "currentAsset": "/media/neighborhood-film.webp",
    "poster": null,
    "type": "still",
    "aspect": "1600/900",
    "presence": "live"
  },
  {
    "id": "new.home-hero-video",
    "route": "/",
    "file": "",
    "component": "",
    "section": "1. Hero",
    "copy": "",
    "currentAsset": null,
    "poster": null,
    "type": "hero",
    "aspect": null,
    "presence": "planned"
  },
  {
    "id": "new.home-hero-video-alt",
    "route": "/",
    "file": "",
    "component": "",
    "section": "1. Hero",
    "copy": "",
    "currentAsset": null,
    "poster": null,
    "type": "hero",
    "aspect": null,
    "presence": "planned"
  },
  {
    "id": "new.home-hero-poster",
    "route": "/",
    "file": "",
    "component": "",
    "section": "1. Hero",
    "copy": "",
    "currentAsset": null,
    "poster": null,
    "type": "still",
    "aspect": null,
    "presence": "planned"
  },
  {
    "id": "new.home-hero-poster-backup",
    "route": "/",
    "file": "",
    "component": "",
    "section": "1. Hero",
    "copy": "",
    "currentAsset": null,
    "poster": null,
    "type": "still",
    "aspect": null,
    "presence": "planned"
  },
  {
    "id": "new.home-card-crossings-video",
    "route": "/",
    "file": "",
    "component": "",
    "section": "4. Selected work",
    "copy": "",
    "currentAsset": null,
    "poster": null,
    "type": "video",
    "aspect": null,
    "presence": "planned"
  },
  {
    "id": "new.home-card-bridge-poster",
    "route": "/",
    "file": "",
    "component": "",
    "section": "4. Selected work",
    "copy": "",
    "currentAsset": null,
    "poster": null,
    "type": "still",
    "aspect": null,
    "presence": "planned"
  },
  {
    "id": "new.home-card-hainesport-video",
    "route": "/",
    "file": "",
    "component": "",
    "section": "4. Selected work",
    "copy": "",
    "currentAsset": null,
    "poster": null,
    "type": "video",
    "aspect": null,
    "presence": "planned"
  },
  {
    "id": "new.eohl-video",
    "route": "/work/east-orange-hyperlapse",
    "file": "",
    "component": "",
    "section": "Primary media",
    "copy": "",
    "currentAsset": null,
    "poster": null,
    "type": "video",
    "aspect": null,
    "presence": "new-page"
  },
  {
    "id": "new.eohl-poster",
    "route": "/work/east-orange-hyperlapse",
    "file": "",
    "component": "",
    "section": "Primary media",
    "copy": "",
    "currentAsset": null,
    "poster": null,
    "type": "still",
    "aspect": null,
    "presence": "new-page"
  },
  {
    "id": "new.eohl-scrubber",
    "route": "/work/east-orange-hyperlapse",
    "file": "",
    "component": "",
    "section": "Timeline scrubber",
    "copy": "",
    "currentAsset": null,
    "poster": null,
    "type": "scrubber",
    "aspect": null,
    "presence": "new-page"
  },
  {
    "id": "new.eohl-gallery",
    "route": "/work/east-orange-hyperlapse",
    "file": "",
    "component": "",
    "section": "Component gallery",
    "copy": "",
    "currentAsset": null,
    "poster": null,
    "type": "gallery",
    "aspect": null,
    "presence": "new-page"
  },
  {
    "id": "new.eohl-lightbox",
    "route": "/work/east-orange-hyperlapse",
    "file": "",
    "component": "",
    "section": "Component gallery",
    "copy": "",
    "currentAsset": null,
    "poster": null,
    "type": "gallery",
    "aspect": null,
    "presence": "new-page"
  },
  {
    "id": "new.eohl-process-overlay",
    "route": "/work/east-orange-hyperlapse",
    "file": "",
    "component": "",
    "section": "Process step",
    "copy": "",
    "currentAsset": null,
    "poster": null,
    "type": "still",
    "aspect": null,
    "presence": "new-page"
  },
  {
    "id": "new.nm-scrubber",
    "route": "/work/north-munn-i280",
    "file": "",
    "component": "",
    "section": "Primary media",
    "copy": "",
    "currentAsset": null,
    "poster": null,
    "type": "scrubber",
    "aspect": null,
    "presence": "new-page"
  },
  {
    "id": "new.nm-gallery",
    "route": "/work/north-munn-i280",
    "file": "",
    "component": "",
    "section": "Component gallery",
    "copy": "",
    "currentAsset": null,
    "poster": null,
    "type": "gallery",
    "aspect": null,
    "presence": "new-page"
  },
  {
    "id": "new.nm-video",
    "route": "/work/north-munn-i280",
    "file": "",
    "component": "",
    "section": "Video",
    "copy": "",
    "currentAsset": null,
    "poster": null,
    "type": "video",
    "aspect": null,
    "presence": "new-page"
  },
  {
    "id": "new.nm-corridor-ortho",
    "route": "/work/north-munn-i280",
    "file": "",
    "component": "",
    "section": "Mapping",
    "copy": "",
    "currentAsset": null,
    "poster": null,
    "type": "still",
    "aspect": null,
    "presence": "new-page"
  },
  {
    "id": "new.kz-ortho",
    "route": "/work/kuzuri-kijiji",
    "file": "",
    "component": "",
    "section": "Primary media",
    "copy": "",
    "currentAsset": null,
    "poster": null,
    "type": "still",
    "aspect": null,
    "presence": "planned"
  },
  {
    "id": "new.kz-elevation",
    "route": "/work/kuzuri-kijiji",
    "file": "",
    "component": "",
    "section": "Deliverables",
    "copy": "",
    "currentAsset": null,
    "poster": null,
    "type": "still",
    "aspect": null,
    "presence": "planned"
  },
  {
    "id": "new.kz-coverage",
    "route": "/work/kuzuri-kijiji",
    "file": "",
    "component": "",
    "section": "Deliverables",
    "copy": "",
    "currentAsset": null,
    "poster": null,
    "type": "still",
    "aspect": null,
    "presence": "planned"
  },
  {
    "id": "new.kz-gallery",
    "route": "/work/kuzuri-kijiji",
    "file": "",
    "component": "",
    "section": "Component gallery",
    "copy": "",
    "currentAsset": null,
    "poster": null,
    "type": "gallery",
    "aspect": null,
    "presence": "planned"
  },
  {
    "id": "new.kz-3d",
    "route": "/work/kuzuri-kijiji",
    "file": "",
    "component": "",
    "section": "3D / tour",
    "copy": "",
    "currentAsset": null,
    "poster": null,
    "type": "still",
    "aspect": null,
    "presence": "planned"
  },
  {
    "id": "new.mapping-ortho-current",
    "route": "/capabilities/mapping",
    "file": "",
    "component": "",
    "section": "Hero and layers",
    "copy": "",
    "currentAsset": null,
    "poster": null,
    "type": "still",
    "aspect": null,
    "presence": "planned"
  },
  {
    "id": "new.residential-gallery",
    "route": "/work/residential-mapping-01",
    "file": "",
    "component": "",
    "section": "Primary media",
    "copy": "",
    "currentAsset": null,
    "poster": null,
    "type": "gallery",
    "aspect": null,
    "presence": "new-page"
  },
  {
    "id": "new.lincoln-scrubber",
    "route": "/work/orange-construction-progress",
    "file": "",
    "component": "",
    "section": "Primary media",
    "copy": "",
    "currentAsset": null,
    "poster": null,
    "type": "scrubber",
    "aspect": null,
    "presence": "new-page"
  },
  {
    "id": "new.telecom-video",
    "route": "/work/telecom-towers",
    "file": "",
    "component": "",
    "section": "Primary media",
    "copy": "",
    "currentAsset": null,
    "poster": null,
    "type": "video",
    "aspect": null,
    "presence": "new-page"
  },
  {
    "id": "new.re-film",
    "route": "/work/real-estate",
    "file": "",
    "component": "",
    "section": "Primary media",
    "copy": "",
    "currentAsset": null,
    "poster": null,
    "type": "video",
    "aspect": null,
    "presence": "new-page"
  },
  {
    "id": "new.re-clips",
    "route": "/work/real-estate",
    "file": "",
    "component": "",
    "section": "Secondary",
    "copy": "",
    "currentAsset": null,
    "poster": null,
    "type": "video",
    "aspect": null,
    "presence": "new-page"
  },
  {
    "id": "new.re-matterport",
    "route": "/work/real-estate",
    "file": "",
    "component": "",
    "section": "Tour",
    "copy": "",
    "currentAsset": null,
    "poster": null,
    "type": "still",
    "aspect": null,
    "presence": "new-page"
  },
  {
    "id": "new.cap-roof-solar",
    "route": "/capabilities",
    "file": "",
    "component": "",
    "section": "Roof + Solar Visual Documentation",
    "copy": "",
    "currentAsset": null,
    "poster": null,
    "type": "still",
    "aspect": null,
    "presence": "planned"
  },
  {
    "id": "new.cap-construction",
    "route": "/capabilities",
    "file": "",
    "component": "",
    "section": "Construction Progress",
    "copy": "",
    "currentAsset": null,
    "poster": null,
    "type": "still",
    "aspect": null,
    "presence": "planned"
  },
  {
    "id": "new.about-banner",
    "route": "/about",
    "file": "",
    "component": "",
    "section": "Banner",
    "copy": "",
    "currentAsset": null,
    "poster": null,
    "type": "still",
    "aspect": null,
    "presence": "planned"
  },
  {
    "id": "new.cap-construction-loop",
    "route": "/",
    "file": "",
    "component": "",
    "section": "Construction card loop",
    "copy": "",
    "currentAsset": null,
    "poster": null,
    "type": "still",
    "aspect": null,
    "presence": "planned"
  },
  {
    "id": "home.property-damage-documentation.1",
    "route": "/",
    "file": "",
    "component": "",
    "section": "Property Damage Documentation",
    "copy": "",
    "currentAsset": null,
    "poster": null,
    "type": "still",
    "aspect": null,
    "presence": "planned"
  }
];

export const assignments: Assignment[] = [
  {
    "slotId": "home.hero.1",
    "status": "swap-candidate",
    "refKind": null,
    "refId": null,
    "sourceFilename": null,
    "plannedR2Key": null,
    "plannedR2Keys": [],
    "provisionalPath": null,
    "alt": "City blocks, trees and buildings under a blue daytime sky",
    "note": ""
  },
  {
    "slotId": "home.two-jobs-two-kinds-of-motion.2",
    "status": "swap-candidate",
    "refKind": null,
    "refId": null,
    "sourceFilename": null,
    "plannedR2Key": null,
    "plannedR2Keys": [],
    "provisionalPath": null,
    "alt": "TODO: alt text pending review",
    "note": ""
  },
  {
    "slotId": "home.two-jobs-two-kinds-of-motion.3",
    "status": "keep-current",
    "refKind": null,
    "refId": null,
    "sourceFilename": null,
    "plannedR2Key": null,
    "plannedR2Keys": [],
    "provisionalPath": null,
    "alt": "The Crossings apartment roofs, courtyard and parking under daylight",
    "note": ""
  },
  {
    "slotId": "home.authorize.1",
    "status": "keep-current",
    "refKind": null,
    "refId": null,
    "sourceFilename": null,
    "plannedR2Key": null,
    "plannedR2Keys": [],
    "provisionalPath": null,
    "alt": "FAA grid around Newark Liberty with cell ceilings labeled in feet above ground level",
    "note": ""
  },
  {
    "slotId": "home.hainesport-residential-listi.1",
    "status": "swap-candidate",
    "refKind": null,
    "refId": null,
    "sourceFilename": null,
    "plannedR2Key": null,
    "plannedR2Keys": [],
    "provisionalPath": null,
    "alt": "Hainesport house, swimming pool, lawn and neighboring properties from above",
    "note": ""
  },
  {
    "slotId": "home.hainesport-residential-listi.2",
    "status": "keep-current",
    "refKind": null,
    "refId": null,
    "sourceFilename": null,
    "plannedR2Key": null,
    "plannedR2Keys": [],
    "provisionalPath": null,
    "alt": "TODO: alt text pending review",
    "note": ""
  },
  {
    "slotId": "home.hainesport-residential-listi.3",
    "status": "keep-current",
    "refKind": null,
    "refId": null,
    "sourceFilename": null,
    "plannedR2Key": null,
    "plannedR2Keys": [],
    "provisionalPath": null,
    "alt": "TODO: alt text pending review",
    "note": ""
  },
  {
    "slotId": "home.hainesport-residential-listi.4",
    "status": "keep-current",
    "refKind": null,
    "refId": null,
    "sourceFilename": null,
    "plannedR2Key": null,
    "plannedR2Keys": [],
    "provisionalPath": null,
    "alt": "TODO: alt text pending review",
    "note": ""
  },
  {
    "slotId": "home.kuzuri-kijiji-layer-by-layer.1",
    "status": "keep-current",
    "refKind": null,
    "refId": null,
    "sourceFilename": null,
    "plannedR2Key": null,
    "plannedR2Keys": [],
    "provisionalPath": null,
    "alt": "Orthomosaic of Kuzuri Kijiji showing townhouses, parking and access roads",
    "note": ""
  },
  {
    "slotId": "home.i-280-overhead-brick-church-.1",
    "status": "swap-candidate",
    "refKind": null,
    "refId": null,
    "sourceFilename": null,
    "plannedR2Key": null,
    "plannedR2Keys": [],
    "provisionalPath": null,
    "alt": "TODO: alt text pending review",
    "note": ""
  },
  {
    "slotId": "home.i-280-overhead-brick-church-.2",
    "status": "keep-current",
    "refKind": null,
    "refId": null,
    "sourceFilename": null,
    "plannedR2Key": null,
    "plannedR2Keys": [],
    "provisionalPath": null,
    "alt": "Apartment rooftops and two landscaped courtyards viewed straight down",
    "note": ""
  },
  {
    "slotId": "home.i-280-overhead-brick-church-.3",
    "status": "keep-current",
    "refKind": null,
    "refId": null,
    "sourceFilename": null,
    "plannedR2Key": null,
    "plannedR2Keys": [],
    "provisionalPath": null,
    "alt": "Apartment buildings, parking garage and access streets at The Crossings",
    "note": ""
  },
  {
    "slotId": "home.i-280-overhead-brick-church-.4",
    "status": "keep-current",
    "refKind": null,
    "refId": null,
    "sourceFilename": null,
    "plannedR2Key": null,
    "plannedR2Keys": [],
    "provisionalPath": null,
    "alt": "Aerial view of The Crossings with apartment blocks and parking deck",
    "note": ""
  },
  {
    "slotId": "home.listing-stills-and-film.1",
    "status": "keep-current",
    "refKind": null,
    "refId": null,
    "sourceFilename": null,
    "plannedR2Key": null,
    "plannedR2Keys": [],
    "provisionalPath": null,
    "alt": "TODO: alt text pending review",
    "note": ""
  },
  {
    "slotId": "home.construction-tracking.1",
    "status": "keep-current",
    "refKind": null,
    "refId": null,
    "sourceFilename": null,
    "plannedR2Key": null,
    "plannedR2Keys": [],
    "provisionalPath": null,
    "alt": "TODO: alt text pending review",
    "note": ""
  },
  {
    "slotId": "home.3d-site-models-and-maps.1",
    "status": "keep-current",
    "refKind": null,
    "refId": null,
    "sourceFilename": null,
    "plannedR2Key": null,
    "plannedR2Keys": [],
    "provisionalPath": null,
    "alt": "TODO: alt text pending review",
    "note": ""
  },
  {
    "slotId": "home.inspection-packets.1",
    "status": "keep-current",
    "refKind": null,
    "refId": null,
    "sourceFilename": null,
    "plannedR2Key": null,
    "plannedR2Keys": [],
    "provisionalPath": null,
    "alt": "TODO: alt text pending review",
    "note": ""
  },
  {
    "slotId": "home.real-estate-aerial-media.1",
    "status": "keep-current",
    "refKind": null,
    "refId": null,
    "sourceFilename": null,
    "plannedR2Key": null,
    "plannedR2Keys": [],
    "provisionalPath": null,
    "alt": "Hainesport house, swimming pool, lawn and neighboring properties from above",
    "note": ""
  },
  {
    "slotId": "home.construction-progress.1",
    "status": "keep-current",
    "refKind": null,
    "refId": null,
    "sourceFilename": null,
    "plannedR2Key": null,
    "plannedR2Keys": [],
    "provisionalPath": null,
    "alt": "TODO: alt text pending review",
    "note": ""
  },
  {
    "slotId": "home.aerial-inspections.1",
    "status": "keep-current",
    "refKind": null,
    "refId": null,
    "sourceFilename": null,
    "plannedR2Key": null,
    "plannedR2Keys": [],
    "provisionalPath": null,
    "alt": "Green Borough of Milltown water tower above a tree canopy",
    "note": ""
  },
  {
    "slotId": "home.roof-solar-visual-documentat.1",
    "status": "keep-current",
    "refKind": null,
    "refId": null,
    "sourceFilename": null,
    "plannedR2Key": null,
    "plannedR2Keys": [],
    "provisionalPath": null,
    "alt": "Solar panels and rooftop equipment on a white commercial roof",
    "note": ""
  },
  {
    "slotId": "home.mapping-3d-site-models.1",
    "status": "keep-current",
    "refKind": null,
    "refId": null,
    "sourceFilename": null,
    "plannedR2Key": null,
    "plannedR2Keys": [],
    "provisionalPath": null,
    "alt": "Orthomosaic of Kuzuri Kijiji showing townhouses, parking and access roads",
    "note": ""
  },
  {
    "slotId": "home.start-with-the-site-and-the-.1",
    "status": "keep-current",
    "refKind": null,
    "refId": null,
    "sourceFilename": null,
    "plannedR2Key": null,
    "plannedR2Keys": [],
    "provisionalPath": null,
    "alt": "City blocks, trees and buildings under a blue daytime sky",
    "note": ""
  },
  {
    "slotId": "work.hainesport-residential-listi.1",
    "status": "keep-current",
    "refKind": null,
    "refId": null,
    "sourceFilename": null,
    "plannedR2Key": null,
    "plannedR2Keys": [],
    "provisionalPath": null,
    "alt": "Hainesport house, swimming pool, lawn and neighboring properties from above",
    "note": ""
  },
  {
    "slotId": "work.north-munn-avenue-bridge-ove.1",
    "status": "keep-current",
    "refKind": null,
    "refId": null,
    "sourceFilename": null,
    "plannedR2Key": null,
    "plannedR2Keys": [],
    "provisionalPath": null,
    "alt": "TODO: alt text pending review",
    "note": ""
  },
  {
    "slotId": "work.the-crossings-at-brick-churc.1",
    "status": "keep-current",
    "refKind": null,
    "refId": null,
    "sourceFilename": null,
    "plannedR2Key": null,
    "plannedR2Keys": [],
    "provisionalPath": null,
    "alt": "The Crossings apartment roofs, courtyard and parking under daylight",
    "note": ""
  },
  {
    "slotId": "work.milltown-water-tower.1",
    "status": "keep-current",
    "refKind": null,
    "refId": null,
    "sourceFilename": null,
    "plannedR2Key": null,
    "plannedR2Keys": [],
    "provisionalPath": null,
    "alt": "Green Borough of Milltown water tower above a tree canopy",
    "note": ""
  },
  {
    "slotId": "work.commercial-solar-rooftop.1",
    "status": "keep-current",
    "refKind": null,
    "refId": null,
    "sourceFilename": null,
    "plannedR2Key": null,
    "plannedR2Keys": [],
    "provisionalPath": null,
    "alt": "Solar panels and rooftop equipment on a white commercial roof",
    "note": ""
  },
  {
    "slotId": "work.kuzuri-kijiji-east-orange.1",
    "status": "keep-current",
    "refKind": null,
    "refId": null,
    "sourceFilename": null,
    "plannedR2Key": null,
    "plannedR2Keys": [],
    "provisionalPath": null,
    "alt": "Orthomosaic of Kuzuri Kijiji showing townhouses, parking and access roads",
    "note": ""
  },
  {
    "slotId": "work.city-and-infrastructure-cont.1",
    "status": "keep-current",
    "refKind": null,
    "refId": null,
    "sourceFilename": null,
    "plannedR2Key": null,
    "plannedR2Keys": [],
    "provisionalPath": null,
    "alt": "City blocks, trees and buildings under a blue daytime sky",
    "note": ""
  },
  {
    "slotId": "work.highway-light-trails.1",
    "status": "keep-current",
    "refKind": null,
    "refId": null,
    "sourceFilename": null,
    "plannedR2Key": null,
    "plannedR2Keys": [],
    "provisionalPath": null,
    "alt": "Nighttime highway with vehicle light trails, buildings and illuminated roads",
    "note": ""
  },
  {
    "slotId": "work.office-and-parking-context.1",
    "status": "keep-current",
    "refKind": null,
    "refId": null,
    "sourceFilename": null,
    "plannedR2Key": null,
    "plannedR2Keys": [],
    "provisionalPath": null,
    "alt": "Office towers above a multilevel parking structure",
    "note": ""
  },
  {
    "slotId": "work.church-and-grounds.1",
    "status": "keep-current",
    "refKind": null,
    "refId": null,
    "sourceFilename": null,
    "plannedR2Key": null,
    "plannedR2Keys": [],
    "provisionalPath": null,
    "alt": "Church, tower, lawn, paths and nearby buildings from above",
    "note": ""
  },
  {
    "slotId": "about.aerial-work-with-a-purpose-b.1",
    "status": "swap-candidate",
    "refKind": null,
    "refId": null,
    "sourceFilename": null,
    "plannedR2Key": null,
    "plannedR2Keys": [],
    "provisionalPath": null,
    "alt": "Wide city panorama with highway ramps under a blue evening sky",
    "note": ""
  },
  {
    "slotId": "capabilities.real-estate-aerial-media.1",
    "status": "keep-current",
    "refKind": null,
    "refId": null,
    "sourceFilename": null,
    "plannedR2Key": null,
    "plannedR2Keys": [],
    "provisionalPath": null,
    "alt": "Hainesport house, swimming pool, lawn and neighboring properties from above",
    "note": ""
  },
  {
    "slotId": "capabilities.construction-progress.1",
    "status": "swap-candidate",
    "refKind": null,
    "refId": null,
    "sourceFilename": null,
    "plannedR2Key": null,
    "plannedR2Keys": [],
    "provisionalPath": null,
    "alt": "TODO: alt text pending review",
    "note": ""
  },
  {
    "slotId": "capabilities.aerial-inspections.1",
    "status": "keep-current",
    "refKind": null,
    "refId": null,
    "sourceFilename": null,
    "plannedR2Key": null,
    "plannedR2Keys": [],
    "provisionalPath": null,
    "alt": "Green Borough of Milltown water tower above a tree canopy",
    "note": ""
  },
  {
    "slotId": "capabilities.roof-solar-visual-documentat.1",
    "status": "swap-candidate",
    "refKind": null,
    "refId": null,
    "sourceFilename": null,
    "plannedR2Key": null,
    "plannedR2Keys": [],
    "provisionalPath": null,
    "alt": "Solar panels and rooftop equipment on a white commercial roof",
    "note": ""
  },
  {
    "slotId": "capabilities.mapping-3d-site-models.1",
    "status": "keep-current",
    "refKind": null,
    "refId": null,
    "sourceFilename": null,
    "plannedR2Key": null,
    "plannedR2Keys": [],
    "provisionalPath": null,
    "alt": "Orthomosaic of Kuzuri Kijiji showing townhouses, parking and access roads",
    "note": ""
  },
  {
    "slotId": "capabilities-mapping.useful-visual-context-with-c.1",
    "status": "swap-candidate",
    "refKind": null,
    "refId": null,
    "sourceFilename": null,
    "plannedR2Key": null,
    "plannedR2Keys": [],
    "provisionalPath": null,
    "alt": "Orthomosaic of Kuzuri Kijiji showing townhouses, parking and access roads",
    "note": ""
  },
  {
    "slotId": "capabilities-mapping.nadir-lawnmower.1",
    "status": "swap-candidate",
    "refKind": null,
    "refId": null,
    "sourceFilename": null,
    "plannedR2Key": null,
    "plannedR2Keys": [],
    "provisionalPath": null,
    "alt": "Orthomosaic of Kuzuri Kijiji showing townhouses, parking and access roads",
    "note": ""
  },
  {
    "slotId": "capabilities-mapping.coverage-across-the-site.1",
    "status": "swap-candidate",
    "refKind": null,
    "refId": null,
    "sourceFilename": null,
    "plannedR2Key": null,
    "plannedR2Keys": [],
    "provisionalPath": null,
    "alt": "Kuzuri Kijiji coverage visualization with capture locations overlaid",
    "note": ""
  },
  {
    "slotId": "capabilities-mapping.kuzuri-kijiji-east-orange.1",
    "status": "swap-candidate",
    "refKind": null,
    "refId": null,
    "sourceFilename": null,
    "plannedR2Key": null,
    "plannedR2Keys": [],
    "provisionalPath": null,
    "alt": "TODO: alt text pending review",
    "note": ""
  },
  {
    "slotId": "capabilities-mapping.other-paths.1",
    "status": "keep-current",
    "refKind": null,
    "refId": null,
    "sourceFilename": null,
    "plannedR2Key": null,
    "plannedR2Keys": [],
    "provisionalPath": null,
    "alt": "TODO: alt text pending review",
    "note": ""
  },
  {
    "slotId": "capabilities-mapping.other-paths.2",
    "status": "keep-current",
    "refKind": null,
    "refId": null,
    "sourceFilename": null,
    "plannedR2Key": null,
    "plannedR2Keys": [],
    "provisionalPath": null,
    "alt": "TODO: alt text pending review",
    "note": ""
  },
  {
    "slotId": "capabilities-mapping.other-paths.3",
    "status": "keep-current",
    "refKind": null,
    "refId": null,
    "sourceFilename": null,
    "plannedR2Key": null,
    "plannedR2Keys": [],
    "provisionalPath": null,
    "alt": "TODO: alt text pending review",
    "note": ""
  },
  {
    "slotId": "trust.authorize.1",
    "status": "keep-current",
    "refKind": null,
    "refId": null,
    "sourceFilename": null,
    "plannedR2Key": null,
    "plannedR2Keys": [],
    "provisionalPath": null,
    "alt": "FAA grid around Newark Liberty with cell ceilings labeled in feet above ground level",
    "note": ""
  },
  {
    "slotId": "trust.what-we-review-before-commit.1",
    "status": "keep-current",
    "refKind": null,
    "refId": null,
    "sourceFilename": null,
    "plannedR2Key": null,
    "plannedR2Keys": [],
    "provisionalPath": null,
    "alt": "Nighttime highway with vehicle light trails, buildings and illuminated roads",
    "note": ""
  },
  {
    "slotId": "work-bancroft-listing.what-this-capture-was-for.1",
    "status": "keep-current",
    "refKind": null,
    "refId": null,
    "sourceFilename": null,
    "plannedR2Key": null,
    "plannedR2Keys": [],
    "provisionalPath": null,
    "alt": "Hainesport house, swimming pool, lawn and neighboring properties from above",
    "note": ""
  },
  {
    "slotId": "work-bancroft-listing.deliverable-stills.1",
    "status": "keep-current",
    "refKind": null,
    "refId": null,
    "sourceFilename": null,
    "plannedR2Key": null,
    "plannedR2Keys": [],
    "provisionalPath": null,
    "alt": "Hainesport house, swimming pool, lawn and neighboring properties from above",
    "note": ""
  },
  {
    "slotId": "work-bancroft-listing.deliverable-stills.2",
    "status": "keep-current",
    "refKind": null,
    "refId": null,
    "sourceFilename": null,
    "plannedR2Key": null,
    "plannedR2Keys": [],
    "provisionalPath": null,
    "alt": "Front of a two-story Hainesport house with driveway, lawn and bare trees",
    "note": ""
  },
  {
    "slotId": "work-bancroft-listing.deliverable-stills.3",
    "status": "keep-current",
    "refKind": null,
    "refId": null,
    "sourceFilename": null,
    "plannedR2Key": null,
    "plannedR2Keys": [],
    "provisionalPath": null,
    "alt": "Oblique view of a two-story house, shingle roof, lawn and surrounding trees",
    "note": ""
  },
  {
    "slotId": "work-bancroft-listing.more-work.1",
    "status": "keep-current",
    "refKind": null,
    "refId": null,
    "sourceFilename": null,
    "plannedR2Key": null,
    "plannedR2Keys": [],
    "provisionalPath": null,
    "alt": "TODO: alt text pending review",
    "note": ""
  },
  {
    "slotId": "work-bancroft-listing.more-work.2",
    "status": "keep-current",
    "refKind": null,
    "refId": null,
    "sourceFilename": null,
    "plannedR2Key": null,
    "plannedR2Keys": [],
    "provisionalPath": null,
    "alt": "TODO: alt text pending review",
    "note": ""
  },
  {
    "slotId": "work-bancroft-listing.more-work.3",
    "status": "keep-current",
    "refKind": null,
    "refId": null,
    "sourceFilename": null,
    "plannedR2Key": null,
    "plannedR2Keys": [],
    "provisionalPath": null,
    "alt": "TODO: alt text pending review",
    "note": ""
  },
  {
    "slotId": "work-brick-church-village.what-this-capture-was-for.1",
    "status": "keep-current",
    "refKind": null,
    "refId": null,
    "sourceFilename": null,
    "plannedR2Key": null,
    "plannedR2Keys": [],
    "provisionalPath": null,
    "alt": "The Crossings apartment roofs, courtyard and parking under daylight",
    "note": ""
  },
  {
    "slotId": "work-brick-church-village.field-film.1",
    "status": "keep-current",
    "refKind": null,
    "refId": null,
    "sourceFilename": null,
    "plannedR2Key": null,
    "plannedR2Keys": [],
    "provisionalPath": null,
    "alt": "The Crossings apartment roofs, courtyard and parking under daylight",
    "note": ""
  },
  {
    "slotId": "work-brick-church-village.deliverable-stills.1",
    "status": "keep-current",
    "refKind": null,
    "refId": null,
    "sourceFilename": null,
    "plannedR2Key": null,
    "plannedR2Keys": [],
    "provisionalPath": null,
    "alt": "The Crossings apartment roofs, courtyard and parking under daylight",
    "note": ""
  },
  {
    "slotId": "work-brick-church-village.deliverable-stills.2",
    "status": "keep-current",
    "refKind": null,
    "refId": null,
    "sourceFilename": null,
    "plannedR2Key": null,
    "plannedR2Keys": [],
    "provisionalPath": null,
    "alt": "Apartment buildings, parking garage and access streets at The Crossings",
    "note": ""
  },
  {
    "slotId": "work-brick-church-village.deliverable-stills.3",
    "status": "keep-current",
    "refKind": null,
    "refId": null,
    "sourceFilename": null,
    "plannedR2Key": null,
    "plannedR2Keys": [],
    "provisionalPath": null,
    "alt": "Aerial view of The Crossings with apartment blocks and parking deck",
    "note": ""
  },
  {
    "slotId": "work-brick-church-village.deliverable-stills.4",
    "status": "keep-current",
    "refKind": null,
    "refId": null,
    "sourceFilename": null,
    "plannedR2Key": null,
    "plannedR2Keys": [],
    "provisionalPath": null,
    "alt": "Apartment rooftops and two landscaped courtyards viewed straight down",
    "note": ""
  },
  {
    "slotId": "work-brick-church-village.more-work.1",
    "status": "keep-current",
    "refKind": null,
    "refId": null,
    "sourceFilename": null,
    "plannedR2Key": null,
    "plannedR2Keys": [],
    "provisionalPath": null,
    "alt": "TODO: alt text pending review",
    "note": ""
  },
  {
    "slotId": "work-brick-church-village.more-work.2",
    "status": "keep-current",
    "refKind": null,
    "refId": null,
    "sourceFilename": null,
    "plannedR2Key": null,
    "plannedR2Keys": [],
    "provisionalPath": null,
    "alt": "TODO: alt text pending review",
    "note": ""
  },
  {
    "slotId": "work-brick-church-village.more-work.3",
    "status": "keep-current",
    "refKind": null,
    "refId": null,
    "sourceFilename": null,
    "plannedR2Key": null,
    "plannedR2Keys": [],
    "provisionalPath": null,
    "alt": "TODO: alt text pending review",
    "note": ""
  },
  {
    "slotId": "work-city-context.what-this-capture-was-for.1",
    "status": "keep-current",
    "refKind": null,
    "refId": null,
    "sourceFilename": null,
    "plannedR2Key": null,
    "plannedR2Keys": [],
    "provisionalPath": null,
    "alt": "City blocks, trees and buildings under a blue daytime sky",
    "note": ""
  },
  {
    "slotId": "work-city-context.deliverable-stills.1",
    "status": "keep-current",
    "refKind": null,
    "refId": null,
    "sourceFilename": null,
    "plannedR2Key": null,
    "plannedR2Keys": [],
    "provisionalPath": null,
    "alt": "City blocks, trees and buildings under a blue daytime sky",
    "note": ""
  },
  {
    "slotId": "work-city-context.deliverable-stills.2",
    "status": "keep-current",
    "refKind": null,
    "refId": null,
    "sourceFilename": null,
    "plannedR2Key": null,
    "plannedR2Keys": [],
    "provisionalPath": null,
    "alt": "Wide city panorama with highway ramps under a blue evening sky",
    "note": ""
  },
  {
    "slotId": "work-city-context.deliverable-stills.3",
    "status": "keep-current",
    "refKind": null,
    "refId": null,
    "sourceFilename": null,
    "plannedR2Key": null,
    "plannedR2Keys": [],
    "provisionalPath": null,
    "alt": "Large highway interchange, curved ramps, road traffic and surrounding development",
    "note": ""
  },
  {
    "slotId": "work-city-context.more-work.1",
    "status": "keep-current",
    "refKind": null,
    "refId": null,
    "sourceFilename": null,
    "plannedR2Key": null,
    "plannedR2Keys": [],
    "provisionalPath": null,
    "alt": "TODO: alt text pending review",
    "note": ""
  },
  {
    "slotId": "work-city-context.more-work.2",
    "status": "keep-current",
    "refKind": null,
    "refId": null,
    "sourceFilename": null,
    "plannedR2Key": null,
    "plannedR2Keys": [],
    "provisionalPath": null,
    "alt": "TODO: alt text pending review",
    "note": ""
  },
  {
    "slotId": "work-city-context.more-work.3",
    "status": "keep-current",
    "refKind": null,
    "refId": null,
    "sourceFilename": null,
    "plannedR2Key": null,
    "plannedR2Keys": [],
    "provisionalPath": null,
    "alt": "TODO: alt text pending review",
    "note": ""
  },
  {
    "slotId": "work-civic-campus.what-this-capture-was-for.1",
    "status": "keep-current",
    "refKind": null,
    "refId": null,
    "sourceFilename": null,
    "plannedR2Key": null,
    "plannedR2Keys": [],
    "provisionalPath": null,
    "alt": "Church, tower, lawn, paths and nearby buildings from above",
    "note": ""
  },
  {
    "slotId": "work-civic-campus.deliverable-stills.1",
    "status": "keep-current",
    "refKind": null,
    "refId": null,
    "sourceFilename": null,
    "plannedR2Key": null,
    "plannedR2Keys": [],
    "provisionalPath": null,
    "alt": "Church, tower, lawn, paths and nearby buildings from above",
    "note": ""
  },
  {
    "slotId": "work-civic-campus.more-work.1",
    "status": "keep-current",
    "refKind": null,
    "refId": null,
    "sourceFilename": null,
    "plannedR2Key": null,
    "plannedR2Keys": [],
    "provisionalPath": null,
    "alt": "TODO: alt text pending review",
    "note": ""
  },
  {
    "slotId": "work-civic-campus.more-work.2",
    "status": "keep-current",
    "refKind": null,
    "refId": null,
    "sourceFilename": null,
    "plannedR2Key": null,
    "plannedR2Keys": [],
    "provisionalPath": null,
    "alt": "TODO: alt text pending review",
    "note": ""
  },
  {
    "slotId": "work-civic-campus.more-work.3",
    "status": "keep-current",
    "refKind": null,
    "refId": null,
    "sourceFilename": null,
    "plannedR2Key": null,
    "plannedR2Keys": [],
    "provisionalPath": null,
    "alt": "TODO: alt text pending review",
    "note": ""
  },
  {
    "slotId": "work-commercial-plaza.what-this-capture-was-for.1",
    "status": "keep-current",
    "refKind": null,
    "refId": null,
    "sourceFilename": null,
    "plannedR2Key": null,
    "plannedR2Keys": [],
    "provisionalPath": null,
    "alt": "Office towers above a multilevel parking structure",
    "note": ""
  },
  {
    "slotId": "work-commercial-plaza.deliverable-stills.1",
    "status": "keep-current",
    "refKind": null,
    "refId": null,
    "sourceFilename": null,
    "plannedR2Key": null,
    "plannedR2Keys": [],
    "provisionalPath": null,
    "alt": "Office towers above a multilevel parking structure",
    "note": ""
  },
  {
    "slotId": "work-commercial-plaza.more-work.1",
    "status": "keep-current",
    "refKind": null,
    "refId": null,
    "sourceFilename": null,
    "plannedR2Key": null,
    "plannedR2Keys": [],
    "provisionalPath": null,
    "alt": "TODO: alt text pending review",
    "note": ""
  },
  {
    "slotId": "work-commercial-plaza.more-work.2",
    "status": "keep-current",
    "refKind": null,
    "refId": null,
    "sourceFilename": null,
    "plannedR2Key": null,
    "plannedR2Keys": [],
    "provisionalPath": null,
    "alt": "TODO: alt text pending review",
    "note": ""
  },
  {
    "slotId": "work-commercial-plaza.more-work.3",
    "status": "keep-current",
    "refKind": null,
    "refId": null,
    "sourceFilename": null,
    "plannedR2Key": null,
    "plannedR2Keys": [],
    "provisionalPath": null,
    "alt": "TODO: alt text pending review",
    "note": ""
  },
  {
    "slotId": "work-kuzuri-kijiji.what-this-capture-was-for.1",
    "status": "swap-candidate",
    "refKind": null,
    "refId": null,
    "sourceFilename": null,
    "plannedR2Key": null,
    "plannedR2Keys": [],
    "provisionalPath": null,
    "alt": "Orthomosaic of Kuzuri Kijiji showing townhouses, parking and access roads",
    "note": ""
  },
  {
    "slotId": "work-kuzuri-kijiji.nadir-lawnmower.1",
    "status": "swap-candidate",
    "refKind": null,
    "refId": null,
    "sourceFilename": null,
    "plannedR2Key": null,
    "plannedR2Keys": [],
    "provisionalPath": null,
    "alt": "Orthomosaic of Kuzuri Kijiji showing townhouses, parking and access roads",
    "note": ""
  },
  {
    "slotId": "work-kuzuri-kijiji.one-capture-separate-deliver.1",
    "status": "swap-candidate",
    "refKind": null,
    "refId": null,
    "sourceFilename": null,
    "plannedR2Key": null,
    "plannedR2Keys": [],
    "provisionalPath": null,
    "alt": "Orthomosaic of Kuzuri Kijiji showing townhouses, parking and access roads",
    "note": ""
  },
  {
    "slotId": "work-kuzuri-kijiji.coverage-across-the-captured.1",
    "status": "swap-candidate",
    "refKind": null,
    "refId": null,
    "sourceFilename": null,
    "plannedR2Key": null,
    "plannedR2Keys": [],
    "provisionalPath": null,
    "alt": "Kuzuri Kijiji coverage visualization with capture locations overlaid",
    "note": ""
  },
  {
    "slotId": "work-kuzuri-kijiji.deliverable-stills.1",
    "status": "swap-candidate",
    "refKind": null,
    "refId": null,
    "sourceFilename": null,
    "plannedR2Key": null,
    "plannedR2Keys": [],
    "provisionalPath": null,
    "alt": "Orthomosaic of Kuzuri Kijiji showing townhouses, parking and access roads",
    "note": ""
  },
  {
    "slotId": "work-kuzuri-kijiji.deliverable-stills.2",
    "status": "swap-candidate",
    "refKind": null,
    "refId": null,
    "sourceFilename": null,
    "plannedR2Key": null,
    "plannedR2Keys": [],
    "provisionalPath": null,
    "alt": "Color-coded elevation visualization of the Kuzuri Kijiji site",
    "note": ""
  },
  {
    "slotId": "work-kuzuri-kijiji.deliverable-stills.3",
    "status": "swap-candidate",
    "refKind": null,
    "refId": null,
    "sourceFilename": null,
    "plannedR2Key": null,
    "plannedR2Keys": [],
    "provisionalPath": null,
    "alt": "Kuzuri Kijiji coverage visualization with capture locations overlaid",
    "note": ""
  },
  {
    "slotId": "work-kuzuri-kijiji.more-work.1",
    "status": "keep-current",
    "refKind": null,
    "refId": null,
    "sourceFilename": null,
    "plannedR2Key": null,
    "plannedR2Keys": [],
    "provisionalPath": null,
    "alt": "TODO: alt text pending review",
    "note": ""
  },
  {
    "slotId": "work-kuzuri-kijiji.more-work.2",
    "status": "keep-current",
    "refKind": null,
    "refId": null,
    "sourceFilename": null,
    "plannedR2Key": null,
    "plannedR2Keys": [],
    "provisionalPath": null,
    "alt": "TODO: alt text pending review",
    "note": ""
  },
  {
    "slotId": "work-kuzuri-kijiji.more-work.3",
    "status": "keep-current",
    "refKind": null,
    "refId": null,
    "sourceFilename": null,
    "plannedR2Key": null,
    "plannedR2Keys": [],
    "provisionalPath": null,
    "alt": "TODO: alt text pending review",
    "note": ""
  },
  {
    "slotId": "work-night-highway.what-this-capture-was-for.1",
    "status": "keep-current",
    "refKind": null,
    "refId": null,
    "sourceFilename": null,
    "plannedR2Key": null,
    "plannedR2Keys": [],
    "provisionalPath": null,
    "alt": "Nighttime highway with vehicle light trails, buildings and illuminated roads",
    "note": ""
  },
  {
    "slotId": "work-night-highway.deliverable-stills.1",
    "status": "keep-current",
    "refKind": null,
    "refId": null,
    "sourceFilename": null,
    "plannedR2Key": null,
    "plannedR2Keys": [],
    "provisionalPath": null,
    "alt": "Nighttime highway with vehicle light trails, buildings and illuminated roads",
    "note": ""
  },
  {
    "slotId": "work-night-highway.more-work.1",
    "status": "keep-current",
    "refKind": null,
    "refId": null,
    "sourceFilename": null,
    "plannedR2Key": null,
    "plannedR2Keys": [],
    "provisionalPath": null,
    "alt": "TODO: alt text pending review",
    "note": ""
  },
  {
    "slotId": "work-night-highway.more-work.2",
    "status": "keep-current",
    "refKind": null,
    "refId": null,
    "sourceFilename": null,
    "plannedR2Key": null,
    "plannedR2Keys": [],
    "provisionalPath": null,
    "alt": "TODO: alt text pending review",
    "note": ""
  },
  {
    "slotId": "work-night-highway.more-work.3",
    "status": "keep-current",
    "refKind": null,
    "refId": null,
    "sourceFilename": null,
    "plannedR2Key": null,
    "plannedR2Keys": [],
    "provisionalPath": null,
    "alt": "TODO: alt text pending review",
    "note": ""
  },
  {
    "slotId": "work-north-munn-bridge.what-this-capture-was-for.1",
    "status": "keep-current",
    "refKind": null,
    "refId": null,
    "sourceFilename": null,
    "plannedR2Key": null,
    "plannedR2Keys": [],
    "provisionalPath": null,
    "alt": "TODO: alt text pending review",
    "note": ""
  },
  {
    "slotId": "work-north-munn-bridge.field-film.1",
    "status": "keep-current",
    "refKind": null,
    "refId": null,
    "sourceFilename": null,
    "plannedR2Key": null,
    "plannedR2Keys": [],
    "provisionalPath": null,
    "alt": "TODO: alt text pending review",
    "note": ""
  },
  {
    "slotId": "work-north-munn-bridge.deliverable-stills.1",
    "status": "keep-current",
    "refKind": null,
    "refId": null,
    "sourceFilename": null,
    "plannedR2Key": null,
    "plannedR2Keys": [],
    "provisionalPath": null,
    "alt": "TODO: alt text pending review",
    "note": ""
  },
  {
    "slotId": "work-north-munn-bridge.deliverable-stills.2",
    "status": "keep-current",
    "refKind": null,
    "refId": null,
    "sourceFilename": null,
    "plannedR2Key": null,
    "plannedR2Keys": [],
    "provisionalPath": null,
    "alt": "TODO: alt text pending review",
    "note": ""
  },
  {
    "slotId": "work-north-munn-bridge.deliverable-stills.3",
    "status": "keep-current",
    "refKind": null,
    "refId": null,
    "sourceFilename": null,
    "plannedR2Key": null,
    "plannedR2Keys": [],
    "provisionalPath": null,
    "alt": "TODO: alt text pending review",
    "note": ""
  },
  {
    "slotId": "work-north-munn-bridge.deliverable-stills.4",
    "status": "keep-current",
    "refKind": null,
    "refId": null,
    "sourceFilename": null,
    "plannedR2Key": null,
    "plannedR2Keys": [],
    "provisionalPath": null,
    "alt": "TODO: alt text pending review",
    "note": ""
  },
  {
    "slotId": "work-north-munn-bridge.deliverable-stills.5",
    "status": "keep-current",
    "refKind": null,
    "refId": null,
    "sourceFilename": null,
    "plannedR2Key": null,
    "plannedR2Keys": [],
    "provisionalPath": null,
    "alt": "Daylight top-down view of road lanes, railway tracks and a work zone",
    "note": ""
  },
  {
    "slotId": "work-north-munn-bridge.more-work.1",
    "status": "keep-current",
    "refKind": null,
    "refId": null,
    "sourceFilename": null,
    "plannedR2Key": null,
    "plannedR2Keys": [],
    "provisionalPath": null,
    "alt": "TODO: alt text pending review",
    "note": ""
  },
  {
    "slotId": "work-north-munn-bridge.more-work.2",
    "status": "keep-current",
    "refKind": null,
    "refId": null,
    "sourceFilename": null,
    "plannedR2Key": null,
    "plannedR2Keys": [],
    "provisionalPath": null,
    "alt": "TODO: alt text pending review",
    "note": ""
  },
  {
    "slotId": "work-north-munn-bridge.more-work.3",
    "status": "keep-current",
    "refKind": null,
    "refId": null,
    "sourceFilename": null,
    "plannedR2Key": null,
    "plannedR2Keys": [],
    "provisionalPath": null,
    "alt": "TODO: alt text pending review",
    "note": ""
  },
  {
    "slotId": "work-solar-rooftop.what-this-capture-was-for.1",
    "status": "keep-current",
    "refKind": null,
    "refId": null,
    "sourceFilename": null,
    "plannedR2Key": null,
    "plannedR2Keys": [],
    "provisionalPath": null,
    "alt": "Solar panels and rooftop equipment on a white commercial roof",
    "note": ""
  },
  {
    "slotId": "work-solar-rooftop.deliverable-stills.1",
    "status": "keep-current",
    "refKind": null,
    "refId": null,
    "sourceFilename": null,
    "plannedR2Key": null,
    "plannedR2Keys": [],
    "provisionalPath": null,
    "alt": "Solar panels and rooftop equipment on a white commercial roof",
    "note": ""
  },
  {
    "slotId": "work-solar-rooftop.more-work.1",
    "status": "keep-current",
    "refKind": null,
    "refId": null,
    "sourceFilename": null,
    "plannedR2Key": null,
    "plannedR2Keys": [],
    "provisionalPath": null,
    "alt": "TODO: alt text pending review",
    "note": ""
  },
  {
    "slotId": "work-solar-rooftop.more-work.2",
    "status": "keep-current",
    "refKind": null,
    "refId": null,
    "sourceFilename": null,
    "plannedR2Key": null,
    "plannedR2Keys": [],
    "provisionalPath": null,
    "alt": "TODO: alt text pending review",
    "note": ""
  },
  {
    "slotId": "work-solar-rooftop.more-work.3",
    "status": "keep-current",
    "refKind": null,
    "refId": null,
    "sourceFilename": null,
    "plannedR2Key": null,
    "plannedR2Keys": [],
    "provisionalPath": null,
    "alt": "TODO: alt text pending review",
    "note": ""
  },
  {
    "slotId": "work-water-tower.what-this-capture-was-for.1",
    "status": "keep-current",
    "refKind": null,
    "refId": null,
    "sourceFilename": null,
    "plannedR2Key": null,
    "plannedR2Keys": [],
    "provisionalPath": null,
    "alt": "Green Borough of Milltown water tower above a tree canopy",
    "note": ""
  },
  {
    "slotId": "work-water-tower.deliverable-stills.1",
    "status": "keep-current",
    "refKind": null,
    "refId": null,
    "sourceFilename": null,
    "plannedR2Key": null,
    "plannedR2Keys": [],
    "provisionalPath": null,
    "alt": "Green Borough of Milltown water tower above a tree canopy",
    "note": ""
  },
  {
    "slotId": "work-water-tower.more-work.1",
    "status": "keep-current",
    "refKind": null,
    "refId": null,
    "sourceFilename": null,
    "plannedR2Key": null,
    "plannedR2Keys": [],
    "provisionalPath": null,
    "alt": "TODO: alt text pending review",
    "note": ""
  },
  {
    "slotId": "work-water-tower.more-work.2",
    "status": "keep-current",
    "refKind": null,
    "refId": null,
    "sourceFilename": null,
    "plannedR2Key": null,
    "plannedR2Keys": [],
    "provisionalPath": null,
    "alt": "TODO: alt text pending review",
    "note": ""
  },
  {
    "slotId": "work-water-tower.more-work.3",
    "status": "keep-current",
    "refKind": null,
    "refId": null,
    "sourceFilename": null,
    "plannedR2Key": null,
    "plannedR2Keys": [],
    "provisionalPath": null,
    "alt": "TODO: alt text pending review",
    "note": ""
  },
  {
    "slotId": "new.home-hero-video",
    "status": "unassigned",
    "refKind": null,
    "refId": null,
    "sourceFilename": null,
    "plannedR2Key": null,
    "plannedR2Keys": [],
    "provisionalPath": null,
    "alt": "TODO: alt text pending review",
    "note": ""
  },
  {
    "slotId": "new.home-hero-video-alt",
    "status": "unassigned",
    "refKind": null,
    "refId": null,
    "sourceFilename": null,
    "plannedR2Key": null,
    "plannedR2Keys": [],
    "provisionalPath": null,
    "alt": "TODO: alt text pending review",
    "note": ""
  },
  {
    "slotId": "new.home-hero-poster",
    "status": "unassigned",
    "refKind": null,
    "refId": null,
    "sourceFilename": null,
    "plannedR2Key": null,
    "plannedR2Keys": [],
    "provisionalPath": null,
    "alt": "TODO: alt text pending review",
    "note": ""
  },
  {
    "slotId": "new.home-hero-poster-backup",
    "status": "unassigned",
    "refKind": null,
    "refId": null,
    "sourceFilename": null,
    "plannedR2Key": null,
    "plannedR2Keys": [],
    "provisionalPath": null,
    "alt": "TODO: alt text pending review",
    "note": ""
  },
  {
    "slotId": "new.home-card-crossings-video",
    "status": "unassigned",
    "refKind": null,
    "refId": null,
    "sourceFilename": null,
    "plannedR2Key": null,
    "plannedR2Keys": [],
    "provisionalPath": null,
    "alt": "TODO: alt text pending review",
    "note": ""
  },
  {
    "slotId": "new.home-card-bridge-poster",
    "status": "unassigned",
    "refKind": null,
    "refId": null,
    "sourceFilename": null,
    "plannedR2Key": null,
    "plannedR2Keys": [],
    "provisionalPath": null,
    "alt": "TODO: alt text pending review",
    "note": ""
  },
  {
    "slotId": "new.home-card-hainesport-video",
    "status": "unassigned",
    "refKind": null,
    "refId": null,
    "sourceFilename": null,
    "plannedR2Key": null,
    "plannedR2Keys": [],
    "provisionalPath": null,
    "alt": "TODO: alt text pending review",
    "note": ""
  },
  {
    "slotId": "new.eohl-video",
    "status": "unassigned",
    "refKind": null,
    "refId": null,
    "sourceFilename": null,
    "plannedR2Key": null,
    "plannedR2Keys": [],
    "provisionalPath": null,
    "alt": "TODO: alt text pending review",
    "note": ""
  },
  {
    "slotId": "new.eohl-poster",
    "status": "unassigned",
    "refKind": null,
    "refId": null,
    "sourceFilename": null,
    "plannedR2Key": null,
    "plannedR2Keys": [],
    "provisionalPath": null,
    "alt": "TODO: alt text pending review",
    "note": ""
  },
  {
    "slotId": "new.eohl-scrubber",
    "status": "unassigned",
    "refKind": null,
    "refId": null,
    "sourceFilename": null,
    "plannedR2Key": null,
    "plannedR2Keys": [],
    "provisionalPath": null,
    "alt": "TODO: alt text pending review",
    "note": ""
  },
  {
    "slotId": "new.eohl-gallery",
    "status": "unassigned",
    "refKind": null,
    "refId": null,
    "sourceFilename": null,
    "plannedR2Key": null,
    "plannedR2Keys": [],
    "provisionalPath": null,
    "alt": "TODO: alt text pending review",
    "note": ""
  },
  {
    "slotId": "new.eohl-lightbox",
    "status": "unassigned",
    "refKind": null,
    "refId": null,
    "sourceFilename": null,
    "plannedR2Key": null,
    "plannedR2Keys": [],
    "provisionalPath": null,
    "alt": "TODO: alt text pending review",
    "note": ""
  },
  {
    "slotId": "new.eohl-process-overlay",
    "status": "unassigned",
    "refKind": null,
    "refId": null,
    "sourceFilename": null,
    "plannedR2Key": null,
    "plannedR2Keys": [],
    "provisionalPath": null,
    "alt": "TODO: alt text pending review",
    "note": ""
  },
  {
    "slotId": "new.nm-scrubber",
    "status": "unassigned",
    "refKind": null,
    "refId": null,
    "sourceFilename": null,
    "plannedR2Key": null,
    "plannedR2Keys": [],
    "provisionalPath": null,
    "alt": "TODO: alt text pending review",
    "note": ""
  },
  {
    "slotId": "new.nm-gallery",
    "status": "unassigned",
    "refKind": null,
    "refId": null,
    "sourceFilename": null,
    "plannedR2Key": null,
    "plannedR2Keys": [],
    "provisionalPath": null,
    "alt": "TODO: alt text pending review",
    "note": ""
  },
  {
    "slotId": "new.nm-video",
    "status": "unassigned",
    "refKind": null,
    "refId": null,
    "sourceFilename": null,
    "plannedR2Key": null,
    "plannedR2Keys": [],
    "provisionalPath": null,
    "alt": "TODO: alt text pending review",
    "note": ""
  },
  {
    "slotId": "new.nm-corridor-ortho",
    "status": "unassigned",
    "refKind": null,
    "refId": null,
    "sourceFilename": null,
    "plannedR2Key": null,
    "plannedR2Keys": [],
    "provisionalPath": null,
    "alt": "TODO: alt text pending review",
    "note": ""
  },
  {
    "slotId": "new.kz-ortho",
    "status": "unassigned",
    "refKind": null,
    "refId": null,
    "sourceFilename": null,
    "plannedR2Key": null,
    "plannedR2Keys": [],
    "provisionalPath": null,
    "alt": "TODO: alt text pending review",
    "note": ""
  },
  {
    "slotId": "new.kz-elevation",
    "status": "unassigned",
    "refKind": null,
    "refId": null,
    "sourceFilename": null,
    "plannedR2Key": null,
    "plannedR2Keys": [],
    "provisionalPath": null,
    "alt": "TODO: alt text pending review",
    "note": ""
  },
  {
    "slotId": "new.kz-coverage",
    "status": "unassigned",
    "refKind": null,
    "refId": null,
    "sourceFilename": null,
    "plannedR2Key": null,
    "plannedR2Keys": [],
    "provisionalPath": null,
    "alt": "TODO: alt text pending review",
    "note": ""
  },
  {
    "slotId": "new.kz-gallery",
    "status": "unassigned",
    "refKind": null,
    "refId": null,
    "sourceFilename": null,
    "plannedR2Key": null,
    "plannedR2Keys": [],
    "provisionalPath": null,
    "alt": "TODO: alt text pending review",
    "note": ""
  },
  {
    "slotId": "new.kz-3d",
    "status": "unassigned",
    "refKind": null,
    "refId": null,
    "sourceFilename": null,
    "plannedR2Key": null,
    "plannedR2Keys": [],
    "provisionalPath": null,
    "alt": "TODO: alt text pending review",
    "note": ""
  },
  {
    "slotId": "new.mapping-ortho-current",
    "status": "unassigned",
    "refKind": null,
    "refId": null,
    "sourceFilename": null,
    "plannedR2Key": null,
    "plannedR2Keys": [],
    "provisionalPath": null,
    "alt": "TODO: alt text pending review",
    "note": ""
  },
  {
    "slotId": "new.residential-gallery",
    "status": "unassigned",
    "refKind": null,
    "refId": null,
    "sourceFilename": null,
    "plannedR2Key": null,
    "plannedR2Keys": [],
    "provisionalPath": null,
    "alt": "TODO: alt text pending review",
    "note": ""
  },
  {
    "slotId": "new.lincoln-scrubber",
    "status": "unassigned",
    "refKind": null,
    "refId": null,
    "sourceFilename": null,
    "plannedR2Key": null,
    "plannedR2Keys": [],
    "provisionalPath": null,
    "alt": "TODO: alt text pending review",
    "note": ""
  },
  {
    "slotId": "new.telecom-video",
    "status": "unassigned",
    "refKind": null,
    "refId": null,
    "sourceFilename": null,
    "plannedR2Key": null,
    "plannedR2Keys": [],
    "provisionalPath": null,
    "alt": "TODO: alt text pending review",
    "note": ""
  },
  {
    "slotId": "new.re-film",
    "status": "unassigned",
    "refKind": null,
    "refId": null,
    "sourceFilename": null,
    "plannedR2Key": null,
    "plannedR2Keys": [],
    "provisionalPath": null,
    "alt": "TODO: alt text pending review",
    "note": ""
  },
  {
    "slotId": "new.re-clips",
    "status": "unassigned",
    "refKind": null,
    "refId": null,
    "sourceFilename": null,
    "plannedR2Key": null,
    "plannedR2Keys": [],
    "provisionalPath": null,
    "alt": "TODO: alt text pending review",
    "note": ""
  },
  {
    "slotId": "new.re-matterport",
    "status": "unassigned",
    "refKind": null,
    "refId": null,
    "sourceFilename": null,
    "plannedR2Key": null,
    "plannedR2Keys": [],
    "provisionalPath": null,
    "alt": "TODO: alt text pending review",
    "note": ""
  },
  {
    "slotId": "new.cap-roof-solar",
    "status": "unassigned",
    "refKind": null,
    "refId": null,
    "sourceFilename": null,
    "plannedR2Key": null,
    "plannedR2Keys": [],
    "provisionalPath": null,
    "alt": "TODO: alt text pending review",
    "note": ""
  },
  {
    "slotId": "new.cap-construction",
    "status": "unassigned",
    "refKind": null,
    "refId": null,
    "sourceFilename": null,
    "plannedR2Key": null,
    "plannedR2Keys": [],
    "provisionalPath": null,
    "alt": "TODO: alt text pending review",
    "note": ""
  },
  {
    "slotId": "new.about-banner",
    "status": "unassigned",
    "refKind": null,
    "refId": null,
    "sourceFilename": null,
    "plannedR2Key": null,
    "plannedR2Keys": [],
    "provisionalPath": null,
    "alt": "TODO: alt text pending review",
    "note": ""
  },
  {
    "slotId": "new.cap-construction-loop",
    "status": "unassigned",
    "refKind": null,
    "refId": null,
    "sourceFilename": null,
    "plannedR2Key": null,
    "plannedR2Keys": [],
    "provisionalPath": null,
    "alt": "TODO: alt text pending review",
    "note": ""
  },
  {
    "slotId": "home.property-damage-documentation.1",
    "status": "new-media",
    "refKind": null,
    "refId": null,
    "sourceFilename": null,
    "plannedR2Key": null,
    "plannedR2Keys": [],
    "provisionalPath": null,
    "alt": "TODO: alt text pending review",
    "note": ""
  }
];

export const localMedia: Record<string, LocalPlacement> = {
  "home.hero.1": {
    "kind": "hero",
    "src": "/media/hero/hero-v4.1-loop-16x9.mp4",
    "poster": "/media/hero/hero-v4.1-poster-16x9.webp",
    "width": 1920,
    "height": 1080,
    "variants": []
  },
  "home.two-jobs-two-kinds-of-motion.2": {
    "kind": "still",
    "src": "/media/bridge-film-poster.webp",
    "poster": null,
    "width": null,
    "height": null,
    "variants": []
  },
  "home.two-jobs-two-kinds-of-motion.3": {
    "kind": "still",
    "src": "/media/neighborhood-film.webp",
    "poster": null,
    "width": 1600,
    "height": 900,
    "variants": [
      {
        "src": "/media/responsive/bam-7caf94ab6a612004-400.webp",
        "width": 400,
        "height": 225
      },
      {
        "src": "/media/responsive/bam-7caf94ab6a612004-800.webp",
        "width": 800,
        "height": 450
      },
      {
        "src": "/media/responsive/bam-7caf94ab6a612004-1200.webp",
        "width": 1200,
        "height": 675
      }
    ]
  },
  "home.authorize.1": {
    "kind": "still",
    "src": "/media/laanc-ewr-map.svg",
    "poster": null,
    "width": null,
    "height": null,
    "variants": []
  },
  "home.hainesport-residential-listi.1": {
    "kind": "still",
    "src": "/media/jobsite.webp",
    "poster": null,
    "width": 1800,
    "height": 1257,
    "variants": [
      {
        "src": "/media/responsive/bam-5a22d066e92cd5be-400.webp",
        "width": 400,
        "height": 279
      },
      {
        "src": "/media/responsive/bam-5a22d066e92cd5be-800.webp",
        "width": 800,
        "height": 559
      },
      {
        "src": "/media/responsive/bam-5a22d066e92cd5be-1200.webp",
        "width": 1200,
        "height": 838
      },
      {
        "src": "/media/responsive/bam-5a22d066e92cd5be-1800.webp",
        "width": 1800,
        "height": 1257
      }
    ]
  },
  "home.hainesport-residential-listi.2": {
    "kind": "still",
    "src": "/media/jobsite.webp",
    "poster": null,
    "width": 1800,
    "height": 1257,
    "variants": [
      {
        "src": "/media/responsive/bam-5a22d066e92cd5be-400.webp",
        "width": 400,
        "height": 279
      },
      {
        "src": "/media/responsive/bam-5a22d066e92cd5be-800.webp",
        "width": 800,
        "height": 559
      },
      {
        "src": "/media/responsive/bam-5a22d066e92cd5be-1200.webp",
        "width": 1200,
        "height": 838
      },
      {
        "src": "/media/responsive/bam-5a22d066e92cd5be-1800.webp",
        "width": 1800,
        "height": 1257
      }
    ]
  },
  "home.hainesport-residential-listi.3": {
    "kind": "still",
    "src": "/media/hainesport-curb.webp",
    "poster": null,
    "width": 1600,
    "height": 918,
    "variants": [
      {
        "src": "/media/responsive/bam-175de012cb710326-400.webp",
        "width": 400,
        "height": 230
      },
      {
        "src": "/media/responsive/bam-175de012cb710326-800.webp",
        "width": 800,
        "height": 459
      },
      {
        "src": "/media/responsive/bam-175de012cb710326-1200.webp",
        "width": 1200,
        "height": 688
      }
    ]
  },
  "home.hainesport-residential-listi.4": {
    "kind": "still",
    "src": "/media/work-residential.webp",
    "poster": null,
    "width": 1600,
    "height": 900,
    "variants": [
      {
        "src": "/media/responsive/bam-a2ebc099d9de9f4f-400.webp",
        "width": 400,
        "height": 225
      },
      {
        "src": "/media/responsive/bam-a2ebc099d9de9f4f-800.webp",
        "width": 800,
        "height": 450
      },
      {
        "src": "/media/responsive/bam-a2ebc099d9de9f4f-1200.webp",
        "width": 1200,
        "height": 675
      }
    ]
  },
  "home.kuzuri-kijiji-layer-by-layer.1": {
    "kind": "still",
    "src": "/media/kiji-ortho.webp",
    "poster": null,
    "width": 1086,
    "height": 1304,
    "variants": [
      {
        "src": "/media/responsive/bam-47a220b9e5be79ac-400.webp",
        "width": 400,
        "height": 480
      },
      {
        "src": "/media/responsive/bam-47a220b9e5be79ac-800.webp",
        "width": 800,
        "height": 961
      }
    ]
  },
  "home.i-280-overhead-brick-church-.1": {
    "kind": "still",
    "src": "/media/bridge-film-poster.webp",
    "poster": null,
    "width": null,
    "height": null,
    "variants": []
  },
  "home.i-280-overhead-brick-church-.2": {
    "kind": "still",
    "src": "/media/overpass-oblique.webp",
    "poster": null,
    "width": 2560,
    "height": 1440,
    "variants": [
      {
        "src": "/media/responsive/bam-4d3b5949e9f21a64-400.webp",
        "width": 400,
        "height": 225
      },
      {
        "src": "/media/responsive/bam-4d3b5949e9f21a64-800.webp",
        "width": 800,
        "height": 450
      },
      {
        "src": "/media/responsive/bam-4d3b5949e9f21a64-1200.webp",
        "width": 1200,
        "height": 675
      },
      {
        "src": "/media/responsive/bam-4d3b5949e9f21a64-1800.webp",
        "width": 1800,
        "height": 1012
      }
    ]
  },
  "home.i-280-overhead-brick-church-.3": {
    "kind": "still",
    "src": "/media/brick-church-village.webp",
    "poster": null,
    "width": 1600,
    "height": 1200,
    "variants": [
      {
        "src": "/media/responsive/bam-7be44d036f4dd35d-400.webp",
        "width": 400,
        "height": 300
      },
      {
        "src": "/media/responsive/bam-7be44d036f4dd35d-800.webp",
        "width": 800,
        "height": 600
      },
      {
        "src": "/media/responsive/bam-7be44d036f4dd35d-1200.webp",
        "width": 1200,
        "height": 900
      }
    ]
  },
  "home.i-280-overhead-brick-church-.4": {
    "kind": "still",
    "src": "/media/brick-church-apartments.webp",
    "poster": null,
    "width": 1600,
    "height": 1200,
    "variants": [
      {
        "src": "/media/responsive/bam-875abe10f9e84037-400.webp",
        "width": 400,
        "height": 300
      },
      {
        "src": "/media/responsive/bam-875abe10f9e84037-800.webp",
        "width": 800,
        "height": 600
      },
      {
        "src": "/media/responsive/bam-875abe10f9e84037-1200.webp",
        "width": 1200,
        "height": 900
      }
    ]
  },
  "home.listing-stills-and-film.1": {
    "kind": "video",
    "src": "/media/jobsite.webp",
    "poster": null,
    "width": 1800,
    "height": 1257,
    "variants": [
      {
        "src": "/media/responsive/bam-5a22d066e92cd5be-400.webp",
        "width": 400,
        "height": 279
      },
      {
        "src": "/media/responsive/bam-5a22d066e92cd5be-800.webp",
        "width": 800,
        "height": 559
      },
      {
        "src": "/media/responsive/bam-5a22d066e92cd5be-1200.webp",
        "width": 1200,
        "height": 838
      },
      {
        "src": "/media/responsive/bam-5a22d066e92cd5be-1800.webp",
        "width": 1800,
        "height": 1257
      }
    ]
  },
  "home.construction-tracking.1": {
    "kind": "still",
    "src": "/media/neighborhood-gold.webp",
    "poster": null,
    "width": 1800,
    "height": 1200,
    "variants": [
      {
        "src": "/media/responsive/bam-c86a54d78ac7542d-400.webp",
        "width": 400,
        "height": 267
      },
      {
        "src": "/media/responsive/bam-c86a54d78ac7542d-800.webp",
        "width": 800,
        "height": 533
      },
      {
        "src": "/media/responsive/bam-c86a54d78ac7542d-1200.webp",
        "width": 1200,
        "height": 800
      },
      {
        "src": "/media/responsive/bam-c86a54d78ac7542d-1800.webp",
        "width": 1800,
        "height": 1200
      }
    ]
  },
  "home.3d-site-models-and-maps.1": {
    "kind": "still",
    "src": "/media/kiji-coverage.webp",
    "poster": null,
    "width": 1115,
    "height": 1351,
    "variants": [
      {
        "src": "/media/responsive/bam-d9eea7e3777e02f2-400.webp",
        "width": 400,
        "height": 485
      },
      {
        "src": "/media/responsive/bam-d9eea7e3777e02f2-800.webp",
        "width": 800,
        "height": 969
      }
    ]
  },
  "home.inspection-packets.1": {
    "kind": "still",
    "src": "/media/work-tower.webp",
    "poster": null,
    "width": 1600,
    "height": 900,
    "variants": [
      {
        "src": "/media/responsive/bam-b5be954c2e493676-400.webp",
        "width": 400,
        "height": 225
      },
      {
        "src": "/media/responsive/bam-b5be954c2e493676-800.webp",
        "width": 800,
        "height": 450
      },
      {
        "src": "/media/responsive/bam-b5be954c2e493676-1200.webp",
        "width": 1200,
        "height": 675
      }
    ]
  },
  "home.real-estate-aerial-media.1": {
    "kind": "still",
    "src": "/media/jobsite.webp",
    "poster": null,
    "width": 1800,
    "height": 1257,
    "variants": [
      {
        "src": "/media/responsive/bam-5a22d066e92cd5be-400.webp",
        "width": 400,
        "height": 279
      },
      {
        "src": "/media/responsive/bam-5a22d066e92cd5be-800.webp",
        "width": 800,
        "height": 559
      },
      {
        "src": "/media/responsive/bam-5a22d066e92cd5be-1200.webp",
        "width": 1200,
        "height": 838
      },
      {
        "src": "/media/responsive/bam-5a22d066e92cd5be-1800.webp",
        "width": 1800,
        "height": 1257
      }
    ]
  },
  "home.construction-progress.1": {
    "kind": "still",
    "src": "/media/neighborhood-gold.webp",
    "poster": null,
    "width": 1800,
    "height": 1200,
    "variants": [
      {
        "src": "/media/responsive/bam-c86a54d78ac7542d-400.webp",
        "width": 400,
        "height": 267
      },
      {
        "src": "/media/responsive/bam-c86a54d78ac7542d-800.webp",
        "width": 800,
        "height": 533
      },
      {
        "src": "/media/responsive/bam-c86a54d78ac7542d-1200.webp",
        "width": 1200,
        "height": 800
      },
      {
        "src": "/media/responsive/bam-c86a54d78ac7542d-1800.webp",
        "width": 1800,
        "height": 1200
      }
    ]
  },
  "home.aerial-inspections.1": {
    "kind": "still",
    "src": "/media/work-tower.webp",
    "poster": null,
    "width": 1600,
    "height": 900,
    "variants": [
      {
        "src": "/media/responsive/bam-b5be954c2e493676-400.webp",
        "width": 400,
        "height": 225
      },
      {
        "src": "/media/responsive/bam-b5be954c2e493676-800.webp",
        "width": 800,
        "height": 450
      },
      {
        "src": "/media/responsive/bam-b5be954c2e493676-1200.webp",
        "width": 1200,
        "height": 675
      }
    ]
  },
  "home.roof-solar-visual-documentat.1": {
    "kind": "still",
    "src": "/media/svc-solar.webp",
    "poster": null,
    "width": 1600,
    "height": 900,
    "variants": [
      {
        "src": "/media/responsive/bam-0779bcea72080181-400.webp",
        "width": 400,
        "height": 225
      },
      {
        "src": "/media/responsive/bam-0779bcea72080181-800.webp",
        "width": 800,
        "height": 450
      },
      {
        "src": "/media/responsive/bam-0779bcea72080181-1200.webp",
        "width": 1200,
        "height": 675
      }
    ]
  },
  "home.mapping-3d-site-models.1": {
    "kind": "still",
    "src": "/media/kiji-ortho.webp",
    "poster": null,
    "width": 1086,
    "height": 1304,
    "variants": [
      {
        "src": "/media/responsive/bam-47a220b9e5be79ac-400.webp",
        "width": 400,
        "height": 480
      },
      {
        "src": "/media/responsive/bam-47a220b9e5be79ac-800.webp",
        "width": 800,
        "height": 961
      }
    ]
  },
  "home.start-with-the-site-and-the-.1": {
    "kind": "still",
    "src": "/media/city-dusk.webp",
    "poster": null,
    "width": 1800,
    "height": 1200,
    "variants": [
      {
        "src": "/media/responsive/bam-aee408d852a637e8-400.webp",
        "width": 400,
        "height": 267
      },
      {
        "src": "/media/responsive/bam-aee408d852a637e8-800.webp",
        "width": 800,
        "height": 533
      },
      {
        "src": "/media/responsive/bam-aee408d852a637e8-1200.webp",
        "width": 1200,
        "height": 800
      },
      {
        "src": "/media/responsive/bam-aee408d852a637e8-1800.webp",
        "width": 1800,
        "height": 1200
      }
    ]
  },
  "work.hainesport-residential-listi.1": {
    "kind": "still",
    "src": "/media/jobsite.webp",
    "poster": null,
    "width": 1800,
    "height": 1257,
    "variants": [
      {
        "src": "/media/responsive/bam-5a22d066e92cd5be-400.webp",
        "width": 400,
        "height": 279
      },
      {
        "src": "/media/responsive/bam-5a22d066e92cd5be-800.webp",
        "width": 800,
        "height": 559
      },
      {
        "src": "/media/responsive/bam-5a22d066e92cd5be-1200.webp",
        "width": 1200,
        "height": 838
      },
      {
        "src": "/media/responsive/bam-5a22d066e92cd5be-1800.webp",
        "width": 1800,
        "height": 1257
      }
    ]
  },
  "work.north-munn-avenue-bridge-ove.1": {
    "kind": "still",
    "src": "/media/neighborhood-gold.webp",
    "poster": null,
    "width": 1800,
    "height": 1200,
    "variants": [
      {
        "src": "/media/responsive/bam-c86a54d78ac7542d-400.webp",
        "width": 400,
        "height": 267
      },
      {
        "src": "/media/responsive/bam-c86a54d78ac7542d-800.webp",
        "width": 800,
        "height": 533
      },
      {
        "src": "/media/responsive/bam-c86a54d78ac7542d-1200.webp",
        "width": 1200,
        "height": 800
      },
      {
        "src": "/media/responsive/bam-c86a54d78ac7542d-1800.webp",
        "width": 1800,
        "height": 1200
      }
    ]
  },
  "work.the-crossings-at-brick-churc.1": {
    "kind": "still",
    "src": "/media/neighborhood-film.webp",
    "poster": null,
    "width": 1600,
    "height": 900,
    "variants": [
      {
        "src": "/media/responsive/bam-7caf94ab6a612004-400.webp",
        "width": 400,
        "height": 225
      },
      {
        "src": "/media/responsive/bam-7caf94ab6a612004-800.webp",
        "width": 800,
        "height": 450
      },
      {
        "src": "/media/responsive/bam-7caf94ab6a612004-1200.webp",
        "width": 1200,
        "height": 675
      }
    ]
  },
  "work.milltown-water-tower.1": {
    "kind": "still",
    "src": "/media/work-tower.webp",
    "poster": null,
    "width": 1600,
    "height": 900,
    "variants": [
      {
        "src": "/media/responsive/bam-b5be954c2e493676-400.webp",
        "width": 400,
        "height": 225
      },
      {
        "src": "/media/responsive/bam-b5be954c2e493676-800.webp",
        "width": 800,
        "height": 450
      },
      {
        "src": "/media/responsive/bam-b5be954c2e493676-1200.webp",
        "width": 1200,
        "height": 675
      }
    ]
  },
  "work.commercial-solar-rooftop.1": {
    "kind": "still",
    "src": "/media/svc-solar.webp",
    "poster": null,
    "width": 1600,
    "height": 900,
    "variants": [
      {
        "src": "/media/responsive/bam-0779bcea72080181-400.webp",
        "width": 400,
        "height": 225
      },
      {
        "src": "/media/responsive/bam-0779bcea72080181-800.webp",
        "width": 800,
        "height": 450
      },
      {
        "src": "/media/responsive/bam-0779bcea72080181-1200.webp",
        "width": 1200,
        "height": 675
      }
    ]
  },
  "work.kuzuri-kijiji-east-orange.1": {
    "kind": "still",
    "src": "/media/kiji-ortho.webp",
    "poster": null,
    "width": 1086,
    "height": 1304,
    "variants": [
      {
        "src": "/media/responsive/bam-47a220b9e5be79ac-400.webp",
        "width": 400,
        "height": 480
      },
      {
        "src": "/media/responsive/bam-47a220b9e5be79ac-800.webp",
        "width": 800,
        "height": 961
      }
    ]
  },
  "work.city-and-infrastructure-cont.1": {
    "kind": "still",
    "src": "/media/city-dusk.webp",
    "poster": null,
    "width": 1800,
    "height": 1200,
    "variants": [
      {
        "src": "/media/responsive/bam-aee408d852a637e8-400.webp",
        "width": 400,
        "height": 267
      },
      {
        "src": "/media/responsive/bam-aee408d852a637e8-800.webp",
        "width": 800,
        "height": 533
      },
      {
        "src": "/media/responsive/bam-aee408d852a637e8-1200.webp",
        "width": 1200,
        "height": 800
      },
      {
        "src": "/media/responsive/bam-aee408d852a637e8-1800.webp",
        "width": 1800,
        "height": 1200
      }
    ]
  },
  "work.highway-light-trails.1": {
    "kind": "still",
    "src": "/media/featured-night.webp",
    "poster": null,
    "width": 1600,
    "height": 900,
    "variants": [
      {
        "src": "/media/responsive/bam-73b6b497b6513bb2-400.webp",
        "width": 400,
        "height": 225
      },
      {
        "src": "/media/responsive/bam-73b6b497b6513bb2-800.webp",
        "width": 800,
        "height": 450
      },
      {
        "src": "/media/responsive/bam-73b6b497b6513bb2-1200.webp",
        "width": 1200,
        "height": 675
      }
    ]
  },
  "work.office-and-parking-context.1": {
    "kind": "still",
    "src": "/media/work-commercial.webp",
    "poster": null,
    "width": 1600,
    "height": 900,
    "variants": [
      {
        "src": "/media/responsive/bam-f8002b3625ac1715-400.webp",
        "width": 400,
        "height": 225
      },
      {
        "src": "/media/responsive/bam-f8002b3625ac1715-800.webp",
        "width": 800,
        "height": 450
      },
      {
        "src": "/media/responsive/bam-f8002b3625ac1715-1200.webp",
        "width": 1200,
        "height": 675
      }
    ]
  },
  "work.church-and-grounds.1": {
    "kind": "still",
    "src": "/media/work-civic.jpg",
    "poster": null,
    "width": 1504,
    "height": 756,
    "variants": [
      {
        "src": "/media/responsive/bam-9bccbee92ae23118-400.webp",
        "width": 400,
        "height": 201
      },
      {
        "src": "/media/responsive/bam-9bccbee92ae23118-800.webp",
        "width": 800,
        "height": 402
      },
      {
        "src": "/media/responsive/bam-9bccbee92ae23118-1200.webp",
        "width": 1200,
        "height": 603
      }
    ]
  },
  "about.aerial-work-with-a-purpose-b.1": {
    "kind": "still",
    "src": "/media/hero-city.webp",
    "poster": null,
    "width": 1920,
    "height": 1080,
    "variants": [
      {
        "src": "/media/responsive/bam-2cbc480eea57e194-400.webp",
        "width": 400,
        "height": 225
      },
      {
        "src": "/media/responsive/bam-2cbc480eea57e194-800.webp",
        "width": 800,
        "height": 450
      },
      {
        "src": "/media/responsive/bam-2cbc480eea57e194-1200.webp",
        "width": 1200,
        "height": 675
      },
      {
        "src": "/media/responsive/bam-2cbc480eea57e194-1800.webp",
        "width": 1800,
        "height": 1012
      }
    ]
  },
  "capabilities.real-estate-aerial-media.1": {
    "kind": "still",
    "src": "/media/jobsite.webp",
    "poster": null,
    "width": 1800,
    "height": 1257,
    "variants": [
      {
        "src": "/media/responsive/bam-5a22d066e92cd5be-400.webp",
        "width": 400,
        "height": 279
      },
      {
        "src": "/media/responsive/bam-5a22d066e92cd5be-800.webp",
        "width": 800,
        "height": 559
      },
      {
        "src": "/media/responsive/bam-5a22d066e92cd5be-1200.webp",
        "width": 1200,
        "height": 838
      },
      {
        "src": "/media/responsive/bam-5a22d066e92cd5be-1800.webp",
        "width": 1800,
        "height": 1257
      }
    ]
  },
  "capabilities.construction-progress.1": {
    "kind": "still",
    "src": "/media/neighborhood-gold.webp",
    "poster": null,
    "width": 1800,
    "height": 1200,
    "variants": [
      {
        "src": "/media/responsive/bam-c86a54d78ac7542d-400.webp",
        "width": 400,
        "height": 267
      },
      {
        "src": "/media/responsive/bam-c86a54d78ac7542d-800.webp",
        "width": 800,
        "height": 533
      },
      {
        "src": "/media/responsive/bam-c86a54d78ac7542d-1200.webp",
        "width": 1200,
        "height": 800
      },
      {
        "src": "/media/responsive/bam-c86a54d78ac7542d-1800.webp",
        "width": 1800,
        "height": 1200
      }
    ]
  },
  "capabilities.aerial-inspections.1": {
    "kind": "still",
    "src": "/media/work-tower.webp",
    "poster": null,
    "width": 1600,
    "height": 900,
    "variants": [
      {
        "src": "/media/responsive/bam-b5be954c2e493676-400.webp",
        "width": 400,
        "height": 225
      },
      {
        "src": "/media/responsive/bam-b5be954c2e493676-800.webp",
        "width": 800,
        "height": 450
      },
      {
        "src": "/media/responsive/bam-b5be954c2e493676-1200.webp",
        "width": 1200,
        "height": 675
      }
    ]
  },
  "capabilities.roof-solar-visual-documentat.1": {
    "kind": "still",
    "src": "/media/svc-solar.webp",
    "poster": null,
    "width": 1600,
    "height": 900,
    "variants": [
      {
        "src": "/media/responsive/bam-0779bcea72080181-400.webp",
        "width": 400,
        "height": 225
      },
      {
        "src": "/media/responsive/bam-0779bcea72080181-800.webp",
        "width": 800,
        "height": 450
      },
      {
        "src": "/media/responsive/bam-0779bcea72080181-1200.webp",
        "width": 1200,
        "height": 675
      }
    ]
  },
  "capabilities.mapping-3d-site-models.1": {
    "kind": "still",
    "src": "/media/kiji-ortho.webp",
    "poster": null,
    "width": 1086,
    "height": 1304,
    "variants": [
      {
        "src": "/media/responsive/bam-47a220b9e5be79ac-400.webp",
        "width": 400,
        "height": 480
      },
      {
        "src": "/media/responsive/bam-47a220b9e5be79ac-800.webp",
        "width": 800,
        "height": 961
      }
    ]
  },
  "capabilities-mapping.useful-visual-context-with-c.1": {
    "kind": "still",
    "src": "/media/kiji-ortho.webp",
    "poster": null,
    "width": 1086,
    "height": 1304,
    "variants": [
      {
        "src": "/media/responsive/bam-47a220b9e5be79ac-400.webp",
        "width": 400,
        "height": 480
      },
      {
        "src": "/media/responsive/bam-47a220b9e5be79ac-800.webp",
        "width": 800,
        "height": 961
      }
    ]
  },
  "capabilities-mapping.nadir-lawnmower.1": {
    "kind": "still",
    "src": "/media/kiji-ortho.webp",
    "poster": null,
    "width": 1086,
    "height": 1304,
    "variants": [
      {
        "src": "/media/responsive/bam-47a220b9e5be79ac-400.webp",
        "width": 400,
        "height": 480
      },
      {
        "src": "/media/responsive/bam-47a220b9e5be79ac-800.webp",
        "width": 800,
        "height": 961
      }
    ]
  },
  "capabilities-mapping.coverage-across-the-site.1": {
    "kind": "still",
    "src": "/media/kiji-coverage.webp",
    "poster": null,
    "width": 1115,
    "height": 1351,
    "variants": [
      {
        "src": "/media/responsive/bam-d9eea7e3777e02f2-400.webp",
        "width": 400,
        "height": 485
      },
      {
        "src": "/media/responsive/bam-d9eea7e3777e02f2-800.webp",
        "width": 800,
        "height": 969
      }
    ]
  },
  "capabilities-mapping.kuzuri-kijiji-east-orange.1": {
    "kind": "still",
    "src": "/media/kiji-ortho.webp",
    "poster": null,
    "width": 1086,
    "height": 1304,
    "variants": [
      {
        "src": "/media/responsive/bam-47a220b9e5be79ac-400.webp",
        "width": 400,
        "height": 480
      },
      {
        "src": "/media/responsive/bam-47a220b9e5be79ac-800.webp",
        "width": 800,
        "height": 961
      }
    ]
  },
  "capabilities-mapping.other-paths.1": {
    "kind": "still",
    "src": "/media/jobsite.webp",
    "poster": null,
    "width": 1800,
    "height": 1257,
    "variants": [
      {
        "src": "/media/responsive/bam-5a22d066e92cd5be-400.webp",
        "width": 400,
        "height": 279
      },
      {
        "src": "/media/responsive/bam-5a22d066e92cd5be-800.webp",
        "width": 800,
        "height": 559
      },
      {
        "src": "/media/responsive/bam-5a22d066e92cd5be-1200.webp",
        "width": 1200,
        "height": 838
      },
      {
        "src": "/media/responsive/bam-5a22d066e92cd5be-1800.webp",
        "width": 1800,
        "height": 1257
      }
    ]
  },
  "capabilities-mapping.other-paths.2": {
    "kind": "still",
    "src": "/media/neighborhood-gold.webp",
    "poster": null,
    "width": 1800,
    "height": 1200,
    "variants": [
      {
        "src": "/media/responsive/bam-c86a54d78ac7542d-400.webp",
        "width": 400,
        "height": 267
      },
      {
        "src": "/media/responsive/bam-c86a54d78ac7542d-800.webp",
        "width": 800,
        "height": 533
      },
      {
        "src": "/media/responsive/bam-c86a54d78ac7542d-1200.webp",
        "width": 1200,
        "height": 800
      },
      {
        "src": "/media/responsive/bam-c86a54d78ac7542d-1800.webp",
        "width": 1800,
        "height": 1200
      }
    ]
  },
  "capabilities-mapping.other-paths.3": {
    "kind": "still",
    "src": "/media/work-tower.webp",
    "poster": null,
    "width": 1600,
    "height": 900,
    "variants": [
      {
        "src": "/media/responsive/bam-b5be954c2e493676-400.webp",
        "width": 400,
        "height": 225
      },
      {
        "src": "/media/responsive/bam-b5be954c2e493676-800.webp",
        "width": 800,
        "height": 450
      },
      {
        "src": "/media/responsive/bam-b5be954c2e493676-1200.webp",
        "width": 1200,
        "height": 675
      }
    ]
  },
  "trust.authorize.1": {
    "kind": "still",
    "src": "/media/laanc-ewr-map.svg",
    "poster": null,
    "width": null,
    "height": null,
    "variants": []
  },
  "trust.what-we-review-before-commit.1": {
    "kind": "still",
    "src": "/media/featured-night.webp",
    "poster": null,
    "width": 1600,
    "height": 900,
    "variants": [
      {
        "src": "/media/responsive/bam-73b6b497b6513bb2-400.webp",
        "width": 400,
        "height": 225
      },
      {
        "src": "/media/responsive/bam-73b6b497b6513bb2-800.webp",
        "width": 800,
        "height": 450
      },
      {
        "src": "/media/responsive/bam-73b6b497b6513bb2-1200.webp",
        "width": 1200,
        "height": 675
      }
    ]
  },
  "work-bancroft-listing.what-this-capture-was-for.1": {
    "kind": "still",
    "src": "/media/jobsite.webp",
    "poster": null,
    "width": 1800,
    "height": 1257,
    "variants": [
      {
        "src": "/media/responsive/bam-5a22d066e92cd5be-400.webp",
        "width": 400,
        "height": 279
      },
      {
        "src": "/media/responsive/bam-5a22d066e92cd5be-800.webp",
        "width": 800,
        "height": 559
      },
      {
        "src": "/media/responsive/bam-5a22d066e92cd5be-1200.webp",
        "width": 1200,
        "height": 838
      },
      {
        "src": "/media/responsive/bam-5a22d066e92cd5be-1800.webp",
        "width": 1800,
        "height": 1257
      }
    ]
  },
  "work-bancroft-listing.deliverable-stills.1": {
    "kind": "still",
    "src": "/media/jobsite.webp",
    "poster": null,
    "width": 1800,
    "height": 1257,
    "variants": [
      {
        "src": "/media/responsive/bam-5a22d066e92cd5be-400.webp",
        "width": 400,
        "height": 279
      },
      {
        "src": "/media/responsive/bam-5a22d066e92cd5be-800.webp",
        "width": 800,
        "height": 559
      },
      {
        "src": "/media/responsive/bam-5a22d066e92cd5be-1200.webp",
        "width": 1200,
        "height": 838
      },
      {
        "src": "/media/responsive/bam-5a22d066e92cd5be-1800.webp",
        "width": 1800,
        "height": 1257
      }
    ]
  },
  "work-bancroft-listing.deliverable-stills.2": {
    "kind": "still",
    "src": "/media/hainesport-curb.webp",
    "poster": null,
    "width": 1600,
    "height": 918,
    "variants": [
      {
        "src": "/media/responsive/bam-175de012cb710326-400.webp",
        "width": 400,
        "height": 230
      },
      {
        "src": "/media/responsive/bam-175de012cb710326-800.webp",
        "width": 800,
        "height": 459
      },
      {
        "src": "/media/responsive/bam-175de012cb710326-1200.webp",
        "width": 1200,
        "height": 688
      }
    ]
  },
  "work-bancroft-listing.deliverable-stills.3": {
    "kind": "still",
    "src": "/media/work-residential.webp",
    "poster": null,
    "width": 1600,
    "height": 900,
    "variants": [
      {
        "src": "/media/responsive/bam-a2ebc099d9de9f4f-400.webp",
        "width": 400,
        "height": 225
      },
      {
        "src": "/media/responsive/bam-a2ebc099d9de9f4f-800.webp",
        "width": 800,
        "height": 450
      },
      {
        "src": "/media/responsive/bam-a2ebc099d9de9f4f-1200.webp",
        "width": 1200,
        "height": 675
      }
    ]
  },
  "work-bancroft-listing.more-work.1": {
    "kind": "still",
    "src": "/media/neighborhood-gold.webp",
    "poster": null,
    "width": 1800,
    "height": 1200,
    "variants": [
      {
        "src": "/media/responsive/bam-c86a54d78ac7542d-400.webp",
        "width": 400,
        "height": 267
      },
      {
        "src": "/media/responsive/bam-c86a54d78ac7542d-800.webp",
        "width": 800,
        "height": 533
      },
      {
        "src": "/media/responsive/bam-c86a54d78ac7542d-1200.webp",
        "width": 1200,
        "height": 800
      },
      {
        "src": "/media/responsive/bam-c86a54d78ac7542d-1800.webp",
        "width": 1800,
        "height": 1200
      }
    ]
  },
  "work-bancroft-listing.more-work.2": {
    "kind": "still",
    "src": "/media/neighborhood-film.webp",
    "poster": null,
    "width": 1600,
    "height": 900,
    "variants": [
      {
        "src": "/media/responsive/bam-7caf94ab6a612004-400.webp",
        "width": 400,
        "height": 225
      },
      {
        "src": "/media/responsive/bam-7caf94ab6a612004-800.webp",
        "width": 800,
        "height": 450
      },
      {
        "src": "/media/responsive/bam-7caf94ab6a612004-1200.webp",
        "width": 1200,
        "height": 675
      }
    ]
  },
  "work-bancroft-listing.more-work.3": {
    "kind": "still",
    "src": "/media/work-tower.webp",
    "poster": null,
    "width": 1600,
    "height": 900,
    "variants": [
      {
        "src": "/media/responsive/bam-b5be954c2e493676-400.webp",
        "width": 400,
        "height": 225
      },
      {
        "src": "/media/responsive/bam-b5be954c2e493676-800.webp",
        "width": 800,
        "height": 450
      },
      {
        "src": "/media/responsive/bam-b5be954c2e493676-1200.webp",
        "width": 1200,
        "height": 675
      }
    ]
  },
  "work-brick-church-village.what-this-capture-was-for.1": {
    "kind": "still",
    "src": "/media/neighborhood-film.webp",
    "poster": null,
    "width": 1600,
    "height": 900,
    "variants": [
      {
        "src": "/media/responsive/bam-7caf94ab6a612004-400.webp",
        "width": 400,
        "height": 225
      },
      {
        "src": "/media/responsive/bam-7caf94ab6a612004-800.webp",
        "width": 800,
        "height": 450
      },
      {
        "src": "/media/responsive/bam-7caf94ab6a612004-1200.webp",
        "width": 1200,
        "height": 675
      }
    ]
  },
  "work-brick-church-village.field-film.1": {
    "kind": "video",
    "src": "/media/neighborhood-film.mp4",
    "poster": "/media/neighborhood-film.webp",
    "width": 1600,
    "height": 900,
    "variants": [
      {
        "src": "/media/responsive/bam-7caf94ab6a612004-400.webp",
        "width": 400,
        "height": 225
      },
      {
        "src": "/media/responsive/bam-7caf94ab6a612004-800.webp",
        "width": 800,
        "height": 450
      },
      {
        "src": "/media/responsive/bam-7caf94ab6a612004-1200.webp",
        "width": 1200,
        "height": 675
      }
    ]
  },
  "work-brick-church-village.deliverable-stills.1": {
    "kind": "still",
    "src": "/media/neighborhood-film.webp",
    "poster": null,
    "width": 1600,
    "height": 900,
    "variants": [
      {
        "src": "/media/responsive/bam-7caf94ab6a612004-400.webp",
        "width": 400,
        "height": 225
      },
      {
        "src": "/media/responsive/bam-7caf94ab6a612004-800.webp",
        "width": 800,
        "height": 450
      },
      {
        "src": "/media/responsive/bam-7caf94ab6a612004-1200.webp",
        "width": 1200,
        "height": 675
      }
    ]
  },
  "work-brick-church-village.deliverable-stills.2": {
    "kind": "still",
    "src": "/media/brick-church-village.webp",
    "poster": null,
    "width": 1600,
    "height": 1200,
    "variants": [
      {
        "src": "/media/responsive/bam-7be44d036f4dd35d-400.webp",
        "width": 400,
        "height": 300
      },
      {
        "src": "/media/responsive/bam-7be44d036f4dd35d-800.webp",
        "width": 800,
        "height": 600
      },
      {
        "src": "/media/responsive/bam-7be44d036f4dd35d-1200.webp",
        "width": 1200,
        "height": 900
      }
    ]
  },
  "work-brick-church-village.deliverable-stills.3": {
    "kind": "still",
    "src": "/media/brick-church-apartments.webp",
    "poster": null,
    "width": 1600,
    "height": 1200,
    "variants": [
      {
        "src": "/media/responsive/bam-875abe10f9e84037-400.webp",
        "width": 400,
        "height": 300
      },
      {
        "src": "/media/responsive/bam-875abe10f9e84037-800.webp",
        "width": 800,
        "height": 600
      },
      {
        "src": "/media/responsive/bam-875abe10f9e84037-1200.webp",
        "width": 1200,
        "height": 900
      }
    ]
  },
  "work-brick-church-village.deliverable-stills.4": {
    "kind": "still",
    "src": "/media/overpass-oblique.webp",
    "poster": null,
    "width": 2560,
    "height": 1440,
    "variants": [
      {
        "src": "/media/responsive/bam-4d3b5949e9f21a64-400.webp",
        "width": 400,
        "height": 225
      },
      {
        "src": "/media/responsive/bam-4d3b5949e9f21a64-800.webp",
        "width": 800,
        "height": 450
      },
      {
        "src": "/media/responsive/bam-4d3b5949e9f21a64-1200.webp",
        "width": 1200,
        "height": 675
      },
      {
        "src": "/media/responsive/bam-4d3b5949e9f21a64-1800.webp",
        "width": 1800,
        "height": 1012
      }
    ]
  },
  "work-brick-church-village.more-work.1": {
    "kind": "still",
    "src": "/media/jobsite.webp",
    "poster": null,
    "width": 1800,
    "height": 1257,
    "variants": [
      {
        "src": "/media/responsive/bam-5a22d066e92cd5be-400.webp",
        "width": 400,
        "height": 279
      },
      {
        "src": "/media/responsive/bam-5a22d066e92cd5be-800.webp",
        "width": 800,
        "height": 559
      },
      {
        "src": "/media/responsive/bam-5a22d066e92cd5be-1200.webp",
        "width": 1200,
        "height": 838
      },
      {
        "src": "/media/responsive/bam-5a22d066e92cd5be-1800.webp",
        "width": 1800,
        "height": 1257
      }
    ]
  },
  "work-brick-church-village.more-work.2": {
    "kind": "still",
    "src": "/media/neighborhood-gold.webp",
    "poster": null,
    "width": 1800,
    "height": 1200,
    "variants": [
      {
        "src": "/media/responsive/bam-c86a54d78ac7542d-400.webp",
        "width": 400,
        "height": 267
      },
      {
        "src": "/media/responsive/bam-c86a54d78ac7542d-800.webp",
        "width": 800,
        "height": 533
      },
      {
        "src": "/media/responsive/bam-c86a54d78ac7542d-1200.webp",
        "width": 1200,
        "height": 800
      },
      {
        "src": "/media/responsive/bam-c86a54d78ac7542d-1800.webp",
        "width": 1800,
        "height": 1200
      }
    ]
  },
  "work-brick-church-village.more-work.3": {
    "kind": "still",
    "src": "/media/work-tower.webp",
    "poster": null,
    "width": 1600,
    "height": 900,
    "variants": [
      {
        "src": "/media/responsive/bam-b5be954c2e493676-400.webp",
        "width": 400,
        "height": 225
      },
      {
        "src": "/media/responsive/bam-b5be954c2e493676-800.webp",
        "width": 800,
        "height": 450
      },
      {
        "src": "/media/responsive/bam-b5be954c2e493676-1200.webp",
        "width": 1200,
        "height": 675
      }
    ]
  },
  "work-city-context.what-this-capture-was-for.1": {
    "kind": "still",
    "src": "/media/city-dusk.webp",
    "poster": null,
    "width": 1800,
    "height": 1200,
    "variants": [
      {
        "src": "/media/responsive/bam-aee408d852a637e8-400.webp",
        "width": 400,
        "height": 267
      },
      {
        "src": "/media/responsive/bam-aee408d852a637e8-800.webp",
        "width": 800,
        "height": 533
      },
      {
        "src": "/media/responsive/bam-aee408d852a637e8-1200.webp",
        "width": 1200,
        "height": 800
      },
      {
        "src": "/media/responsive/bam-aee408d852a637e8-1800.webp",
        "width": 1800,
        "height": 1200
      }
    ]
  },
  "work-city-context.deliverable-stills.1": {
    "kind": "still",
    "src": "/media/city-dusk.webp",
    "poster": null,
    "width": 1800,
    "height": 1200,
    "variants": [
      {
        "src": "/media/responsive/bam-aee408d852a637e8-400.webp",
        "width": 400,
        "height": 267
      },
      {
        "src": "/media/responsive/bam-aee408d852a637e8-800.webp",
        "width": 800,
        "height": 533
      },
      {
        "src": "/media/responsive/bam-aee408d852a637e8-1200.webp",
        "width": 1200,
        "height": 800
      },
      {
        "src": "/media/responsive/bam-aee408d852a637e8-1800.webp",
        "width": 1800,
        "height": 1200
      }
    ]
  },
  "work-city-context.deliverable-stills.2": {
    "kind": "still",
    "src": "/media/hero-city.webp",
    "poster": null,
    "width": 1920,
    "height": 1080,
    "variants": [
      {
        "src": "/media/responsive/bam-2cbc480eea57e194-400.webp",
        "width": 400,
        "height": 225
      },
      {
        "src": "/media/responsive/bam-2cbc480eea57e194-800.webp",
        "width": 800,
        "height": 450
      },
      {
        "src": "/media/responsive/bam-2cbc480eea57e194-1200.webp",
        "width": 1200,
        "height": 675
      },
      {
        "src": "/media/responsive/bam-2cbc480eea57e194-1800.webp",
        "width": 1800,
        "height": 1012
      }
    ]
  },
  "work-city-context.deliverable-stills.3": {
    "kind": "still",
    "src": "/media/work-interchange.webp",
    "poster": null,
    "width": 1600,
    "height": 900,
    "variants": [
      {
        "src": "/media/responsive/bam-ed93738ff174f252-400.webp",
        "width": 400,
        "height": 225
      },
      {
        "src": "/media/responsive/bam-ed93738ff174f252-800.webp",
        "width": 800,
        "height": 450
      },
      {
        "src": "/media/responsive/bam-ed93738ff174f252-1200.webp",
        "width": 1200,
        "height": 675
      }
    ]
  },
  "work-city-context.more-work.1": {
    "kind": "still",
    "src": "/media/jobsite.webp",
    "poster": null,
    "width": 1800,
    "height": 1257,
    "variants": [
      {
        "src": "/media/responsive/bam-5a22d066e92cd5be-400.webp",
        "width": 400,
        "height": 279
      },
      {
        "src": "/media/responsive/bam-5a22d066e92cd5be-800.webp",
        "width": 800,
        "height": 559
      },
      {
        "src": "/media/responsive/bam-5a22d066e92cd5be-1200.webp",
        "width": 1200,
        "height": 838
      },
      {
        "src": "/media/responsive/bam-5a22d066e92cd5be-1800.webp",
        "width": 1800,
        "height": 1257
      }
    ]
  },
  "work-city-context.more-work.2": {
    "kind": "still",
    "src": "/media/neighborhood-gold.webp",
    "poster": null,
    "width": 1800,
    "height": 1200,
    "variants": [
      {
        "src": "/media/responsive/bam-c86a54d78ac7542d-400.webp",
        "width": 400,
        "height": 267
      },
      {
        "src": "/media/responsive/bam-c86a54d78ac7542d-800.webp",
        "width": 800,
        "height": 533
      },
      {
        "src": "/media/responsive/bam-c86a54d78ac7542d-1200.webp",
        "width": 1200,
        "height": 800
      },
      {
        "src": "/media/responsive/bam-c86a54d78ac7542d-1800.webp",
        "width": 1800,
        "height": 1200
      }
    ]
  },
  "work-city-context.more-work.3": {
    "kind": "still",
    "src": "/media/neighborhood-film.webp",
    "poster": null,
    "width": 1600,
    "height": 900,
    "variants": [
      {
        "src": "/media/responsive/bam-7caf94ab6a612004-400.webp",
        "width": 400,
        "height": 225
      },
      {
        "src": "/media/responsive/bam-7caf94ab6a612004-800.webp",
        "width": 800,
        "height": 450
      },
      {
        "src": "/media/responsive/bam-7caf94ab6a612004-1200.webp",
        "width": 1200,
        "height": 675
      }
    ]
  },
  "work-civic-campus.what-this-capture-was-for.1": {
    "kind": "still",
    "src": "/media/work-civic.jpg",
    "poster": null,
    "width": 1504,
    "height": 756,
    "variants": [
      {
        "src": "/media/responsive/bam-9bccbee92ae23118-400.webp",
        "width": 400,
        "height": 201
      },
      {
        "src": "/media/responsive/bam-9bccbee92ae23118-800.webp",
        "width": 800,
        "height": 402
      },
      {
        "src": "/media/responsive/bam-9bccbee92ae23118-1200.webp",
        "width": 1200,
        "height": 603
      }
    ]
  },
  "work-civic-campus.deliverable-stills.1": {
    "kind": "still",
    "src": "/media/work-civic.jpg",
    "poster": null,
    "width": 1504,
    "height": 756,
    "variants": [
      {
        "src": "/media/responsive/bam-9bccbee92ae23118-400.webp",
        "width": 400,
        "height": 201
      },
      {
        "src": "/media/responsive/bam-9bccbee92ae23118-800.webp",
        "width": 800,
        "height": 402
      },
      {
        "src": "/media/responsive/bam-9bccbee92ae23118-1200.webp",
        "width": 1200,
        "height": 603
      }
    ]
  },
  "work-civic-campus.more-work.1": {
    "kind": "still",
    "src": "/media/jobsite.webp",
    "poster": null,
    "width": 1800,
    "height": 1257,
    "variants": [
      {
        "src": "/media/responsive/bam-5a22d066e92cd5be-400.webp",
        "width": 400,
        "height": 279
      },
      {
        "src": "/media/responsive/bam-5a22d066e92cd5be-800.webp",
        "width": 800,
        "height": 559
      },
      {
        "src": "/media/responsive/bam-5a22d066e92cd5be-1200.webp",
        "width": 1200,
        "height": 838
      },
      {
        "src": "/media/responsive/bam-5a22d066e92cd5be-1800.webp",
        "width": 1800,
        "height": 1257
      }
    ]
  },
  "work-civic-campus.more-work.2": {
    "kind": "still",
    "src": "/media/neighborhood-gold.webp",
    "poster": null,
    "width": 1800,
    "height": 1200,
    "variants": [
      {
        "src": "/media/responsive/bam-c86a54d78ac7542d-400.webp",
        "width": 400,
        "height": 267
      },
      {
        "src": "/media/responsive/bam-c86a54d78ac7542d-800.webp",
        "width": 800,
        "height": 533
      },
      {
        "src": "/media/responsive/bam-c86a54d78ac7542d-1200.webp",
        "width": 1200,
        "height": 800
      },
      {
        "src": "/media/responsive/bam-c86a54d78ac7542d-1800.webp",
        "width": 1800,
        "height": 1200
      }
    ]
  },
  "work-civic-campus.more-work.3": {
    "kind": "still",
    "src": "/media/neighborhood-film.webp",
    "poster": null,
    "width": 1600,
    "height": 900,
    "variants": [
      {
        "src": "/media/responsive/bam-7caf94ab6a612004-400.webp",
        "width": 400,
        "height": 225
      },
      {
        "src": "/media/responsive/bam-7caf94ab6a612004-800.webp",
        "width": 800,
        "height": 450
      },
      {
        "src": "/media/responsive/bam-7caf94ab6a612004-1200.webp",
        "width": 1200,
        "height": 675
      }
    ]
  },
  "work-commercial-plaza.what-this-capture-was-for.1": {
    "kind": "still",
    "src": "/media/work-commercial.webp",
    "poster": null,
    "width": 1600,
    "height": 900,
    "variants": [
      {
        "src": "/media/responsive/bam-f8002b3625ac1715-400.webp",
        "width": 400,
        "height": 225
      },
      {
        "src": "/media/responsive/bam-f8002b3625ac1715-800.webp",
        "width": 800,
        "height": 450
      },
      {
        "src": "/media/responsive/bam-f8002b3625ac1715-1200.webp",
        "width": 1200,
        "height": 675
      }
    ]
  },
  "work-commercial-plaza.deliverable-stills.1": {
    "kind": "still",
    "src": "/media/work-commercial.webp",
    "poster": null,
    "width": 1600,
    "height": 900,
    "variants": [
      {
        "src": "/media/responsive/bam-f8002b3625ac1715-400.webp",
        "width": 400,
        "height": 225
      },
      {
        "src": "/media/responsive/bam-f8002b3625ac1715-800.webp",
        "width": 800,
        "height": 450
      },
      {
        "src": "/media/responsive/bam-f8002b3625ac1715-1200.webp",
        "width": 1200,
        "height": 675
      }
    ]
  },
  "work-commercial-plaza.more-work.1": {
    "kind": "still",
    "src": "/media/jobsite.webp",
    "poster": null,
    "width": 1800,
    "height": 1257,
    "variants": [
      {
        "src": "/media/responsive/bam-5a22d066e92cd5be-400.webp",
        "width": 400,
        "height": 279
      },
      {
        "src": "/media/responsive/bam-5a22d066e92cd5be-800.webp",
        "width": 800,
        "height": 559
      },
      {
        "src": "/media/responsive/bam-5a22d066e92cd5be-1200.webp",
        "width": 1200,
        "height": 838
      },
      {
        "src": "/media/responsive/bam-5a22d066e92cd5be-1800.webp",
        "width": 1800,
        "height": 1257
      }
    ]
  },
  "work-commercial-plaza.more-work.2": {
    "kind": "still",
    "src": "/media/neighborhood-gold.webp",
    "poster": null,
    "width": 1800,
    "height": 1200,
    "variants": [
      {
        "src": "/media/responsive/bam-c86a54d78ac7542d-400.webp",
        "width": 400,
        "height": 267
      },
      {
        "src": "/media/responsive/bam-c86a54d78ac7542d-800.webp",
        "width": 800,
        "height": 533
      },
      {
        "src": "/media/responsive/bam-c86a54d78ac7542d-1200.webp",
        "width": 1200,
        "height": 800
      },
      {
        "src": "/media/responsive/bam-c86a54d78ac7542d-1800.webp",
        "width": 1800,
        "height": 1200
      }
    ]
  },
  "work-commercial-plaza.more-work.3": {
    "kind": "still",
    "src": "/media/neighborhood-film.webp",
    "poster": null,
    "width": 1600,
    "height": 900,
    "variants": [
      {
        "src": "/media/responsive/bam-7caf94ab6a612004-400.webp",
        "width": 400,
        "height": 225
      },
      {
        "src": "/media/responsive/bam-7caf94ab6a612004-800.webp",
        "width": 800,
        "height": 450
      },
      {
        "src": "/media/responsive/bam-7caf94ab6a612004-1200.webp",
        "width": 1200,
        "height": 675
      }
    ]
  },
  "work-kuzuri-kijiji.what-this-capture-was-for.1": {
    "kind": "still",
    "src": "/media/kiji-ortho.webp",
    "poster": null,
    "width": 1086,
    "height": 1304,
    "variants": [
      {
        "src": "/media/responsive/bam-47a220b9e5be79ac-400.webp",
        "width": 400,
        "height": 480
      },
      {
        "src": "/media/responsive/bam-47a220b9e5be79ac-800.webp",
        "width": 800,
        "height": 961
      }
    ]
  },
  "work-kuzuri-kijiji.nadir-lawnmower.1": {
    "kind": "still",
    "src": "/media/kiji-ortho.webp",
    "poster": null,
    "width": 1086,
    "height": 1304,
    "variants": [
      {
        "src": "/media/responsive/bam-47a220b9e5be79ac-400.webp",
        "width": 400,
        "height": 480
      },
      {
        "src": "/media/responsive/bam-47a220b9e5be79ac-800.webp",
        "width": 800,
        "height": 961
      }
    ]
  },
  "work-kuzuri-kijiji.one-capture-separate-deliver.1": {
    "kind": "still",
    "src": "/media/kiji-ortho.webp",
    "poster": null,
    "width": 1086,
    "height": 1304,
    "variants": [
      {
        "src": "/media/responsive/bam-47a220b9e5be79ac-400.webp",
        "width": 400,
        "height": 480
      },
      {
        "src": "/media/responsive/bam-47a220b9e5be79ac-800.webp",
        "width": 800,
        "height": 961
      }
    ]
  },
  "work-kuzuri-kijiji.coverage-across-the-captured.1": {
    "kind": "still",
    "src": "/media/kiji-coverage.webp",
    "poster": null,
    "width": 1115,
    "height": 1351,
    "variants": [
      {
        "src": "/media/responsive/bam-d9eea7e3777e02f2-400.webp",
        "width": 400,
        "height": 485
      },
      {
        "src": "/media/responsive/bam-d9eea7e3777e02f2-800.webp",
        "width": 800,
        "height": 969
      }
    ]
  },
  "work-kuzuri-kijiji.deliverable-stills.1": {
    "kind": "still",
    "src": "/media/kiji-ortho.webp",
    "poster": null,
    "width": 1086,
    "height": 1304,
    "variants": [
      {
        "src": "/media/responsive/bam-47a220b9e5be79ac-400.webp",
        "width": 400,
        "height": 480
      },
      {
        "src": "/media/responsive/bam-47a220b9e5be79ac-800.webp",
        "width": 800,
        "height": 961
      }
    ]
  },
  "work-kuzuri-kijiji.deliverable-stills.2": {
    "kind": "still",
    "src": "/media/kiji-dem.webp",
    "poster": null,
    "width": 1022,
    "height": 1325,
    "variants": [
      {
        "src": "/media/responsive/bam-516c3d44e56abfbf-400.webp",
        "width": 400,
        "height": 519
      },
      {
        "src": "/media/responsive/bam-516c3d44e56abfbf-800.webp",
        "width": 800,
        "height": 1037
      }
    ]
  },
  "work-kuzuri-kijiji.deliverable-stills.3": {
    "kind": "still",
    "src": "/media/kiji-coverage.webp",
    "poster": null,
    "width": 1115,
    "height": 1351,
    "variants": [
      {
        "src": "/media/responsive/bam-d9eea7e3777e02f2-400.webp",
        "width": 400,
        "height": 485
      },
      {
        "src": "/media/responsive/bam-d9eea7e3777e02f2-800.webp",
        "width": 800,
        "height": 969
      }
    ]
  },
  "work-kuzuri-kijiji.more-work.1": {
    "kind": "still",
    "src": "/media/jobsite.webp",
    "poster": null,
    "width": 1800,
    "height": 1257,
    "variants": [
      {
        "src": "/media/responsive/bam-5a22d066e92cd5be-400.webp",
        "width": 400,
        "height": 279
      },
      {
        "src": "/media/responsive/bam-5a22d066e92cd5be-800.webp",
        "width": 800,
        "height": 559
      },
      {
        "src": "/media/responsive/bam-5a22d066e92cd5be-1200.webp",
        "width": 1200,
        "height": 838
      },
      {
        "src": "/media/responsive/bam-5a22d066e92cd5be-1800.webp",
        "width": 1800,
        "height": 1257
      }
    ]
  },
  "work-kuzuri-kijiji.more-work.2": {
    "kind": "still",
    "src": "/media/neighborhood-gold.webp",
    "poster": null,
    "width": 1800,
    "height": 1200,
    "variants": [
      {
        "src": "/media/responsive/bam-c86a54d78ac7542d-400.webp",
        "width": 400,
        "height": 267
      },
      {
        "src": "/media/responsive/bam-c86a54d78ac7542d-800.webp",
        "width": 800,
        "height": 533
      },
      {
        "src": "/media/responsive/bam-c86a54d78ac7542d-1200.webp",
        "width": 1200,
        "height": 800
      },
      {
        "src": "/media/responsive/bam-c86a54d78ac7542d-1800.webp",
        "width": 1800,
        "height": 1200
      }
    ]
  },
  "work-kuzuri-kijiji.more-work.3": {
    "kind": "still",
    "src": "/media/neighborhood-film.webp",
    "poster": null,
    "width": 1600,
    "height": 900,
    "variants": [
      {
        "src": "/media/responsive/bam-7caf94ab6a612004-400.webp",
        "width": 400,
        "height": 225
      },
      {
        "src": "/media/responsive/bam-7caf94ab6a612004-800.webp",
        "width": 800,
        "height": 450
      },
      {
        "src": "/media/responsive/bam-7caf94ab6a612004-1200.webp",
        "width": 1200,
        "height": 675
      }
    ]
  },
  "work-night-highway.what-this-capture-was-for.1": {
    "kind": "still",
    "src": "/media/featured-night.webp",
    "poster": null,
    "width": 1600,
    "height": 900,
    "variants": [
      {
        "src": "/media/responsive/bam-73b6b497b6513bb2-400.webp",
        "width": 400,
        "height": 225
      },
      {
        "src": "/media/responsive/bam-73b6b497b6513bb2-800.webp",
        "width": 800,
        "height": 450
      },
      {
        "src": "/media/responsive/bam-73b6b497b6513bb2-1200.webp",
        "width": 1200,
        "height": 675
      }
    ]
  },
  "work-night-highway.deliverable-stills.1": {
    "kind": "still",
    "src": "/media/featured-night.webp",
    "poster": null,
    "width": 1600,
    "height": 900,
    "variants": [
      {
        "src": "/media/responsive/bam-73b6b497b6513bb2-400.webp",
        "width": 400,
        "height": 225
      },
      {
        "src": "/media/responsive/bam-73b6b497b6513bb2-800.webp",
        "width": 800,
        "height": 450
      },
      {
        "src": "/media/responsive/bam-73b6b497b6513bb2-1200.webp",
        "width": 1200,
        "height": 675
      }
    ]
  },
  "work-night-highway.more-work.1": {
    "kind": "still",
    "src": "/media/jobsite.webp",
    "poster": null,
    "width": 1800,
    "height": 1257,
    "variants": [
      {
        "src": "/media/responsive/bam-5a22d066e92cd5be-400.webp",
        "width": 400,
        "height": 279
      },
      {
        "src": "/media/responsive/bam-5a22d066e92cd5be-800.webp",
        "width": 800,
        "height": 559
      },
      {
        "src": "/media/responsive/bam-5a22d066e92cd5be-1200.webp",
        "width": 1200,
        "height": 838
      },
      {
        "src": "/media/responsive/bam-5a22d066e92cd5be-1800.webp",
        "width": 1800,
        "height": 1257
      }
    ]
  },
  "work-night-highway.more-work.2": {
    "kind": "still",
    "src": "/media/neighborhood-gold.webp",
    "poster": null,
    "width": 1800,
    "height": 1200,
    "variants": [
      {
        "src": "/media/responsive/bam-c86a54d78ac7542d-400.webp",
        "width": 400,
        "height": 267
      },
      {
        "src": "/media/responsive/bam-c86a54d78ac7542d-800.webp",
        "width": 800,
        "height": 533
      },
      {
        "src": "/media/responsive/bam-c86a54d78ac7542d-1200.webp",
        "width": 1200,
        "height": 800
      },
      {
        "src": "/media/responsive/bam-c86a54d78ac7542d-1800.webp",
        "width": 1800,
        "height": 1200
      }
    ]
  },
  "work-night-highway.more-work.3": {
    "kind": "still",
    "src": "/media/neighborhood-film.webp",
    "poster": null,
    "width": 1600,
    "height": 900,
    "variants": [
      {
        "src": "/media/responsive/bam-7caf94ab6a612004-400.webp",
        "width": 400,
        "height": 225
      },
      {
        "src": "/media/responsive/bam-7caf94ab6a612004-800.webp",
        "width": 800,
        "height": 450
      },
      {
        "src": "/media/responsive/bam-7caf94ab6a612004-1200.webp",
        "width": 1200,
        "height": 675
      }
    ]
  },
  "work-north-munn-bridge.what-this-capture-was-for.1": {
    "kind": "still",
    "src": "/media/neighborhood-gold.webp",
    "poster": null,
    "width": 1800,
    "height": 1200,
    "variants": [
      {
        "src": "/media/responsive/bam-c86a54d78ac7542d-400.webp",
        "width": 400,
        "height": 267
      },
      {
        "src": "/media/responsive/bam-c86a54d78ac7542d-800.webp",
        "width": 800,
        "height": 533
      },
      {
        "src": "/media/responsive/bam-c86a54d78ac7542d-1200.webp",
        "width": 1200,
        "height": 800
      },
      {
        "src": "/media/responsive/bam-c86a54d78ac7542d-1800.webp",
        "width": 1800,
        "height": 1200
      }
    ]
  },
  "work-north-munn-bridge.field-film.1": {
    "kind": "video",
    "src": "/media/overpass.mp4",
    "poster": "/media/bridge-film-poster.webp",
    "width": 1920,
    "height": 1080,
    "variants": []
  },
  "work-north-munn-bridge.deliverable-stills.1": {
    "kind": "still",
    "src": "/media/neighborhood-gold.webp",
    "poster": null,
    "width": 1800,
    "height": 1200,
    "variants": [
      {
        "src": "/media/responsive/bam-c86a54d78ac7542d-400.webp",
        "width": 400,
        "height": 267
      },
      {
        "src": "/media/responsive/bam-c86a54d78ac7542d-800.webp",
        "width": 800,
        "height": 533
      },
      {
        "src": "/media/responsive/bam-c86a54d78ac7542d-1200.webp",
        "width": 1200,
        "height": 800
      },
      {
        "src": "/media/responsive/bam-c86a54d78ac7542d-1800.webp",
        "width": 1800,
        "height": 1200
      }
    ]
  },
  "work-north-munn-bridge.deliverable-stills.2": {
    "kind": "still",
    "src": "/media/night-street.webp",
    "poster": null,
    "width": 1800,
    "height": 1200,
    "variants": [
      {
        "src": "/media/responsive/bam-c2ccd32a5cad43a7-400.webp",
        "width": 400,
        "height": 267
      },
      {
        "src": "/media/responsive/bam-c2ccd32a5cad43a7-800.webp",
        "width": 800,
        "height": 533
      },
      {
        "src": "/media/responsive/bam-c2ccd32a5cad43a7-1200.webp",
        "width": 1200,
        "height": 800
      },
      {
        "src": "/media/responsive/bam-c2ccd32a5cad43a7-1800.webp",
        "width": 1800,
        "height": 1200
      }
    ]
  },
  "work-north-munn-bridge.deliverable-stills.3": {
    "kind": "still",
    "src": "/media/night-lot.webp",
    "poster": null,
    "width": 1800,
    "height": 1200,
    "variants": [
      {
        "src": "/media/responsive/bam-69cc11f3e5a8e2ce-400.webp",
        "width": 400,
        "height": 267
      },
      {
        "src": "/media/responsive/bam-69cc11f3e5a8e2ce-800.webp",
        "width": 800,
        "height": 533
      },
      {
        "src": "/media/responsive/bam-69cc11f3e5a8e2ce-1200.webp",
        "width": 1200,
        "height": 800
      },
      {
        "src": "/media/responsive/bam-69cc11f3e5a8e2ce-1800.webp",
        "width": 1800,
        "height": 1200
      }
    ]
  },
  "work-north-munn-bridge.deliverable-stills.4": {
    "kind": "still",
    "src": "/media/dusk-lot.webp",
    "poster": null,
    "width": 1600,
    "height": 900,
    "variants": [
      {
        "src": "/media/responsive/bam-47dfad12ade473dc-400.webp",
        "width": 400,
        "height": 225
      },
      {
        "src": "/media/responsive/bam-47dfad12ade473dc-800.webp",
        "width": 800,
        "height": 450
      },
      {
        "src": "/media/responsive/bam-47dfad12ade473dc-1200.webp",
        "width": 1200,
        "height": 675
      }
    ]
  },
  "work-north-munn-bridge.deliverable-stills.5": {
    "kind": "still",
    "src": "/media/park-twilight.webp",
    "poster": null,
    "width": 1800,
    "height": 1200,
    "variants": [
      {
        "src": "/media/responsive/bam-b17df932b010a35e-400.webp",
        "width": 400,
        "height": 267
      },
      {
        "src": "/media/responsive/bam-b17df932b010a35e-800.webp",
        "width": 800,
        "height": 533
      },
      {
        "src": "/media/responsive/bam-b17df932b010a35e-1200.webp",
        "width": 1200,
        "height": 800
      },
      {
        "src": "/media/responsive/bam-b17df932b010a35e-1800.webp",
        "width": 1800,
        "height": 1200
      }
    ]
  },
  "work-north-munn-bridge.more-work.1": {
    "kind": "still",
    "src": "/media/jobsite.webp",
    "poster": null,
    "width": 1800,
    "height": 1257,
    "variants": [
      {
        "src": "/media/responsive/bam-5a22d066e92cd5be-400.webp",
        "width": 400,
        "height": 279
      },
      {
        "src": "/media/responsive/bam-5a22d066e92cd5be-800.webp",
        "width": 800,
        "height": 559
      },
      {
        "src": "/media/responsive/bam-5a22d066e92cd5be-1200.webp",
        "width": 1200,
        "height": 838
      },
      {
        "src": "/media/responsive/bam-5a22d066e92cd5be-1800.webp",
        "width": 1800,
        "height": 1257
      }
    ]
  },
  "work-north-munn-bridge.more-work.2": {
    "kind": "still",
    "src": "/media/neighborhood-film.webp",
    "poster": null,
    "width": 1600,
    "height": 900,
    "variants": [
      {
        "src": "/media/responsive/bam-7caf94ab6a612004-400.webp",
        "width": 400,
        "height": 225
      },
      {
        "src": "/media/responsive/bam-7caf94ab6a612004-800.webp",
        "width": 800,
        "height": 450
      },
      {
        "src": "/media/responsive/bam-7caf94ab6a612004-1200.webp",
        "width": 1200,
        "height": 675
      }
    ]
  },
  "work-north-munn-bridge.more-work.3": {
    "kind": "still",
    "src": "/media/work-tower.webp",
    "poster": null,
    "width": 1600,
    "height": 900,
    "variants": [
      {
        "src": "/media/responsive/bam-b5be954c2e493676-400.webp",
        "width": 400,
        "height": 225
      },
      {
        "src": "/media/responsive/bam-b5be954c2e493676-800.webp",
        "width": 800,
        "height": 450
      },
      {
        "src": "/media/responsive/bam-b5be954c2e493676-1200.webp",
        "width": 1200,
        "height": 675
      }
    ]
  },
  "work-solar-rooftop.what-this-capture-was-for.1": {
    "kind": "still",
    "src": "/media/svc-solar.webp",
    "poster": null,
    "width": 1600,
    "height": 900,
    "variants": [
      {
        "src": "/media/responsive/bam-0779bcea72080181-400.webp",
        "width": 400,
        "height": 225
      },
      {
        "src": "/media/responsive/bam-0779bcea72080181-800.webp",
        "width": 800,
        "height": 450
      },
      {
        "src": "/media/responsive/bam-0779bcea72080181-1200.webp",
        "width": 1200,
        "height": 675
      }
    ]
  },
  "work-solar-rooftop.deliverable-stills.1": {
    "kind": "still",
    "src": "/media/svc-solar.webp",
    "poster": null,
    "width": 1600,
    "height": 900,
    "variants": [
      {
        "src": "/media/responsive/bam-0779bcea72080181-400.webp",
        "width": 400,
        "height": 225
      },
      {
        "src": "/media/responsive/bam-0779bcea72080181-800.webp",
        "width": 800,
        "height": 450
      },
      {
        "src": "/media/responsive/bam-0779bcea72080181-1200.webp",
        "width": 1200,
        "height": 675
      }
    ]
  },
  "work-solar-rooftop.more-work.1": {
    "kind": "still",
    "src": "/media/jobsite.webp",
    "poster": null,
    "width": 1800,
    "height": 1257,
    "variants": [
      {
        "src": "/media/responsive/bam-5a22d066e92cd5be-400.webp",
        "width": 400,
        "height": 279
      },
      {
        "src": "/media/responsive/bam-5a22d066e92cd5be-800.webp",
        "width": 800,
        "height": 559
      },
      {
        "src": "/media/responsive/bam-5a22d066e92cd5be-1200.webp",
        "width": 1200,
        "height": 838
      },
      {
        "src": "/media/responsive/bam-5a22d066e92cd5be-1800.webp",
        "width": 1800,
        "height": 1257
      }
    ]
  },
  "work-solar-rooftop.more-work.2": {
    "kind": "still",
    "src": "/media/neighborhood-gold.webp",
    "poster": null,
    "width": 1800,
    "height": 1200,
    "variants": [
      {
        "src": "/media/responsive/bam-c86a54d78ac7542d-400.webp",
        "width": 400,
        "height": 267
      },
      {
        "src": "/media/responsive/bam-c86a54d78ac7542d-800.webp",
        "width": 800,
        "height": 533
      },
      {
        "src": "/media/responsive/bam-c86a54d78ac7542d-1200.webp",
        "width": 1200,
        "height": 800
      },
      {
        "src": "/media/responsive/bam-c86a54d78ac7542d-1800.webp",
        "width": 1800,
        "height": 1200
      }
    ]
  },
  "work-solar-rooftop.more-work.3": {
    "kind": "still",
    "src": "/media/neighborhood-film.webp",
    "poster": null,
    "width": 1600,
    "height": 900,
    "variants": [
      {
        "src": "/media/responsive/bam-7caf94ab6a612004-400.webp",
        "width": 400,
        "height": 225
      },
      {
        "src": "/media/responsive/bam-7caf94ab6a612004-800.webp",
        "width": 800,
        "height": 450
      },
      {
        "src": "/media/responsive/bam-7caf94ab6a612004-1200.webp",
        "width": 1200,
        "height": 675
      }
    ]
  },
  "work-water-tower.what-this-capture-was-for.1": {
    "kind": "still",
    "src": "/media/work-tower.webp",
    "poster": null,
    "width": 1600,
    "height": 900,
    "variants": [
      {
        "src": "/media/responsive/bam-b5be954c2e493676-400.webp",
        "width": 400,
        "height": 225
      },
      {
        "src": "/media/responsive/bam-b5be954c2e493676-800.webp",
        "width": 800,
        "height": 450
      },
      {
        "src": "/media/responsive/bam-b5be954c2e493676-1200.webp",
        "width": 1200,
        "height": 675
      }
    ]
  },
  "work-water-tower.deliverable-stills.1": {
    "kind": "still",
    "src": "/media/work-tower.webp",
    "poster": null,
    "width": 1600,
    "height": 900,
    "variants": [
      {
        "src": "/media/responsive/bam-b5be954c2e493676-400.webp",
        "width": 400,
        "height": 225
      },
      {
        "src": "/media/responsive/bam-b5be954c2e493676-800.webp",
        "width": 800,
        "height": 450
      },
      {
        "src": "/media/responsive/bam-b5be954c2e493676-1200.webp",
        "width": 1200,
        "height": 675
      }
    ]
  },
  "work-water-tower.more-work.1": {
    "kind": "still",
    "src": "/media/jobsite.webp",
    "poster": null,
    "width": 1800,
    "height": 1257,
    "variants": [
      {
        "src": "/media/responsive/bam-5a22d066e92cd5be-400.webp",
        "width": 400,
        "height": 279
      },
      {
        "src": "/media/responsive/bam-5a22d066e92cd5be-800.webp",
        "width": 800,
        "height": 559
      },
      {
        "src": "/media/responsive/bam-5a22d066e92cd5be-1200.webp",
        "width": 1200,
        "height": 838
      },
      {
        "src": "/media/responsive/bam-5a22d066e92cd5be-1800.webp",
        "width": 1800,
        "height": 1257
      }
    ]
  },
  "work-water-tower.more-work.2": {
    "kind": "still",
    "src": "/media/neighborhood-gold.webp",
    "poster": null,
    "width": 1800,
    "height": 1200,
    "variants": [
      {
        "src": "/media/responsive/bam-c86a54d78ac7542d-400.webp",
        "width": 400,
        "height": 267
      },
      {
        "src": "/media/responsive/bam-c86a54d78ac7542d-800.webp",
        "width": 800,
        "height": 533
      },
      {
        "src": "/media/responsive/bam-c86a54d78ac7542d-1200.webp",
        "width": 1200,
        "height": 800
      },
      {
        "src": "/media/responsive/bam-c86a54d78ac7542d-1800.webp",
        "width": 1800,
        "height": 1200
      }
    ]
  },
  "work-water-tower.more-work.3": {
    "kind": "still",
    "src": "/media/neighborhood-film.webp",
    "poster": null,
    "width": 1600,
    "height": 900,
    "variants": [
      {
        "src": "/media/responsive/bam-7caf94ab6a612004-400.webp",
        "width": 400,
        "height": 225
      },
      {
        "src": "/media/responsive/bam-7caf94ab6a612004-800.webp",
        "width": 800,
        "height": 450
      },
      {
        "src": "/media/responsive/bam-7caf94ab6a612004-1200.webp",
        "width": 1200,
        "height": 675
      }
    ]
  },
  "new.home-hero-video": {
    "kind": "hero",
    "src": null,
    "poster": null,
    "width": null,
    "height": null,
    "variants": []
  },
  "new.home-hero-video-alt": {
    "kind": "hero",
    "src": null,
    "poster": null,
    "width": null,
    "height": null,
    "variants": []
  },
  "new.home-hero-poster": {
    "kind": "still",
    "src": null,
    "poster": null,
    "width": null,
    "height": null,
    "variants": []
  },
  "new.home-hero-poster-backup": {
    "kind": "still",
    "src": null,
    "poster": null,
    "width": null,
    "height": null,
    "variants": []
  },
  "new.home-card-crossings-video": {
    "kind": "video",
    "src": null,
    "poster": null,
    "width": null,
    "height": null,
    "variants": []
  },
  "new.home-card-bridge-poster": {
    "kind": "still",
    "src": null,
    "poster": null,
    "width": null,
    "height": null,
    "variants": []
  },
  "new.home-card-hainesport-video": {
    "kind": "video",
    "src": null,
    "poster": null,
    "width": null,
    "height": null,
    "variants": []
  },
  "new.eohl-video": {
    "kind": "video",
    "src": null,
    "poster": null,
    "width": null,
    "height": null,
    "variants": []
  },
  "new.eohl-poster": {
    "kind": "still",
    "src": null,
    "poster": null,
    "width": null,
    "height": null,
    "variants": []
  },
  "new.eohl-scrubber": {
    "kind": "scrubber",
    "src": null,
    "poster": null,
    "width": null,
    "height": null,
    "variants": []
  },
  "new.eohl-gallery": {
    "kind": "gallery",
    "src": null,
    "poster": null,
    "width": null,
    "height": null,
    "variants": []
  },
  "new.eohl-lightbox": {
    "kind": "gallery",
    "src": null,
    "poster": null,
    "width": null,
    "height": null,
    "variants": []
  },
  "new.eohl-process-overlay": {
    "kind": "still",
    "src": null,
    "poster": null,
    "width": null,
    "height": null,
    "variants": []
  },
  "new.nm-scrubber": {
    "kind": "scrubber",
    "src": null,
    "poster": null,
    "width": null,
    "height": null,
    "variants": []
  },
  "new.nm-gallery": {
    "kind": "gallery",
    "src": null,
    "poster": null,
    "width": null,
    "height": null,
    "variants": []
  },
  "new.nm-video": {
    "kind": "video",
    "src": null,
    "poster": null,
    "width": null,
    "height": null,
    "variants": []
  },
  "new.nm-corridor-ortho": {
    "kind": "still",
    "src": null,
    "poster": null,
    "width": null,
    "height": null,
    "variants": []
  },
  "new.kz-ortho": {
    "kind": "still",
    "src": null,
    "poster": null,
    "width": null,
    "height": null,
    "variants": []
  },
  "new.kz-elevation": {
    "kind": "still",
    "src": null,
    "poster": null,
    "width": null,
    "height": null,
    "variants": []
  },
  "new.kz-coverage": {
    "kind": "still",
    "src": null,
    "poster": null,
    "width": null,
    "height": null,
    "variants": []
  },
  "new.kz-gallery": {
    "kind": "gallery",
    "src": null,
    "poster": null,
    "width": null,
    "height": null,
    "variants": []
  },
  "new.kz-3d": {
    "kind": "still",
    "src": null,
    "poster": null,
    "width": null,
    "height": null,
    "variants": []
  },
  "new.mapping-ortho-current": {
    "kind": "still",
    "src": null,
    "poster": null,
    "width": null,
    "height": null,
    "variants": []
  },
  "new.residential-gallery": {
    "kind": "gallery",
    "src": null,
    "poster": null,
    "width": null,
    "height": null,
    "variants": []
  },
  "new.lincoln-scrubber": {
    "kind": "scrubber",
    "src": null,
    "poster": null,
    "width": null,
    "height": null,
    "variants": []
  },
  "new.telecom-video": {
    "kind": "video",
    "src": null,
    "poster": null,
    "width": null,
    "height": null,
    "variants": []
  },
  "new.re-film": {
    "kind": "video",
    "src": null,
    "poster": null,
    "width": null,
    "height": null,
    "variants": []
  },
  "new.re-clips": {
    "kind": "video",
    "src": null,
    "poster": null,
    "width": null,
    "height": null,
    "variants": []
  },
  "new.re-matterport": {
    "kind": "still",
    "src": null,
    "poster": null,
    "width": null,
    "height": null,
    "variants": []
  },
  "new.cap-roof-solar": {
    "kind": "still",
    "src": null,
    "poster": null,
    "width": null,
    "height": null,
    "variants": []
  },
  "new.cap-construction": {
    "kind": "still",
    "src": null,
    "poster": null,
    "width": null,
    "height": null,
    "variants": []
  },
  "new.about-banner": {
    "kind": "still",
    "src": null,
    "poster": null,
    "width": null,
    "height": null,
    "variants": []
  },
  "new.cap-construction-loop": {
    "kind": "still",
    "src": null,
    "poster": null,
    "width": null,
    "height": null,
    "variants": []
  },
  "home.property-damage-documentation.1": {
    "kind": "still",
    "src": null,
    "poster": null,
    "width": null,
    "height": null,
    "variants": []
  }
};

export const alts: Record<string, string> = {
  "home.hero.1": "City blocks, trees and buildings under a blue daytime sky",
  "home.two-jobs-two-kinds-of-motion.2": "TODO: alt text pending review",
  "home.two-jobs-two-kinds-of-motion.3": "The Crossings apartment roofs, courtyard and parking under daylight",
  "home.authorize.1": "FAA grid around Newark Liberty with cell ceilings labeled in feet above ground level",
  "home.hainesport-residential-listi.1": "Hainesport house, swimming pool, lawn and neighboring properties from above",
  "home.hainesport-residential-listi.2": "TODO: alt text pending review",
  "home.hainesport-residential-listi.3": "TODO: alt text pending review",
  "home.hainesport-residential-listi.4": "TODO: alt text pending review",
  "home.kuzuri-kijiji-layer-by-layer.1": "Orthomosaic of Kuzuri Kijiji showing townhouses, parking and access roads",
  "home.i-280-overhead-brick-church-.1": "TODO: alt text pending review",
  "home.i-280-overhead-brick-church-.2": "Apartment rooftops and two landscaped courtyards viewed straight down",
  "home.i-280-overhead-brick-church-.3": "Apartment buildings, parking garage and access streets at The Crossings",
  "home.i-280-overhead-brick-church-.4": "Aerial view of The Crossings with apartment blocks and parking deck",
  "home.listing-stills-and-film.1": "TODO: alt text pending review",
  "home.construction-tracking.1": "TODO: alt text pending review",
  "home.3d-site-models-and-maps.1": "TODO: alt text pending review",
  "home.inspection-packets.1": "TODO: alt text pending review",
  "home.real-estate-aerial-media.1": "Hainesport house, swimming pool, lawn and neighboring properties from above",
  "home.construction-progress.1": "TODO: alt text pending review",
  "home.aerial-inspections.1": "Green Borough of Milltown water tower above a tree canopy",
  "home.roof-solar-visual-documentat.1": "Solar panels and rooftop equipment on a white commercial roof",
  "home.mapping-3d-site-models.1": "Orthomosaic of Kuzuri Kijiji showing townhouses, parking and access roads",
  "home.start-with-the-site-and-the-.1": "City blocks, trees and buildings under a blue daytime sky",
  "work.hainesport-residential-listi.1": "Hainesport house, swimming pool, lawn and neighboring properties from above",
  "work.north-munn-avenue-bridge-ove.1": "TODO: alt text pending review",
  "work.the-crossings-at-brick-churc.1": "The Crossings apartment roofs, courtyard and parking under daylight",
  "work.milltown-water-tower.1": "Green Borough of Milltown water tower above a tree canopy",
  "work.commercial-solar-rooftop.1": "Solar panels and rooftop equipment on a white commercial roof",
  "work.kuzuri-kijiji-east-orange.1": "Orthomosaic of Kuzuri Kijiji showing townhouses, parking and access roads",
  "work.city-and-infrastructure-cont.1": "City blocks, trees and buildings under a blue daytime sky",
  "work.highway-light-trails.1": "Nighttime highway with vehicle light trails, buildings and illuminated roads",
  "work.office-and-parking-context.1": "Office towers above a multilevel parking structure",
  "work.church-and-grounds.1": "Church, tower, lawn, paths and nearby buildings from above",
  "about.aerial-work-with-a-purpose-b.1": "Wide city panorama with highway ramps under a blue evening sky",
  "capabilities.real-estate-aerial-media.1": "Hainesport house, swimming pool, lawn and neighboring properties from above",
  "capabilities.construction-progress.1": "TODO: alt text pending review",
  "capabilities.aerial-inspections.1": "Green Borough of Milltown water tower above a tree canopy",
  "capabilities.roof-solar-visual-documentat.1": "Solar panels and rooftop equipment on a white commercial roof",
  "capabilities.mapping-3d-site-models.1": "Orthomosaic of Kuzuri Kijiji showing townhouses, parking and access roads",
  "capabilities-mapping.useful-visual-context-with-c.1": "Orthomosaic of Kuzuri Kijiji showing townhouses, parking and access roads",
  "capabilities-mapping.nadir-lawnmower.1": "Orthomosaic of Kuzuri Kijiji showing townhouses, parking and access roads",
  "capabilities-mapping.coverage-across-the-site.1": "Kuzuri Kijiji coverage visualization with capture locations overlaid",
  "capabilities-mapping.kuzuri-kijiji-east-orange.1": "TODO: alt text pending review",
  "capabilities-mapping.other-paths.1": "TODO: alt text pending review",
  "capabilities-mapping.other-paths.2": "TODO: alt text pending review",
  "capabilities-mapping.other-paths.3": "TODO: alt text pending review",
  "trust.authorize.1": "FAA grid around Newark Liberty with cell ceilings labeled in feet above ground level",
  "trust.what-we-review-before-commit.1": "Nighttime highway with vehicle light trails, buildings and illuminated roads",
  "work-bancroft-listing.what-this-capture-was-for.1": "Hainesport house, swimming pool, lawn and neighboring properties from above",
  "work-bancroft-listing.deliverable-stills.1": "Hainesport house, swimming pool, lawn and neighboring properties from above",
  "work-bancroft-listing.deliverable-stills.2": "Front of a two-story Hainesport house with driveway, lawn and bare trees",
  "work-bancroft-listing.deliverable-stills.3": "Oblique view of a two-story house, shingle roof, lawn and surrounding trees",
  "work-bancroft-listing.more-work.1": "TODO: alt text pending review",
  "work-bancroft-listing.more-work.2": "TODO: alt text pending review",
  "work-bancroft-listing.more-work.3": "TODO: alt text pending review",
  "work-brick-church-village.what-this-capture-was-for.1": "The Crossings apartment roofs, courtyard and parking under daylight",
  "work-brick-church-village.field-film.1": "The Crossings apartment roofs, courtyard and parking under daylight",
  "work-brick-church-village.deliverable-stills.1": "The Crossings apartment roofs, courtyard and parking under daylight",
  "work-brick-church-village.deliverable-stills.2": "Apartment buildings, parking garage and access streets at The Crossings",
  "work-brick-church-village.deliverable-stills.3": "Aerial view of The Crossings with apartment blocks and parking deck",
  "work-brick-church-village.deliverable-stills.4": "Apartment rooftops and two landscaped courtyards viewed straight down",
  "work-brick-church-village.more-work.1": "TODO: alt text pending review",
  "work-brick-church-village.more-work.2": "TODO: alt text pending review",
  "work-brick-church-village.more-work.3": "TODO: alt text pending review",
  "work-city-context.what-this-capture-was-for.1": "City blocks, trees and buildings under a blue daytime sky",
  "work-city-context.deliverable-stills.1": "City blocks, trees and buildings under a blue daytime sky",
  "work-city-context.deliverable-stills.2": "Wide city panorama with highway ramps under a blue evening sky",
  "work-city-context.deliverable-stills.3": "Large highway interchange, curved ramps, road traffic and surrounding development",
  "work-city-context.more-work.1": "TODO: alt text pending review",
  "work-city-context.more-work.2": "TODO: alt text pending review",
  "work-city-context.more-work.3": "TODO: alt text pending review",
  "work-civic-campus.what-this-capture-was-for.1": "Church, tower, lawn, paths and nearby buildings from above",
  "work-civic-campus.deliverable-stills.1": "Church, tower, lawn, paths and nearby buildings from above",
  "work-civic-campus.more-work.1": "TODO: alt text pending review",
  "work-civic-campus.more-work.2": "TODO: alt text pending review",
  "work-civic-campus.more-work.3": "TODO: alt text pending review",
  "work-commercial-plaza.what-this-capture-was-for.1": "Office towers above a multilevel parking structure",
  "work-commercial-plaza.deliverable-stills.1": "Office towers above a multilevel parking structure",
  "work-commercial-plaza.more-work.1": "TODO: alt text pending review",
  "work-commercial-plaza.more-work.2": "TODO: alt text pending review",
  "work-commercial-plaza.more-work.3": "TODO: alt text pending review",
  "work-kuzuri-kijiji.what-this-capture-was-for.1": "Orthomosaic of Kuzuri Kijiji showing townhouses, parking and access roads",
  "work-kuzuri-kijiji.nadir-lawnmower.1": "Orthomosaic of Kuzuri Kijiji showing townhouses, parking and access roads",
  "work-kuzuri-kijiji.one-capture-separate-deliver.1": "Orthomosaic of Kuzuri Kijiji showing townhouses, parking and access roads",
  "work-kuzuri-kijiji.coverage-across-the-captured.1": "Kuzuri Kijiji coverage visualization with capture locations overlaid",
  "work-kuzuri-kijiji.deliverable-stills.1": "Orthomosaic of Kuzuri Kijiji showing townhouses, parking and access roads",
  "work-kuzuri-kijiji.deliverable-stills.2": "Color-coded elevation visualization of the Kuzuri Kijiji site",
  "work-kuzuri-kijiji.deliverable-stills.3": "Kuzuri Kijiji coverage visualization with capture locations overlaid",
  "work-kuzuri-kijiji.more-work.1": "TODO: alt text pending review",
  "work-kuzuri-kijiji.more-work.2": "TODO: alt text pending review",
  "work-kuzuri-kijiji.more-work.3": "TODO: alt text pending review",
  "work-night-highway.what-this-capture-was-for.1": "Nighttime highway with vehicle light trails, buildings and illuminated roads",
  "work-night-highway.deliverable-stills.1": "Nighttime highway with vehicle light trails, buildings and illuminated roads",
  "work-night-highway.more-work.1": "TODO: alt text pending review",
  "work-night-highway.more-work.2": "TODO: alt text pending review",
  "work-night-highway.more-work.3": "TODO: alt text pending review",
  "work-north-munn-bridge.what-this-capture-was-for.1": "TODO: alt text pending review",
  "work-north-munn-bridge.field-film.1": "TODO: alt text pending review",
  "work-north-munn-bridge.deliverable-stills.1": "TODO: alt text pending review",
  "work-north-munn-bridge.deliverable-stills.2": "TODO: alt text pending review",
  "work-north-munn-bridge.deliverable-stills.3": "TODO: alt text pending review",
  "work-north-munn-bridge.deliverable-stills.4": "TODO: alt text pending review",
  "work-north-munn-bridge.deliverable-stills.5": "Daylight top-down view of road lanes, railway tracks and a work zone",
  "work-north-munn-bridge.more-work.1": "TODO: alt text pending review",
  "work-north-munn-bridge.more-work.2": "TODO: alt text pending review",
  "work-north-munn-bridge.more-work.3": "TODO: alt text pending review",
  "work-solar-rooftop.what-this-capture-was-for.1": "Solar panels and rooftop equipment on a white commercial roof",
  "work-solar-rooftop.deliverable-stills.1": "Solar panels and rooftop equipment on a white commercial roof",
  "work-solar-rooftop.more-work.1": "TODO: alt text pending review",
  "work-solar-rooftop.more-work.2": "TODO: alt text pending review",
  "work-solar-rooftop.more-work.3": "TODO: alt text pending review",
  "work-water-tower.what-this-capture-was-for.1": "Green Borough of Milltown water tower above a tree canopy",
  "work-water-tower.deliverable-stills.1": "Green Borough of Milltown water tower above a tree canopy",
  "work-water-tower.more-work.1": "TODO: alt text pending review",
  "work-water-tower.more-work.2": "TODO: alt text pending review",
  "work-water-tower.more-work.3": "TODO: alt text pending review",
  "new.home-hero-video": "TODO: alt text pending review",
  "new.home-hero-video-alt": "TODO: alt text pending review",
  "new.home-hero-poster": "TODO: alt text pending review",
  "new.home-hero-poster-backup": "TODO: alt text pending review",
  "new.home-card-crossings-video": "TODO: alt text pending review",
  "new.home-card-bridge-poster": "TODO: alt text pending review",
  "new.home-card-hainesport-video": "TODO: alt text pending review",
  "new.eohl-video": "TODO: alt text pending review",
  "new.eohl-poster": "TODO: alt text pending review",
  "new.eohl-scrubber": "TODO: alt text pending review",
  "new.eohl-gallery": "TODO: alt text pending review",
  "new.eohl-lightbox": "TODO: alt text pending review",
  "new.eohl-process-overlay": "TODO: alt text pending review",
  "new.nm-scrubber": "TODO: alt text pending review",
  "new.nm-gallery": "TODO: alt text pending review",
  "new.nm-video": "TODO: alt text pending review",
  "new.nm-corridor-ortho": "TODO: alt text pending review",
  "new.kz-ortho": "TODO: alt text pending review",
  "new.kz-elevation": "TODO: alt text pending review",
  "new.kz-coverage": "TODO: alt text pending review",
  "new.kz-gallery": "TODO: alt text pending review",
  "new.kz-3d": "TODO: alt text pending review",
  "new.mapping-ortho-current": "TODO: alt text pending review",
  "new.residential-gallery": "TODO: alt text pending review",
  "new.lincoln-scrubber": "TODO: alt text pending review",
  "new.telecom-video": "TODO: alt text pending review",
  "new.re-film": "TODO: alt text pending review",
  "new.re-clips": "TODO: alt text pending review",
  "new.re-matterport": "TODO: alt text pending review",
  "new.cap-roof-solar": "TODO: alt text pending review",
  "new.cap-construction": "TODO: alt text pending review",
  "new.about-banner": "TODO: alt text pending review",
  "new.cap-construction-loop": "TODO: alt text pending review",
  "home.property-damage-documentation.1": "TODO: alt text pending review"
};

export const renditions: Record<string, Rendition> = {
  "home.hero.1": {
    "video": {
      "mp4_720": "test/renditions/home.hero.1/720.mp4",
      "mp4_1080": "test/renditions/home.hero.1/1080.mp4",
      "mobile_720": "test/renditions/home.hero.1/mobile-720.mp4",
      "mobile_1080": "test/renditions/home.hero.1/mobile-1080.mp4",
      "poster": {
        "avif": {
          "640": "test/renditions/home.hero.1/poster-w640.avif",
          "1280": "test/renditions/home.hero.1/poster-w1280.avif",
          "1920": "test/renditions/home.hero.1/poster-w1920.avif"
        },
        "webp": {
          "640": "test/renditions/home.hero.1/poster-w640.webp",
          "1280": "test/renditions/home.hero.1/poster-w1280.webp",
          "1920": "test/renditions/home.hero.1/poster-w1920.webp"
        },
        "jpeg": {
          "640": "test/renditions/home.hero.1/poster-w640.jpg",
          "1280": "test/renditions/home.hero.1/poster-w1280.jpg",
          "1920": "test/renditions/home.hero.1/poster-w1920.jpg"
        }
      }
    }
  },
  "home.two-jobs-two-kinds-of-motion.2": {
    "image": {
      "avif": {
        "640": "test/renditions/home.two-jobs-two-kinds-of-motion.2/image-w640.avif",
        "1280": "test/renditions/home.two-jobs-two-kinds-of-motion.2/image-w1280.avif",
        "1920": "test/renditions/home.two-jobs-two-kinds-of-motion.2/image-w1920.avif"
      },
      "webp": {
        "640": "test/renditions/home.two-jobs-two-kinds-of-motion.2/image-w640.webp",
        "1280": "test/renditions/home.two-jobs-two-kinds-of-motion.2/image-w1280.webp",
        "1920": "test/renditions/home.two-jobs-two-kinds-of-motion.2/image-w1920.webp"
      },
      "jpeg": {
        "640": "test/renditions/home.two-jobs-two-kinds-of-motion.2/image-w640.jpg",
        "1280": "test/renditions/home.two-jobs-two-kinds-of-motion.2/image-w1280.jpg",
        "1920": "test/renditions/home.two-jobs-two-kinds-of-motion.2/image-w1920.jpg"
      }
    }
  },
  "home.two-jobs-two-kinds-of-motion.3": {
    "image": {
      "avif": {
        "640": "test/renditions/home.two-jobs-two-kinds-of-motion.3/image-w640.avif",
        "1280": "test/renditions/home.two-jobs-two-kinds-of-motion.3/image-w1280.avif",
        "1920": "test/renditions/home.two-jobs-two-kinds-of-motion.3/image-w1920.avif"
      },
      "webp": {
        "640": "test/renditions/home.two-jobs-two-kinds-of-motion.3/image-w640.webp",
        "1280": "test/renditions/home.two-jobs-two-kinds-of-motion.3/image-w1280.webp",
        "1920": "test/renditions/home.two-jobs-two-kinds-of-motion.3/image-w1920.webp"
      },
      "jpeg": {
        "640": "test/renditions/home.two-jobs-two-kinds-of-motion.3/image-w640.jpg",
        "1280": "test/renditions/home.two-jobs-two-kinds-of-motion.3/image-w1280.jpg",
        "1920": "test/renditions/home.two-jobs-two-kinds-of-motion.3/image-w1920.jpg"
      }
    }
  },
  "home.authorize.1": {
    "image": {
      "avif": {
        "640": "test/renditions/home.authorize.1/image-w640.avif",
        "1280": "test/renditions/home.authorize.1/image-w1280.avif",
        "1920": "test/renditions/home.authorize.1/image-w1920.avif"
      },
      "webp": {
        "640": "test/renditions/home.authorize.1/image-w640.webp",
        "1280": "test/renditions/home.authorize.1/image-w1280.webp",
        "1920": "test/renditions/home.authorize.1/image-w1920.webp"
      },
      "jpeg": {
        "640": "test/renditions/home.authorize.1/image-w640.jpg",
        "1280": "test/renditions/home.authorize.1/image-w1280.jpg",
        "1920": "test/renditions/home.authorize.1/image-w1920.jpg"
      }
    }
  },
  "home.hainesport-residential-listi.1": {
    "image": {
      "avif": {
        "640": "test/renditions/home.hainesport-residential-listi.1/image-w640.avif",
        "1280": "test/renditions/home.hainesport-residential-listi.1/image-w1280.avif",
        "1920": "test/renditions/home.hainesport-residential-listi.1/image-w1920.avif"
      },
      "webp": {
        "640": "test/renditions/home.hainesport-residential-listi.1/image-w640.webp",
        "1280": "test/renditions/home.hainesport-residential-listi.1/image-w1280.webp",
        "1920": "test/renditions/home.hainesport-residential-listi.1/image-w1920.webp"
      },
      "jpeg": {
        "640": "test/renditions/home.hainesport-residential-listi.1/image-w640.jpg",
        "1280": "test/renditions/home.hainesport-residential-listi.1/image-w1280.jpg",
        "1920": "test/renditions/home.hainesport-residential-listi.1/image-w1920.jpg"
      }
    }
  },
  "home.hainesport-residential-listi.2": {
    "image": {
      "avif": {
        "640": "test/renditions/home.hainesport-residential-listi.2/image-w640.avif",
        "1280": "test/renditions/home.hainesport-residential-listi.2/image-w1280.avif",
        "1920": "test/renditions/home.hainesport-residential-listi.2/image-w1920.avif"
      },
      "webp": {
        "640": "test/renditions/home.hainesport-residential-listi.2/image-w640.webp",
        "1280": "test/renditions/home.hainesport-residential-listi.2/image-w1280.webp",
        "1920": "test/renditions/home.hainesport-residential-listi.2/image-w1920.webp"
      },
      "jpeg": {
        "640": "test/renditions/home.hainesport-residential-listi.2/image-w640.jpg",
        "1280": "test/renditions/home.hainesport-residential-listi.2/image-w1280.jpg",
        "1920": "test/renditions/home.hainesport-residential-listi.2/image-w1920.jpg"
      }
    }
  },
  "home.hainesport-residential-listi.3": {
    "image": {
      "avif": {
        "640": "test/renditions/home.hainesport-residential-listi.3/image-w640.avif",
        "1280": "test/renditions/home.hainesport-residential-listi.3/image-w1280.avif",
        "1920": "test/renditions/home.hainesport-residential-listi.3/image-w1920.avif"
      },
      "webp": {
        "640": "test/renditions/home.hainesport-residential-listi.3/image-w640.webp",
        "1280": "test/renditions/home.hainesport-residential-listi.3/image-w1280.webp",
        "1920": "test/renditions/home.hainesport-residential-listi.3/image-w1920.webp"
      },
      "jpeg": {
        "640": "test/renditions/home.hainesport-residential-listi.3/image-w640.jpg",
        "1280": "test/renditions/home.hainesport-residential-listi.3/image-w1280.jpg",
        "1920": "test/renditions/home.hainesport-residential-listi.3/image-w1920.jpg"
      }
    }
  },
  "home.hainesport-residential-listi.4": {
    "image": {
      "avif": {
        "640": "test/renditions/home.hainesport-residential-listi.4/image-w640.avif",
        "1280": "test/renditions/home.hainesport-residential-listi.4/image-w1280.avif",
        "1920": "test/renditions/home.hainesport-residential-listi.4/image-w1920.avif"
      },
      "webp": {
        "640": "test/renditions/home.hainesport-residential-listi.4/image-w640.webp",
        "1280": "test/renditions/home.hainesport-residential-listi.4/image-w1280.webp",
        "1920": "test/renditions/home.hainesport-residential-listi.4/image-w1920.webp"
      },
      "jpeg": {
        "640": "test/renditions/home.hainesport-residential-listi.4/image-w640.jpg",
        "1280": "test/renditions/home.hainesport-residential-listi.4/image-w1280.jpg",
        "1920": "test/renditions/home.hainesport-residential-listi.4/image-w1920.jpg"
      }
    }
  },
  "home.kuzuri-kijiji-layer-by-layer.1": {
    "image": {
      "avif": {
        "640": "test/renditions/home.kuzuri-kijiji-layer-by-layer.1/image-w640.avif",
        "1280": "test/renditions/home.kuzuri-kijiji-layer-by-layer.1/image-w1280.avif",
        "1920": "test/renditions/home.kuzuri-kijiji-layer-by-layer.1/image-w1920.avif"
      },
      "webp": {
        "640": "test/renditions/home.kuzuri-kijiji-layer-by-layer.1/image-w640.webp",
        "1280": "test/renditions/home.kuzuri-kijiji-layer-by-layer.1/image-w1280.webp",
        "1920": "test/renditions/home.kuzuri-kijiji-layer-by-layer.1/image-w1920.webp"
      },
      "jpeg": {
        "640": "test/renditions/home.kuzuri-kijiji-layer-by-layer.1/image-w640.jpg",
        "1280": "test/renditions/home.kuzuri-kijiji-layer-by-layer.1/image-w1280.jpg",
        "1920": "test/renditions/home.kuzuri-kijiji-layer-by-layer.1/image-w1920.jpg"
      }
    }
  },
  "home.i-280-overhead-brick-church-.1": {
    "image": {
      "avif": {
        "640": "test/renditions/home.i-280-overhead-brick-church-.1/image-w640.avif",
        "1280": "test/renditions/home.i-280-overhead-brick-church-.1/image-w1280.avif",
        "1920": "test/renditions/home.i-280-overhead-brick-church-.1/image-w1920.avif"
      },
      "webp": {
        "640": "test/renditions/home.i-280-overhead-brick-church-.1/image-w640.webp",
        "1280": "test/renditions/home.i-280-overhead-brick-church-.1/image-w1280.webp",
        "1920": "test/renditions/home.i-280-overhead-brick-church-.1/image-w1920.webp"
      },
      "jpeg": {
        "640": "test/renditions/home.i-280-overhead-brick-church-.1/image-w640.jpg",
        "1280": "test/renditions/home.i-280-overhead-brick-church-.1/image-w1280.jpg",
        "1920": "test/renditions/home.i-280-overhead-brick-church-.1/image-w1920.jpg"
      }
    }
  },
  "home.i-280-overhead-brick-church-.2": {
    "image": {
      "avif": {
        "640": "test/renditions/home.i-280-overhead-brick-church-.2/image-w640.avif",
        "1280": "test/renditions/home.i-280-overhead-brick-church-.2/image-w1280.avif",
        "1920": "test/renditions/home.i-280-overhead-brick-church-.2/image-w1920.avif"
      },
      "webp": {
        "640": "test/renditions/home.i-280-overhead-brick-church-.2/image-w640.webp",
        "1280": "test/renditions/home.i-280-overhead-brick-church-.2/image-w1280.webp",
        "1920": "test/renditions/home.i-280-overhead-brick-church-.2/image-w1920.webp"
      },
      "jpeg": {
        "640": "test/renditions/home.i-280-overhead-brick-church-.2/image-w640.jpg",
        "1280": "test/renditions/home.i-280-overhead-brick-church-.2/image-w1280.jpg",
        "1920": "test/renditions/home.i-280-overhead-brick-church-.2/image-w1920.jpg"
      }
    }
  },
  "home.i-280-overhead-brick-church-.3": {
    "image": {
      "avif": {
        "640": "test/renditions/home.i-280-overhead-brick-church-.3/image-w640.avif",
        "1280": "test/renditions/home.i-280-overhead-brick-church-.3/image-w1280.avif",
        "1920": "test/renditions/home.i-280-overhead-brick-church-.3/image-w1920.avif"
      },
      "webp": {
        "640": "test/renditions/home.i-280-overhead-brick-church-.3/image-w640.webp",
        "1280": "test/renditions/home.i-280-overhead-brick-church-.3/image-w1280.webp",
        "1920": "test/renditions/home.i-280-overhead-brick-church-.3/image-w1920.webp"
      },
      "jpeg": {
        "640": "test/renditions/home.i-280-overhead-brick-church-.3/image-w640.jpg",
        "1280": "test/renditions/home.i-280-overhead-brick-church-.3/image-w1280.jpg",
        "1920": "test/renditions/home.i-280-overhead-brick-church-.3/image-w1920.jpg"
      }
    }
  },
  "home.i-280-overhead-brick-church-.4": {
    "image": {
      "avif": {
        "640": "test/renditions/home.i-280-overhead-brick-church-.4/image-w640.avif",
        "1280": "test/renditions/home.i-280-overhead-brick-church-.4/image-w1280.avif",
        "1920": "test/renditions/home.i-280-overhead-brick-church-.4/image-w1920.avif"
      },
      "webp": {
        "640": "test/renditions/home.i-280-overhead-brick-church-.4/image-w640.webp",
        "1280": "test/renditions/home.i-280-overhead-brick-church-.4/image-w1280.webp",
        "1920": "test/renditions/home.i-280-overhead-brick-church-.4/image-w1920.webp"
      },
      "jpeg": {
        "640": "test/renditions/home.i-280-overhead-brick-church-.4/image-w640.jpg",
        "1280": "test/renditions/home.i-280-overhead-brick-church-.4/image-w1280.jpg",
        "1920": "test/renditions/home.i-280-overhead-brick-church-.4/image-w1920.jpg"
      }
    }
  },
  "home.listing-stills-and-film.1": {
    "video": {
      "mp4_720": "test/renditions/home.listing-stills-and-film.1/720.mp4",
      "mp4_1080": "test/renditions/home.listing-stills-and-film.1/1080.mp4",
      "mobile_720": "test/renditions/home.listing-stills-and-film.1/mobile-720.mp4",
      "mobile_1080": "test/renditions/home.listing-stills-and-film.1/mobile-1080.mp4",
      "poster": {
        "avif": {
          "640": "test/renditions/home.listing-stills-and-film.1/poster-w640.avif",
          "1280": "test/renditions/home.listing-stills-and-film.1/poster-w1280.avif",
          "1920": "test/renditions/home.listing-stills-and-film.1/poster-w1920.avif"
        },
        "webp": {
          "640": "test/renditions/home.listing-stills-and-film.1/poster-w640.webp",
          "1280": "test/renditions/home.listing-stills-and-film.1/poster-w1280.webp",
          "1920": "test/renditions/home.listing-stills-and-film.1/poster-w1920.webp"
        },
        "jpeg": {
          "640": "test/renditions/home.listing-stills-and-film.1/poster-w640.jpg",
          "1280": "test/renditions/home.listing-stills-and-film.1/poster-w1280.jpg",
          "1920": "test/renditions/home.listing-stills-and-film.1/poster-w1920.jpg"
        }
      }
    }
  },
  "home.construction-tracking.1": {
    "image": {
      "avif": {
        "640": "test/renditions/home.construction-tracking.1/image-w640.avif",
        "1280": "test/renditions/home.construction-tracking.1/image-w1280.avif",
        "1920": "test/renditions/home.construction-tracking.1/image-w1920.avif"
      },
      "webp": {
        "640": "test/renditions/home.construction-tracking.1/image-w640.webp",
        "1280": "test/renditions/home.construction-tracking.1/image-w1280.webp",
        "1920": "test/renditions/home.construction-tracking.1/image-w1920.webp"
      },
      "jpeg": {
        "640": "test/renditions/home.construction-tracking.1/image-w640.jpg",
        "1280": "test/renditions/home.construction-tracking.1/image-w1280.jpg",
        "1920": "test/renditions/home.construction-tracking.1/image-w1920.jpg"
      }
    }
  },
  "home.3d-site-models-and-maps.1": {
    "image": {
      "avif": {
        "640": "test/renditions/home.3d-site-models-and-maps.1/image-w640.avif",
        "1280": "test/renditions/home.3d-site-models-and-maps.1/image-w1280.avif",
        "1920": "test/renditions/home.3d-site-models-and-maps.1/image-w1920.avif"
      },
      "webp": {
        "640": "test/renditions/home.3d-site-models-and-maps.1/image-w640.webp",
        "1280": "test/renditions/home.3d-site-models-and-maps.1/image-w1280.webp",
        "1920": "test/renditions/home.3d-site-models-and-maps.1/image-w1920.webp"
      },
      "jpeg": {
        "640": "test/renditions/home.3d-site-models-and-maps.1/image-w640.jpg",
        "1280": "test/renditions/home.3d-site-models-and-maps.1/image-w1280.jpg",
        "1920": "test/renditions/home.3d-site-models-and-maps.1/image-w1920.jpg"
      }
    }
  },
  "home.inspection-packets.1": {
    "image": {
      "avif": {
        "640": "test/renditions/home.inspection-packets.1/image-w640.avif",
        "1280": "test/renditions/home.inspection-packets.1/image-w1280.avif",
        "1920": "test/renditions/home.inspection-packets.1/image-w1920.avif"
      },
      "webp": {
        "640": "test/renditions/home.inspection-packets.1/image-w640.webp",
        "1280": "test/renditions/home.inspection-packets.1/image-w1280.webp",
        "1920": "test/renditions/home.inspection-packets.1/image-w1920.webp"
      },
      "jpeg": {
        "640": "test/renditions/home.inspection-packets.1/image-w640.jpg",
        "1280": "test/renditions/home.inspection-packets.1/image-w1280.jpg",
        "1920": "test/renditions/home.inspection-packets.1/image-w1920.jpg"
      }
    }
  },
  "home.real-estate-aerial-media.1": {
    "image": {
      "avif": {
        "640": "test/renditions/home.real-estate-aerial-media.1/image-w640.avif",
        "1280": "test/renditions/home.real-estate-aerial-media.1/image-w1280.avif",
        "1920": "test/renditions/home.real-estate-aerial-media.1/image-w1920.avif"
      },
      "webp": {
        "640": "test/renditions/home.real-estate-aerial-media.1/image-w640.webp",
        "1280": "test/renditions/home.real-estate-aerial-media.1/image-w1280.webp",
        "1920": "test/renditions/home.real-estate-aerial-media.1/image-w1920.webp"
      },
      "jpeg": {
        "640": "test/renditions/home.real-estate-aerial-media.1/image-w640.jpg",
        "1280": "test/renditions/home.real-estate-aerial-media.1/image-w1280.jpg",
        "1920": "test/renditions/home.real-estate-aerial-media.1/image-w1920.jpg"
      }
    }
  },
  "home.construction-progress.1": {
    "image": {
      "avif": {
        "640": "test/renditions/home.construction-progress.1/image-w640.avif",
        "1280": "test/renditions/home.construction-progress.1/image-w1280.avif",
        "1920": "test/renditions/home.construction-progress.1/image-w1920.avif"
      },
      "webp": {
        "640": "test/renditions/home.construction-progress.1/image-w640.webp",
        "1280": "test/renditions/home.construction-progress.1/image-w1280.webp",
        "1920": "test/renditions/home.construction-progress.1/image-w1920.webp"
      },
      "jpeg": {
        "640": "test/renditions/home.construction-progress.1/image-w640.jpg",
        "1280": "test/renditions/home.construction-progress.1/image-w1280.jpg",
        "1920": "test/renditions/home.construction-progress.1/image-w1920.jpg"
      }
    }
  },
  "home.aerial-inspections.1": {
    "image": {
      "avif": {
        "640": "test/renditions/home.aerial-inspections.1/image-w640.avif",
        "1280": "test/renditions/home.aerial-inspections.1/image-w1280.avif",
        "1920": "test/renditions/home.aerial-inspections.1/image-w1920.avif"
      },
      "webp": {
        "640": "test/renditions/home.aerial-inspections.1/image-w640.webp",
        "1280": "test/renditions/home.aerial-inspections.1/image-w1280.webp",
        "1920": "test/renditions/home.aerial-inspections.1/image-w1920.webp"
      },
      "jpeg": {
        "640": "test/renditions/home.aerial-inspections.1/image-w640.jpg",
        "1280": "test/renditions/home.aerial-inspections.1/image-w1280.jpg",
        "1920": "test/renditions/home.aerial-inspections.1/image-w1920.jpg"
      }
    }
  },
  "home.roof-solar-visual-documentat.1": {
    "image": {
      "avif": {
        "640": "test/renditions/home.roof-solar-visual-documentat.1/image-w640.avif",
        "1280": "test/renditions/home.roof-solar-visual-documentat.1/image-w1280.avif",
        "1920": "test/renditions/home.roof-solar-visual-documentat.1/image-w1920.avif"
      },
      "webp": {
        "640": "test/renditions/home.roof-solar-visual-documentat.1/image-w640.webp",
        "1280": "test/renditions/home.roof-solar-visual-documentat.1/image-w1280.webp",
        "1920": "test/renditions/home.roof-solar-visual-documentat.1/image-w1920.webp"
      },
      "jpeg": {
        "640": "test/renditions/home.roof-solar-visual-documentat.1/image-w640.jpg",
        "1280": "test/renditions/home.roof-solar-visual-documentat.1/image-w1280.jpg",
        "1920": "test/renditions/home.roof-solar-visual-documentat.1/image-w1920.jpg"
      }
    }
  },
  "home.mapping-3d-site-models.1": {
    "image": {
      "avif": {
        "640": "test/renditions/home.mapping-3d-site-models.1/image-w640.avif",
        "1280": "test/renditions/home.mapping-3d-site-models.1/image-w1280.avif",
        "1920": "test/renditions/home.mapping-3d-site-models.1/image-w1920.avif"
      },
      "webp": {
        "640": "test/renditions/home.mapping-3d-site-models.1/image-w640.webp",
        "1280": "test/renditions/home.mapping-3d-site-models.1/image-w1280.webp",
        "1920": "test/renditions/home.mapping-3d-site-models.1/image-w1920.webp"
      },
      "jpeg": {
        "640": "test/renditions/home.mapping-3d-site-models.1/image-w640.jpg",
        "1280": "test/renditions/home.mapping-3d-site-models.1/image-w1280.jpg",
        "1920": "test/renditions/home.mapping-3d-site-models.1/image-w1920.jpg"
      }
    }
  },
  "home.start-with-the-site-and-the-.1": {
    "image": {
      "avif": {
        "640": "test/renditions/home.start-with-the-site-and-the-.1/image-w640.avif",
        "1280": "test/renditions/home.start-with-the-site-and-the-.1/image-w1280.avif",
        "1920": "test/renditions/home.start-with-the-site-and-the-.1/image-w1920.avif"
      },
      "webp": {
        "640": "test/renditions/home.start-with-the-site-and-the-.1/image-w640.webp",
        "1280": "test/renditions/home.start-with-the-site-and-the-.1/image-w1280.webp",
        "1920": "test/renditions/home.start-with-the-site-and-the-.1/image-w1920.webp"
      },
      "jpeg": {
        "640": "test/renditions/home.start-with-the-site-and-the-.1/image-w640.jpg",
        "1280": "test/renditions/home.start-with-the-site-and-the-.1/image-w1280.jpg",
        "1920": "test/renditions/home.start-with-the-site-and-the-.1/image-w1920.jpg"
      }
    }
  },
  "work.hainesport-residential-listi.1": {
    "image": {
      "avif": {
        "640": "test/renditions/work.hainesport-residential-listi.1/image-w640.avif",
        "1280": "test/renditions/work.hainesport-residential-listi.1/image-w1280.avif",
        "1920": "test/renditions/work.hainesport-residential-listi.1/image-w1920.avif"
      },
      "webp": {
        "640": "test/renditions/work.hainesport-residential-listi.1/image-w640.webp",
        "1280": "test/renditions/work.hainesport-residential-listi.1/image-w1280.webp",
        "1920": "test/renditions/work.hainesport-residential-listi.1/image-w1920.webp"
      },
      "jpeg": {
        "640": "test/renditions/work.hainesport-residential-listi.1/image-w640.jpg",
        "1280": "test/renditions/work.hainesport-residential-listi.1/image-w1280.jpg",
        "1920": "test/renditions/work.hainesport-residential-listi.1/image-w1920.jpg"
      }
    }
  },
  "work.north-munn-avenue-bridge-ove.1": {
    "image": {
      "avif": {
        "640": "test/renditions/work.north-munn-avenue-bridge-ove.1/image-w640.avif",
        "1280": "test/renditions/work.north-munn-avenue-bridge-ove.1/image-w1280.avif",
        "1920": "test/renditions/work.north-munn-avenue-bridge-ove.1/image-w1920.avif"
      },
      "webp": {
        "640": "test/renditions/work.north-munn-avenue-bridge-ove.1/image-w640.webp",
        "1280": "test/renditions/work.north-munn-avenue-bridge-ove.1/image-w1280.webp",
        "1920": "test/renditions/work.north-munn-avenue-bridge-ove.1/image-w1920.webp"
      },
      "jpeg": {
        "640": "test/renditions/work.north-munn-avenue-bridge-ove.1/image-w640.jpg",
        "1280": "test/renditions/work.north-munn-avenue-bridge-ove.1/image-w1280.jpg",
        "1920": "test/renditions/work.north-munn-avenue-bridge-ove.1/image-w1920.jpg"
      }
    }
  },
  "work.the-crossings-at-brick-churc.1": {
    "image": {
      "avif": {
        "640": "test/renditions/work.the-crossings-at-brick-churc.1/image-w640.avif",
        "1280": "test/renditions/work.the-crossings-at-brick-churc.1/image-w1280.avif",
        "1920": "test/renditions/work.the-crossings-at-brick-churc.1/image-w1920.avif"
      },
      "webp": {
        "640": "test/renditions/work.the-crossings-at-brick-churc.1/image-w640.webp",
        "1280": "test/renditions/work.the-crossings-at-brick-churc.1/image-w1280.webp",
        "1920": "test/renditions/work.the-crossings-at-brick-churc.1/image-w1920.webp"
      },
      "jpeg": {
        "640": "test/renditions/work.the-crossings-at-brick-churc.1/image-w640.jpg",
        "1280": "test/renditions/work.the-crossings-at-brick-churc.1/image-w1280.jpg",
        "1920": "test/renditions/work.the-crossings-at-brick-churc.1/image-w1920.jpg"
      }
    }
  },
  "work.milltown-water-tower.1": {
    "image": {
      "avif": {
        "640": "test/renditions/work.milltown-water-tower.1/image-w640.avif",
        "1280": "test/renditions/work.milltown-water-tower.1/image-w1280.avif",
        "1920": "test/renditions/work.milltown-water-tower.1/image-w1920.avif"
      },
      "webp": {
        "640": "test/renditions/work.milltown-water-tower.1/image-w640.webp",
        "1280": "test/renditions/work.milltown-water-tower.1/image-w1280.webp",
        "1920": "test/renditions/work.milltown-water-tower.1/image-w1920.webp"
      },
      "jpeg": {
        "640": "test/renditions/work.milltown-water-tower.1/image-w640.jpg",
        "1280": "test/renditions/work.milltown-water-tower.1/image-w1280.jpg",
        "1920": "test/renditions/work.milltown-water-tower.1/image-w1920.jpg"
      }
    }
  },
  "work.commercial-solar-rooftop.1": {
    "image": {
      "avif": {
        "640": "test/renditions/work.commercial-solar-rooftop.1/image-w640.avif",
        "1280": "test/renditions/work.commercial-solar-rooftop.1/image-w1280.avif",
        "1920": "test/renditions/work.commercial-solar-rooftop.1/image-w1920.avif"
      },
      "webp": {
        "640": "test/renditions/work.commercial-solar-rooftop.1/image-w640.webp",
        "1280": "test/renditions/work.commercial-solar-rooftop.1/image-w1280.webp",
        "1920": "test/renditions/work.commercial-solar-rooftop.1/image-w1920.webp"
      },
      "jpeg": {
        "640": "test/renditions/work.commercial-solar-rooftop.1/image-w640.jpg",
        "1280": "test/renditions/work.commercial-solar-rooftop.1/image-w1280.jpg",
        "1920": "test/renditions/work.commercial-solar-rooftop.1/image-w1920.jpg"
      }
    }
  },
  "work.kuzuri-kijiji-east-orange.1": {
    "image": {
      "avif": {
        "640": "test/renditions/work.kuzuri-kijiji-east-orange.1/image-w640.avif",
        "1280": "test/renditions/work.kuzuri-kijiji-east-orange.1/image-w1280.avif",
        "1920": "test/renditions/work.kuzuri-kijiji-east-orange.1/image-w1920.avif"
      },
      "webp": {
        "640": "test/renditions/work.kuzuri-kijiji-east-orange.1/image-w640.webp",
        "1280": "test/renditions/work.kuzuri-kijiji-east-orange.1/image-w1280.webp",
        "1920": "test/renditions/work.kuzuri-kijiji-east-orange.1/image-w1920.webp"
      },
      "jpeg": {
        "640": "test/renditions/work.kuzuri-kijiji-east-orange.1/image-w640.jpg",
        "1280": "test/renditions/work.kuzuri-kijiji-east-orange.1/image-w1280.jpg",
        "1920": "test/renditions/work.kuzuri-kijiji-east-orange.1/image-w1920.jpg"
      }
    }
  },
  "work.city-and-infrastructure-cont.1": {
    "image": {
      "avif": {
        "640": "test/renditions/work.city-and-infrastructure-cont.1/image-w640.avif",
        "1280": "test/renditions/work.city-and-infrastructure-cont.1/image-w1280.avif",
        "1920": "test/renditions/work.city-and-infrastructure-cont.1/image-w1920.avif"
      },
      "webp": {
        "640": "test/renditions/work.city-and-infrastructure-cont.1/image-w640.webp",
        "1280": "test/renditions/work.city-and-infrastructure-cont.1/image-w1280.webp",
        "1920": "test/renditions/work.city-and-infrastructure-cont.1/image-w1920.webp"
      },
      "jpeg": {
        "640": "test/renditions/work.city-and-infrastructure-cont.1/image-w640.jpg",
        "1280": "test/renditions/work.city-and-infrastructure-cont.1/image-w1280.jpg",
        "1920": "test/renditions/work.city-and-infrastructure-cont.1/image-w1920.jpg"
      }
    }
  },
  "work.highway-light-trails.1": {
    "image": {
      "avif": {
        "640": "test/renditions/work.highway-light-trails.1/image-w640.avif",
        "1280": "test/renditions/work.highway-light-trails.1/image-w1280.avif",
        "1920": "test/renditions/work.highway-light-trails.1/image-w1920.avif"
      },
      "webp": {
        "640": "test/renditions/work.highway-light-trails.1/image-w640.webp",
        "1280": "test/renditions/work.highway-light-trails.1/image-w1280.webp",
        "1920": "test/renditions/work.highway-light-trails.1/image-w1920.webp"
      },
      "jpeg": {
        "640": "test/renditions/work.highway-light-trails.1/image-w640.jpg",
        "1280": "test/renditions/work.highway-light-trails.1/image-w1280.jpg",
        "1920": "test/renditions/work.highway-light-trails.1/image-w1920.jpg"
      }
    }
  },
  "work.office-and-parking-context.1": {
    "image": {
      "avif": {
        "640": "test/renditions/work.office-and-parking-context.1/image-w640.avif",
        "1280": "test/renditions/work.office-and-parking-context.1/image-w1280.avif",
        "1920": "test/renditions/work.office-and-parking-context.1/image-w1920.avif"
      },
      "webp": {
        "640": "test/renditions/work.office-and-parking-context.1/image-w640.webp",
        "1280": "test/renditions/work.office-and-parking-context.1/image-w1280.webp",
        "1920": "test/renditions/work.office-and-parking-context.1/image-w1920.webp"
      },
      "jpeg": {
        "640": "test/renditions/work.office-and-parking-context.1/image-w640.jpg",
        "1280": "test/renditions/work.office-and-parking-context.1/image-w1280.jpg",
        "1920": "test/renditions/work.office-and-parking-context.1/image-w1920.jpg"
      }
    }
  },
  "work.church-and-grounds.1": {
    "image": {
      "avif": {
        "640": "test/renditions/work.church-and-grounds.1/image-w640.avif",
        "1280": "test/renditions/work.church-and-grounds.1/image-w1280.avif",
        "1920": "test/renditions/work.church-and-grounds.1/image-w1920.avif"
      },
      "webp": {
        "640": "test/renditions/work.church-and-grounds.1/image-w640.webp",
        "1280": "test/renditions/work.church-and-grounds.1/image-w1280.webp",
        "1920": "test/renditions/work.church-and-grounds.1/image-w1920.webp"
      },
      "jpeg": {
        "640": "test/renditions/work.church-and-grounds.1/image-w640.jpg",
        "1280": "test/renditions/work.church-and-grounds.1/image-w1280.jpg",
        "1920": "test/renditions/work.church-and-grounds.1/image-w1920.jpg"
      }
    }
  },
  "about.aerial-work-with-a-purpose-b.1": {
    "image": {
      "avif": {
        "640": "test/renditions/about.aerial-work-with-a-purpose-b.1/image-w640.avif",
        "1280": "test/renditions/about.aerial-work-with-a-purpose-b.1/image-w1280.avif",
        "1920": "test/renditions/about.aerial-work-with-a-purpose-b.1/image-w1920.avif"
      },
      "webp": {
        "640": "test/renditions/about.aerial-work-with-a-purpose-b.1/image-w640.webp",
        "1280": "test/renditions/about.aerial-work-with-a-purpose-b.1/image-w1280.webp",
        "1920": "test/renditions/about.aerial-work-with-a-purpose-b.1/image-w1920.webp"
      },
      "jpeg": {
        "640": "test/renditions/about.aerial-work-with-a-purpose-b.1/image-w640.jpg",
        "1280": "test/renditions/about.aerial-work-with-a-purpose-b.1/image-w1280.jpg",
        "1920": "test/renditions/about.aerial-work-with-a-purpose-b.1/image-w1920.jpg"
      }
    }
  },
  "capabilities.real-estate-aerial-media.1": {
    "image": {
      "avif": {
        "640": "test/renditions/capabilities.real-estate-aerial-media.1/image-w640.avif",
        "1280": "test/renditions/capabilities.real-estate-aerial-media.1/image-w1280.avif",
        "1920": "test/renditions/capabilities.real-estate-aerial-media.1/image-w1920.avif"
      },
      "webp": {
        "640": "test/renditions/capabilities.real-estate-aerial-media.1/image-w640.webp",
        "1280": "test/renditions/capabilities.real-estate-aerial-media.1/image-w1280.webp",
        "1920": "test/renditions/capabilities.real-estate-aerial-media.1/image-w1920.webp"
      },
      "jpeg": {
        "640": "test/renditions/capabilities.real-estate-aerial-media.1/image-w640.jpg",
        "1280": "test/renditions/capabilities.real-estate-aerial-media.1/image-w1280.jpg",
        "1920": "test/renditions/capabilities.real-estate-aerial-media.1/image-w1920.jpg"
      }
    }
  },
  "capabilities.construction-progress.1": {
    "image": {
      "avif": {
        "640": "test/renditions/capabilities.construction-progress.1/image-w640.avif",
        "1280": "test/renditions/capabilities.construction-progress.1/image-w1280.avif",
        "1920": "test/renditions/capabilities.construction-progress.1/image-w1920.avif"
      },
      "webp": {
        "640": "test/renditions/capabilities.construction-progress.1/image-w640.webp",
        "1280": "test/renditions/capabilities.construction-progress.1/image-w1280.webp",
        "1920": "test/renditions/capabilities.construction-progress.1/image-w1920.webp"
      },
      "jpeg": {
        "640": "test/renditions/capabilities.construction-progress.1/image-w640.jpg",
        "1280": "test/renditions/capabilities.construction-progress.1/image-w1280.jpg",
        "1920": "test/renditions/capabilities.construction-progress.1/image-w1920.jpg"
      }
    }
  },
  "capabilities.aerial-inspections.1": {
    "image": {
      "avif": {
        "640": "test/renditions/capabilities.aerial-inspections.1/image-w640.avif",
        "1280": "test/renditions/capabilities.aerial-inspections.1/image-w1280.avif",
        "1920": "test/renditions/capabilities.aerial-inspections.1/image-w1920.avif"
      },
      "webp": {
        "640": "test/renditions/capabilities.aerial-inspections.1/image-w640.webp",
        "1280": "test/renditions/capabilities.aerial-inspections.1/image-w1280.webp",
        "1920": "test/renditions/capabilities.aerial-inspections.1/image-w1920.webp"
      },
      "jpeg": {
        "640": "test/renditions/capabilities.aerial-inspections.1/image-w640.jpg",
        "1280": "test/renditions/capabilities.aerial-inspections.1/image-w1280.jpg",
        "1920": "test/renditions/capabilities.aerial-inspections.1/image-w1920.jpg"
      }
    }
  },
  "capabilities.roof-solar-visual-documentat.1": {
    "image": {
      "avif": {
        "640": "test/renditions/capabilities.roof-solar-visual-documentat.1/image-w640.avif",
        "1280": "test/renditions/capabilities.roof-solar-visual-documentat.1/image-w1280.avif",
        "1920": "test/renditions/capabilities.roof-solar-visual-documentat.1/image-w1920.avif"
      },
      "webp": {
        "640": "test/renditions/capabilities.roof-solar-visual-documentat.1/image-w640.webp",
        "1280": "test/renditions/capabilities.roof-solar-visual-documentat.1/image-w1280.webp",
        "1920": "test/renditions/capabilities.roof-solar-visual-documentat.1/image-w1920.webp"
      },
      "jpeg": {
        "640": "test/renditions/capabilities.roof-solar-visual-documentat.1/image-w640.jpg",
        "1280": "test/renditions/capabilities.roof-solar-visual-documentat.1/image-w1280.jpg",
        "1920": "test/renditions/capabilities.roof-solar-visual-documentat.1/image-w1920.jpg"
      }
    }
  },
  "capabilities.mapping-3d-site-models.1": {
    "image": {
      "avif": {
        "640": "test/renditions/capabilities.mapping-3d-site-models.1/image-w640.avif",
        "1280": "test/renditions/capabilities.mapping-3d-site-models.1/image-w1280.avif",
        "1920": "test/renditions/capabilities.mapping-3d-site-models.1/image-w1920.avif"
      },
      "webp": {
        "640": "test/renditions/capabilities.mapping-3d-site-models.1/image-w640.webp",
        "1280": "test/renditions/capabilities.mapping-3d-site-models.1/image-w1280.webp",
        "1920": "test/renditions/capabilities.mapping-3d-site-models.1/image-w1920.webp"
      },
      "jpeg": {
        "640": "test/renditions/capabilities.mapping-3d-site-models.1/image-w640.jpg",
        "1280": "test/renditions/capabilities.mapping-3d-site-models.1/image-w1280.jpg",
        "1920": "test/renditions/capabilities.mapping-3d-site-models.1/image-w1920.jpg"
      }
    }
  },
  "capabilities-mapping.useful-visual-context-with-c.1": {
    "image": {
      "avif": {
        "640": "test/renditions/capabilities-mapping.useful-visual-context-with-c.1/image-w640.avif",
        "1280": "test/renditions/capabilities-mapping.useful-visual-context-with-c.1/image-w1280.avif",
        "1920": "test/renditions/capabilities-mapping.useful-visual-context-with-c.1/image-w1920.avif"
      },
      "webp": {
        "640": "test/renditions/capabilities-mapping.useful-visual-context-with-c.1/image-w640.webp",
        "1280": "test/renditions/capabilities-mapping.useful-visual-context-with-c.1/image-w1280.webp",
        "1920": "test/renditions/capabilities-mapping.useful-visual-context-with-c.1/image-w1920.webp"
      },
      "jpeg": {
        "640": "test/renditions/capabilities-mapping.useful-visual-context-with-c.1/image-w640.jpg",
        "1280": "test/renditions/capabilities-mapping.useful-visual-context-with-c.1/image-w1280.jpg",
        "1920": "test/renditions/capabilities-mapping.useful-visual-context-with-c.1/image-w1920.jpg"
      }
    }
  },
  "capabilities-mapping.nadir-lawnmower.1": {
    "image": {
      "avif": {
        "640": "test/renditions/capabilities-mapping.nadir-lawnmower.1/image-w640.avif",
        "1280": "test/renditions/capabilities-mapping.nadir-lawnmower.1/image-w1280.avif",
        "1920": "test/renditions/capabilities-mapping.nadir-lawnmower.1/image-w1920.avif"
      },
      "webp": {
        "640": "test/renditions/capabilities-mapping.nadir-lawnmower.1/image-w640.webp",
        "1280": "test/renditions/capabilities-mapping.nadir-lawnmower.1/image-w1280.webp",
        "1920": "test/renditions/capabilities-mapping.nadir-lawnmower.1/image-w1920.webp"
      },
      "jpeg": {
        "640": "test/renditions/capabilities-mapping.nadir-lawnmower.1/image-w640.jpg",
        "1280": "test/renditions/capabilities-mapping.nadir-lawnmower.1/image-w1280.jpg",
        "1920": "test/renditions/capabilities-mapping.nadir-lawnmower.1/image-w1920.jpg"
      }
    }
  },
  "capabilities-mapping.coverage-across-the-site.1": {
    "image": {
      "avif": {
        "640": "test/renditions/capabilities-mapping.coverage-across-the-site.1/image-w640.avif",
        "1280": "test/renditions/capabilities-mapping.coverage-across-the-site.1/image-w1280.avif",
        "1920": "test/renditions/capabilities-mapping.coverage-across-the-site.1/image-w1920.avif"
      },
      "webp": {
        "640": "test/renditions/capabilities-mapping.coverage-across-the-site.1/image-w640.webp",
        "1280": "test/renditions/capabilities-mapping.coverage-across-the-site.1/image-w1280.webp",
        "1920": "test/renditions/capabilities-mapping.coverage-across-the-site.1/image-w1920.webp"
      },
      "jpeg": {
        "640": "test/renditions/capabilities-mapping.coverage-across-the-site.1/image-w640.jpg",
        "1280": "test/renditions/capabilities-mapping.coverage-across-the-site.1/image-w1280.jpg",
        "1920": "test/renditions/capabilities-mapping.coverage-across-the-site.1/image-w1920.jpg"
      }
    }
  },
  "capabilities-mapping.kuzuri-kijiji-east-orange.1": {
    "image": {
      "avif": {
        "640": "test/renditions/capabilities-mapping.kuzuri-kijiji-east-orange.1/image-w640.avif",
        "1280": "test/renditions/capabilities-mapping.kuzuri-kijiji-east-orange.1/image-w1280.avif",
        "1920": "test/renditions/capabilities-mapping.kuzuri-kijiji-east-orange.1/image-w1920.avif"
      },
      "webp": {
        "640": "test/renditions/capabilities-mapping.kuzuri-kijiji-east-orange.1/image-w640.webp",
        "1280": "test/renditions/capabilities-mapping.kuzuri-kijiji-east-orange.1/image-w1280.webp",
        "1920": "test/renditions/capabilities-mapping.kuzuri-kijiji-east-orange.1/image-w1920.webp"
      },
      "jpeg": {
        "640": "test/renditions/capabilities-mapping.kuzuri-kijiji-east-orange.1/image-w640.jpg",
        "1280": "test/renditions/capabilities-mapping.kuzuri-kijiji-east-orange.1/image-w1280.jpg",
        "1920": "test/renditions/capabilities-mapping.kuzuri-kijiji-east-orange.1/image-w1920.jpg"
      }
    }
  },
  "capabilities-mapping.other-paths.1": {
    "image": {
      "avif": {
        "640": "test/renditions/capabilities-mapping.other-paths.1/image-w640.avif",
        "1280": "test/renditions/capabilities-mapping.other-paths.1/image-w1280.avif",
        "1920": "test/renditions/capabilities-mapping.other-paths.1/image-w1920.avif"
      },
      "webp": {
        "640": "test/renditions/capabilities-mapping.other-paths.1/image-w640.webp",
        "1280": "test/renditions/capabilities-mapping.other-paths.1/image-w1280.webp",
        "1920": "test/renditions/capabilities-mapping.other-paths.1/image-w1920.webp"
      },
      "jpeg": {
        "640": "test/renditions/capabilities-mapping.other-paths.1/image-w640.jpg",
        "1280": "test/renditions/capabilities-mapping.other-paths.1/image-w1280.jpg",
        "1920": "test/renditions/capabilities-mapping.other-paths.1/image-w1920.jpg"
      }
    }
  },
  "capabilities-mapping.other-paths.2": {
    "image": {
      "avif": {
        "640": "test/renditions/capabilities-mapping.other-paths.2/image-w640.avif",
        "1280": "test/renditions/capabilities-mapping.other-paths.2/image-w1280.avif",
        "1920": "test/renditions/capabilities-mapping.other-paths.2/image-w1920.avif"
      },
      "webp": {
        "640": "test/renditions/capabilities-mapping.other-paths.2/image-w640.webp",
        "1280": "test/renditions/capabilities-mapping.other-paths.2/image-w1280.webp",
        "1920": "test/renditions/capabilities-mapping.other-paths.2/image-w1920.webp"
      },
      "jpeg": {
        "640": "test/renditions/capabilities-mapping.other-paths.2/image-w640.jpg",
        "1280": "test/renditions/capabilities-mapping.other-paths.2/image-w1280.jpg",
        "1920": "test/renditions/capabilities-mapping.other-paths.2/image-w1920.jpg"
      }
    }
  },
  "capabilities-mapping.other-paths.3": {
    "image": {
      "avif": {
        "640": "test/renditions/capabilities-mapping.other-paths.3/image-w640.avif",
        "1280": "test/renditions/capabilities-mapping.other-paths.3/image-w1280.avif",
        "1920": "test/renditions/capabilities-mapping.other-paths.3/image-w1920.avif"
      },
      "webp": {
        "640": "test/renditions/capabilities-mapping.other-paths.3/image-w640.webp",
        "1280": "test/renditions/capabilities-mapping.other-paths.3/image-w1280.webp",
        "1920": "test/renditions/capabilities-mapping.other-paths.3/image-w1920.webp"
      },
      "jpeg": {
        "640": "test/renditions/capabilities-mapping.other-paths.3/image-w640.jpg",
        "1280": "test/renditions/capabilities-mapping.other-paths.3/image-w1280.jpg",
        "1920": "test/renditions/capabilities-mapping.other-paths.3/image-w1920.jpg"
      }
    }
  },
  "trust.authorize.1": {
    "image": {
      "avif": {
        "640": "test/renditions/trust.authorize.1/image-w640.avif",
        "1280": "test/renditions/trust.authorize.1/image-w1280.avif",
        "1920": "test/renditions/trust.authorize.1/image-w1920.avif"
      },
      "webp": {
        "640": "test/renditions/trust.authorize.1/image-w640.webp",
        "1280": "test/renditions/trust.authorize.1/image-w1280.webp",
        "1920": "test/renditions/trust.authorize.1/image-w1920.webp"
      },
      "jpeg": {
        "640": "test/renditions/trust.authorize.1/image-w640.jpg",
        "1280": "test/renditions/trust.authorize.1/image-w1280.jpg",
        "1920": "test/renditions/trust.authorize.1/image-w1920.jpg"
      }
    }
  },
  "trust.what-we-review-before-commit.1": {
    "image": {
      "avif": {
        "640": "test/renditions/trust.what-we-review-before-commit.1/image-w640.avif",
        "1280": "test/renditions/trust.what-we-review-before-commit.1/image-w1280.avif",
        "1920": "test/renditions/trust.what-we-review-before-commit.1/image-w1920.avif"
      },
      "webp": {
        "640": "test/renditions/trust.what-we-review-before-commit.1/image-w640.webp",
        "1280": "test/renditions/trust.what-we-review-before-commit.1/image-w1280.webp",
        "1920": "test/renditions/trust.what-we-review-before-commit.1/image-w1920.webp"
      },
      "jpeg": {
        "640": "test/renditions/trust.what-we-review-before-commit.1/image-w640.jpg",
        "1280": "test/renditions/trust.what-we-review-before-commit.1/image-w1280.jpg",
        "1920": "test/renditions/trust.what-we-review-before-commit.1/image-w1920.jpg"
      }
    }
  },
  "work-bancroft-listing.what-this-capture-was-for.1": {
    "image": {
      "avif": {
        "640": "test/renditions/work-bancroft-listing.what-this-capture-was-for.1/image-w640.avif",
        "1280": "test/renditions/work-bancroft-listing.what-this-capture-was-for.1/image-w1280.avif",
        "1920": "test/renditions/work-bancroft-listing.what-this-capture-was-for.1/image-w1920.avif"
      },
      "webp": {
        "640": "test/renditions/work-bancroft-listing.what-this-capture-was-for.1/image-w640.webp",
        "1280": "test/renditions/work-bancroft-listing.what-this-capture-was-for.1/image-w1280.webp",
        "1920": "test/renditions/work-bancroft-listing.what-this-capture-was-for.1/image-w1920.webp"
      },
      "jpeg": {
        "640": "test/renditions/work-bancroft-listing.what-this-capture-was-for.1/image-w640.jpg",
        "1280": "test/renditions/work-bancroft-listing.what-this-capture-was-for.1/image-w1280.jpg",
        "1920": "test/renditions/work-bancroft-listing.what-this-capture-was-for.1/image-w1920.jpg"
      }
    }
  },
  "work-bancroft-listing.deliverable-stills.1": {
    "image": {
      "avif": {
        "640": "test/renditions/work-bancroft-listing.deliverable-stills.1/image-w640.avif",
        "1280": "test/renditions/work-bancroft-listing.deliverable-stills.1/image-w1280.avif",
        "1920": "test/renditions/work-bancroft-listing.deliverable-stills.1/image-w1920.avif"
      },
      "webp": {
        "640": "test/renditions/work-bancroft-listing.deliverable-stills.1/image-w640.webp",
        "1280": "test/renditions/work-bancroft-listing.deliverable-stills.1/image-w1280.webp",
        "1920": "test/renditions/work-bancroft-listing.deliverable-stills.1/image-w1920.webp"
      },
      "jpeg": {
        "640": "test/renditions/work-bancroft-listing.deliverable-stills.1/image-w640.jpg",
        "1280": "test/renditions/work-bancroft-listing.deliverable-stills.1/image-w1280.jpg",
        "1920": "test/renditions/work-bancroft-listing.deliverable-stills.1/image-w1920.jpg"
      }
    }
  },
  "work-bancroft-listing.deliverable-stills.2": {
    "image": {
      "avif": {
        "640": "test/renditions/work-bancroft-listing.deliverable-stills.2/image-w640.avif",
        "1280": "test/renditions/work-bancroft-listing.deliverable-stills.2/image-w1280.avif",
        "1920": "test/renditions/work-bancroft-listing.deliverable-stills.2/image-w1920.avif"
      },
      "webp": {
        "640": "test/renditions/work-bancroft-listing.deliverable-stills.2/image-w640.webp",
        "1280": "test/renditions/work-bancroft-listing.deliverable-stills.2/image-w1280.webp",
        "1920": "test/renditions/work-bancroft-listing.deliverable-stills.2/image-w1920.webp"
      },
      "jpeg": {
        "640": "test/renditions/work-bancroft-listing.deliverable-stills.2/image-w640.jpg",
        "1280": "test/renditions/work-bancroft-listing.deliverable-stills.2/image-w1280.jpg",
        "1920": "test/renditions/work-bancroft-listing.deliverable-stills.2/image-w1920.jpg"
      }
    }
  },
  "work-bancroft-listing.deliverable-stills.3": {
    "image": {
      "avif": {
        "640": "test/renditions/work-bancroft-listing.deliverable-stills.3/image-w640.avif",
        "1280": "test/renditions/work-bancroft-listing.deliverable-stills.3/image-w1280.avif",
        "1920": "test/renditions/work-bancroft-listing.deliverable-stills.3/image-w1920.avif"
      },
      "webp": {
        "640": "test/renditions/work-bancroft-listing.deliverable-stills.3/image-w640.webp",
        "1280": "test/renditions/work-bancroft-listing.deliverable-stills.3/image-w1280.webp",
        "1920": "test/renditions/work-bancroft-listing.deliverable-stills.3/image-w1920.webp"
      },
      "jpeg": {
        "640": "test/renditions/work-bancroft-listing.deliverable-stills.3/image-w640.jpg",
        "1280": "test/renditions/work-bancroft-listing.deliverable-stills.3/image-w1280.jpg",
        "1920": "test/renditions/work-bancroft-listing.deliverable-stills.3/image-w1920.jpg"
      }
    }
  },
  "work-bancroft-listing.more-work.1": {
    "image": {
      "avif": {
        "640": "test/renditions/work-bancroft-listing.more-work.1/image-w640.avif",
        "1280": "test/renditions/work-bancroft-listing.more-work.1/image-w1280.avif",
        "1920": "test/renditions/work-bancroft-listing.more-work.1/image-w1920.avif"
      },
      "webp": {
        "640": "test/renditions/work-bancroft-listing.more-work.1/image-w640.webp",
        "1280": "test/renditions/work-bancroft-listing.more-work.1/image-w1280.webp",
        "1920": "test/renditions/work-bancroft-listing.more-work.1/image-w1920.webp"
      },
      "jpeg": {
        "640": "test/renditions/work-bancroft-listing.more-work.1/image-w640.jpg",
        "1280": "test/renditions/work-bancroft-listing.more-work.1/image-w1280.jpg",
        "1920": "test/renditions/work-bancroft-listing.more-work.1/image-w1920.jpg"
      }
    }
  },
  "work-bancroft-listing.more-work.2": {
    "image": {
      "avif": {
        "640": "test/renditions/work-bancroft-listing.more-work.2/image-w640.avif",
        "1280": "test/renditions/work-bancroft-listing.more-work.2/image-w1280.avif",
        "1920": "test/renditions/work-bancroft-listing.more-work.2/image-w1920.avif"
      },
      "webp": {
        "640": "test/renditions/work-bancroft-listing.more-work.2/image-w640.webp",
        "1280": "test/renditions/work-bancroft-listing.more-work.2/image-w1280.webp",
        "1920": "test/renditions/work-bancroft-listing.more-work.2/image-w1920.webp"
      },
      "jpeg": {
        "640": "test/renditions/work-bancroft-listing.more-work.2/image-w640.jpg",
        "1280": "test/renditions/work-bancroft-listing.more-work.2/image-w1280.jpg",
        "1920": "test/renditions/work-bancroft-listing.more-work.2/image-w1920.jpg"
      }
    }
  },
  "work-bancroft-listing.more-work.3": {
    "image": {
      "avif": {
        "640": "test/renditions/work-bancroft-listing.more-work.3/image-w640.avif",
        "1280": "test/renditions/work-bancroft-listing.more-work.3/image-w1280.avif",
        "1920": "test/renditions/work-bancroft-listing.more-work.3/image-w1920.avif"
      },
      "webp": {
        "640": "test/renditions/work-bancroft-listing.more-work.3/image-w640.webp",
        "1280": "test/renditions/work-bancroft-listing.more-work.3/image-w1280.webp",
        "1920": "test/renditions/work-bancroft-listing.more-work.3/image-w1920.webp"
      },
      "jpeg": {
        "640": "test/renditions/work-bancroft-listing.more-work.3/image-w640.jpg",
        "1280": "test/renditions/work-bancroft-listing.more-work.3/image-w1280.jpg",
        "1920": "test/renditions/work-bancroft-listing.more-work.3/image-w1920.jpg"
      }
    }
  },
  "work-brick-church-village.what-this-capture-was-for.1": {
    "image": {
      "avif": {
        "640": "test/renditions/work-brick-church-village.what-this-capture-was-for.1/image-w640.avif",
        "1280": "test/renditions/work-brick-church-village.what-this-capture-was-for.1/image-w1280.avif",
        "1920": "test/renditions/work-brick-church-village.what-this-capture-was-for.1/image-w1920.avif"
      },
      "webp": {
        "640": "test/renditions/work-brick-church-village.what-this-capture-was-for.1/image-w640.webp",
        "1280": "test/renditions/work-brick-church-village.what-this-capture-was-for.1/image-w1280.webp",
        "1920": "test/renditions/work-brick-church-village.what-this-capture-was-for.1/image-w1920.webp"
      },
      "jpeg": {
        "640": "test/renditions/work-brick-church-village.what-this-capture-was-for.1/image-w640.jpg",
        "1280": "test/renditions/work-brick-church-village.what-this-capture-was-for.1/image-w1280.jpg",
        "1920": "test/renditions/work-brick-church-village.what-this-capture-was-for.1/image-w1920.jpg"
      }
    }
  },
  "work-brick-church-village.field-film.1": {
    "video": {
      "mp4_720": "test/renditions/work-brick-church-village.field-film.1/720.mp4",
      "mp4_1080": "test/renditions/work-brick-church-village.field-film.1/1080.mp4",
      "mobile_720": "test/renditions/work-brick-church-village.field-film.1/mobile-720.mp4",
      "mobile_1080": "test/renditions/work-brick-church-village.field-film.1/mobile-1080.mp4",
      "poster": {
        "avif": {
          "640": "test/renditions/work-brick-church-village.field-film.1/poster-w640.avif",
          "1280": "test/renditions/work-brick-church-village.field-film.1/poster-w1280.avif",
          "1920": "test/renditions/work-brick-church-village.field-film.1/poster-w1920.avif"
        },
        "webp": {
          "640": "test/renditions/work-brick-church-village.field-film.1/poster-w640.webp",
          "1280": "test/renditions/work-brick-church-village.field-film.1/poster-w1280.webp",
          "1920": "test/renditions/work-brick-church-village.field-film.1/poster-w1920.webp"
        },
        "jpeg": {
          "640": "test/renditions/work-brick-church-village.field-film.1/poster-w640.jpg",
          "1280": "test/renditions/work-brick-church-village.field-film.1/poster-w1280.jpg",
          "1920": "test/renditions/work-brick-church-village.field-film.1/poster-w1920.jpg"
        }
      }
    }
  },
  "work-brick-church-village.deliverable-stills.1": {
    "image": {
      "avif": {
        "640": "test/renditions/work-brick-church-village.deliverable-stills.1/image-w640.avif",
        "1280": "test/renditions/work-brick-church-village.deliverable-stills.1/image-w1280.avif",
        "1920": "test/renditions/work-brick-church-village.deliverable-stills.1/image-w1920.avif"
      },
      "webp": {
        "640": "test/renditions/work-brick-church-village.deliverable-stills.1/image-w640.webp",
        "1280": "test/renditions/work-brick-church-village.deliverable-stills.1/image-w1280.webp",
        "1920": "test/renditions/work-brick-church-village.deliverable-stills.1/image-w1920.webp"
      },
      "jpeg": {
        "640": "test/renditions/work-brick-church-village.deliverable-stills.1/image-w640.jpg",
        "1280": "test/renditions/work-brick-church-village.deliverable-stills.1/image-w1280.jpg",
        "1920": "test/renditions/work-brick-church-village.deliverable-stills.1/image-w1920.jpg"
      }
    }
  },
  "work-brick-church-village.deliverable-stills.2": {
    "image": {
      "avif": {
        "640": "test/renditions/work-brick-church-village.deliverable-stills.2/image-w640.avif",
        "1280": "test/renditions/work-brick-church-village.deliverable-stills.2/image-w1280.avif",
        "1920": "test/renditions/work-brick-church-village.deliverable-stills.2/image-w1920.avif"
      },
      "webp": {
        "640": "test/renditions/work-brick-church-village.deliverable-stills.2/image-w640.webp",
        "1280": "test/renditions/work-brick-church-village.deliverable-stills.2/image-w1280.webp",
        "1920": "test/renditions/work-brick-church-village.deliverable-stills.2/image-w1920.webp"
      },
      "jpeg": {
        "640": "test/renditions/work-brick-church-village.deliverable-stills.2/image-w640.jpg",
        "1280": "test/renditions/work-brick-church-village.deliverable-stills.2/image-w1280.jpg",
        "1920": "test/renditions/work-brick-church-village.deliverable-stills.2/image-w1920.jpg"
      }
    }
  },
  "work-brick-church-village.deliverable-stills.3": {
    "image": {
      "avif": {
        "640": "test/renditions/work-brick-church-village.deliverable-stills.3/image-w640.avif",
        "1280": "test/renditions/work-brick-church-village.deliverable-stills.3/image-w1280.avif",
        "1920": "test/renditions/work-brick-church-village.deliverable-stills.3/image-w1920.avif"
      },
      "webp": {
        "640": "test/renditions/work-brick-church-village.deliverable-stills.3/image-w640.webp",
        "1280": "test/renditions/work-brick-church-village.deliverable-stills.3/image-w1280.webp",
        "1920": "test/renditions/work-brick-church-village.deliverable-stills.3/image-w1920.webp"
      },
      "jpeg": {
        "640": "test/renditions/work-brick-church-village.deliverable-stills.3/image-w640.jpg",
        "1280": "test/renditions/work-brick-church-village.deliverable-stills.3/image-w1280.jpg",
        "1920": "test/renditions/work-brick-church-village.deliverable-stills.3/image-w1920.jpg"
      }
    }
  },
  "work-brick-church-village.deliverable-stills.4": {
    "image": {
      "avif": {
        "640": "test/renditions/work-brick-church-village.deliverable-stills.4/image-w640.avif",
        "1280": "test/renditions/work-brick-church-village.deliverable-stills.4/image-w1280.avif",
        "1920": "test/renditions/work-brick-church-village.deliverable-stills.4/image-w1920.avif"
      },
      "webp": {
        "640": "test/renditions/work-brick-church-village.deliverable-stills.4/image-w640.webp",
        "1280": "test/renditions/work-brick-church-village.deliverable-stills.4/image-w1280.webp",
        "1920": "test/renditions/work-brick-church-village.deliverable-stills.4/image-w1920.webp"
      },
      "jpeg": {
        "640": "test/renditions/work-brick-church-village.deliverable-stills.4/image-w640.jpg",
        "1280": "test/renditions/work-brick-church-village.deliverable-stills.4/image-w1280.jpg",
        "1920": "test/renditions/work-brick-church-village.deliverable-stills.4/image-w1920.jpg"
      }
    }
  },
  "work-brick-church-village.more-work.1": {
    "image": {
      "avif": {
        "640": "test/renditions/work-brick-church-village.more-work.1/image-w640.avif",
        "1280": "test/renditions/work-brick-church-village.more-work.1/image-w1280.avif",
        "1920": "test/renditions/work-brick-church-village.more-work.1/image-w1920.avif"
      },
      "webp": {
        "640": "test/renditions/work-brick-church-village.more-work.1/image-w640.webp",
        "1280": "test/renditions/work-brick-church-village.more-work.1/image-w1280.webp",
        "1920": "test/renditions/work-brick-church-village.more-work.1/image-w1920.webp"
      },
      "jpeg": {
        "640": "test/renditions/work-brick-church-village.more-work.1/image-w640.jpg",
        "1280": "test/renditions/work-brick-church-village.more-work.1/image-w1280.jpg",
        "1920": "test/renditions/work-brick-church-village.more-work.1/image-w1920.jpg"
      }
    }
  },
  "work-brick-church-village.more-work.2": {
    "image": {
      "avif": {
        "640": "test/renditions/work-brick-church-village.more-work.2/image-w640.avif",
        "1280": "test/renditions/work-brick-church-village.more-work.2/image-w1280.avif",
        "1920": "test/renditions/work-brick-church-village.more-work.2/image-w1920.avif"
      },
      "webp": {
        "640": "test/renditions/work-brick-church-village.more-work.2/image-w640.webp",
        "1280": "test/renditions/work-brick-church-village.more-work.2/image-w1280.webp",
        "1920": "test/renditions/work-brick-church-village.more-work.2/image-w1920.webp"
      },
      "jpeg": {
        "640": "test/renditions/work-brick-church-village.more-work.2/image-w640.jpg",
        "1280": "test/renditions/work-brick-church-village.more-work.2/image-w1280.jpg",
        "1920": "test/renditions/work-brick-church-village.more-work.2/image-w1920.jpg"
      }
    }
  },
  "work-brick-church-village.more-work.3": {
    "image": {
      "avif": {
        "640": "test/renditions/work-brick-church-village.more-work.3/image-w640.avif",
        "1280": "test/renditions/work-brick-church-village.more-work.3/image-w1280.avif",
        "1920": "test/renditions/work-brick-church-village.more-work.3/image-w1920.avif"
      },
      "webp": {
        "640": "test/renditions/work-brick-church-village.more-work.3/image-w640.webp",
        "1280": "test/renditions/work-brick-church-village.more-work.3/image-w1280.webp",
        "1920": "test/renditions/work-brick-church-village.more-work.3/image-w1920.webp"
      },
      "jpeg": {
        "640": "test/renditions/work-brick-church-village.more-work.3/image-w640.jpg",
        "1280": "test/renditions/work-brick-church-village.more-work.3/image-w1280.jpg",
        "1920": "test/renditions/work-brick-church-village.more-work.3/image-w1920.jpg"
      }
    }
  },
  "work-city-context.what-this-capture-was-for.1": {
    "image": {
      "avif": {
        "640": "test/renditions/work-city-context.what-this-capture-was-for.1/image-w640.avif",
        "1280": "test/renditions/work-city-context.what-this-capture-was-for.1/image-w1280.avif",
        "1920": "test/renditions/work-city-context.what-this-capture-was-for.1/image-w1920.avif"
      },
      "webp": {
        "640": "test/renditions/work-city-context.what-this-capture-was-for.1/image-w640.webp",
        "1280": "test/renditions/work-city-context.what-this-capture-was-for.1/image-w1280.webp",
        "1920": "test/renditions/work-city-context.what-this-capture-was-for.1/image-w1920.webp"
      },
      "jpeg": {
        "640": "test/renditions/work-city-context.what-this-capture-was-for.1/image-w640.jpg",
        "1280": "test/renditions/work-city-context.what-this-capture-was-for.1/image-w1280.jpg",
        "1920": "test/renditions/work-city-context.what-this-capture-was-for.1/image-w1920.jpg"
      }
    }
  },
  "work-city-context.deliverable-stills.1": {
    "image": {
      "avif": {
        "640": "test/renditions/work-city-context.deliverable-stills.1/image-w640.avif",
        "1280": "test/renditions/work-city-context.deliverable-stills.1/image-w1280.avif",
        "1920": "test/renditions/work-city-context.deliverable-stills.1/image-w1920.avif"
      },
      "webp": {
        "640": "test/renditions/work-city-context.deliverable-stills.1/image-w640.webp",
        "1280": "test/renditions/work-city-context.deliverable-stills.1/image-w1280.webp",
        "1920": "test/renditions/work-city-context.deliverable-stills.1/image-w1920.webp"
      },
      "jpeg": {
        "640": "test/renditions/work-city-context.deliverable-stills.1/image-w640.jpg",
        "1280": "test/renditions/work-city-context.deliverable-stills.1/image-w1280.jpg",
        "1920": "test/renditions/work-city-context.deliverable-stills.1/image-w1920.jpg"
      }
    }
  },
  "work-city-context.deliverable-stills.2": {
    "image": {
      "avif": {
        "640": "test/renditions/work-city-context.deliverable-stills.2/image-w640.avif",
        "1280": "test/renditions/work-city-context.deliverable-stills.2/image-w1280.avif",
        "1920": "test/renditions/work-city-context.deliverable-stills.2/image-w1920.avif"
      },
      "webp": {
        "640": "test/renditions/work-city-context.deliverable-stills.2/image-w640.webp",
        "1280": "test/renditions/work-city-context.deliverable-stills.2/image-w1280.webp",
        "1920": "test/renditions/work-city-context.deliverable-stills.2/image-w1920.webp"
      },
      "jpeg": {
        "640": "test/renditions/work-city-context.deliverable-stills.2/image-w640.jpg",
        "1280": "test/renditions/work-city-context.deliverable-stills.2/image-w1280.jpg",
        "1920": "test/renditions/work-city-context.deliverable-stills.2/image-w1920.jpg"
      }
    }
  },
  "work-city-context.deliverable-stills.3": {
    "image": {
      "avif": {
        "640": "test/renditions/work-city-context.deliverable-stills.3/image-w640.avif",
        "1280": "test/renditions/work-city-context.deliverable-stills.3/image-w1280.avif",
        "1920": "test/renditions/work-city-context.deliverable-stills.3/image-w1920.avif"
      },
      "webp": {
        "640": "test/renditions/work-city-context.deliverable-stills.3/image-w640.webp",
        "1280": "test/renditions/work-city-context.deliverable-stills.3/image-w1280.webp",
        "1920": "test/renditions/work-city-context.deliverable-stills.3/image-w1920.webp"
      },
      "jpeg": {
        "640": "test/renditions/work-city-context.deliverable-stills.3/image-w640.jpg",
        "1280": "test/renditions/work-city-context.deliverable-stills.3/image-w1280.jpg",
        "1920": "test/renditions/work-city-context.deliverable-stills.3/image-w1920.jpg"
      }
    }
  },
  "work-city-context.more-work.1": {
    "image": {
      "avif": {
        "640": "test/renditions/work-city-context.more-work.1/image-w640.avif",
        "1280": "test/renditions/work-city-context.more-work.1/image-w1280.avif",
        "1920": "test/renditions/work-city-context.more-work.1/image-w1920.avif"
      },
      "webp": {
        "640": "test/renditions/work-city-context.more-work.1/image-w640.webp",
        "1280": "test/renditions/work-city-context.more-work.1/image-w1280.webp",
        "1920": "test/renditions/work-city-context.more-work.1/image-w1920.webp"
      },
      "jpeg": {
        "640": "test/renditions/work-city-context.more-work.1/image-w640.jpg",
        "1280": "test/renditions/work-city-context.more-work.1/image-w1280.jpg",
        "1920": "test/renditions/work-city-context.more-work.1/image-w1920.jpg"
      }
    }
  },
  "work-city-context.more-work.2": {
    "image": {
      "avif": {
        "640": "test/renditions/work-city-context.more-work.2/image-w640.avif",
        "1280": "test/renditions/work-city-context.more-work.2/image-w1280.avif",
        "1920": "test/renditions/work-city-context.more-work.2/image-w1920.avif"
      },
      "webp": {
        "640": "test/renditions/work-city-context.more-work.2/image-w640.webp",
        "1280": "test/renditions/work-city-context.more-work.2/image-w1280.webp",
        "1920": "test/renditions/work-city-context.more-work.2/image-w1920.webp"
      },
      "jpeg": {
        "640": "test/renditions/work-city-context.more-work.2/image-w640.jpg",
        "1280": "test/renditions/work-city-context.more-work.2/image-w1280.jpg",
        "1920": "test/renditions/work-city-context.more-work.2/image-w1920.jpg"
      }
    }
  },
  "work-city-context.more-work.3": {
    "image": {
      "avif": {
        "640": "test/renditions/work-city-context.more-work.3/image-w640.avif",
        "1280": "test/renditions/work-city-context.more-work.3/image-w1280.avif",
        "1920": "test/renditions/work-city-context.more-work.3/image-w1920.avif"
      },
      "webp": {
        "640": "test/renditions/work-city-context.more-work.3/image-w640.webp",
        "1280": "test/renditions/work-city-context.more-work.3/image-w1280.webp",
        "1920": "test/renditions/work-city-context.more-work.3/image-w1920.webp"
      },
      "jpeg": {
        "640": "test/renditions/work-city-context.more-work.3/image-w640.jpg",
        "1280": "test/renditions/work-city-context.more-work.3/image-w1280.jpg",
        "1920": "test/renditions/work-city-context.more-work.3/image-w1920.jpg"
      }
    }
  },
  "work-civic-campus.what-this-capture-was-for.1": {
    "image": {
      "avif": {
        "640": "test/renditions/work-civic-campus.what-this-capture-was-for.1/image-w640.avif",
        "1280": "test/renditions/work-civic-campus.what-this-capture-was-for.1/image-w1280.avif",
        "1920": "test/renditions/work-civic-campus.what-this-capture-was-for.1/image-w1920.avif"
      },
      "webp": {
        "640": "test/renditions/work-civic-campus.what-this-capture-was-for.1/image-w640.webp",
        "1280": "test/renditions/work-civic-campus.what-this-capture-was-for.1/image-w1280.webp",
        "1920": "test/renditions/work-civic-campus.what-this-capture-was-for.1/image-w1920.webp"
      },
      "jpeg": {
        "640": "test/renditions/work-civic-campus.what-this-capture-was-for.1/image-w640.jpg",
        "1280": "test/renditions/work-civic-campus.what-this-capture-was-for.1/image-w1280.jpg",
        "1920": "test/renditions/work-civic-campus.what-this-capture-was-for.1/image-w1920.jpg"
      }
    }
  },
  "work-civic-campus.deliverable-stills.1": {
    "image": {
      "avif": {
        "640": "test/renditions/work-civic-campus.deliverable-stills.1/image-w640.avif",
        "1280": "test/renditions/work-civic-campus.deliverable-stills.1/image-w1280.avif",
        "1920": "test/renditions/work-civic-campus.deliverable-stills.1/image-w1920.avif"
      },
      "webp": {
        "640": "test/renditions/work-civic-campus.deliverable-stills.1/image-w640.webp",
        "1280": "test/renditions/work-civic-campus.deliverable-stills.1/image-w1280.webp",
        "1920": "test/renditions/work-civic-campus.deliverable-stills.1/image-w1920.webp"
      },
      "jpeg": {
        "640": "test/renditions/work-civic-campus.deliverable-stills.1/image-w640.jpg",
        "1280": "test/renditions/work-civic-campus.deliverable-stills.1/image-w1280.jpg",
        "1920": "test/renditions/work-civic-campus.deliverable-stills.1/image-w1920.jpg"
      }
    }
  },
  "work-civic-campus.more-work.1": {
    "image": {
      "avif": {
        "640": "test/renditions/work-civic-campus.more-work.1/image-w640.avif",
        "1280": "test/renditions/work-civic-campus.more-work.1/image-w1280.avif",
        "1920": "test/renditions/work-civic-campus.more-work.1/image-w1920.avif"
      },
      "webp": {
        "640": "test/renditions/work-civic-campus.more-work.1/image-w640.webp",
        "1280": "test/renditions/work-civic-campus.more-work.1/image-w1280.webp",
        "1920": "test/renditions/work-civic-campus.more-work.1/image-w1920.webp"
      },
      "jpeg": {
        "640": "test/renditions/work-civic-campus.more-work.1/image-w640.jpg",
        "1280": "test/renditions/work-civic-campus.more-work.1/image-w1280.jpg",
        "1920": "test/renditions/work-civic-campus.more-work.1/image-w1920.jpg"
      }
    }
  },
  "work-civic-campus.more-work.2": {
    "image": {
      "avif": {
        "640": "test/renditions/work-civic-campus.more-work.2/image-w640.avif",
        "1280": "test/renditions/work-civic-campus.more-work.2/image-w1280.avif",
        "1920": "test/renditions/work-civic-campus.more-work.2/image-w1920.avif"
      },
      "webp": {
        "640": "test/renditions/work-civic-campus.more-work.2/image-w640.webp",
        "1280": "test/renditions/work-civic-campus.more-work.2/image-w1280.webp",
        "1920": "test/renditions/work-civic-campus.more-work.2/image-w1920.webp"
      },
      "jpeg": {
        "640": "test/renditions/work-civic-campus.more-work.2/image-w640.jpg",
        "1280": "test/renditions/work-civic-campus.more-work.2/image-w1280.jpg",
        "1920": "test/renditions/work-civic-campus.more-work.2/image-w1920.jpg"
      }
    }
  },
  "work-civic-campus.more-work.3": {
    "image": {
      "avif": {
        "640": "test/renditions/work-civic-campus.more-work.3/image-w640.avif",
        "1280": "test/renditions/work-civic-campus.more-work.3/image-w1280.avif",
        "1920": "test/renditions/work-civic-campus.more-work.3/image-w1920.avif"
      },
      "webp": {
        "640": "test/renditions/work-civic-campus.more-work.3/image-w640.webp",
        "1280": "test/renditions/work-civic-campus.more-work.3/image-w1280.webp",
        "1920": "test/renditions/work-civic-campus.more-work.3/image-w1920.webp"
      },
      "jpeg": {
        "640": "test/renditions/work-civic-campus.more-work.3/image-w640.jpg",
        "1280": "test/renditions/work-civic-campus.more-work.3/image-w1280.jpg",
        "1920": "test/renditions/work-civic-campus.more-work.3/image-w1920.jpg"
      }
    }
  },
  "work-commercial-plaza.what-this-capture-was-for.1": {
    "image": {
      "avif": {
        "640": "test/renditions/work-commercial-plaza.what-this-capture-was-for.1/image-w640.avif",
        "1280": "test/renditions/work-commercial-plaza.what-this-capture-was-for.1/image-w1280.avif",
        "1920": "test/renditions/work-commercial-plaza.what-this-capture-was-for.1/image-w1920.avif"
      },
      "webp": {
        "640": "test/renditions/work-commercial-plaza.what-this-capture-was-for.1/image-w640.webp",
        "1280": "test/renditions/work-commercial-plaza.what-this-capture-was-for.1/image-w1280.webp",
        "1920": "test/renditions/work-commercial-plaza.what-this-capture-was-for.1/image-w1920.webp"
      },
      "jpeg": {
        "640": "test/renditions/work-commercial-plaza.what-this-capture-was-for.1/image-w640.jpg",
        "1280": "test/renditions/work-commercial-plaza.what-this-capture-was-for.1/image-w1280.jpg",
        "1920": "test/renditions/work-commercial-plaza.what-this-capture-was-for.1/image-w1920.jpg"
      }
    }
  },
  "work-commercial-plaza.deliverable-stills.1": {
    "image": {
      "avif": {
        "640": "test/renditions/work-commercial-plaza.deliverable-stills.1/image-w640.avif",
        "1280": "test/renditions/work-commercial-plaza.deliverable-stills.1/image-w1280.avif",
        "1920": "test/renditions/work-commercial-plaza.deliverable-stills.1/image-w1920.avif"
      },
      "webp": {
        "640": "test/renditions/work-commercial-plaza.deliverable-stills.1/image-w640.webp",
        "1280": "test/renditions/work-commercial-plaza.deliverable-stills.1/image-w1280.webp",
        "1920": "test/renditions/work-commercial-plaza.deliverable-stills.1/image-w1920.webp"
      },
      "jpeg": {
        "640": "test/renditions/work-commercial-plaza.deliverable-stills.1/image-w640.jpg",
        "1280": "test/renditions/work-commercial-plaza.deliverable-stills.1/image-w1280.jpg",
        "1920": "test/renditions/work-commercial-plaza.deliverable-stills.1/image-w1920.jpg"
      }
    }
  },
  "work-commercial-plaza.more-work.1": {
    "image": {
      "avif": {
        "640": "test/renditions/work-commercial-plaza.more-work.1/image-w640.avif",
        "1280": "test/renditions/work-commercial-plaza.more-work.1/image-w1280.avif",
        "1920": "test/renditions/work-commercial-plaza.more-work.1/image-w1920.avif"
      },
      "webp": {
        "640": "test/renditions/work-commercial-plaza.more-work.1/image-w640.webp",
        "1280": "test/renditions/work-commercial-plaza.more-work.1/image-w1280.webp",
        "1920": "test/renditions/work-commercial-plaza.more-work.1/image-w1920.webp"
      },
      "jpeg": {
        "640": "test/renditions/work-commercial-plaza.more-work.1/image-w640.jpg",
        "1280": "test/renditions/work-commercial-plaza.more-work.1/image-w1280.jpg",
        "1920": "test/renditions/work-commercial-plaza.more-work.1/image-w1920.jpg"
      }
    }
  },
  "work-commercial-plaza.more-work.2": {
    "image": {
      "avif": {
        "640": "test/renditions/work-commercial-plaza.more-work.2/image-w640.avif",
        "1280": "test/renditions/work-commercial-plaza.more-work.2/image-w1280.avif",
        "1920": "test/renditions/work-commercial-plaza.more-work.2/image-w1920.avif"
      },
      "webp": {
        "640": "test/renditions/work-commercial-plaza.more-work.2/image-w640.webp",
        "1280": "test/renditions/work-commercial-plaza.more-work.2/image-w1280.webp",
        "1920": "test/renditions/work-commercial-plaza.more-work.2/image-w1920.webp"
      },
      "jpeg": {
        "640": "test/renditions/work-commercial-plaza.more-work.2/image-w640.jpg",
        "1280": "test/renditions/work-commercial-plaza.more-work.2/image-w1280.jpg",
        "1920": "test/renditions/work-commercial-plaza.more-work.2/image-w1920.jpg"
      }
    }
  },
  "work-commercial-plaza.more-work.3": {
    "image": {
      "avif": {
        "640": "test/renditions/work-commercial-plaza.more-work.3/image-w640.avif",
        "1280": "test/renditions/work-commercial-plaza.more-work.3/image-w1280.avif",
        "1920": "test/renditions/work-commercial-plaza.more-work.3/image-w1920.avif"
      },
      "webp": {
        "640": "test/renditions/work-commercial-plaza.more-work.3/image-w640.webp",
        "1280": "test/renditions/work-commercial-plaza.more-work.3/image-w1280.webp",
        "1920": "test/renditions/work-commercial-plaza.more-work.3/image-w1920.webp"
      },
      "jpeg": {
        "640": "test/renditions/work-commercial-plaza.more-work.3/image-w640.jpg",
        "1280": "test/renditions/work-commercial-plaza.more-work.3/image-w1280.jpg",
        "1920": "test/renditions/work-commercial-plaza.more-work.3/image-w1920.jpg"
      }
    }
  },
  "work-kuzuri-kijiji.what-this-capture-was-for.1": {
    "image": {
      "avif": {
        "640": "test/renditions/work-kuzuri-kijiji.what-this-capture-was-for.1/image-w640.avif",
        "1280": "test/renditions/work-kuzuri-kijiji.what-this-capture-was-for.1/image-w1280.avif",
        "1920": "test/renditions/work-kuzuri-kijiji.what-this-capture-was-for.1/image-w1920.avif"
      },
      "webp": {
        "640": "test/renditions/work-kuzuri-kijiji.what-this-capture-was-for.1/image-w640.webp",
        "1280": "test/renditions/work-kuzuri-kijiji.what-this-capture-was-for.1/image-w1280.webp",
        "1920": "test/renditions/work-kuzuri-kijiji.what-this-capture-was-for.1/image-w1920.webp"
      },
      "jpeg": {
        "640": "test/renditions/work-kuzuri-kijiji.what-this-capture-was-for.1/image-w640.jpg",
        "1280": "test/renditions/work-kuzuri-kijiji.what-this-capture-was-for.1/image-w1280.jpg",
        "1920": "test/renditions/work-kuzuri-kijiji.what-this-capture-was-for.1/image-w1920.jpg"
      }
    }
  },
  "work-kuzuri-kijiji.nadir-lawnmower.1": {
    "image": {
      "avif": {
        "640": "test/renditions/work-kuzuri-kijiji.nadir-lawnmower.1/image-w640.avif",
        "1280": "test/renditions/work-kuzuri-kijiji.nadir-lawnmower.1/image-w1280.avif",
        "1920": "test/renditions/work-kuzuri-kijiji.nadir-lawnmower.1/image-w1920.avif"
      },
      "webp": {
        "640": "test/renditions/work-kuzuri-kijiji.nadir-lawnmower.1/image-w640.webp",
        "1280": "test/renditions/work-kuzuri-kijiji.nadir-lawnmower.1/image-w1280.webp",
        "1920": "test/renditions/work-kuzuri-kijiji.nadir-lawnmower.1/image-w1920.webp"
      },
      "jpeg": {
        "640": "test/renditions/work-kuzuri-kijiji.nadir-lawnmower.1/image-w640.jpg",
        "1280": "test/renditions/work-kuzuri-kijiji.nadir-lawnmower.1/image-w1280.jpg",
        "1920": "test/renditions/work-kuzuri-kijiji.nadir-lawnmower.1/image-w1920.jpg"
      }
    }
  },
  "work-kuzuri-kijiji.one-capture-separate-deliver.1": {
    "image": {
      "avif": {
        "640": "test/renditions/work-kuzuri-kijiji.one-capture-separate-deliver.1/image-w640.avif",
        "1280": "test/renditions/work-kuzuri-kijiji.one-capture-separate-deliver.1/image-w1280.avif",
        "1920": "test/renditions/work-kuzuri-kijiji.one-capture-separate-deliver.1/image-w1920.avif"
      },
      "webp": {
        "640": "test/renditions/work-kuzuri-kijiji.one-capture-separate-deliver.1/image-w640.webp",
        "1280": "test/renditions/work-kuzuri-kijiji.one-capture-separate-deliver.1/image-w1280.webp",
        "1920": "test/renditions/work-kuzuri-kijiji.one-capture-separate-deliver.1/image-w1920.webp"
      },
      "jpeg": {
        "640": "test/renditions/work-kuzuri-kijiji.one-capture-separate-deliver.1/image-w640.jpg",
        "1280": "test/renditions/work-kuzuri-kijiji.one-capture-separate-deliver.1/image-w1280.jpg",
        "1920": "test/renditions/work-kuzuri-kijiji.one-capture-separate-deliver.1/image-w1920.jpg"
      }
    }
  },
  "work-kuzuri-kijiji.coverage-across-the-captured.1": {
    "image": {
      "avif": {
        "640": "test/renditions/work-kuzuri-kijiji.coverage-across-the-captured.1/image-w640.avif",
        "1280": "test/renditions/work-kuzuri-kijiji.coverage-across-the-captured.1/image-w1280.avif",
        "1920": "test/renditions/work-kuzuri-kijiji.coverage-across-the-captured.1/image-w1920.avif"
      },
      "webp": {
        "640": "test/renditions/work-kuzuri-kijiji.coverage-across-the-captured.1/image-w640.webp",
        "1280": "test/renditions/work-kuzuri-kijiji.coverage-across-the-captured.1/image-w1280.webp",
        "1920": "test/renditions/work-kuzuri-kijiji.coverage-across-the-captured.1/image-w1920.webp"
      },
      "jpeg": {
        "640": "test/renditions/work-kuzuri-kijiji.coverage-across-the-captured.1/image-w640.jpg",
        "1280": "test/renditions/work-kuzuri-kijiji.coverage-across-the-captured.1/image-w1280.jpg",
        "1920": "test/renditions/work-kuzuri-kijiji.coverage-across-the-captured.1/image-w1920.jpg"
      }
    }
  },
  "work-kuzuri-kijiji.deliverable-stills.1": {
    "image": {
      "avif": {
        "640": "test/renditions/work-kuzuri-kijiji.deliverable-stills.1/image-w640.avif",
        "1280": "test/renditions/work-kuzuri-kijiji.deliverable-stills.1/image-w1280.avif",
        "1920": "test/renditions/work-kuzuri-kijiji.deliverable-stills.1/image-w1920.avif"
      },
      "webp": {
        "640": "test/renditions/work-kuzuri-kijiji.deliverable-stills.1/image-w640.webp",
        "1280": "test/renditions/work-kuzuri-kijiji.deliverable-stills.1/image-w1280.webp",
        "1920": "test/renditions/work-kuzuri-kijiji.deliverable-stills.1/image-w1920.webp"
      },
      "jpeg": {
        "640": "test/renditions/work-kuzuri-kijiji.deliverable-stills.1/image-w640.jpg",
        "1280": "test/renditions/work-kuzuri-kijiji.deliverable-stills.1/image-w1280.jpg",
        "1920": "test/renditions/work-kuzuri-kijiji.deliverable-stills.1/image-w1920.jpg"
      }
    }
  },
  "work-kuzuri-kijiji.deliverable-stills.2": {
    "image": {
      "avif": {
        "640": "test/renditions/work-kuzuri-kijiji.deliverable-stills.2/image-w640.avif",
        "1280": "test/renditions/work-kuzuri-kijiji.deliverable-stills.2/image-w1280.avif",
        "1920": "test/renditions/work-kuzuri-kijiji.deliverable-stills.2/image-w1920.avif"
      },
      "webp": {
        "640": "test/renditions/work-kuzuri-kijiji.deliverable-stills.2/image-w640.webp",
        "1280": "test/renditions/work-kuzuri-kijiji.deliverable-stills.2/image-w1280.webp",
        "1920": "test/renditions/work-kuzuri-kijiji.deliverable-stills.2/image-w1920.webp"
      },
      "jpeg": {
        "640": "test/renditions/work-kuzuri-kijiji.deliverable-stills.2/image-w640.jpg",
        "1280": "test/renditions/work-kuzuri-kijiji.deliverable-stills.2/image-w1280.jpg",
        "1920": "test/renditions/work-kuzuri-kijiji.deliverable-stills.2/image-w1920.jpg"
      }
    }
  },
  "work-kuzuri-kijiji.deliverable-stills.3": {
    "image": {
      "avif": {
        "640": "test/renditions/work-kuzuri-kijiji.deliverable-stills.3/image-w640.avif",
        "1280": "test/renditions/work-kuzuri-kijiji.deliverable-stills.3/image-w1280.avif",
        "1920": "test/renditions/work-kuzuri-kijiji.deliverable-stills.3/image-w1920.avif"
      },
      "webp": {
        "640": "test/renditions/work-kuzuri-kijiji.deliverable-stills.3/image-w640.webp",
        "1280": "test/renditions/work-kuzuri-kijiji.deliverable-stills.3/image-w1280.webp",
        "1920": "test/renditions/work-kuzuri-kijiji.deliverable-stills.3/image-w1920.webp"
      },
      "jpeg": {
        "640": "test/renditions/work-kuzuri-kijiji.deliverable-stills.3/image-w640.jpg",
        "1280": "test/renditions/work-kuzuri-kijiji.deliverable-stills.3/image-w1280.jpg",
        "1920": "test/renditions/work-kuzuri-kijiji.deliverable-stills.3/image-w1920.jpg"
      }
    }
  },
  "work-kuzuri-kijiji.more-work.1": {
    "image": {
      "avif": {
        "640": "test/renditions/work-kuzuri-kijiji.more-work.1/image-w640.avif",
        "1280": "test/renditions/work-kuzuri-kijiji.more-work.1/image-w1280.avif",
        "1920": "test/renditions/work-kuzuri-kijiji.more-work.1/image-w1920.avif"
      },
      "webp": {
        "640": "test/renditions/work-kuzuri-kijiji.more-work.1/image-w640.webp",
        "1280": "test/renditions/work-kuzuri-kijiji.more-work.1/image-w1280.webp",
        "1920": "test/renditions/work-kuzuri-kijiji.more-work.1/image-w1920.webp"
      },
      "jpeg": {
        "640": "test/renditions/work-kuzuri-kijiji.more-work.1/image-w640.jpg",
        "1280": "test/renditions/work-kuzuri-kijiji.more-work.1/image-w1280.jpg",
        "1920": "test/renditions/work-kuzuri-kijiji.more-work.1/image-w1920.jpg"
      }
    }
  },
  "work-kuzuri-kijiji.more-work.2": {
    "image": {
      "avif": {
        "640": "test/renditions/work-kuzuri-kijiji.more-work.2/image-w640.avif",
        "1280": "test/renditions/work-kuzuri-kijiji.more-work.2/image-w1280.avif",
        "1920": "test/renditions/work-kuzuri-kijiji.more-work.2/image-w1920.avif"
      },
      "webp": {
        "640": "test/renditions/work-kuzuri-kijiji.more-work.2/image-w640.webp",
        "1280": "test/renditions/work-kuzuri-kijiji.more-work.2/image-w1280.webp",
        "1920": "test/renditions/work-kuzuri-kijiji.more-work.2/image-w1920.webp"
      },
      "jpeg": {
        "640": "test/renditions/work-kuzuri-kijiji.more-work.2/image-w640.jpg",
        "1280": "test/renditions/work-kuzuri-kijiji.more-work.2/image-w1280.jpg",
        "1920": "test/renditions/work-kuzuri-kijiji.more-work.2/image-w1920.jpg"
      }
    }
  },
  "work-kuzuri-kijiji.more-work.3": {
    "image": {
      "avif": {
        "640": "test/renditions/work-kuzuri-kijiji.more-work.3/image-w640.avif",
        "1280": "test/renditions/work-kuzuri-kijiji.more-work.3/image-w1280.avif",
        "1920": "test/renditions/work-kuzuri-kijiji.more-work.3/image-w1920.avif"
      },
      "webp": {
        "640": "test/renditions/work-kuzuri-kijiji.more-work.3/image-w640.webp",
        "1280": "test/renditions/work-kuzuri-kijiji.more-work.3/image-w1280.webp",
        "1920": "test/renditions/work-kuzuri-kijiji.more-work.3/image-w1920.webp"
      },
      "jpeg": {
        "640": "test/renditions/work-kuzuri-kijiji.more-work.3/image-w640.jpg",
        "1280": "test/renditions/work-kuzuri-kijiji.more-work.3/image-w1280.jpg",
        "1920": "test/renditions/work-kuzuri-kijiji.more-work.3/image-w1920.jpg"
      }
    }
  },
  "work-night-highway.what-this-capture-was-for.1": {
    "image": {
      "avif": {
        "640": "test/renditions/work-night-highway.what-this-capture-was-for.1/image-w640.avif",
        "1280": "test/renditions/work-night-highway.what-this-capture-was-for.1/image-w1280.avif",
        "1920": "test/renditions/work-night-highway.what-this-capture-was-for.1/image-w1920.avif"
      },
      "webp": {
        "640": "test/renditions/work-night-highway.what-this-capture-was-for.1/image-w640.webp",
        "1280": "test/renditions/work-night-highway.what-this-capture-was-for.1/image-w1280.webp",
        "1920": "test/renditions/work-night-highway.what-this-capture-was-for.1/image-w1920.webp"
      },
      "jpeg": {
        "640": "test/renditions/work-night-highway.what-this-capture-was-for.1/image-w640.jpg",
        "1280": "test/renditions/work-night-highway.what-this-capture-was-for.1/image-w1280.jpg",
        "1920": "test/renditions/work-night-highway.what-this-capture-was-for.1/image-w1920.jpg"
      }
    }
  },
  "work-night-highway.deliverable-stills.1": {
    "image": {
      "avif": {
        "640": "test/renditions/work-night-highway.deliverable-stills.1/image-w640.avif",
        "1280": "test/renditions/work-night-highway.deliverable-stills.1/image-w1280.avif",
        "1920": "test/renditions/work-night-highway.deliverable-stills.1/image-w1920.avif"
      },
      "webp": {
        "640": "test/renditions/work-night-highway.deliverable-stills.1/image-w640.webp",
        "1280": "test/renditions/work-night-highway.deliverable-stills.1/image-w1280.webp",
        "1920": "test/renditions/work-night-highway.deliverable-stills.1/image-w1920.webp"
      },
      "jpeg": {
        "640": "test/renditions/work-night-highway.deliverable-stills.1/image-w640.jpg",
        "1280": "test/renditions/work-night-highway.deliverable-stills.1/image-w1280.jpg",
        "1920": "test/renditions/work-night-highway.deliverable-stills.1/image-w1920.jpg"
      }
    }
  },
  "work-night-highway.more-work.1": {
    "image": {
      "avif": {
        "640": "test/renditions/work-night-highway.more-work.1/image-w640.avif",
        "1280": "test/renditions/work-night-highway.more-work.1/image-w1280.avif",
        "1920": "test/renditions/work-night-highway.more-work.1/image-w1920.avif"
      },
      "webp": {
        "640": "test/renditions/work-night-highway.more-work.1/image-w640.webp",
        "1280": "test/renditions/work-night-highway.more-work.1/image-w1280.webp",
        "1920": "test/renditions/work-night-highway.more-work.1/image-w1920.webp"
      },
      "jpeg": {
        "640": "test/renditions/work-night-highway.more-work.1/image-w640.jpg",
        "1280": "test/renditions/work-night-highway.more-work.1/image-w1280.jpg",
        "1920": "test/renditions/work-night-highway.more-work.1/image-w1920.jpg"
      }
    }
  },
  "work-night-highway.more-work.2": {
    "image": {
      "avif": {
        "640": "test/renditions/work-night-highway.more-work.2/image-w640.avif",
        "1280": "test/renditions/work-night-highway.more-work.2/image-w1280.avif",
        "1920": "test/renditions/work-night-highway.more-work.2/image-w1920.avif"
      },
      "webp": {
        "640": "test/renditions/work-night-highway.more-work.2/image-w640.webp",
        "1280": "test/renditions/work-night-highway.more-work.2/image-w1280.webp",
        "1920": "test/renditions/work-night-highway.more-work.2/image-w1920.webp"
      },
      "jpeg": {
        "640": "test/renditions/work-night-highway.more-work.2/image-w640.jpg",
        "1280": "test/renditions/work-night-highway.more-work.2/image-w1280.jpg",
        "1920": "test/renditions/work-night-highway.more-work.2/image-w1920.jpg"
      }
    }
  },
  "work-night-highway.more-work.3": {
    "image": {
      "avif": {
        "640": "test/renditions/work-night-highway.more-work.3/image-w640.avif",
        "1280": "test/renditions/work-night-highway.more-work.3/image-w1280.avif",
        "1920": "test/renditions/work-night-highway.more-work.3/image-w1920.avif"
      },
      "webp": {
        "640": "test/renditions/work-night-highway.more-work.3/image-w640.webp",
        "1280": "test/renditions/work-night-highway.more-work.3/image-w1280.webp",
        "1920": "test/renditions/work-night-highway.more-work.3/image-w1920.webp"
      },
      "jpeg": {
        "640": "test/renditions/work-night-highway.more-work.3/image-w640.jpg",
        "1280": "test/renditions/work-night-highway.more-work.3/image-w1280.jpg",
        "1920": "test/renditions/work-night-highway.more-work.3/image-w1920.jpg"
      }
    }
  },
  "work-north-munn-bridge.what-this-capture-was-for.1": {
    "image": {
      "avif": {
        "640": "test/renditions/work-north-munn-bridge.what-this-capture-was-for.1/image-w640.avif",
        "1280": "test/renditions/work-north-munn-bridge.what-this-capture-was-for.1/image-w1280.avif",
        "1920": "test/renditions/work-north-munn-bridge.what-this-capture-was-for.1/image-w1920.avif"
      },
      "webp": {
        "640": "test/renditions/work-north-munn-bridge.what-this-capture-was-for.1/image-w640.webp",
        "1280": "test/renditions/work-north-munn-bridge.what-this-capture-was-for.1/image-w1280.webp",
        "1920": "test/renditions/work-north-munn-bridge.what-this-capture-was-for.1/image-w1920.webp"
      },
      "jpeg": {
        "640": "test/renditions/work-north-munn-bridge.what-this-capture-was-for.1/image-w640.jpg",
        "1280": "test/renditions/work-north-munn-bridge.what-this-capture-was-for.1/image-w1280.jpg",
        "1920": "test/renditions/work-north-munn-bridge.what-this-capture-was-for.1/image-w1920.jpg"
      }
    }
  },
  "work-north-munn-bridge.field-film.1": {
    "video": {
      "mp4_720": "test/renditions/work-north-munn-bridge.field-film.1/720.mp4",
      "mp4_1080": "test/renditions/work-north-munn-bridge.field-film.1/1080.mp4",
      "mobile_720": "test/renditions/work-north-munn-bridge.field-film.1/mobile-720.mp4",
      "mobile_1080": "test/renditions/work-north-munn-bridge.field-film.1/mobile-1080.mp4",
      "poster": {
        "avif": {
          "640": "test/renditions/work-north-munn-bridge.field-film.1/poster-w640.avif",
          "1280": "test/renditions/work-north-munn-bridge.field-film.1/poster-w1280.avif",
          "1920": "test/renditions/work-north-munn-bridge.field-film.1/poster-w1920.avif"
        },
        "webp": {
          "640": "test/renditions/work-north-munn-bridge.field-film.1/poster-w640.webp",
          "1280": "test/renditions/work-north-munn-bridge.field-film.1/poster-w1280.webp",
          "1920": "test/renditions/work-north-munn-bridge.field-film.1/poster-w1920.webp"
        },
        "jpeg": {
          "640": "test/renditions/work-north-munn-bridge.field-film.1/poster-w640.jpg",
          "1280": "test/renditions/work-north-munn-bridge.field-film.1/poster-w1280.jpg",
          "1920": "test/renditions/work-north-munn-bridge.field-film.1/poster-w1920.jpg"
        }
      }
    }
  },
  "work-north-munn-bridge.deliverable-stills.1": {
    "image": {
      "avif": {
        "640": "test/renditions/work-north-munn-bridge.deliverable-stills.1/image-w640.avif",
        "1280": "test/renditions/work-north-munn-bridge.deliverable-stills.1/image-w1280.avif",
        "1920": "test/renditions/work-north-munn-bridge.deliverable-stills.1/image-w1920.avif"
      },
      "webp": {
        "640": "test/renditions/work-north-munn-bridge.deliverable-stills.1/image-w640.webp",
        "1280": "test/renditions/work-north-munn-bridge.deliverable-stills.1/image-w1280.webp",
        "1920": "test/renditions/work-north-munn-bridge.deliverable-stills.1/image-w1920.webp"
      },
      "jpeg": {
        "640": "test/renditions/work-north-munn-bridge.deliverable-stills.1/image-w640.jpg",
        "1280": "test/renditions/work-north-munn-bridge.deliverable-stills.1/image-w1280.jpg",
        "1920": "test/renditions/work-north-munn-bridge.deliverable-stills.1/image-w1920.jpg"
      }
    }
  },
  "work-north-munn-bridge.deliverable-stills.2": {
    "image": {
      "avif": {
        "640": "test/renditions/work-north-munn-bridge.deliverable-stills.2/image-w640.avif",
        "1280": "test/renditions/work-north-munn-bridge.deliverable-stills.2/image-w1280.avif",
        "1920": "test/renditions/work-north-munn-bridge.deliverable-stills.2/image-w1920.avif"
      },
      "webp": {
        "640": "test/renditions/work-north-munn-bridge.deliverable-stills.2/image-w640.webp",
        "1280": "test/renditions/work-north-munn-bridge.deliverable-stills.2/image-w1280.webp",
        "1920": "test/renditions/work-north-munn-bridge.deliverable-stills.2/image-w1920.webp"
      },
      "jpeg": {
        "640": "test/renditions/work-north-munn-bridge.deliverable-stills.2/image-w640.jpg",
        "1280": "test/renditions/work-north-munn-bridge.deliverable-stills.2/image-w1280.jpg",
        "1920": "test/renditions/work-north-munn-bridge.deliverable-stills.2/image-w1920.jpg"
      }
    }
  },
  "work-north-munn-bridge.deliverable-stills.3": {
    "image": {
      "avif": {
        "640": "test/renditions/work-north-munn-bridge.deliverable-stills.3/image-w640.avif",
        "1280": "test/renditions/work-north-munn-bridge.deliverable-stills.3/image-w1280.avif",
        "1920": "test/renditions/work-north-munn-bridge.deliverable-stills.3/image-w1920.avif"
      },
      "webp": {
        "640": "test/renditions/work-north-munn-bridge.deliverable-stills.3/image-w640.webp",
        "1280": "test/renditions/work-north-munn-bridge.deliverable-stills.3/image-w1280.webp",
        "1920": "test/renditions/work-north-munn-bridge.deliverable-stills.3/image-w1920.webp"
      },
      "jpeg": {
        "640": "test/renditions/work-north-munn-bridge.deliverable-stills.3/image-w640.jpg",
        "1280": "test/renditions/work-north-munn-bridge.deliverable-stills.3/image-w1280.jpg",
        "1920": "test/renditions/work-north-munn-bridge.deliverable-stills.3/image-w1920.jpg"
      }
    }
  },
  "work-north-munn-bridge.deliverable-stills.4": {
    "image": {
      "avif": {
        "640": "test/renditions/work-north-munn-bridge.deliverable-stills.4/image-w640.avif",
        "1280": "test/renditions/work-north-munn-bridge.deliverable-stills.4/image-w1280.avif",
        "1920": "test/renditions/work-north-munn-bridge.deliverable-stills.4/image-w1920.avif"
      },
      "webp": {
        "640": "test/renditions/work-north-munn-bridge.deliverable-stills.4/image-w640.webp",
        "1280": "test/renditions/work-north-munn-bridge.deliverable-stills.4/image-w1280.webp",
        "1920": "test/renditions/work-north-munn-bridge.deliverable-stills.4/image-w1920.webp"
      },
      "jpeg": {
        "640": "test/renditions/work-north-munn-bridge.deliverable-stills.4/image-w640.jpg",
        "1280": "test/renditions/work-north-munn-bridge.deliverable-stills.4/image-w1280.jpg",
        "1920": "test/renditions/work-north-munn-bridge.deliverable-stills.4/image-w1920.jpg"
      }
    }
  },
  "work-north-munn-bridge.deliverable-stills.5": {
    "image": {
      "avif": {
        "640": "test/renditions/work-north-munn-bridge.deliverable-stills.5/image-w640.avif",
        "1280": "test/renditions/work-north-munn-bridge.deliverable-stills.5/image-w1280.avif",
        "1920": "test/renditions/work-north-munn-bridge.deliverable-stills.5/image-w1920.avif"
      },
      "webp": {
        "640": "test/renditions/work-north-munn-bridge.deliverable-stills.5/image-w640.webp",
        "1280": "test/renditions/work-north-munn-bridge.deliverable-stills.5/image-w1280.webp",
        "1920": "test/renditions/work-north-munn-bridge.deliverable-stills.5/image-w1920.webp"
      },
      "jpeg": {
        "640": "test/renditions/work-north-munn-bridge.deliverable-stills.5/image-w640.jpg",
        "1280": "test/renditions/work-north-munn-bridge.deliverable-stills.5/image-w1280.jpg",
        "1920": "test/renditions/work-north-munn-bridge.deliverable-stills.5/image-w1920.jpg"
      }
    }
  },
  "work-north-munn-bridge.more-work.1": {
    "image": {
      "avif": {
        "640": "test/renditions/work-north-munn-bridge.more-work.1/image-w640.avif",
        "1280": "test/renditions/work-north-munn-bridge.more-work.1/image-w1280.avif",
        "1920": "test/renditions/work-north-munn-bridge.more-work.1/image-w1920.avif"
      },
      "webp": {
        "640": "test/renditions/work-north-munn-bridge.more-work.1/image-w640.webp",
        "1280": "test/renditions/work-north-munn-bridge.more-work.1/image-w1280.webp",
        "1920": "test/renditions/work-north-munn-bridge.more-work.1/image-w1920.webp"
      },
      "jpeg": {
        "640": "test/renditions/work-north-munn-bridge.more-work.1/image-w640.jpg",
        "1280": "test/renditions/work-north-munn-bridge.more-work.1/image-w1280.jpg",
        "1920": "test/renditions/work-north-munn-bridge.more-work.1/image-w1920.jpg"
      }
    }
  },
  "work-north-munn-bridge.more-work.2": {
    "image": {
      "avif": {
        "640": "test/renditions/work-north-munn-bridge.more-work.2/image-w640.avif",
        "1280": "test/renditions/work-north-munn-bridge.more-work.2/image-w1280.avif",
        "1920": "test/renditions/work-north-munn-bridge.more-work.2/image-w1920.avif"
      },
      "webp": {
        "640": "test/renditions/work-north-munn-bridge.more-work.2/image-w640.webp",
        "1280": "test/renditions/work-north-munn-bridge.more-work.2/image-w1280.webp",
        "1920": "test/renditions/work-north-munn-bridge.more-work.2/image-w1920.webp"
      },
      "jpeg": {
        "640": "test/renditions/work-north-munn-bridge.more-work.2/image-w640.jpg",
        "1280": "test/renditions/work-north-munn-bridge.more-work.2/image-w1280.jpg",
        "1920": "test/renditions/work-north-munn-bridge.more-work.2/image-w1920.jpg"
      }
    }
  },
  "work-north-munn-bridge.more-work.3": {
    "image": {
      "avif": {
        "640": "test/renditions/work-north-munn-bridge.more-work.3/image-w640.avif",
        "1280": "test/renditions/work-north-munn-bridge.more-work.3/image-w1280.avif",
        "1920": "test/renditions/work-north-munn-bridge.more-work.3/image-w1920.avif"
      },
      "webp": {
        "640": "test/renditions/work-north-munn-bridge.more-work.3/image-w640.webp",
        "1280": "test/renditions/work-north-munn-bridge.more-work.3/image-w1280.webp",
        "1920": "test/renditions/work-north-munn-bridge.more-work.3/image-w1920.webp"
      },
      "jpeg": {
        "640": "test/renditions/work-north-munn-bridge.more-work.3/image-w640.jpg",
        "1280": "test/renditions/work-north-munn-bridge.more-work.3/image-w1280.jpg",
        "1920": "test/renditions/work-north-munn-bridge.more-work.3/image-w1920.jpg"
      }
    }
  },
  "work-solar-rooftop.what-this-capture-was-for.1": {
    "image": {
      "avif": {
        "640": "test/renditions/work-solar-rooftop.what-this-capture-was-for.1/image-w640.avif",
        "1280": "test/renditions/work-solar-rooftop.what-this-capture-was-for.1/image-w1280.avif",
        "1920": "test/renditions/work-solar-rooftop.what-this-capture-was-for.1/image-w1920.avif"
      },
      "webp": {
        "640": "test/renditions/work-solar-rooftop.what-this-capture-was-for.1/image-w640.webp",
        "1280": "test/renditions/work-solar-rooftop.what-this-capture-was-for.1/image-w1280.webp",
        "1920": "test/renditions/work-solar-rooftop.what-this-capture-was-for.1/image-w1920.webp"
      },
      "jpeg": {
        "640": "test/renditions/work-solar-rooftop.what-this-capture-was-for.1/image-w640.jpg",
        "1280": "test/renditions/work-solar-rooftop.what-this-capture-was-for.1/image-w1280.jpg",
        "1920": "test/renditions/work-solar-rooftop.what-this-capture-was-for.1/image-w1920.jpg"
      }
    }
  },
  "work-solar-rooftop.deliverable-stills.1": {
    "image": {
      "avif": {
        "640": "test/renditions/work-solar-rooftop.deliverable-stills.1/image-w640.avif",
        "1280": "test/renditions/work-solar-rooftop.deliverable-stills.1/image-w1280.avif",
        "1920": "test/renditions/work-solar-rooftop.deliverable-stills.1/image-w1920.avif"
      },
      "webp": {
        "640": "test/renditions/work-solar-rooftop.deliverable-stills.1/image-w640.webp",
        "1280": "test/renditions/work-solar-rooftop.deliverable-stills.1/image-w1280.webp",
        "1920": "test/renditions/work-solar-rooftop.deliverable-stills.1/image-w1920.webp"
      },
      "jpeg": {
        "640": "test/renditions/work-solar-rooftop.deliverable-stills.1/image-w640.jpg",
        "1280": "test/renditions/work-solar-rooftop.deliverable-stills.1/image-w1280.jpg",
        "1920": "test/renditions/work-solar-rooftop.deliverable-stills.1/image-w1920.jpg"
      }
    }
  },
  "work-solar-rooftop.more-work.1": {
    "image": {
      "avif": {
        "640": "test/renditions/work-solar-rooftop.more-work.1/image-w640.avif",
        "1280": "test/renditions/work-solar-rooftop.more-work.1/image-w1280.avif",
        "1920": "test/renditions/work-solar-rooftop.more-work.1/image-w1920.avif"
      },
      "webp": {
        "640": "test/renditions/work-solar-rooftop.more-work.1/image-w640.webp",
        "1280": "test/renditions/work-solar-rooftop.more-work.1/image-w1280.webp",
        "1920": "test/renditions/work-solar-rooftop.more-work.1/image-w1920.webp"
      },
      "jpeg": {
        "640": "test/renditions/work-solar-rooftop.more-work.1/image-w640.jpg",
        "1280": "test/renditions/work-solar-rooftop.more-work.1/image-w1280.jpg",
        "1920": "test/renditions/work-solar-rooftop.more-work.1/image-w1920.jpg"
      }
    }
  },
  "work-solar-rooftop.more-work.2": {
    "image": {
      "avif": {
        "640": "test/renditions/work-solar-rooftop.more-work.2/image-w640.avif",
        "1280": "test/renditions/work-solar-rooftop.more-work.2/image-w1280.avif",
        "1920": "test/renditions/work-solar-rooftop.more-work.2/image-w1920.avif"
      },
      "webp": {
        "640": "test/renditions/work-solar-rooftop.more-work.2/image-w640.webp",
        "1280": "test/renditions/work-solar-rooftop.more-work.2/image-w1280.webp",
        "1920": "test/renditions/work-solar-rooftop.more-work.2/image-w1920.webp"
      },
      "jpeg": {
        "640": "test/renditions/work-solar-rooftop.more-work.2/image-w640.jpg",
        "1280": "test/renditions/work-solar-rooftop.more-work.2/image-w1280.jpg",
        "1920": "test/renditions/work-solar-rooftop.more-work.2/image-w1920.jpg"
      }
    }
  },
  "work-solar-rooftop.more-work.3": {
    "image": {
      "avif": {
        "640": "test/renditions/work-solar-rooftop.more-work.3/image-w640.avif",
        "1280": "test/renditions/work-solar-rooftop.more-work.3/image-w1280.avif",
        "1920": "test/renditions/work-solar-rooftop.more-work.3/image-w1920.avif"
      },
      "webp": {
        "640": "test/renditions/work-solar-rooftop.more-work.3/image-w640.webp",
        "1280": "test/renditions/work-solar-rooftop.more-work.3/image-w1280.webp",
        "1920": "test/renditions/work-solar-rooftop.more-work.3/image-w1920.webp"
      },
      "jpeg": {
        "640": "test/renditions/work-solar-rooftop.more-work.3/image-w640.jpg",
        "1280": "test/renditions/work-solar-rooftop.more-work.3/image-w1280.jpg",
        "1920": "test/renditions/work-solar-rooftop.more-work.3/image-w1920.jpg"
      }
    }
  },
  "work-water-tower.what-this-capture-was-for.1": {
    "image": {
      "avif": {
        "640": "test/renditions/work-water-tower.what-this-capture-was-for.1/image-w640.avif",
        "1280": "test/renditions/work-water-tower.what-this-capture-was-for.1/image-w1280.avif",
        "1920": "test/renditions/work-water-tower.what-this-capture-was-for.1/image-w1920.avif"
      },
      "webp": {
        "640": "test/renditions/work-water-tower.what-this-capture-was-for.1/image-w640.webp",
        "1280": "test/renditions/work-water-tower.what-this-capture-was-for.1/image-w1280.webp",
        "1920": "test/renditions/work-water-tower.what-this-capture-was-for.1/image-w1920.webp"
      },
      "jpeg": {
        "640": "test/renditions/work-water-tower.what-this-capture-was-for.1/image-w640.jpg",
        "1280": "test/renditions/work-water-tower.what-this-capture-was-for.1/image-w1280.jpg",
        "1920": "test/renditions/work-water-tower.what-this-capture-was-for.1/image-w1920.jpg"
      }
    }
  },
  "work-water-tower.deliverable-stills.1": {
    "image": {
      "avif": {
        "640": "test/renditions/work-water-tower.deliverable-stills.1/image-w640.avif",
        "1280": "test/renditions/work-water-tower.deliverable-stills.1/image-w1280.avif",
        "1920": "test/renditions/work-water-tower.deliverable-stills.1/image-w1920.avif"
      },
      "webp": {
        "640": "test/renditions/work-water-tower.deliverable-stills.1/image-w640.webp",
        "1280": "test/renditions/work-water-tower.deliverable-stills.1/image-w1280.webp",
        "1920": "test/renditions/work-water-tower.deliverable-stills.1/image-w1920.webp"
      },
      "jpeg": {
        "640": "test/renditions/work-water-tower.deliverable-stills.1/image-w640.jpg",
        "1280": "test/renditions/work-water-tower.deliverable-stills.1/image-w1280.jpg",
        "1920": "test/renditions/work-water-tower.deliverable-stills.1/image-w1920.jpg"
      }
    }
  },
  "work-water-tower.more-work.1": {
    "image": {
      "avif": {
        "640": "test/renditions/work-water-tower.more-work.1/image-w640.avif",
        "1280": "test/renditions/work-water-tower.more-work.1/image-w1280.avif",
        "1920": "test/renditions/work-water-tower.more-work.1/image-w1920.avif"
      },
      "webp": {
        "640": "test/renditions/work-water-tower.more-work.1/image-w640.webp",
        "1280": "test/renditions/work-water-tower.more-work.1/image-w1280.webp",
        "1920": "test/renditions/work-water-tower.more-work.1/image-w1920.webp"
      },
      "jpeg": {
        "640": "test/renditions/work-water-tower.more-work.1/image-w640.jpg",
        "1280": "test/renditions/work-water-tower.more-work.1/image-w1280.jpg",
        "1920": "test/renditions/work-water-tower.more-work.1/image-w1920.jpg"
      }
    }
  },
  "work-water-tower.more-work.2": {
    "image": {
      "avif": {
        "640": "test/renditions/work-water-tower.more-work.2/image-w640.avif",
        "1280": "test/renditions/work-water-tower.more-work.2/image-w1280.avif",
        "1920": "test/renditions/work-water-tower.more-work.2/image-w1920.avif"
      },
      "webp": {
        "640": "test/renditions/work-water-tower.more-work.2/image-w640.webp",
        "1280": "test/renditions/work-water-tower.more-work.2/image-w1280.webp",
        "1920": "test/renditions/work-water-tower.more-work.2/image-w1920.webp"
      },
      "jpeg": {
        "640": "test/renditions/work-water-tower.more-work.2/image-w640.jpg",
        "1280": "test/renditions/work-water-tower.more-work.2/image-w1280.jpg",
        "1920": "test/renditions/work-water-tower.more-work.2/image-w1920.jpg"
      }
    }
  },
  "work-water-tower.more-work.3": {
    "image": {
      "avif": {
        "640": "test/renditions/work-water-tower.more-work.3/image-w640.avif",
        "1280": "test/renditions/work-water-tower.more-work.3/image-w1280.avif",
        "1920": "test/renditions/work-water-tower.more-work.3/image-w1920.avif"
      },
      "webp": {
        "640": "test/renditions/work-water-tower.more-work.3/image-w640.webp",
        "1280": "test/renditions/work-water-tower.more-work.3/image-w1280.webp",
        "1920": "test/renditions/work-water-tower.more-work.3/image-w1920.webp"
      },
      "jpeg": {
        "640": "test/renditions/work-water-tower.more-work.3/image-w640.jpg",
        "1280": "test/renditions/work-water-tower.more-work.3/image-w1280.jpg",
        "1920": "test/renditions/work-water-tower.more-work.3/image-w1920.jpg"
      }
    }
  },
  "new.home-hero-video": {
    "video": {
      "mp4_720": "test/renditions/new.home-hero-video/720.mp4",
      "mp4_1080": "test/renditions/new.home-hero-video/1080.mp4",
      "mobile_720": "test/renditions/new.home-hero-video/mobile-720.mp4",
      "mobile_1080": "test/renditions/new.home-hero-video/mobile-1080.mp4",
      "poster": {
        "avif": {
          "640": "test/renditions/new.home-hero-video/poster-w640.avif",
          "1280": "test/renditions/new.home-hero-video/poster-w1280.avif",
          "1920": "test/renditions/new.home-hero-video/poster-w1920.avif"
        },
        "webp": {
          "640": "test/renditions/new.home-hero-video/poster-w640.webp",
          "1280": "test/renditions/new.home-hero-video/poster-w1280.webp",
          "1920": "test/renditions/new.home-hero-video/poster-w1920.webp"
        },
        "jpeg": {
          "640": "test/renditions/new.home-hero-video/poster-w640.jpg",
          "1280": "test/renditions/new.home-hero-video/poster-w1280.jpg",
          "1920": "test/renditions/new.home-hero-video/poster-w1920.jpg"
        }
      }
    }
  },
  "new.home-hero-video-alt": {
    "video": {
      "mp4_720": "test/renditions/new.home-hero-video-alt/720.mp4",
      "mp4_1080": "test/renditions/new.home-hero-video-alt/1080.mp4",
      "mobile_720": "test/renditions/new.home-hero-video-alt/mobile-720.mp4",
      "mobile_1080": "test/renditions/new.home-hero-video-alt/mobile-1080.mp4",
      "poster": {
        "avif": {
          "640": "test/renditions/new.home-hero-video-alt/poster-w640.avif",
          "1280": "test/renditions/new.home-hero-video-alt/poster-w1280.avif",
          "1920": "test/renditions/new.home-hero-video-alt/poster-w1920.avif"
        },
        "webp": {
          "640": "test/renditions/new.home-hero-video-alt/poster-w640.webp",
          "1280": "test/renditions/new.home-hero-video-alt/poster-w1280.webp",
          "1920": "test/renditions/new.home-hero-video-alt/poster-w1920.webp"
        },
        "jpeg": {
          "640": "test/renditions/new.home-hero-video-alt/poster-w640.jpg",
          "1280": "test/renditions/new.home-hero-video-alt/poster-w1280.jpg",
          "1920": "test/renditions/new.home-hero-video-alt/poster-w1920.jpg"
        }
      }
    }
  },
  "new.home-hero-poster": {
    "image": {
      "avif": {
        "640": "test/renditions/new.home-hero-poster/image-w640.avif",
        "1280": "test/renditions/new.home-hero-poster/image-w1280.avif",
        "1920": "test/renditions/new.home-hero-poster/image-w1920.avif"
      },
      "webp": {
        "640": "test/renditions/new.home-hero-poster/image-w640.webp",
        "1280": "test/renditions/new.home-hero-poster/image-w1280.webp",
        "1920": "test/renditions/new.home-hero-poster/image-w1920.webp"
      },
      "jpeg": {
        "640": "test/renditions/new.home-hero-poster/image-w640.jpg",
        "1280": "test/renditions/new.home-hero-poster/image-w1280.jpg",
        "1920": "test/renditions/new.home-hero-poster/image-w1920.jpg"
      }
    }
  },
  "new.home-hero-poster-backup": {
    "image": {
      "avif": {
        "640": "test/renditions/new.home-hero-poster-backup/image-w640.avif",
        "1280": "test/renditions/new.home-hero-poster-backup/image-w1280.avif",
        "1920": "test/renditions/new.home-hero-poster-backup/image-w1920.avif"
      },
      "webp": {
        "640": "test/renditions/new.home-hero-poster-backup/image-w640.webp",
        "1280": "test/renditions/new.home-hero-poster-backup/image-w1280.webp",
        "1920": "test/renditions/new.home-hero-poster-backup/image-w1920.webp"
      },
      "jpeg": {
        "640": "test/renditions/new.home-hero-poster-backup/image-w640.jpg",
        "1280": "test/renditions/new.home-hero-poster-backup/image-w1280.jpg",
        "1920": "test/renditions/new.home-hero-poster-backup/image-w1920.jpg"
      }
    }
  },
  "new.home-card-crossings-video": {
    "video": {
      "mp4_720": "test/renditions/new.home-card-crossings-video/720.mp4",
      "mp4_1080": "test/renditions/new.home-card-crossings-video/1080.mp4",
      "mobile_720": "test/renditions/new.home-card-crossings-video/mobile-720.mp4",
      "mobile_1080": "test/renditions/new.home-card-crossings-video/mobile-1080.mp4",
      "poster": {
        "avif": {
          "640": "test/renditions/new.home-card-crossings-video/poster-w640.avif",
          "1280": "test/renditions/new.home-card-crossings-video/poster-w1280.avif",
          "1920": "test/renditions/new.home-card-crossings-video/poster-w1920.avif"
        },
        "webp": {
          "640": "test/renditions/new.home-card-crossings-video/poster-w640.webp",
          "1280": "test/renditions/new.home-card-crossings-video/poster-w1280.webp",
          "1920": "test/renditions/new.home-card-crossings-video/poster-w1920.webp"
        },
        "jpeg": {
          "640": "test/renditions/new.home-card-crossings-video/poster-w640.jpg",
          "1280": "test/renditions/new.home-card-crossings-video/poster-w1280.jpg",
          "1920": "test/renditions/new.home-card-crossings-video/poster-w1920.jpg"
        }
      }
    }
  },
  "new.home-card-bridge-poster": {
    "image": {
      "avif": {
        "640": "test/renditions/new.home-card-bridge-poster/image-w640.avif",
        "1280": "test/renditions/new.home-card-bridge-poster/image-w1280.avif",
        "1920": "test/renditions/new.home-card-bridge-poster/image-w1920.avif"
      },
      "webp": {
        "640": "test/renditions/new.home-card-bridge-poster/image-w640.webp",
        "1280": "test/renditions/new.home-card-bridge-poster/image-w1280.webp",
        "1920": "test/renditions/new.home-card-bridge-poster/image-w1920.webp"
      },
      "jpeg": {
        "640": "test/renditions/new.home-card-bridge-poster/image-w640.jpg",
        "1280": "test/renditions/new.home-card-bridge-poster/image-w1280.jpg",
        "1920": "test/renditions/new.home-card-bridge-poster/image-w1920.jpg"
      }
    }
  },
  "new.home-card-hainesport-video": {
    "video": {
      "mp4_720": "test/renditions/new.home-card-hainesport-video/720.mp4",
      "mp4_1080": "test/renditions/new.home-card-hainesport-video/1080.mp4",
      "mobile_720": "test/renditions/new.home-card-hainesport-video/mobile-720.mp4",
      "mobile_1080": "test/renditions/new.home-card-hainesport-video/mobile-1080.mp4",
      "poster": {
        "avif": {
          "640": "test/renditions/new.home-card-hainesport-video/poster-w640.avif",
          "1280": "test/renditions/new.home-card-hainesport-video/poster-w1280.avif",
          "1920": "test/renditions/new.home-card-hainesport-video/poster-w1920.avif"
        },
        "webp": {
          "640": "test/renditions/new.home-card-hainesport-video/poster-w640.webp",
          "1280": "test/renditions/new.home-card-hainesport-video/poster-w1280.webp",
          "1920": "test/renditions/new.home-card-hainesport-video/poster-w1920.webp"
        },
        "jpeg": {
          "640": "test/renditions/new.home-card-hainesport-video/poster-w640.jpg",
          "1280": "test/renditions/new.home-card-hainesport-video/poster-w1280.jpg",
          "1920": "test/renditions/new.home-card-hainesport-video/poster-w1920.jpg"
        }
      }
    }
  },
  "new.eohl-video": {
    "video": {
      "mp4_720": "test/renditions/new.eohl-video/720.mp4",
      "mp4_1080": "test/renditions/new.eohl-video/1080.mp4",
      "mobile_720": "test/renditions/new.eohl-video/mobile-720.mp4",
      "mobile_1080": "test/renditions/new.eohl-video/mobile-1080.mp4",
      "poster": {
        "avif": {
          "640": "test/renditions/new.eohl-video/poster-w640.avif",
          "1280": "test/renditions/new.eohl-video/poster-w1280.avif",
          "1920": "test/renditions/new.eohl-video/poster-w1920.avif"
        },
        "webp": {
          "640": "test/renditions/new.eohl-video/poster-w640.webp",
          "1280": "test/renditions/new.eohl-video/poster-w1280.webp",
          "1920": "test/renditions/new.eohl-video/poster-w1920.webp"
        },
        "jpeg": {
          "640": "test/renditions/new.eohl-video/poster-w640.jpg",
          "1280": "test/renditions/new.eohl-video/poster-w1280.jpg",
          "1920": "test/renditions/new.eohl-video/poster-w1920.jpg"
        }
      }
    }
  },
  "new.eohl-poster": {
    "image": {
      "avif": {
        "640": "test/renditions/new.eohl-poster/image-w640.avif",
        "1280": "test/renditions/new.eohl-poster/image-w1280.avif",
        "1920": "test/renditions/new.eohl-poster/image-w1920.avif"
      },
      "webp": {
        "640": "test/renditions/new.eohl-poster/image-w640.webp",
        "1280": "test/renditions/new.eohl-poster/image-w1280.webp",
        "1920": "test/renditions/new.eohl-poster/image-w1920.webp"
      },
      "jpeg": {
        "640": "test/renditions/new.eohl-poster/image-w640.jpg",
        "1280": "test/renditions/new.eohl-poster/image-w1280.jpg",
        "1920": "test/renditions/new.eohl-poster/image-w1920.jpg"
      }
    }
  },
  "new.eohl-scrubber": {
    "image": {
      "avif": {
        "640": "test/renditions/new.eohl-scrubber/image-w640.avif",
        "1280": "test/renditions/new.eohl-scrubber/image-w1280.avif",
        "1920": "test/renditions/new.eohl-scrubber/image-w1920.avif"
      },
      "webp": {
        "640": "test/renditions/new.eohl-scrubber/image-w640.webp",
        "1280": "test/renditions/new.eohl-scrubber/image-w1280.webp",
        "1920": "test/renditions/new.eohl-scrubber/image-w1920.webp"
      },
      "jpeg": {
        "640": "test/renditions/new.eohl-scrubber/image-w640.jpg",
        "1280": "test/renditions/new.eohl-scrubber/image-w1280.jpg",
        "1920": "test/renditions/new.eohl-scrubber/image-w1920.jpg"
      }
    }
  },
  "new.eohl-gallery": {
    "image": {
      "avif": {
        "640": "test/renditions/new.eohl-gallery/image-w640.avif",
        "1280": "test/renditions/new.eohl-gallery/image-w1280.avif",
        "1920": "test/renditions/new.eohl-gallery/image-w1920.avif"
      },
      "webp": {
        "640": "test/renditions/new.eohl-gallery/image-w640.webp",
        "1280": "test/renditions/new.eohl-gallery/image-w1280.webp",
        "1920": "test/renditions/new.eohl-gallery/image-w1920.webp"
      },
      "jpeg": {
        "640": "test/renditions/new.eohl-gallery/image-w640.jpg",
        "1280": "test/renditions/new.eohl-gallery/image-w1280.jpg",
        "1920": "test/renditions/new.eohl-gallery/image-w1920.jpg"
      }
    }
  },
  "new.eohl-lightbox": {
    "image": {
      "avif": {
        "640": "test/renditions/new.eohl-lightbox/image-w640.avif",
        "1280": "test/renditions/new.eohl-lightbox/image-w1280.avif",
        "1920": "test/renditions/new.eohl-lightbox/image-w1920.avif"
      },
      "webp": {
        "640": "test/renditions/new.eohl-lightbox/image-w640.webp",
        "1280": "test/renditions/new.eohl-lightbox/image-w1280.webp",
        "1920": "test/renditions/new.eohl-lightbox/image-w1920.webp"
      },
      "jpeg": {
        "640": "test/renditions/new.eohl-lightbox/image-w640.jpg",
        "1280": "test/renditions/new.eohl-lightbox/image-w1280.jpg",
        "1920": "test/renditions/new.eohl-lightbox/image-w1920.jpg"
      }
    }
  },
  "new.eohl-process-overlay": {
    "image": {
      "avif": {
        "640": "test/renditions/new.eohl-process-overlay/image-w640.avif",
        "1280": "test/renditions/new.eohl-process-overlay/image-w1280.avif",
        "1920": "test/renditions/new.eohl-process-overlay/image-w1920.avif"
      },
      "webp": {
        "640": "test/renditions/new.eohl-process-overlay/image-w640.webp",
        "1280": "test/renditions/new.eohl-process-overlay/image-w1280.webp",
        "1920": "test/renditions/new.eohl-process-overlay/image-w1920.webp"
      },
      "jpeg": {
        "640": "test/renditions/new.eohl-process-overlay/image-w640.jpg",
        "1280": "test/renditions/new.eohl-process-overlay/image-w1280.jpg",
        "1920": "test/renditions/new.eohl-process-overlay/image-w1920.jpg"
      }
    }
  },
  "new.nm-scrubber": {
    "image": {
      "avif": {
        "640": "test/renditions/new.nm-scrubber/image-w640.avif",
        "1280": "test/renditions/new.nm-scrubber/image-w1280.avif",
        "1920": "test/renditions/new.nm-scrubber/image-w1920.avif"
      },
      "webp": {
        "640": "test/renditions/new.nm-scrubber/image-w640.webp",
        "1280": "test/renditions/new.nm-scrubber/image-w1280.webp",
        "1920": "test/renditions/new.nm-scrubber/image-w1920.webp"
      },
      "jpeg": {
        "640": "test/renditions/new.nm-scrubber/image-w640.jpg",
        "1280": "test/renditions/new.nm-scrubber/image-w1280.jpg",
        "1920": "test/renditions/new.nm-scrubber/image-w1920.jpg"
      }
    }
  },
  "new.nm-gallery": {
    "image": {
      "avif": {
        "640": "test/renditions/new.nm-gallery/image-w640.avif",
        "1280": "test/renditions/new.nm-gallery/image-w1280.avif",
        "1920": "test/renditions/new.nm-gallery/image-w1920.avif"
      },
      "webp": {
        "640": "test/renditions/new.nm-gallery/image-w640.webp",
        "1280": "test/renditions/new.nm-gallery/image-w1280.webp",
        "1920": "test/renditions/new.nm-gallery/image-w1920.webp"
      },
      "jpeg": {
        "640": "test/renditions/new.nm-gallery/image-w640.jpg",
        "1280": "test/renditions/new.nm-gallery/image-w1280.jpg",
        "1920": "test/renditions/new.nm-gallery/image-w1920.jpg"
      }
    }
  },
  "new.nm-video": {
    "video": {
      "mp4_720": "test/renditions/new.nm-video/720.mp4",
      "mp4_1080": "test/renditions/new.nm-video/1080.mp4",
      "mobile_720": "test/renditions/new.nm-video/mobile-720.mp4",
      "mobile_1080": "test/renditions/new.nm-video/mobile-1080.mp4",
      "poster": {
        "avif": {
          "640": "test/renditions/new.nm-video/poster-w640.avif",
          "1280": "test/renditions/new.nm-video/poster-w1280.avif",
          "1920": "test/renditions/new.nm-video/poster-w1920.avif"
        },
        "webp": {
          "640": "test/renditions/new.nm-video/poster-w640.webp",
          "1280": "test/renditions/new.nm-video/poster-w1280.webp",
          "1920": "test/renditions/new.nm-video/poster-w1920.webp"
        },
        "jpeg": {
          "640": "test/renditions/new.nm-video/poster-w640.jpg",
          "1280": "test/renditions/new.nm-video/poster-w1280.jpg",
          "1920": "test/renditions/new.nm-video/poster-w1920.jpg"
        }
      }
    }
  },
  "new.nm-corridor-ortho": {
    "image": {
      "avif": {
        "640": "test/renditions/new.nm-corridor-ortho/image-w640.avif",
        "1280": "test/renditions/new.nm-corridor-ortho/image-w1280.avif",
        "1920": "test/renditions/new.nm-corridor-ortho/image-w1920.avif"
      },
      "webp": {
        "640": "test/renditions/new.nm-corridor-ortho/image-w640.webp",
        "1280": "test/renditions/new.nm-corridor-ortho/image-w1280.webp",
        "1920": "test/renditions/new.nm-corridor-ortho/image-w1920.webp"
      },
      "jpeg": {
        "640": "test/renditions/new.nm-corridor-ortho/image-w640.jpg",
        "1280": "test/renditions/new.nm-corridor-ortho/image-w1280.jpg",
        "1920": "test/renditions/new.nm-corridor-ortho/image-w1920.jpg"
      }
    }
  },
  "new.kz-ortho": {
    "image": {
      "avif": {
        "640": "test/renditions/new.kz-ortho/image-w640.avif",
        "1280": "test/renditions/new.kz-ortho/image-w1280.avif",
        "1920": "test/renditions/new.kz-ortho/image-w1920.avif"
      },
      "webp": {
        "640": "test/renditions/new.kz-ortho/image-w640.webp",
        "1280": "test/renditions/new.kz-ortho/image-w1280.webp",
        "1920": "test/renditions/new.kz-ortho/image-w1920.webp"
      },
      "jpeg": {
        "640": "test/renditions/new.kz-ortho/image-w640.jpg",
        "1280": "test/renditions/new.kz-ortho/image-w1280.jpg",
        "1920": "test/renditions/new.kz-ortho/image-w1920.jpg"
      }
    }
  },
  "new.kz-elevation": {
    "image": {
      "avif": {
        "640": "test/renditions/new.kz-elevation/image-w640.avif",
        "1280": "test/renditions/new.kz-elevation/image-w1280.avif",
        "1920": "test/renditions/new.kz-elevation/image-w1920.avif"
      },
      "webp": {
        "640": "test/renditions/new.kz-elevation/image-w640.webp",
        "1280": "test/renditions/new.kz-elevation/image-w1280.webp",
        "1920": "test/renditions/new.kz-elevation/image-w1920.webp"
      },
      "jpeg": {
        "640": "test/renditions/new.kz-elevation/image-w640.jpg",
        "1280": "test/renditions/new.kz-elevation/image-w1280.jpg",
        "1920": "test/renditions/new.kz-elevation/image-w1920.jpg"
      }
    }
  },
  "new.kz-coverage": {
    "image": {
      "avif": {
        "640": "test/renditions/new.kz-coverage/image-w640.avif",
        "1280": "test/renditions/new.kz-coverage/image-w1280.avif",
        "1920": "test/renditions/new.kz-coverage/image-w1920.avif"
      },
      "webp": {
        "640": "test/renditions/new.kz-coverage/image-w640.webp",
        "1280": "test/renditions/new.kz-coverage/image-w1280.webp",
        "1920": "test/renditions/new.kz-coverage/image-w1920.webp"
      },
      "jpeg": {
        "640": "test/renditions/new.kz-coverage/image-w640.jpg",
        "1280": "test/renditions/new.kz-coverage/image-w1280.jpg",
        "1920": "test/renditions/new.kz-coverage/image-w1920.jpg"
      }
    }
  },
  "new.kz-gallery": {
    "image": {
      "avif": {
        "640": "test/renditions/new.kz-gallery/image-w640.avif",
        "1280": "test/renditions/new.kz-gallery/image-w1280.avif",
        "1920": "test/renditions/new.kz-gallery/image-w1920.avif"
      },
      "webp": {
        "640": "test/renditions/new.kz-gallery/image-w640.webp",
        "1280": "test/renditions/new.kz-gallery/image-w1280.webp",
        "1920": "test/renditions/new.kz-gallery/image-w1920.webp"
      },
      "jpeg": {
        "640": "test/renditions/new.kz-gallery/image-w640.jpg",
        "1280": "test/renditions/new.kz-gallery/image-w1280.jpg",
        "1920": "test/renditions/new.kz-gallery/image-w1920.jpg"
      }
    }
  },
  "new.kz-3d": {
    "image": {
      "avif": {
        "640": "test/renditions/new.kz-3d/image-w640.avif",
        "1280": "test/renditions/new.kz-3d/image-w1280.avif",
        "1920": "test/renditions/new.kz-3d/image-w1920.avif"
      },
      "webp": {
        "640": "test/renditions/new.kz-3d/image-w640.webp",
        "1280": "test/renditions/new.kz-3d/image-w1280.webp",
        "1920": "test/renditions/new.kz-3d/image-w1920.webp"
      },
      "jpeg": {
        "640": "test/renditions/new.kz-3d/image-w640.jpg",
        "1280": "test/renditions/new.kz-3d/image-w1280.jpg",
        "1920": "test/renditions/new.kz-3d/image-w1920.jpg"
      }
    }
  },
  "new.mapping-ortho-current": {
    "image": {
      "avif": {
        "640": "test/renditions/new.mapping-ortho-current/image-w640.avif",
        "1280": "test/renditions/new.mapping-ortho-current/image-w1280.avif",
        "1920": "test/renditions/new.mapping-ortho-current/image-w1920.avif"
      },
      "webp": {
        "640": "test/renditions/new.mapping-ortho-current/image-w640.webp",
        "1280": "test/renditions/new.mapping-ortho-current/image-w1280.webp",
        "1920": "test/renditions/new.mapping-ortho-current/image-w1920.webp"
      },
      "jpeg": {
        "640": "test/renditions/new.mapping-ortho-current/image-w640.jpg",
        "1280": "test/renditions/new.mapping-ortho-current/image-w1280.jpg",
        "1920": "test/renditions/new.mapping-ortho-current/image-w1920.jpg"
      }
    }
  },
  "new.residential-gallery": {
    "image": {
      "avif": {
        "640": "test/renditions/new.residential-gallery/image-w640.avif",
        "1280": "test/renditions/new.residential-gallery/image-w1280.avif",
        "1920": "test/renditions/new.residential-gallery/image-w1920.avif"
      },
      "webp": {
        "640": "test/renditions/new.residential-gallery/image-w640.webp",
        "1280": "test/renditions/new.residential-gallery/image-w1280.webp",
        "1920": "test/renditions/new.residential-gallery/image-w1920.webp"
      },
      "jpeg": {
        "640": "test/renditions/new.residential-gallery/image-w640.jpg",
        "1280": "test/renditions/new.residential-gallery/image-w1280.jpg",
        "1920": "test/renditions/new.residential-gallery/image-w1920.jpg"
      }
    }
  },
  "new.lincoln-scrubber": {
    "image": {
      "avif": {
        "640": "test/renditions/new.lincoln-scrubber/image-w640.avif",
        "1280": "test/renditions/new.lincoln-scrubber/image-w1280.avif",
        "1920": "test/renditions/new.lincoln-scrubber/image-w1920.avif"
      },
      "webp": {
        "640": "test/renditions/new.lincoln-scrubber/image-w640.webp",
        "1280": "test/renditions/new.lincoln-scrubber/image-w1280.webp",
        "1920": "test/renditions/new.lincoln-scrubber/image-w1920.webp"
      },
      "jpeg": {
        "640": "test/renditions/new.lincoln-scrubber/image-w640.jpg",
        "1280": "test/renditions/new.lincoln-scrubber/image-w1280.jpg",
        "1920": "test/renditions/new.lincoln-scrubber/image-w1920.jpg"
      }
    }
  },
  "new.telecom-video": {
    "video": {
      "mp4_720": "test/renditions/new.telecom-video/720.mp4",
      "mp4_1080": "test/renditions/new.telecom-video/1080.mp4",
      "mobile_720": "test/renditions/new.telecom-video/mobile-720.mp4",
      "mobile_1080": "test/renditions/new.telecom-video/mobile-1080.mp4",
      "poster": {
        "avif": {
          "640": "test/renditions/new.telecom-video/poster-w640.avif",
          "1280": "test/renditions/new.telecom-video/poster-w1280.avif",
          "1920": "test/renditions/new.telecom-video/poster-w1920.avif"
        },
        "webp": {
          "640": "test/renditions/new.telecom-video/poster-w640.webp",
          "1280": "test/renditions/new.telecom-video/poster-w1280.webp",
          "1920": "test/renditions/new.telecom-video/poster-w1920.webp"
        },
        "jpeg": {
          "640": "test/renditions/new.telecom-video/poster-w640.jpg",
          "1280": "test/renditions/new.telecom-video/poster-w1280.jpg",
          "1920": "test/renditions/new.telecom-video/poster-w1920.jpg"
        }
      }
    }
  },
  "new.re-film": {
    "video": {
      "mp4_720": "test/renditions/new.re-film/720.mp4",
      "mp4_1080": "test/renditions/new.re-film/1080.mp4",
      "mobile_720": "test/renditions/new.re-film/mobile-720.mp4",
      "mobile_1080": "test/renditions/new.re-film/mobile-1080.mp4",
      "poster": {
        "avif": {
          "640": "test/renditions/new.re-film/poster-w640.avif",
          "1280": "test/renditions/new.re-film/poster-w1280.avif",
          "1920": "test/renditions/new.re-film/poster-w1920.avif"
        },
        "webp": {
          "640": "test/renditions/new.re-film/poster-w640.webp",
          "1280": "test/renditions/new.re-film/poster-w1280.webp",
          "1920": "test/renditions/new.re-film/poster-w1920.webp"
        },
        "jpeg": {
          "640": "test/renditions/new.re-film/poster-w640.jpg",
          "1280": "test/renditions/new.re-film/poster-w1280.jpg",
          "1920": "test/renditions/new.re-film/poster-w1920.jpg"
        }
      }
    }
  },
  "new.re-clips": {
    "video": {
      "mp4_720": "test/renditions/new.re-clips/720.mp4",
      "mp4_1080": "test/renditions/new.re-clips/1080.mp4",
      "mobile_720": "test/renditions/new.re-clips/mobile-720.mp4",
      "mobile_1080": "test/renditions/new.re-clips/mobile-1080.mp4",
      "poster": {
        "avif": {
          "640": "test/renditions/new.re-clips/poster-w640.avif",
          "1280": "test/renditions/new.re-clips/poster-w1280.avif",
          "1920": "test/renditions/new.re-clips/poster-w1920.avif"
        },
        "webp": {
          "640": "test/renditions/new.re-clips/poster-w640.webp",
          "1280": "test/renditions/new.re-clips/poster-w1280.webp",
          "1920": "test/renditions/new.re-clips/poster-w1920.webp"
        },
        "jpeg": {
          "640": "test/renditions/new.re-clips/poster-w640.jpg",
          "1280": "test/renditions/new.re-clips/poster-w1280.jpg",
          "1920": "test/renditions/new.re-clips/poster-w1920.jpg"
        }
      }
    }
  },
  "new.re-matterport": {
    "image": {
      "avif": {
        "640": "test/renditions/new.re-matterport/image-w640.avif",
        "1280": "test/renditions/new.re-matterport/image-w1280.avif",
        "1920": "test/renditions/new.re-matterport/image-w1920.avif"
      },
      "webp": {
        "640": "test/renditions/new.re-matterport/image-w640.webp",
        "1280": "test/renditions/new.re-matterport/image-w1280.webp",
        "1920": "test/renditions/new.re-matterport/image-w1920.webp"
      },
      "jpeg": {
        "640": "test/renditions/new.re-matterport/image-w640.jpg",
        "1280": "test/renditions/new.re-matterport/image-w1280.jpg",
        "1920": "test/renditions/new.re-matterport/image-w1920.jpg"
      }
    }
  },
  "new.cap-roof-solar": {
    "image": {
      "avif": {
        "640": "test/renditions/new.cap-roof-solar/image-w640.avif",
        "1280": "test/renditions/new.cap-roof-solar/image-w1280.avif",
        "1920": "test/renditions/new.cap-roof-solar/image-w1920.avif"
      },
      "webp": {
        "640": "test/renditions/new.cap-roof-solar/image-w640.webp",
        "1280": "test/renditions/new.cap-roof-solar/image-w1280.webp",
        "1920": "test/renditions/new.cap-roof-solar/image-w1920.webp"
      },
      "jpeg": {
        "640": "test/renditions/new.cap-roof-solar/image-w640.jpg",
        "1280": "test/renditions/new.cap-roof-solar/image-w1280.jpg",
        "1920": "test/renditions/new.cap-roof-solar/image-w1920.jpg"
      }
    }
  },
  "new.cap-construction": {
    "image": {
      "avif": {
        "640": "test/renditions/new.cap-construction/image-w640.avif",
        "1280": "test/renditions/new.cap-construction/image-w1280.avif",
        "1920": "test/renditions/new.cap-construction/image-w1920.avif"
      },
      "webp": {
        "640": "test/renditions/new.cap-construction/image-w640.webp",
        "1280": "test/renditions/new.cap-construction/image-w1280.webp",
        "1920": "test/renditions/new.cap-construction/image-w1920.webp"
      },
      "jpeg": {
        "640": "test/renditions/new.cap-construction/image-w640.jpg",
        "1280": "test/renditions/new.cap-construction/image-w1280.jpg",
        "1920": "test/renditions/new.cap-construction/image-w1920.jpg"
      }
    }
  },
  "new.about-banner": {
    "image": {
      "avif": {
        "640": "test/renditions/new.about-banner/image-w640.avif",
        "1280": "test/renditions/new.about-banner/image-w1280.avif",
        "1920": "test/renditions/new.about-banner/image-w1920.avif"
      },
      "webp": {
        "640": "test/renditions/new.about-banner/image-w640.webp",
        "1280": "test/renditions/new.about-banner/image-w1280.webp",
        "1920": "test/renditions/new.about-banner/image-w1920.webp"
      },
      "jpeg": {
        "640": "test/renditions/new.about-banner/image-w640.jpg",
        "1280": "test/renditions/new.about-banner/image-w1280.jpg",
        "1920": "test/renditions/new.about-banner/image-w1920.jpg"
      }
    }
  },
  "new.cap-construction-loop": {
    "image": {
      "avif": {
        "640": "test/renditions/new.cap-construction-loop/image-w640.avif",
        "1280": "test/renditions/new.cap-construction-loop/image-w1280.avif",
        "1920": "test/renditions/new.cap-construction-loop/image-w1920.avif"
      },
      "webp": {
        "640": "test/renditions/new.cap-construction-loop/image-w640.webp",
        "1280": "test/renditions/new.cap-construction-loop/image-w1280.webp",
        "1920": "test/renditions/new.cap-construction-loop/image-w1920.webp"
      },
      "jpeg": {
        "640": "test/renditions/new.cap-construction-loop/image-w640.jpg",
        "1280": "test/renditions/new.cap-construction-loop/image-w1280.jpg",
        "1920": "test/renditions/new.cap-construction-loop/image-w1920.jpg"
      }
    }
  },
  "home.property-damage-documentation.1": {
    "image": {
      "avif": {
        "640": "test/renditions/home.property-damage-documentation.1/image-w640.avif",
        "1280": "test/renditions/home.property-damage-documentation.1/image-w1280.avif",
        "1920": "test/renditions/home.property-damage-documentation.1/image-w1920.avif"
      },
      "webp": {
        "640": "test/renditions/home.property-damage-documentation.1/image-w640.webp",
        "1280": "test/renditions/home.property-damage-documentation.1/image-w1280.webp",
        "1920": "test/renditions/home.property-damage-documentation.1/image-w1920.webp"
      },
      "jpeg": {
        "640": "test/renditions/home.property-damage-documentation.1/image-w640.jpg",
        "1280": "test/renditions/home.property-damage-documentation.1/image-w1280.jpg",
        "1920": "test/renditions/home.property-damage-documentation.1/image-w1920.jpg"
      }
    }
  },
  "hero.current": {
    "video": {
      "mp4_720": "test/renditions/hero.current/720.mp4",
      "mp4_1080": "test/renditions/hero.current/1080.mp4",
      "mobile_720": "test/renditions/hero.current/mobile-720.mp4",
      "mobile_1080": "test/renditions/hero.current/mobile-1080.mp4",
      "poster": {
        "avif": {
          "640": "test/renditions/hero.current/poster-w640.avif",
          "1280": "test/renditions/hero.current/poster-w1280.avif",
          "1920": "test/renditions/hero.current/poster-w1920.avif"
        },
        "webp": {
          "640": "test/renditions/hero.current/poster-w640.webp",
          "1280": "test/renditions/hero.current/poster-w1280.webp",
          "1920": "test/renditions/hero.current/poster-w1920.webp"
        },
        "jpeg": {
          "640": "test/renditions/hero.current/poster-w640.jpg",
          "1280": "test/renditions/hero.current/poster-w1280.jpg",
          "1920": "test/renditions/hero.current/poster-w1920.jpg"
        }
      }
    }
  },
  "hero.range": {
    "video": {
      "mp4_720": "test/renditions/hero.range/720.mp4",
      "mp4_1080": "test/renditions/hero.range/1080.mp4",
      "mobile_720": "test/renditions/hero.range/mobile-720.mp4",
      "mobile_1080": "test/renditions/hero.range/mobile-1080.mp4",
      "poster": {
        "avif": {
          "640": "test/renditions/hero.range/poster-w640.avif",
          "1280": "test/renditions/hero.range/poster-w1280.avif",
          "1920": "test/renditions/hero.range/poster-w1920.avif"
        },
        "webp": {
          "640": "test/renditions/hero.range/poster-w640.webp",
          "1280": "test/renditions/hero.range/poster-w1280.webp",
          "1920": "test/renditions/hero.range/poster-w1920.webp"
        },
        "jpeg": {
          "640": "test/renditions/hero.range/poster-w640.jpg",
          "1280": "test/renditions/hero.range/poster-w1280.jpg",
          "1920": "test/renditions/hero.range/poster-w1920.jpg"
        }
      }
    }
  }
};
