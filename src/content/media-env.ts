export type MediaEnv = {
  mediaSource: "local" | "r2";
  r2PublicBase: string;
  heroVariant: "current" | "range";
};

function readEnv(name: "MEDIA_SOURCE" | "R2_PUBLIC_BASE" | "HERO_VARIANT"): string {
  const env = import.meta.env as Record<string, string | boolean | undefined> | undefined;
  const value = env?.[name];
  return typeof value === "string" ? value.trim() : "";
}

/** Build-time public media settings. Defaults keep the current files. */
export function mediaEnv(): MediaEnv {
  const source = readEnv("MEDIA_SOURCE");
  const hero = readEnv("HERO_VARIANT");
  return {
    mediaSource: source === "r2" ? "r2" : "local",
    r2PublicBase: readEnv("R2_PUBLIC_BASE").replace(/\/+$/, ""),
    heroVariant: hero === "range" ? "range" : "current",
  };
}
