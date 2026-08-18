export type Lang = "en" | "ru" | "uz";

export const LANGS: readonly Lang[] = ["en", "ru", "uz"] as const;

export const DEFAULT_LANG: Lang = "en";

export function isLang(value: unknown): value is Lang {
  return value === "en" || value === "ru" || value === "uz";
}
