import { imageView } from "@/content/media-view";
import { cn } from "@/lib/utils";
import type { ImgHTMLAttributes } from "react";

const defaultSizes = "(max-width: 767px) 100vw, (max-width: 1200px) 50vw, 600px";

type Props = {
  slot: string;
  src?: string;
  alt?: string;
  className?: string;
  loading?: ImgHTMLAttributes<HTMLImageElement>["loading"];
  sizes?: string;
  fetchPriority?: ImgHTMLAttributes<HTMLImageElement>["fetchPriority"];
};

export function ResponsiveImage({
  slot,
  src,
  alt,
  className,
  loading = "lazy",
  sizes = defaultSizes,
  fetchPriority,
}: Props) {
  const view = imageView(slot, src);
  const imageSrc = view?.src || src || "";
  if (!imageSrc) {
    return (
      <div
        className={cn("media-awaiting", className)}
        role="img"
        aria-label="Project imagery selected after scoping"
      >
        <span>YOUR SITE. YOUR OBJECTIVE.</span>
      </div>
    );
  }
  const priority = loading === "eager" || fetchPriority === "high";
  const fit = className?.includes("object-contain") ? "object-contain" : "object-cover";
  const resolvedAlt = alt === "" ? "" : (alt ?? view?.alt ?? "");
  return (
    <picture className={className}>
      {view?.avifSrcSet ? (
        <source type="image/avif" srcSet={view.avifSrcSet} sizes={sizes} />
      ) : null}
      {view?.webpSrcSet ? (
        <source type="image/webp" srcSet={view.webpSrcSet} sizes={sizes} />
      ) : null}
      <img
        src={imageSrc}
        alt={resolvedAlt}
        width={view?.width ?? undefined}
        height={view?.height ?? undefined}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        fetchPriority={priority ? "high" : undefined}
        sizes={view?.webpSrcSet || view?.avifSrcSet ? sizes : undefined}
        className={cn("h-full w-full", fit)}
      />
    </picture>
  );
}
