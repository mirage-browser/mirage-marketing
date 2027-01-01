import { readdirSync } from "node:fs";
import { join, relative } from "node:path";
import { fileURLToPath } from "node:url";
import { PLAN_PRICES } from "../src/lib/billing.js";
import { describe, expect, it } from "vitest";
import { competitors } from "../src/lib/content/load.js";
import { LEGAL_DOCS } from "../src/lib/legal.js";
import { LOCALES } from "../src/lib/locales.js";
import {
  INDEXED_PATHS,
  NAMED_CRAWLERS,
  PARTIAL_PATHS,
  NOINDEX_PREFIXES,
  pageLocales,
  homeJsonLd,
  jsonLdScript,
  lastModified,
  ogImagePath,
  robotsTxt,
  sitemapXml,
} from "../src/lib/seo.js";

const pagesDir = fileURLToPath(new URL("../src/pages/", import.meta.url));

/**
 * Routes of the .astro pages under a folder, as "/path/" without the locale prefix. A [slug] route
 * stands for the content pages of its section among `paths`.
 */
function routes(dir: string, paths: readonly string[] = INDEXED_PATHS): string[] {
  const out: string[] = [];
  const walk = (d: string) => {
    for (const entry of readdirSync(d, { withFileTypes: true })) {
      const full = join(d, entry.name);
      if (entry.isDirectory()) {
        if (d === pagesDir && (LOCALES as readonly string[]).includes(entry.name)) continue;
        walk(full);
      } else if (entry.name.endsWith(".astro")) {
        const rel = relative(dir, full).replace(/\.astro$/, "");
        const route = `/${rel.replace(/(^|\/)index$/, "")}/`.replace(/\/+/g, "/");
        if (route.includes("[doc]")) out.push(...LEGAL_DOCS.map((doc) => route.replace("[doc]", doc)));
        else if (route.includes("[slug]")) {
          // Content routes: one page per content file, the same set in every locale.
          const dirName = route.split("/")[1] ?? "";
          out.push(...paths.filter((p) => p.startsWith(`/${dirName}/`) && p !== `/${dirName}/`));
        } else out.push(route);
      }
    }
  };
  walk(dir);
  return out.sort();
}

