export type Lang = "en" | "ar";

/** A text in both languages: t("English", "عربي"). Typed as a plain string, `localize` picks the right one. */
export const t = (en: string, ar: string) => ({ en, ar }) as unknown as string;

/** Copies a structure with every t(...) replaced by its text in the given language. */
export function localize<T>(value: T, lang: Lang): T {
  if (Array.isArray(value)) return value.map(v => localize(v, lang)) as T;
  if (value && typeof value === "object") {
    if ("en" in value && "ar" in value) return value[lang] as T;
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, localize(v, lang)])) as T;
  }
  return value;
}
