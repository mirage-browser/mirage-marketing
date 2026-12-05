// llms.txt: a plain map of the site for language models, built from the same content the pages use.
import { STRINGS } from "../i18n/strings.js";
import { CONTENT_UI } from "../i18n/content.js";
import { comparePage, comparePages, doc, docs } from "../lib/content/load.js";
import { siteConfig } from "../lib/site.js";

export function GET(): Response {
  const { siteUrl } = siteConfig();
  const t = STRINGS.en;
  const ui = CONTENT_UI.en;
  const link = (title: string, path: string, note?: string): string =>
    `- [${title}](${new URL(path, siteUrl).href})${note ? `: ${note}` : ""}`;
  const english = <T extends { slug: string; locale: string }>(pages: T[]): T[] =>
    pages.filter((p) => p.locale === "en" && p.slug !== "index").sort((a, b) => a.slug.localeCompare(b.slug));
  const docLinks = (collection: "features" | "use-cases" | "blog" | "compare"): string[] =>
    english(docs(collection)).map((p) => {
      const { meta } = doc(collection, p.slug, "en");
      return link(meta.title, `/${collection}/${p.slug}/`, meta.description);
    });

  const lines = [
    "# Mirage Browser",
    "",
    `> ${t.meta.description}`,
    "",
    "The site is in English, with Russian (/ru/), Ukrainian (/uk/), Portuguese (/pt/) and Spanish (/es/) versions.",
    `Full text of these pages in one file: ${new URL("/llms-full.txt", siteUrl).href}`,
    `Documentation: ${new URL("/docs/", siteUrl).href} (map at ${new URL("/docs/llms.txt", siteUrl).href})`,
    "",
    "## Product",
    link(t.nav.pricing, "/pricing/"),
    link(t.nav.security, "/security/"),
    link(t.nav.download, "/download/"),
    link(t.nav.roadmap, "/roadmap/"),
    link(ui.checkNav, "/check/", doc("check", "index", "en").meta.description),
    "",
    `## ${ui.featuresNav}`,
    ...docLinks("features"),
    "",
    `## ${ui.compareNav}`,
    ...english(comparePages()).map((p) => {
      const page = comparePage(p.slug, "en");
      return link(page.title, `/compare/${p.slug}/`, page.description);
    }),
    ...docLinks("compare"),
    "",
    `## ${ui.useCasesNav}`,
    ...docLinks("use-cases"),
    "",
    `## ${ui.blogNav}`,
    ...docLinks("blog"),
    "",
  ];
  return new Response(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
