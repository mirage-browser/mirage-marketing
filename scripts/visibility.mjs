// Monthly visibility check of the live site: what search engines and AI crawlers can read, measured
// from outside, so the monthly report starts from facts. Search Console, Bing Webmaster and AI-answer
// numbers need accounts and are filled in by hand in the report template.
//   node scripts/visibility.mjs [site-url]   prints a Markdown report to stdout
// Runs monthly in .github/workflows/visibility.yml.
import { fileURLToPath } from "node:url";
import { sitemapLocs as locs } from "./indexnow.mjs";

const UA = "mirage-visibility-report";

/** Referrers of AI assistants, as one regular expression for the Umami referrer filter. */
export const AI_REFERRERS =
  /(^|\.)(chatgpt\.com|chat\.openai\.com|perplexity\.ai|gemini\.google\.com|copilot\.microsoft\.com|claude\.ai)$/;

/** What a crawler finds in a page's <head>. */
export function pageFacts(url, html) {
  const attr = (tag, name) => new RegExp(`${name}=["']([^"']*)["']`).exec(tag)?.[1];
  const tags = (re) => [...html.matchAll(re)].map((m) => m[0]);
  const canonical = tags(/<link[^>]+rel=["']canonical["'][^>]*>/g).map((t) => attr(t, "href"))[0] ?? null;
  const robots = tags(/<meta[^>]+name=["']robots["'][^>]*>/g).map((t) => attr(t, "content") ?? "")[0] ?? "";
  return {
    canonicalSelf: canonical !== null && new URL(canonical, url).href === url,
    noindex: /noindex/i.test(robots),
    hreflang: tags(/<link[^>]+hreflang=/g).length,
    title: /<title>[^<]+<\/title>/.test(html),
    description: tags(/<meta[^>]+name=["']description["'][^>]*>/g).length === 1,
    jsonLd: tags(/<script[^>]+application\/ld\+json/g).length,
  };
}

/** The Markdown report from the crawl results. */
export function report({ site, date, files, pages }) {
  const ok = pages.filter((p) => p.status === 200);
  const bad = (pred) => ok.filter((p) => pred(p.facts)).map((p) => p.url);
  const problems = [
    ...pages.filter((p) => p.status !== 200).map((p) => `- ${p.url}: HTTP ${p.status}`),
    ...bad((f) => !f.canonicalSelf).map((u) => `- ${u}: canonical points elsewhere or is missing`),
    ...bad((f) => f.noindex).map((u) => `- ${u}: noindex, but listed in a sitemap`),
    ...bad((f) => !f.title || !f.description).map((u) => `- ${u}: title or description missing`),
  ];
  const count = (pred) => ok.filter((p) => pred(p.facts)).length;
  return [
    `## Site as crawlers see it (${site}, ${date})`,
    "",
    "| Check | Result |",
    "|---|---|",
    ...files.map((f) => `| \`${f.path}\` | ${f.status === 200 ? "200" : `**${f.status}**`} |`),
    `| URLs in sitemaps | ${pages.length} |`,
    `| Answer 200 | ${ok.length} |`,
    `| Self canonical | ${count((f) => f.canonicalSelf)} |`,
    `| With hreflang alternates | ${count((f) => f.hreflang > 0)} |`,
    `| With structured data (JSON-LD) | ${count((f) => f.jsonLd > 0)} |`,
    "",
    problems.length > 0
      ? `### Problems (${problems.length})\n\n${problems.slice(0, 100).join("\n")}`
      : "No problems found.",
    "",
    "Umami: filter referrers by this pattern for the AI-assistant segment:",
    "",
    `\`${AI_REFERRERS.source}\``,
    "",
  ].join("\n");
}

async function get(url) {
  try {
    const res = await fetch(url, { headers: { "User-Agent": UA }, signal: AbortSignal.timeout(20_000) });
    return { status: res.status, text: res.ok ? await res.text() : "" };
  } catch {
    return { status: 0, text: "" };
  }
}

async function main(site) {
  const files = [];
  for (const path of [
    "/robots.txt",
    "/sitemap.xml",
    "/docs/sitemap-index.xml",
    "/llms.txt",
    "/llms-full.txt",
  ]) {
    files.push({ path, ...(await get(new URL(path, site).href)) });
  }
  const urls = [];
  for (const f of files.filter((f) => f.path.includes("sitemap"))) {
    for (const loc of locs(f.text)) {
      if (loc.endsWith(".xml")) urls.push(...locs((await get(loc)).text));
      else urls.push(loc);
    }
  }
  const pages = [];
  const unique = [...new Set(urls)];
  for (let i = 0; i < unique.length; i += 6) {
    const batch = await Promise.all(
      unique.slice(i, i + 6).map(async (url) => {
        const res = await get(url);
        return { url, status: res.status, facts: pageFacts(url, res.text) };
      }),
    );
    pages.push(...batch);
  }
  const date = new Date().toISOString().slice(0, 10);
  process.stdout.write(report({ site, date, files, pages }));
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  await main(process.argv[2] ?? process.env.MIRAGE_SITE_URL ?? "https://mirage-browser.app");
}
