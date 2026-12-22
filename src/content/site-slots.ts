/** Placement helpers. Slot id strings live here so page copy stays free of registry ids. */

const serviceSlots: Record<string, string> = {
  "real-estate": "capabilities.real-estate-aerial-media.1",
  "construction": "capabilities.construction-progress.1",
  "inspections": "capabilities.aerial-inspections.1",
  "damage": "home.property-damage-documentation.1",
  "roof-solar": "capabilities.roof-solar-visual-documentat.1",
  "mapping": "capabilities.mapping-3d-site-models.1"
};

const workCards: Record<string, string> = {
  "hainesport-listing": "work.hainesport-residential-listi.1",
  "north-munn-bridge": "work.north-munn-avenue-bridge-ove.1",
  "brick-church-village": "work.the-crossings-at-brick-churc.1",
  "water-tower": "work.milltown-water-tower.1",
  "solar-rooftop": "work.commercial-solar-rooftop.1",
  "kuzuri-kijiji": "work.kuzuri-kijiji-east-orange.1",
  "city-context": "work.city-and-infrastructure-cont.1",
  "night-highway": "work.highway-light-trails.1",
  "commercial-plaza": "work.office-and-parking-context.1",
  "civic-campus": "work.church-and-grounds.1"
};

const galleries: Record<string, string[]> = {
  "hainesport-listing": [
    "work-bancroft-listing.deliverable-stills.1",
    "work-bancroft-listing.deliverable-stills.2",
    "work-bancroft-listing.deliverable-stills.3"
  ],
  "brick-church-village": [
    "work-brick-church-village.deliverable-stills.1",
    "work-brick-church-village.deliverable-stills.2",
    "work-brick-church-village.deliverable-stills.3",
    "work-brick-church-village.deliverable-stills.4"
  ],
  "city-context": [
    "work-city-context.deliverable-stills.1",
    "work-city-context.deliverable-stills.2",
    "work-city-context.deliverable-stills.3"
  ],
  "civic-campus": [
    "work-civic-campus.deliverable-stills.1"
  ],
  "commercial-plaza": [
    "work-commercial-plaza.deliverable-stills.1"
  ],
  "kuzuri-kijiji": [
    "work-kuzuri-kijiji.deliverable-stills.1",
    "work-kuzuri-kijiji.deliverable-stills.2",
    "work-kuzuri-kijiji.deliverable-stills.3"
  ],
  "night-highway": [
    "work-night-highway.deliverable-stills.1"
  ],
  "north-munn-bridge": [
    "work-north-munn-bridge.deliverable-stills.1",
    "work-north-munn-bridge.deliverable-stills.2",
    "work-north-munn-bridge.deliverable-stills.3",
    "work-north-munn-bridge.deliverable-stills.4",
    "work-north-munn-bridge.deliverable-stills.5"
  ],
  "solar-rooftop": [
    "work-solar-rooftop.deliverable-stills.1"
  ],
  "water-tower": [
    "work-water-tower.deliverable-stills.1"
  ]
};

const fieldSlots: Record<string, string[]> = {
  "hainesport-listing": [
    "work-bancroft-listing.deliverable-stills.1",
    "work-bancroft-listing.deliverable-stills.2",
    "work-bancroft-listing.deliverable-stills.3"
  ],
  "brick-church-village": [
    "work-brick-church-village.deliverable-stills.1",
    "work-brick-church-village.deliverable-stills.2",
    "work-brick-church-village.deliverable-stills.3",
    "work-brick-church-village.deliverable-stills.4",
    "work-brick-church-village.field-film.1"
  ],
  "city-context": [
    "work-city-context.deliverable-stills.1",
    "work-city-context.deliverable-stills.2",
    "work-city-context.deliverable-stills.3"
  ],
  "civic-campus": [
    "work-civic-campus.deliverable-stills.1"
  ],
  "commercial-plaza": [
    "work-commercial-plaza.deliverable-stills.1"
  ],
  "kuzuri-kijiji": [
    "work-kuzuri-kijiji.deliverable-stills.1",
    "work-kuzuri-kijiji.deliverable-stills.2",
    "work-kuzuri-kijiji.deliverable-stills.3"
  ],
  "night-highway": [
    "work-night-highway.deliverable-stills.1"
  ],
  "north-munn-bridge": [
    "work-north-munn-bridge.deliverable-stills.1",
    "work-north-munn-bridge.deliverable-stills.2",
    "work-north-munn-bridge.deliverable-stills.3",
    "work-north-munn-bridge.deliverable-stills.4",
    "work-north-munn-bridge.deliverable-stills.5",
    "work-north-munn-bridge.field-film.1"
  ],
  "solar-rooftop": [
    "work-solar-rooftop.deliverable-stills.1"
  ],
  "water-tower": [
    "work-water-tower.deliverable-stills.1"
  ]
};

