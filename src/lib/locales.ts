// Languages of the site. English and Russian carry every page. Ukrainian carries the main pages.
// Ukrainian, Portuguese and Spanish carry the feature pages, the blog, comparisons, use cases and the
// browser check. A page that does not exist in a language links to its English version.

export const LOCALES = ["en", "ru", "uk", "pt", "es"] as const;
export type Locale = (typeof LOCALES)[number];

/** Languages with every page of the site, the legal texts and the waitlist emails. */
export const FULL_LOCALES = ["en", "ru"] as const satisfies readonly Locale[];
export type FullLocale = (typeof FULL_LOCALES)[number];

/** Languages with the main pages (home, pricing, security, download, support). */
export const MAIN_LOCALES = ["en", "ru", "uk"] as const satisfies readonly Locale[];
export type MainLocale = (typeof MAIN_LOCALES)[number];

/** Static pages a partial language carries, besides the feature pages that exist in it. */
export type PartialLocale = Exclude<Locale, FullLocale>;

export const PARTIAL_PAGES: Record<PartialLocale, readonly string[]> = {
  uk: ["/", "/pricing/", "/security/", "/download/", "/support/", "/check/"],
  pt: ["/check/"],
  es: ["/check/"],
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

/** The full language to fall back to: legal texts, emails and pages a partial language lacks. */
export function fullLocale(locale: Locale): FullLocale {
  return isFullLocale(locale) ? locale : "en";
}