describe("sitemap and robots", () => {
  it("lists every indexable page, and Russian has every one but the English-only pages", () => {
    const indexable = (r: string) => !NOINDEX_PREFIXES.some((p) => r.startsWith(p));
    const en = routes(pagesDir).filter(indexable);
    const ru = routes(join(pagesDir, "ru")).filter(indexable);
    expect(en).toEqual([...INDEXED_PATHS].sort());
    expect(ru).toEqual(INDEXED_PATHS.filter((p) => pageLocales(p).includes("ru")).sort());
    expect(ru.some((p) => p.startsWith("/legal/"))).toBe(false);
  });

  it("builds exactly the pages each partial language lists", () => {
    for (const [locale, paths] of Object.entries(PARTIAL_PATHS)) {
      expect(paths.length, locale).toBeGreaterThan(0);
      const indexed = routes(join(pagesDir, locale), paths).filter(
        (r) => !NOINDEX_PREFIXES.some((p) => r.startsWith(p)),
      );
      expect(indexed, locale).toEqual([...paths].sort());
      for (const path of paths) expect(INDEXED_PATHS, `${locale} ${path}`).toContain(path);
    }
  });

  it("has the waitlist pages in every language, so its emails link to pages in that language", () => {
    const waitlist = [
      "/waitlist/check-email/",
      "/waitlist/confirm/",
      "/waitlist/error/",
      "/waitlist/unsubscribe/",
    ];
    for (const locale of LOCALES) {
      const dir = locale === "en" ? pagesDir : join(pagesDir, locale);
      expect(
        routes(dir).filter((r) => r.startsWith("/waitlist/")),
        locale,
      ).toEqual(waitlist);
    }
    // The alternates (and the language switch that reads them) name every language on these pages.
    for (const path of waitlist) expect(pageLocales(path), path).toEqual([...LOCALES]);
  });

  it("gives each page its locales and x-default as alternates", () => {
    const xml = sitemapXml("https://example.com", ["/download/"]);
    expect(xml.match(/<url>/g)).toHaveLength(5);
    expect(xml).toContain('hreflang="uk" href="https://example.com/uk/download/"');
    expect(xml).toContain('hreflang="pt" href="https://example.com/pt/download/"');
    // Legal texts exist only in English.
    const legal = sitemapXml("https://example.com", ["/legal/terms/"]);
    expect(legal.match(/<url>/g)).toHaveLength(1);
    expect(legal).not.toContain("/ru/legal/");
    expect(legal).not.toContain("/uk/legal/");
    expect(xml).toContain("<loc>https://example.com/download/</loc>");
    expect(xml).toContain("<loc>https://example.com/ru/download/</loc>");
    expect(xml).toContain('hreflang="ru" href="https://example.com/ru/download/"');
    expect(xml).toContain('hreflang="x-default" href="https://example.com/download/"');
  });

  it("dates the pages that show a date, and no others", () => {
    const xml = sitemapXml("https://example.com", ["/pricing/", "/compare/", "/blog/what-is-a-har-file/"]);
    expect(xml.match(/<url>/g)).toHaveLength(15);
    expect(xml.match(/<lastmod>\d{4}-\d{2}-\d{2}<\/lastmod>/g)).toHaveLength(10);
    expect(xml.indexOf("<lastmod>")).toBeGreaterThan(xml.indexOf("/compare/</loc>"));
    // A day of slack: the author may already be in tomorrow by UTC.
    const latest = new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString().slice(0, 10);
    for (const path of INDEXED_PATHS) {
      for (const locale of pageLocales(path)) {
        const date = lastModified(path, locale);
        // Every page below a content section has one, and none is in the future.
        if (/^\/(?:compare|features|use-cases|blog|changelog)\/./.test(path)) {
          expect(date, `${locale} ${path}`).toBeDefined();
        }
        if (date) expect(date <= latest, `${locale} ${path}`).toBe(true);
      }
    }
  });

  it("dates a comparison by its newest fact, not only by its text", () => {
    for (const c of competitors()) {
      const date = lastModified(`/compare/mirage-vs-${c.slug}/`, "en") ?? "";
      expect(date >= c.checkedOn, c.slug).toBe(true);
    }
  });

  it("points crawlers at the site and docs sitemaps, and keeps previews out", () => {
    const robots = robotsTxt("https://example.com", true);
    expect(robots).toContain("Sitemap: https://example.com/sitemap.xml");
    expect(robots).toContain("Sitemap: https://example.com/docs/sitemap-index.xml");
    expect(robots).toContain("Disallow: /ru/waitlist/");
    expect(robotsTxt("https://example.com", false)).toBe("User-agent: *\nDisallow: /\n");
  });

  it("welcomes search, user and training crawlers by name with the same closed prefixes", () => {
    const robots = robotsTxt("https://example.com", true);
    const groups = robots.split("\n\n").filter((g) => g.startsWith("User-agent:"));
    expect(groups).toHaveLength(2);
    const [named, star] = groups as [string, string];
    for (const agent of [
      "Googlebot",
      "Bingbot",
      "OAI-SearchBot",
      "ChatGPT-User",
      "PerplexityBot",
      "Perplexity-User",
      "Claude-SearchBot",
      "Claude-User",
      "GPTBot",
      "ClaudeBot",
      "Google-Extended",
      "CCBot",
    ]) {
      expect(named).toContain(`User-agent: ${agent}\n`);
    }
    expect(NAMED_CRAWLERS.map((c) => c.agent)).toHaveLength(new Set(NAMED_CRAWLERS.map((c) => c.agent)).size);
    const rulesOf = (g: string) => g.split("\n").filter((l) => !l.startsWith("User-agent:"));
    expect(rulesOf(named)).toEqual(rulesOf(star));
    expect(rulesOf(star)).toContain("Allow: /");
    for (const prefix of NOINDEX_PREFIXES) {
      expect(rulesOf(star)).toContain(`Disallow: ${prefix}`);
      expect(rulesOf(star)).toContain(`Disallow: /ru${prefix}`);
    }
    for (const locale of ["uk", "pt", "es"]) {
      expect(rulesOf(star)).toContain(`Disallow: /${locale}/waitlist/`);
      expect(rulesOf(named)).toContain(`Disallow: /${locale}/waitlist/`);
    }
    expect(robots).not.toMatch(/Disallow: \/\n/);
  });
});

