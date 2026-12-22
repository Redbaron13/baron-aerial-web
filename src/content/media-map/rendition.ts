/** Pipeline rendition keys. R2 does not resize; these objects are pre-generated. */

export const IMAGE_WIDTHS = [640, 1280, 1920] as const;
export type ImageWidth = (typeof IMAGE_WIDTHS)[number];

export type ImageRenditionKeys = {
  avif: Record<ImageWidth, string>;
  webp: Record<ImageWidth, string>;
  jpeg: Record<ImageWidth, string>;
};

export type VideoRenditionKeys = {
  mp4_720: string;
  mp4_1080: string;
  mobile_720: string;
  mobile_1080: string;
  poster: ImageRenditionKeys;
};

export type Rendition = {
  image?: ImageRenditionKeys;
  video?: VideoRenditionKeys;
};

export type LocalPlacement = {
  kind: "still" | "video" | "scrubber" | "hero" | "gallery";
  src: string | null;
  poster: string | null;
  width: number | null;
  height: number | null;
  variants: { src: string; width: number; height: number }[];
};
