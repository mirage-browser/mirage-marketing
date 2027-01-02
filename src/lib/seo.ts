// Search-engine files and structured data. Pure functions, so tests run without a build.
import { PLAN_PRICES, type BillingPeriod, type PlanId } from "./billing.js";
import { planName } from "./pricing.js";
import { comparePage, comparePages, competitors, doc, docs } from "./content/load.js";
import { DOC_COLLECTIONS, type ComparePage } from "./content/schema.js";
import { LEGAL_DOCS } from "./legal.js";
import {
  FULL_LOCALES,
  LOCALES,
  PARTIAL_PAGES,
  isFullLocale,
  type Locale,
  type PartialLocale,
} from "./locales.js";

/** Content pages that exist in every given language; the hub "index" has its own path. */
function contentPaths(
  dir: string,
  pages: readonly { slug: string; locale: string }[],
  locales: readonly Locale[] = FULL_LOCALES,
): string[] {
  const slugs = [...new Set(pages.map((p) => p.slug))].filter((slug) => slug !== "index").sort();
  return slugs
    .filter((slug) => locales.every((locale) => pages.some((p) => p.slug === slug && p.locale === locale)))
    .map((slug) => `/${dir}/${slug}/`);
}

/**
 * Indexed pages, as paths without the locale prefix. Every one exists in English and Russian;
 * PARTIAL_PATHS says which of them the other languages carry. A test walks
 * src/pages and fails when a page is added without being listed here or in NOINDEX_PREFIXES.
 */
export const INDEXED_PATHS: readonly string[] = [
  "/",
  "/pricing/",
  "/security/",
  "/download/",
  "/roadmap/",
  "/support/",
  "/about/",
  "/telemetry/",
  ...LEGAL_DOCS.map((doc) => `/legal/${doc}/`),
  "/compare/",
  ...contentPaths("compare", [...comparePages(), ...docs("compare")]),
  "/features/",
  ...contentPaths("features", docs("features")),
  "/use-cases/",
  ...contentPaths("use-cases", docs("use-cases")),
  "/blog/",
  ...contentPaths("blog", docs("blog")),
  "/changelog/",
  ...contentPaths("changelog", docs("changelog")),
  "/check/",
  ...contentPaths("tools", docs("tools")),
];

/** Content sections a partial language carries once it has pages in them. */
const PARTIAL_SECTIONS = [
  { dir: "features", pages: docs("features") },
  { dir: "blog", pages: docs("blog") },
  { dir: "compare", pages: [...comparePages(), ...docs("compare")] },
  { dir: "use-cases", pages: docs("use-cases") },
  { dir: "changelog", pages: docs("changelog") },
] as const;

/** Pages of each partial language: its static pages, and each section hub with the pages it has. */
function partialPaths(locale: PartialLocale): readonly string[] {
  return [
    ...PARTIAL_PAGES[locale],
    ...PARTIAL_SECTIONS.flatMap(({ dir, pages }) => {
      const paths = contentPaths(dir, pages, [locale]);
      return paths.length > 0 ? [`/${dir}/`, ...paths] : [];
    }),
  ];
}
export const PARTIAL_PATHS: Record<PartialLocale, readonly string[]> = {
  uk: partialPaths("uk"),
  pt: partialPaths("pt"),
  es: partialPaths("es"),
};

/** Pages without a preview image of their own: they use the site-wide one. */
const OG_SKIP = /^\/(?:(?:ru|uk|pt|es)\/)?(?:waitlist|billing|404|docs)\//;

/** The link preview of a page, by its address. scripts/og-images.mjs draws every /og/ image a built page names. */
export function ogImagePath(pagePath: string): string {
  return OG_SKIP.test(pagePath) ? "/og.png" : `/og${pagePath}index.png`;
}

/** What a search result shows before it cuts a title or a description. */
export const TITLE_MAX = 65;
export const DESCRIPTION_MAX = 160;

/** The <title>: the brand is added when the title does not name it and it still fits a result. */
export function pageTitle(title: string): string {
  if (title.includes("Mirage")) return title;
  const branded = `${title} · Mirage Browser`;
  return branded.length <= TITLE_MAX ? branded : title;
}

/** A meta description that a result shows whole: whole sentences up to the limit, else cut at a word. */
export function snippet(text: string): string {
  if (text.length <= DESCRIPTION_MAX) return text;
  let out = "";
  for (const sentence of text.match(/[^.!?]+[.!?]+(?:\s+|$)/g) ?? []) {
    if ((out + sentence).trimEnd().length > DESCRIPTION_MAX) break;
    out += sentence;
  }
  if (out.trim().length >= 70) return out.trim();
  const cut = text.slice(0, DESCRIPTION_MAX - 1);
  return `${cut.slice(0, cut.lastIndexOf(" ")).replace(/[\s,;:—-]+$/, "")}…`;
}

/** Pages that exist only in English: the legal texts are binding in English alone. */
const ENGLISH_ONLY_PATHS: readonly string[] = ["/404/", ...LEGAL_DOCS.map((doc) => `/legal/${doc}/`)];