describe("structured data", () => {
  const ld = homeJsonLd({
    locale: "en",
    siteUrl: "https://example.com/",
    pageUrl: "https://example.com/",
    description: "d",
    faq: [{ q: "Q </script>", a: "A" }],
  });

  it("offers every priced plan at its monthly price from the plan contract", () => {
    const app = ld.find((o) => (o as { "@type": string })["@type"] === "SoftwareApplication") as {
      operatingSystem: string;
      publisher: { "@type": string; "@id": string; name: string };
      offers: { price: string; priceCurrency: string; url: string }[];
    };
    const monthly = Object.values(PLAN_PRICES).map((p) => (p.month / 100).toFixed(2));
    expect(app.offers.map((o) => o.price)).toEqual(["0.00", ...monthly]);
    expect(new Set(app.offers.map((o) => o.priceCurrency))).toEqual(new Set(["USD"]));
    expect(app.offers[0]?.url).toBe("https://example.com/pricing/");
    expect(app.operatingSystem).not.toMatch(/windows/i);
    expect(app.publisher).toMatchObject({
      "@type": "Organization",
      "@id": "https://example.com/#org",
      name: "Mirage Browser",
    });
  });

  it("gives each page its own preview image and pages without one the site-wide image", () => {
    expect(ogImagePath("/")).toBe("/og/index.png");
    expect(ogImagePath("/ru/compare/x/")).toBe("/og/ru/compare/x/index.png");
    expect(ogImagePath("/waitlist/confirm/")).toBe("/og.png");
    expect(ogImagePath("/uk/docs/start/")).toBe("/og.png");
  });

  it("is valid JSON that text cannot break out of", () => {
    for (const data of ld) {
      const script = jsonLdScript(data);
      expect(script).not.toContain("</");
      expect(JSON.parse(script)).toEqual(data);
    }
  });
});

describe("structured data of content pages", () => {
  it("describes an article with its dates and the site as publisher", async () => {
    const { articleLd, breadcrumbLd, faqPageLd } = await import("../src/lib/seo.js");
    const article = articleLd({
      type: "BlogPosting",
      url: "https://example.com/blog/a/",
      siteUrl: "https://example.com",
      locale: "en",
      title: "What is a profile?",
      description: "Short.",
      updated: "2026-12-05",
    }) as Record<string, unknown>;
    expect(article["@type"]).toBe("BlogPosting");
    expect(article.datePublished).toBe("2026-12-05");
    expect(article.image).toBe("https://example.com/og/blog/a/index.png");
    // The same organization as on the home page, not a second one with the same name.
    const [home] = homeJsonLd({
      locale: "en",
      siteUrl: "https://example.com/",
      pageUrl: "https://example.com/",
      description: "d",
      faq: [],
    }) as [Record<string, unknown>];
    expect(article.publisher).toMatchObject({ name: "Mirage Browser", "@id": home["@id"] });
    expect(article.author).toEqual(article.publisher);

    const crumbs = breadcrumbLd([
      { name: "Home", url: "https://example.com/" },
      { name: "Blog", url: "https://example.com/blog/" },
    ]) as { itemListElement: { position: number }[] };
    expect(crumbs.itemListElement.map((i) => i.position)).toEqual([1, 2]);

    const faq = faqPageLd([{ question: "Q?", answer: "A." }], "en") as {
      inLanguage: string;
      mainEntity: unknown[];
    };
    expect(faq.inLanguage).toBe("en");
    expect(faq.mainEntity).toHaveLength(1);
  });
});

describe("IndexNow", () => {
  it("finds the one key file and reads sitemap locations", async () => {
    const { indexNowKey, sitemapLocs } = await import("../scripts/indexnow.mjs");
    const key = "0123456789abcdef0123456789abcdef";
    expect(indexNowKey(["robots.txt", `${key}.txt`, "llms.txt"])).toBe(key);
    expect(() => indexNowKey(["robots.txt"])).toThrow();
    expect(sitemapLocs("<url><loc>https://e.x/a/?b=1&amp;c=2</loc></url><loc>https://e.x/</loc>")).toEqual([
      "https://e.x/a/?b=1&c=2",
      "https://e.x/",
    ]);
  });

  it("ships the key file at the site root", async () => {
    const { indexNowKey } = await import("../scripts/indexnow.mjs");
    expect(indexNowKey(readdirSync(fileURLToPath(new URL("../public/", import.meta.url))))).toMatch(
      /^[0-9a-f]{32}$/,
    );
  });
});
