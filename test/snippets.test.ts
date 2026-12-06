import { describe, expect, it } from "vitest";
import { STRINGS } from "../src/i18n/strings.js";
import { comparePage, comparePages, doc, docs } from "../src/lib/content/load.js";
import { DOC_COLLECTIONS } from "../src/lib/content/schema.js";
import { DESCRIPTION_MAX, TITLE_MAX, pageTitle, snippet } from "../src/lib/seo.js";

// What a search result shows: every indexed page gets a title and a description it shows whole.
const pages = [
  ...DOC_COLLECTIONS.flatMap((collection) =>
    docs(collection).map(({ slug, locale }) => {
      const { meta } = doc(collection, slug, locale);
      return {
        where: `${collection}/${slug}.${locale}`,
        locale,
        title: meta.seoTitle ?? meta.title,
        description: meta.description,
      };
    }),
  ),
  ...comparePages().map(({ slug, locale }) => {
    const page = comparePage(slug, locale);
    return {
      where: `compare/${slug}.${locale}`,
      locale,
      title: page.seoTitle ?? page.title,
      description: page.description,
    };
  }),
  ...Object.entries(STRINGS).map(([locale, t]) => ({
    where: `home.${locale}`,
    locale,
    title: t.meta.title,
    description: t.meta.description,
  })),
];

describe("search snippets", () => {
  it("keeps every title within what a result shows", () => {
    const long = pages
      .filter((p) => pageTitle(p.title).length > TITLE_MAX)
      .map((p) => `${p.where}: ${pageTitle(p.title)}`);
    expect(long).toEqual([]);
  });

  it("gives every page a description of 70 to 160 characters", () => {
    const bad = pages
      .map((p) => ({ ...p, shown: snippet(p.description) }))
      .filter((p) => p.shown.length < 70 || p.shown.length > DESCRIPTION_MAX)
      .map((p) => `${p.where} (${p.shown.length}): ${p.shown}`);
    expect(bad).toEqual([]);
  });

  it("gives no two pages of one language the same title", () => {
    const seen = new Map<string, string>();
    const dupes: string[] = [];
    for (const p of pages) {
      const key = `${p.locale}|${pageTitle(p.title)}`;
      const first = seen.get(key);
      if (first) dupes.push(`${first} and ${p.where}`);
      else seen.set(key, p.where);
    }
    expect(dupes).toEqual([]);
  });

  it("cuts a long description at a sentence, or at a word with an ellipsis", () => {
    const two = `${"A first sentence that is long enough to stand alone in a result. ".repeat(2)}And a third one that would not fit.`;
    expect(snippet(two)).toBe(
      "A first sentence that is long enough to stand alone in a result. A first sentence that is long enough to stand alone in a result.",
    );
    const one = "word ".repeat(60).trim();
    expect(snippet(one).length).toBeLessThanOrEqual(DESCRIPTION_MAX);
    expect(snippet(one).endsWith("…")).toBe(true);
  });
});