/** Languages a page exists in, English first. Paths outside the index exist in English and Russian. */
export function pageLocales(path: string): Locale[] {
  if (ENGLISH_ONLY_PATHS.includes(path)) return ["en"];
  // The waitlist pages exist in every language (a test checks it): its emails link to the form's language.
  if (path.startsWith("/waitlist/")) return [...LOCALES];
  return LOCALES.filter((locale) => (isFullLocale(locale) ? true : PARTIAL_PATHS[locale].includes(path)));
}

/** Address of a page in a language, or of its English version when the language lacks it. */
export function pageHref(locale: Locale, path: string): string {
  return localized(pageLocales(path).includes(locale) ? locale : "en", path);
}

/** Pages that read a token from the URL or only confirm an action: never indexed. */
export const NOINDEX_PREFIXES: readonly string[] = ["/waitlist/", "/billing/", "/404/"];

export function localized(locale: Locale, path: string): string {
  return locale === "en" ? path : `/${locale}${path}`;
}

const xmlEscape = (s: string): string =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/** The products whose facts a comparison page shows. */
function comparedProducts(page: ComparePage): string[] {
  if (page.kind === "hub") return competitors().map((c) => c.slug);
  if (page.kind === "vs") return [page.competitor];
  return [page.competitor, ...page.options.map((o) => o.product)];
}

/**
 * The date a content page shows its readers, for the sitemap's lastmod. A comparison page also shows
 * when each competitor's facts were checked, so the latest of its dates counts. Pages without a date in
 * their content (home, pricing, section lists) get none: search engines stop trusting a date that is
 * guessed. The legal texts keep theirs on the page only.
 */
export function lastModified(path: string, locale: Locale): string | undefined {
  const [, dir = "", slug = "index"] = /^\/([a-z-]+)\/(?:([a-z0-9-]+)\/)?$/.exec(path) ?? [];
  if (dir === "compare" && comparePages().some((p) => p.slug === slug && p.locale === locale)) {
    const page = comparePage(slug, locale);
    const products = comparedProducts(page);
    const checked = competitors().filter((c) => products.includes(c.slug));
    return [page.updated, ...checked.map((c) => c.checkedOn)].sort().at(-1);
  }
  const collection = DOC_COLLECTIONS.find((c) => c === dir);
  if (!collection || !docs(collection).some((p) => p.slug === slug && p.locale === locale)) return undefined;
  return doc(collection, slug, locale).meta.updated;
}

/** sitemap.xml with every locale of a page, its date and hreflang alternates, as Google recommends. */
export function sitemapXml(siteUrl: string, paths: readonly string[] = INDEXED_PATHS): string {
  const abs = (p: string) => xmlEscape(new URL(p, siteUrl).href);
  const urls = paths.flatMap((path) =>
    pageLocales(path).map((locale, _i, locales) => {
      const alternates = [
        ...locales.map(
          (alt) => `    <xhtml:link rel="alternate" hreflang="${alt}" href="${abs(localized(alt, path))}"/>`,
        ),
        `    <xhtml:link rel="alternate" hreflang="x-default" href="${abs(path)}"/>`,
      ];
      const updated = lastModified(path, locale);
      const lastmod = updated ? `    <lastmod>${updated}</lastmod>\n` : "";
      return `  <url>\n    <loc>${abs(localized(locale, path))}</loc>\n${lastmod}${alternates.join("\n")}\n  </url>`;
    }),
  );
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.join("\n")}
</urlset>
`;
}

/**
 * Search and AI crawlers we welcome by name. Everyone already falls under
 * "User-agent: *", but naming them documents the choice and keeps it if the "*" group ever narrows.
 * Training crawlers are allowed on purpose: we want models to know the product.
 */
export const NAMED_CRAWLERS: readonly {
  agent: string;
  owner: string;
  use: "search" | "user" | "training";
}[] = [
  { agent: "Googlebot", owner: "Google", use: "search" },
  { agent: "Bingbot", owner: "Microsoft", use: "search" },
  { agent: "OAI-SearchBot", owner: "OpenAI", use: "search" },
  { agent: "ChatGPT-User", owner: "OpenAI", use: "user" },
  { agent: "PerplexityBot", owner: "Perplexity", use: "search" },
  { agent: "Perplexity-User", owner: "Perplexity", use: "user" },
  { agent: "Claude-SearchBot", owner: "Anthropic", use: "search" },
  { agent: "Claude-User", owner: "Anthropic", use: "user" },
  { agent: "GPTBot", owner: "OpenAI", use: "training" },
  { agent: "ClaudeBot", owner: "Anthropic", use: "training" },
  { agent: "Google-Extended", owner: "Google", use: "training" },
  { agent: "CCBot", owner: "Common Crawl", use: "training" },
];

/**
 * robots.txt: previews are closed to crawlers; a publish build points at the site and docs sitemaps.
 * A crawler obeys only the most specific group that names it, so the named group repeats the closed
 * prefixes of the "*" group.
 */
export function robotsTxt(siteUrl: string, publish: boolean, docs = true): string {
  if (!publish) return "User-agent: *\nDisallow: /\n";
  const rules = [
    "Allow: /",
    ...new Set(
      NOINDEX_PREFIXES.flatMap((p) =>
        [...new Set([...FULL_LOCALES, ...pageLocales(p)])].map(
          (locale) => `Disallow: ${localized(locale, p)}`,
        ),
      ),
    ),
  ];
  const lines = [
    ...NAMED_CRAWLERS.map((c) => `User-agent: ${c.agent}`),
    ...rules,
    "",
    "User-agent: *",
    ...rules,
    "",
    `Sitemap: ${new URL("/sitemap.xml", siteUrl).href}`,
    ...(docs ? [`Sitemap: ${new URL("/docs/sitemap-index.xml", siteUrl).href}`] : []),
  ];
  return `${lines.join("\n")}\n`;
}

/** Public profiles that are ours, so a search or AI engine can tell this Mirage from its namesakes. */
const SAME_AS = ["https://github.com/mirage-browser"];

/** The one organization behind every page: the same @id everywhere joins the pages into one entity. */
function organization(siteUrl: string) {
  // Callers pass the address with and without the closing slash: the @id must not depend on it.
  const url = new URL("/", siteUrl).href;
  return { "@type": "Organization", "@id": `${url}#org`, name: "Mirage Browser", url };
}