const deliverableSlots: Record<string, string> = {
  "Listing Stills And Film": "home.listing-stills-and-film.1",
  "Construction Tracking": "home.construction-tracking.1",
  "3D Site Models And Maps": "home.3d-site-models-and-maps.1",
  "Inspection Packets": "home.inspection-packets.1"
};

const thumbSlots: Record<string, string> = {
  "/media/overpass-oblique.webp": "home.i-280-overhead-brick-church-.2",
  "/media/brick-church-village.webp": "home.i-280-overhead-brick-church-.3",
  "/media/brick-church-apartments.webp": "home.i-280-overhead-brick-church-.4"
};

const namedSlots = {
  "aboutBanner": "about.aerial-work-with-a-purpose-b.1",
  "trustNight": "trust.what-we-review-before-commit.1",
  "homeCity": "home.start-with-the-site-and-the-.1",
  "bridgePoster": "home.two-jobs-two-kinds-of-motion.2",
  "crossingsStill": "home.two-jobs-two-kinds-of-motion.3",
  "mappingCoverage": "capabilities-mapping.coverage-across-the-site.1",
  "kuzuriOrtho": "work-kuzuri-kijiji.deliverable-stills.1",
  "kuzuriCoverage": "work-kuzuri-kijiji.coverage-across-the-captured.1",
  "authorizeMap": "home.authorize.1"
} as const;

export function serviceSlot(slug: string): string {
  return serviceSlots[slug] ?? "";
}

export function workSlot(slug: string): string {
  return workCards[slug] ?? "";
}

export function gallerySlot(slug: string, index: number): string {
  return galleries[slug]?.[index - 1] ?? "";
}

export function fieldSlot(slug: string, index: number): string {
  return fieldSlots[slug]?.[index] ?? "";
}

export function deliverableSlot(title: string): string {
  return deliverableSlots[title] ?? "";
}

export function bridgeThumbSlot(src: string): string {
  return thumbSlots[src] ?? "";
}

export function aboutBannerSlot(): string {
  return namedSlots.aboutBanner;
}

export function trustNightSlot(): string {
  return namedSlots.trustNight;
}

export function homeCitySlot(): string {
  return namedSlots.homeCity;
}

export function bridgePosterSlot(): string {
  return namedSlots.bridgePoster;
}

export function crossingsStillSlot(): string {
  return namedSlots.crossingsStill;
}

export function mappingCoverageSlot(): string {
  return namedSlots.mappingCoverage;
}

export function kuzuriOrthoSlot(): string {
  return namedSlots.kuzuriOrtho;
}

export function kuzuriCoverageSlot(): string {
  return namedSlots.kuzuriCoverage;
}

export function authorizeMapSlot(): string {
  return namedSlots.authorizeMap;
}

export function referencedSlotIds(): string[] {
  return [
    ...Object.values(serviceSlots),
    ...Object.values(workCards),
    ...Object.values(galleries).flat(),
    ...Object.values(fieldSlots).flat(),
    ...Object.values(deliverableSlots),
    ...Object.values(thumbSlots),
    ...Object.values(namedSlots),
    "hero.current",
    "hero.range",
    "home.hero.1",
  ];
}
