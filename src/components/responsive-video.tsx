import type { HeroCut } from "@/content/hero-playback";
import { usePrefersReducedMotion } from "@/lib/motion";
import { forwardRef, type VideoHTMLAttributes } from "react";

const portrait = "(max-width: 767px), (orientation: portrait)";

type Props = {
  cut: HeroCut;
  hero?: boolean;
  poster?: string;
  className?: string;
  preload?: VideoHTMLAttributes<HTMLVideoElement>["preload"];
  onError?: () => void;
} & Pick<VideoHTMLAttributes<HTMLVideoElement>, "aria-label">;

export const ResponsiveVideo = forwardRef<HTMLVideoElement, Props>(function ResponsiveVideo(
  { cut, hero = false, poster, className, preload, onError, ...rest },
  ref,
) {
  const reduced = usePrefersReducedMotion();
  if (hero && reduced) {
    return (
      <picture className={className}>
        <source media={portrait} srcSet={cut.posterMobileAvif} type="image/avif" />
        <source media={portrait} srcSet={cut.posterMobile} type="image/webp" />
        <source srcSet={cut.posterDesktopAvif} type="image/avif" />
        <img
          src={cut.posterDesktop}
          alt=""
          width={cut.width}
          height={cut.height}
          decoding="async"
          className="size-full object-cover"
        />
      </picture>
    );
  }
  return (
    <video
      ref={ref}
      className={className}
      muted={hero || undefined}
      autoPlay={hero || undefined}
      playsInline
      loop={hero || undefined}
      preload={preload ?? (hero ? "metadata" : "none")}
      poster={poster ?? cut.posterDesktop}
      onError={onError}
      {...rest}
    >
      <source media={portrait} src={cut.mobile} type="video/mp4" />
      <source src={cut.desktop} type="video/mp4" />
    </video>
  );
});
