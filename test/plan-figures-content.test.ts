import { describe, expect, it, vi } from "vitest";

// Markdown pages and comparison JSON quote plan figures as {free.profiles} and the like (CLAUDE.md: copy
// never writes a limit itself). With other limits in billing.ts each page must show the new ones: a figure
// written into content stays behind and fails here.
vi.mock("../src/lib/billing.js", async (importOriginal) => {
  const real = await importOriginal<typeof import("../src/lib/billing.js")>();
  const plan = (id: keyof typeof real.PLAN_LIMITS, over: object) => ({ ...real.PLAN_LIMITS[id], ...over });
  return {
    ...real,
    PLAN_LIMITS: {
      free: plan("free", { profiles: 3, cloudProfiles: 2, apiBrowsers: 4 }),
      pro: plan("pro", { apiBrowsers: 26 }),
      team: plan("team", { apiBrowsers: 101, members: 7 }),
      agency: plan("agency", { members: 12 }),
    },
  };
});

const { fillPlanFigures } = await import("../src/i18n/plan-figures.js");
const { CONTENT_LOCALES, DOC_COLLECTIONS } = await import("../src/lib/content/schema.js");
const { comparePage, comparePages, compareShared, doc, docs } = await import("../src/lib/content/load.js");

/** The figures billing.ts really has, next to a word of what they count ("about 100 profiles" is a team size). */
const WRITTEN_IN =
  /\b(?:10|5)\s+(?:profiles?|профил\w*|профіл\w*|perf(?:il|is|iles)\b|browsers?|браузер\w*|navegador\w*)|\b5 (?:of them|deles|de ellos)\b|из них 5|з них 5|\bPro 25\b|\bTeam 100\b|\b3 (?:seats|места|місця|assentos|puestos)\b/iu;

/** Every string of a JSON value that speaks about Mirage: competitors' own figures stay as they are. */
function mirageStrings(value: unknown): string[] {
  if (typeof value === "string") return value.includes("Mirage") ? [value] : [];
  if (Array.isArray(value)) return value.flatMap(mirageStrings);
  if (value && typeof value === "object") return Object.values(value).flatMap(mirageStrings);
  return [];
}

const text = (collection: (typeof DOC_COLLECTIONS)[number], slug: string, locale: string) => {
  const { meta, markdown } = doc(collection, slug, locale as (typeof CONTENT_LOCALES)[number]);
  return `${JSON.stringify(meta)}\n${markdown}`;
};

describe("plan figures in content come from billing.ts", () => {
  it("leaves no figure written into a Markdown page", () => {
    for (const collection of DOC_COLLECTIONS) {
      for (const { slug, locale } of docs(collection)) {
        expect(text(collection, slug, locale), `${collection}/${slug}.${locale}`).not.toMatch(WRITTEN_IN);
      }
    }
  });

  it("leaves no figure written into what comparison pages say about Mirage", () => {
    for (const { slug, locale } of comparePages()) {
      for (const s of mirageStrings(comparePage(slug, locale)))
        expect(s, `${slug}.${locale}`).not.toMatch(WRITTEN_IN);
    }
    for (const locale of CONTENT_LOCALES) {
      expect(JSON.stringify(compareShared(locale).mirage), locale).not.toMatch(WRITTEN_IN);
    }
  });

  it("fills the figures with the plural form each language needs", () => {
    expect(text("use-cases", "ecommerce", "en")).toContain(
      "The free plan has 3 profiles, 2 of them in the cloud",
    );
    expect(text("use-cases", "ecommerce", "ru")).toContain(
      "В бесплатном тарифе 3 профиля, из них 2 в облаке",
    );
    expect(text("use-cases", "agencies", "uk")).toContain("дає 3 профілі одній людині");
    expect(text("use-cases", "data-collection", "en")).toContain(
      "allows 4 browsers through the API at once, Pro 26 and Team 101",
    );
    expect(text("use-cases", "data-collection", "ru")).toContain("позволяет 4 браузера через API");
    const adspower = JSON.stringify(comparePage("mirage-vs-adspower", "ru"));
    expect(adspower).toContain("В Mirage Free 3 профиля с Local API");
    expect(adspower).toContain("в Team входят 7 мест, в Agency 12");
    expect(text("use-cases", "agencies", "en")).toContain("Team includes 7 seats, Agency includes 12.");
    expect(compareShared("es").mirage.free).toContain("3 perfiles, 2 de ellos en la nube");
  });

  it("fails the build on a figure billing.ts does not have or does not cap", () => {
    expect(() => fillPlanFigures("{free.nope}", "en", "x.md")).toThrow("x.md: no plan figure {free.nope}");
    expect(() => fillPlanFigures("{pro.profiles}", "en", "x.md")).toThrow("pro.profiles");
    expect(fillPlanFigures("{free.profiles#} and {agency.members}", "en", "x.md")).toBe("3 and 12 seats");
  });
});
