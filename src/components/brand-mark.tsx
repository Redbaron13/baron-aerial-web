import { cn } from "@/lib/utils";

const LOGO_WIDTH = 2924.5;
const LOGO_HEIGHT = 1026.41;

export function BrandMark({
  compact = false,
  onDark: _onDark = true,
  withTagline = false,
  fluid = false,
  className,
}: {
  compact?: boolean;
  onDark?: boolean;
  withTagline?: boolean;
  fluid?: boolean;
  className?: string;
}) {
  const sizeClass = fluid
    ? "h-auto w-full"
    : withTagline
      ? "h-11 w-auto lg:h-16"
      : compact
        ? "h-11 w-auto lg:h-12"
        : "h-11 w-auto lg:h-12";

  return (
    <span className={cn("brand-mark inline-flex items-center", className)}>
      <img
        src="/brand/baron-aerial-logo-dark.svg"
        alt="Baron Aerial Media"
        width={LOGO_WIDTH}
        height={LOGO_HEIGHT}
        decoding="async"
        className={cn("brand-logo brand-logo-dark", sizeClass)}
      />
      <img
        src="/brand/baron-aerial-logo-light.svg"
        alt=""
        width={LOGO_WIDTH}
        height={LOGO_HEIGHT}
        decoding="async"
        aria-hidden="true"
        className={cn("brand-logo brand-logo-light", sizeClass)}
      />
    </span>
  );
}
