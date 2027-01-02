// llms.txt: a plain map of the site for language models, built from the same content the pages use.
import { ABOUT } from "../i18n/about.js";
import { STRINGS } from "../i18n/strings.js";
import { CONTENT_UI } from "../i18n/content.js";
import { BLOG_CLUSTER_IDS, blogCluster } from "../lib/blog.js";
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
  const docLinks = (collection: "features" | "use-cases" | "compare" | "tools"): string[] =>
    english(docs(collection)).map((p) => {
      const { meta } = doc(collection, p.slug, "en");
      return link(meta.title, `/${collection}/${p.slug}/`, meta.description);
    });
  const blogPosts = english(docs("blog")).map((p) => doc("blog", p.slug, "en").meta);
  const blogClustered = BLOG_CLUSTER_IDS.flatMap((clusterId) => {
    const group = blogPosts.filter((meta) => blogCluster(meta.tags) === clusterId);
    if (group.length === 0) return [];
    return [
      `### ${ui.blogClusters[clusterId].title}`,
      ...group.map((meta) => link(meta.title, `/blog/${meta.slug}/`, meta.description)),
      "",
    ];
  });

  const lines = [
    "# Mirage Browser",
    "",
    `> ${t.meta.description}`,
    "",
    "The site is in English, with Russian (/ru/), Ukrainian (/uk/), Portuguese (/pt/) and Spanish (/es/) versions.",
    `Full text of these pages in one file: ${new URL("/llms-full.txt", siteUrl).href}`,
    `Blog RSS feed: ${new URL("/blog/rss.xml", siteUrl).href}`,
    `What's new RSS feed: ${new URL("/changelog/rss.xml", siteUrl).href}`,
    `Documentation: ${new URL("/docs/", siteUrl).href} (map at ${new URL("/docs/llms.txt", siteUrl).href}, full text at ${new URL("/docs/llms-full.txt", siteUrl).href})`,
    "",
    "## Product",
    link(t.nav.pricing, "/pricing/", t.pricing.metaDescription),
    link(t.nav.security, "/security/", t.security.metaDescription),
    link(t.nav.download, "/download/", t.download.metaDescription),
    link(t.nav.roadmap, "/roadmap/", t.roadmap.metaDescription),
    link(ui.changelogNav, "/changelog/", ui.changelogDescription),
    link(t.footer.about, "/about/", ABOUT.en.metaDescription),
    link(t.support.title, "/support/", t.support.metaDescription),
    link(t.telemetry.title, "/telemetry/", t.telemetry.metaDescription),
    link(ui.checkNav, "/check/", doc("check", "index", "en").meta.description),
    ...docLinks("tools"),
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
    ...blogClustered,
  ];
  return new Response(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
