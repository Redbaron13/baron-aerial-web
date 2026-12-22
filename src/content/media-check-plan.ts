import { renditions } from "./media-map/catalog.ts";
import { IMAGE_WIDTHS, type ImageRenditionKeys, type Rendition } from "./media-map/rendition.ts";

function pushImage(keys: string[], image: ImageRenditionKeys) {
  for (const format of ["avif", "webp", "jpeg"] as const) {
    for (const width of IMAGE_WIDTHS) keys.push(image[format][width]);
  }
}

export function renditionKeys(map: Record<string, Rendition> = renditions): string[] {
  const keys: string[] = [];
  for (const entry of Object.values(map)) {
    if (entry.image) pushImage(keys, entry.image);
    if (entry.video) {
      keys.push(entry.video.mp4_720, entry.video.mp4_1080, entry.video.mobile_720, entry.video.mobile_1080);
      pushImage(keys, entry.video.poster);
    }
  }
  return keys;
}

export function mediaCheckPlan(base: string | undefined, keys: string[]) {
  const trimmed = base?.trim() ?? "";
  if (!trimmed) return { skip: true as const, urls: [] as string[] };
  const root = trimmed.replace(/\/+$/, "");
  return {
    skip: false as const,
    urls: keys.map((key) => `${root}/${key.replace(/^\/+/, "")}`),
  };
}
