// llms-full.txt: the full English text of the site's product and content pages in one file, so a
// language model can answer from it without crawling every page. The documentation has its own at
// /docs/llms-full.txt.
import { CONTENT_UI } from "../i18n/content.js";
import { LANDING } from "../i18n/landing.js";
import { STRINGS } from "../i18n/strings.js";
import { comparePage, comparePages, doc, docs } from "../lib/content/load.js";
import { siteConfig } from "../lib/site.js";

type Collection = "features" | "use-cases" | "compare" | "blog" | "changelog" | "tools";

export function GET(): Response {
  const { siteUrl } = siteConfig();
  const t = STRINGS.en;
  const l = LANDING.en;
  const ui = CONTENT_UI.en;
  const abs = (path: string): string => new URL(path, siteUrl).href;
  // Content links are site paths; make them absolute so they work outside the site.
  const absLinks = (markdown: string): string =>
    markdown.replace(/\]\((\/[^)\s]*)\)/g, (_, p: string) => `](${abs(p)})`);
  const english = (pages: { slug: string; locale: string }[]): string[] =>
    pages
      .filter((p) => p.locale === "en" && p.slug !== "index")
      .map((p) => p.slug)
      .sort();
  const section = (collection: Collection, heading: string): string[] => [
    `# ${heading}`,
    "",
    ...english(docs(collection)).flatMap((slug) => {
      const { meta, markdown } = doc(collection, slug, "en");
      return [
        `## ${meta.title}`,
        "",
        `URL: ${abs(`/${collection}/${slug}/`)}`,
        "",
        meta.answer,
        "",
        absLinks(markdown.trim()),
        "",
      ];
    }),
  ];

  const checkDoc = doc("check", "index", "en");

  const lines = [
    "# Mirage Browser",
    "",
    `> ${t.meta.description}`,
    "",
    l.answer.text,
    "",
    ...l.answer.facts.map((f) => `- ${f.name}: ${f.value}`),
    "",
    `Site: ${abs("/")}. Pages also exist in Russian (/ru/), Ukrainian (/uk/), Portuguese (/pt/) and Spanish (/es/).`,
    `Documentation: ${abs("/docs/")}; its full text is at ${abs("/docs/llms-full.txt")}.`,
    "",
    `# ${t.faq.title}`,
    "",
    ...t.faq.items.flatMap((item) => [`## ${item.q}`, "", item.a, ""]),
    `# ${t.security.title}`,
    "",
    `URL: ${abs("/security/")}`,
    "",
    t.security.lead,
    "",
    ...t.security.keys.map((k) => `- ${k}`),
    "",
    ...t.security.cannot.map((k) => `- ${k}`),
    "",
    ...t.security.limits.map((k) => `- ${k}`),
    "",
    ...section("features", ui.featuresNav),
    ...section("use-cases", ui.useCasesNav),
    `# ${ui.compareNav}`,
    "",
    ...english(comparePages()).flatMap((slug) => {
      const page = comparePage(slug, "en");
      return [`## ${page.title}`, "", `URL: ${abs(`/compare/${slug}/`)}`, "", page.description, ""];
    }),
    ...section("compare", `${ui.compareNav}: guides`),
    ...section("blog", ui.blogNav),
    ...section("changelog", ui.changelogNav),
    ...section("tools", "Tools"),
    `# ${ui.checkNav}`,
    "",
    `## ${checkDoc.meta.title}`,
    "",
    `URL: ${abs("/check/")}`,
    "",
    checkDoc.meta.answer,
    "",
    absLinks(checkDoc.markdown.trim()),
    "",
  ];
  return new Response(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
