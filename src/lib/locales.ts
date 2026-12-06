// Languages of the site. English and Russian carry every page but the legal texts, which exist in English
// only. Ukrainian, Portuguese and Spanish carry every page except those and the billing pages, which link
// to English. A page
// that does not exist in a language links to its English version.

export const LOCALES = ["en", "ru", "uk", "pt", "es"] as const;
export type Locale = (typeof LOCALES)[number];

/** Languages with every page of the site but the legal texts, including the billing pages. */
export const FULL_LOCALES = ["en", "ru"] as const satisfies readonly Locale[];
export type FullLocale = (typeof FULL_LOCALES)[number];

export type PartialLocale = Exclude<Locale, FullLocale>;

/** Static pages a partial language carries, besides the content pages that exist in it. */
const MAIN_PAGES = [
  "/",
  "/pricing/",
  "/security/",
  "/download/",
  "/support/",
  "/roadmap/",
  "/telemetry/",
  "/check/",
];
export const PARTIAL_PAGES: Record<PartialLocale, readonly string[]> = {
  uk: MAIN_PAGES,
  pt: MAIN_PAGES,
  es: MAIN_PAGES,
};

/** BCP 47 tags for number and date formatting. */
export const INTL_TAG: Record<Locale, string> = {
  en: "en-US",
  ru: "ru-RU",
  uk: "uk-UA",
  pt: "pt-BR",
  es: "es-ES",
};

/** Binary size units as each language writes them. */
export const BYTE_UNITS: Record<Locale, { gb: string; mb: string }> = {
  en: { gb: "GB", mb: "MB" },
  ru: { gb: "ГБ", mb: "МБ" },
  uk: { gb: "ГБ", mb: "МБ" },
  pt: { gb: "GB", mb: "MB" },
  es: { gb: "GB", mb: "MB" },
};

export function isFullLocale(locale: Locale): locale is FullLocale {
  return (FULL_LOCALES as readonly string[]).includes(locale);
}

/** The full language to fall back to: legal texts, contact addresses and pages a partial language lacks. */
export function fullLocale(locale: Locale): FullLocale {
  return isFullLocale(locale) ? locale : "en";
}