export interface HomeLdInput {
  locale: Locale;
  siteUrl: string;
  pageUrl: string;
  description: string;
  faq: readonly { q: string; a: string }[];
}

/** schema.org data for the home page: who we are, what the app is and costs, and the FAQ. */
export function homeJsonLd(input: HomeLdInput): object[] {
  const { locale, siteUrl, pageUrl, description, faq } = input;
  const root = new URL("/", siteUrl).href;
  return [
    {
      "@context": "https://schema.org",
      ...organization(siteUrl),
      logo: new URL("/apple-touch-icon.png", root).href,
      sameAs: SAME_AS,
    },
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      "@id": `${root}#website`,
      name: "Mirage Browser",
      url: root,
      inLanguage: [...LOCALES],
      publisher: { "@id": organization(siteUrl)["@id"] },
    },
    softwareLd({ siteUrl, url: pageUrl, locale, description }),
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      inLanguage: locale,
      mainEntity: faq.map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: { "@type": "Answer", text: item.a },
      })),
    },
  ];
}

export interface SoftwareLdInput {
  siteUrl: string;
  /** The page that describes the app: the home page or the pricing page. */
  url: string;
  locale: Locale;
  description: string;
}

/** schema.org SoftwareApplication with one Offer per plan at its monthly price (billing.ts). */
export function softwareLd(input: SoftwareLdInput): object {
  const { siteUrl, url, locale, description } = input;
  const pricing = new URL(localized(locale, "/pricing/"), siteUrl).href;
  const offer = (plan: PlanId, cents: number) => ({
    "@type": "Offer",
    name: planName(plan),
    price: (cents / 100).toFixed(2),
    priceCurrency: "USD",
    url: pricing,
  });
  const paid = Object.entries(PLAN_PRICES) as [PlanId, Record<BillingPeriod, number>][];
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "Mirage Browser",
    url,
    description,
    inLanguage: locale,
    applicationCategory: "BrowserApplication",
    // Windows follows once its build is signed: the site promises macOS and Linux first.
    operatingSystem: "macOS, Linux",
    publisher: organization(siteUrl),
    offers: [offer("free", 0), ...paid.map(([plan, prices]) => offer(plan, prices.month))],
  };
}

/** JSON for a <script type="application/ld+json">: "<" is escaped so text can never close the tag. */
export function jsonLdScript(data: object): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

/** schema.org BreadcrumbList: the path from the home page to this one, as absolute URLs. */
export function breadcrumbLd(trail: readonly { name: string; url: string }[]): object {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export interface ArticleLdInput {
  /** "BlogPosting" for the blog, "Article" for the other content pages. */
  type: "Article" | "BlogPosting";
  url: string;
  siteUrl: string;
  locale: string;
  title: string;
  description: string;
  published?: string | undefined;
  updated: string;
  author?: string | undefined;
}

/** schema.org Article with the dates the page shows; the publisher is the site itself. */
export function articleLd(input: ArticleLdInput): object {
  const org = organization(input.siteUrl);
  return {
    "@context": "https://schema.org",
    "@type": input.type,
    headline: input.title,
    description: input.description,
    inLanguage: input.locale,
    mainEntityOfPage: input.url,
    datePublished: input.published ?? input.updated,
    dateModified: input.updated,
    image: new URL(ogImagePath(new URL(input.url).pathname), input.siteUrl).href,
    author: input.author && input.author !== org.name ? { "@type": "Organization", name: input.author } : org,
    publisher: org,
  };
}

/** schema.org FAQPage for questions a page answers in its visible text. */
export function faqPageLd(items: readonly { question: string; answer: string }[], locale?: string): object {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    ...(locale ? { inLanguage: locale } : {}),
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };
}
