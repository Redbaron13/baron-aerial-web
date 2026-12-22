import { mediaEnv } from "./media-env.ts";

export type HeroCutId = "hero.current" | "hero.range";

export type HeroCut = {
  id: HeroCutId;
  ready: boolean;
  desktop: string;
  mobile: string;
  film: string;
  posterDesktop: string;
  posterDesktopAvif: string;
  posterMobile: string;
  posterMobileAvif: string;
  width: number;
  height: number;
};

/** Current homepage cut. Files already shipped with the site. */
export const heroCurrent: HeroCut = {
  id: "hero.current",
  ready: true,
  desktop: "/media/hero/hero-v4.1-loop-16x9.mp4",
  mobile: "/media/hero/hero-v4.1-loop-9x16.mp4",
  film: "/media/hero/hero-v4.1-full-1080p.mp4",
  posterDesktop: "/media/hero/hero-v4.1-poster-16x9.webp",
  posterDesktopAvif: "/media/hero/hero-v4.1-poster-16x9.avif",
  posterMobile: "/media/hero/hero-v4.1-poster-9x16.webp",
  posterMobileAvif: "/media/hero/hero-v4.1-poster-9x16.avif",
  width: 1920,
  height: 1080,
};

/**
 * Range-of-work cut. Playback stays on the current hero until these files exist
 * and `ready` is set true.
 */
export const heroRange: HeroCut = {
  id: "hero.range",
  ready: false,
  desktop: "/media/hero/range/loop-16x9.mp4",
  mobile: "/media/hero/range/loop-9x16.mp4",
  film: "/media/hero/range/full-1080p.mp4",
  posterDesktop: "/media/hero/range/poster-16x9.webp",
  posterDesktopAvif: "/media/hero/range/poster-16x9.avif",
  posterMobile: "/media/hero/range/poster-9x16.webp",
  posterMobileAvif: "/media/hero/range/poster-9x16.avif",
  width: 1920,
  height: 1080,
};

export function selectHero(variant: string, rangeReady: boolean): HeroCutId {
  if (variant === "range" && rangeReady) return "hero.range";
  return "hero.current";
}

export function heroCut(id: HeroCutId): HeroCut {
  return id === "hero.range" ? heroRange : heroCurrent;
}

export function activeHero(): HeroCut {
  return heroCut(selectHero(mediaEnv().heroVariant, heroRange.ready));
}
