import { mediaEnv } from "./media-env.ts";
import { alts, assignments, localMedia, renditions, slots } from "./media-map/catalog.ts";
import { columnNames } from "./media-map/columns.ts";
import { resolveSlot } from "./media-map/resolve.ts";
import { IMAGE_WIDTHS, type ImageRenditionKeys } from "./media-map/rendition.ts";

export type ImageView = {
  src: string;
  alt: string;
  width: number | null;
  height: number | null;
  webpSrcSet?: string;
  avifSrcSet?: string;
};

function joinedSet(items: { src: string; width: number }[]): string | undefined {
  if (items.length === 0) return undefined;
  return items.map((item) => `${item.src} ${item.width}w`).join(", ");
}

function remoteSet(base: string, keys: ImageRenditionKeys, format: keyof ImageRenditionKeys): string {
  return IMAGE_WIDTHS.map((width) => `${base}/${keys[format][width]} ${width}w`).join(", ");
}

export function imageView(slotId: string, preferredSrc?: string): ImageView | null {
  const local = localMedia[slotId];
  if (!local) return null;
  const env = mediaEnv();
  const posterFirst = local.kind === "video" || local.kind === "hero";
  const localFile = posterFirst ? local.poster : local.src;
  const preferred =
    preferredSrc && !preferredSrc.endsWith(".mp4") && !preferredSrc.endsWith(".mov")
      ? preferredSrc
      : null;

  if (env.mediaSource === "r2" && env.r2PublicBase && slots.some((slot) => slot.id === slotId)) {
    try {
      const resolved = resolveSlot(slotId, {
        slots,
        assignments,
        ppiCsv: "",
        provisionalCsv: "",
        columns: columnNames,
        env: { MEDIA_SOURCE: env.mediaSource, R2_PUBLIC_BASE: env.r2PublicBase },
      });
      const keys = renditions[slotId]?.image ?? renditions[slotId]?.video?.poster;
      if (resolved.origin === "r2" && keys) {
        return {
          src: `${env.r2PublicBase}/${keys.webp[1920]}`,
          alt: alts[slotId] ?? "",
          width: local.width,
          height: local.height,
          webpSrcSet: remoteSet(env.r2PublicBase, keys, "webp"),
          avifSrcSet: remoteSet(env.r2PublicBase, keys, "avif"),
        };
      }
    } catch {
      /* Keep the current file when the slot has no local asset yet. */
    }
  }

  const src = preferred || localFile;
  if (!src) return null;
  const sameFile = !preferred || preferred === local.src || preferred === local.poster || preferred === localFile;
  return {
    src,
    alt: alts[slotId] ?? "",
    width: local.width,
    height: local.height,
    webpSrcSet: sameFile ? joinedSet(local.variants) : undefined,
  };
}
