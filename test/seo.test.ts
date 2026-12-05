import { readdirSync } from "node:fs";
import { join, relative } from "node:path";
import { fileURLToPath } from "node:url";
import { PLAN_PRICES } from "../src/lib/billing.js";
import { describe, expect, it } from "vitest";
import { LEGAL_DOCS } from "../src/lib/legal.js";
import {
  INDEXED_PATHS,
  NAMED_CRAWLERS,
  NOINDEX_PREFIXES,
  homeJsonLd,
  jsonLdScript,
  robotsTxt,
  sitemapXml,
} from "../src/lib/seo.js";

const pagesDir = fileURLToPath(new URL("../src/pages/", import.meta.url));

/** Routes of the .astro pages under a folder, as "/path/" without the locale prefix. */
function routes(dir: string): string[] {
  const out: string[] = [];
  const walk = (d: string) => {
    for (const entry of readdirSync(d, { withFileTypes: true })) {
      const full = join(d, entry.name);
      if (entry.isDirectory()) {
        if (d === pagesDir && entry.name === "ru") continue;
        walk(full);
      } else if (entry.name.endsWith(".astro")) {
        const rel = relative(dir, full).replace(/\.astro$/, "");
        const route = `/${rel.replace(/(^|\/)index$/, "")}/`.replace(/\/+/g, "/");
        if (route.includes("[doc]")) out.push(...LEGAL_DOCS.map((doc) => route.replace("[doc]", doc)));
        else if (route.includes("[slug]")) {
          // Content routes: one page per content file, the same set in every locale.
          const dirName = route.split("/")[1] ?? "";
          out.push(...INDEXED_PATHS.filter((p) => p.startsWith(`/${dirName}/`) && p !== `/${dirName}/`));
        } else out.push(route);
      }
    }
  };
  walk(dir);
  return out.sort();
}

describe("sitemap and robots", () => {
  it("lists every indexable page, and every listed page exists in both locales", () => {
    const indexable = (r: string) => !NOINDEX_PREFIXES.some((p) => r.startsWith(p));
    const en = routes(pagesDir).filter(indexable);
    const ru = routes(join(pagesDir, "ru")).filter(indexable);
    expect(en).toEqual([...INDEXED_PATHS].sort());
    expect(ru).toEqual([...INDEXED_PATHS].sort());
  });

  it("gives each page both locales and x-default as alternates", () => {
    const xml = sitemapXml("https://example.com", ["/download/"]);
    expect(xml.match(/<url>/g)).toHaveLength(2);
    expect(xml).toContain("<loc>https://example.com/download/</loc>");
    expect(xml).toContain("<loc>https://example.com/ru/download/</loc>");
    expect(xml).toContain('hreflang="ru" href="https://example.com/ru/download/"');
    expect(xml).toContain('hreflang="x-default" href="https://example.com/download/"');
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

  it("takes prices from the plan contract", () => {
    const app = ld.find((o) => (o as { "@type": string })["@type"] === "SoftwareApplication") as {
      offers: { highPrice: string; offerCount: number };
    };
    const monthly = Object.values(PLAN_PRICES).map((p) => p.month / 100);
    expect(app.offers.highPrice).toBe(String(Math.max(...monthly)));
    expect(app.offers.offerCount).toBe(monthly.length + 1);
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
    expect(article.image).toBe("https://example.com/og.png");
    expect(article.publisher).toMatchObject({ name: "Mirage Browser" });

    const crumbs = breadcrumbLd([
      { name: "Home", url: "https://example.com/" },
      { name: "Blog", url: "https://example.com/blog/" },
    ]) as { itemListElement: { position: number }[] };
    expect(crumbs.itemListElement.map((i) => i.position)).toEqual([1, 2]);

    const faq = faqPageLd([{ question: "Q?", answer: "A." }]) as { mainEntity: unknown[] };
    expect(faq.mainEntity).toHaveLength(1);
  });
});
