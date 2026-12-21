// Languages of the documentation and which pages each of them has. Starlight serves the English text at
// /docs/<locale>/… when a page has no translation; for search engines such a copy is the English page.

/** Starlight locale (the folder in content/docs) to the language tag of its pages; English is the root. */
export const TRANSLATIONS: Record<string, string> = { ru: "ru", es: "es", pt: "pt-BR" };

/** Splits a page id, or a path under /docs/, into its locale (null for English) and the page. */
export function splitLocale(id: string): { locale: string | null; page: string } {
  const [first = "", ...rest] = id.replace(/^\/+|\/+$/g, "").split("/");
  return Object.hasOwn(TRANSLATIONS, first)
    ? { locale: first, page: rest.join("/") }
    : { locale: null, page: [first, ...rest].join("/") };
}

/** Which pages are written in which language, from the ids of the content files ("ru/help/index"). */
export function translatedPages(ids: Iterable<string>) {
  const written = new Set([...ids].map((id) => id.replace(/(^|\/)index$/, "")));
  const has = (locale: string, page: string) => written.has([locale, page].filter(Boolean).join("/"));
  return {
    /** Language tags of the page's own texts, English first. */
    languages: (page: string): string[] => [
      "en",
      ...Object.entries(TRANSLATIONS).flatMap(([locale, lang]) => (has(locale, page) ? [lang] : [])),
    ],
    /** Whether a path under /docs/ shows the English text at another language's address. */
    isFallback: (path: string): boolean => {
      const { locale, page } = splitLocale(path);
      return locale !== null && !has(locale, page);
    },
  };
}

type HeadElement = { tag: string; attrs?: Record<string, string | boolean | undefined> | undefined };

/**
 * The head without claims the page cannot keep: alternates only for languages the page is written in, and
 * a copy in English points to the English page instead of naming itself.
 */
export function honestHead<T extends HeadElement>(
  head: readonly T[],
  page: { languages: readonly string[]; copyOf: string | null },
): T[] {
  return head.flatMap((el) => {
    const { rel, hreflang, property } = el.attrs ?? {};
    if (rel === "alternate" && hreflang)
      return page.copyOf || ![...page.languages, "x-default"].includes(String(hreflang)) ? [] : [el];
    if (!page.copyOf) return [el];
    if (rel === "canonical") return [{ ...el, attrs: { ...el.attrs, href: page.copyOf } }];
    if (property === "og:url") return [{ ...el, attrs: { ...el.attrs, content: page.copyOf } }];
    if (property === "og:locale") return [{ ...el, attrs: { ...el.attrs, content: "en" } }];
    return [el];
  });
}
