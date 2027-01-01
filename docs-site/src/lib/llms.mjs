// llms.txt and llms-full.txt for the documentation. Coding agents read them to learn the API;
// the marketing site publishes its own at /llms.txt and /llms-full.txt.
// Format: https://llmstxt.org — an H1, a one-line summary in a quote, then sections of links.

import { splitLocale } from "./locales.ts";

/** Sidebar groups in docs-site/astro.config.ts, matched by first path segment or page id. */
const SECTIONS = [
  ["", "Start"],
  ["automation", "Automation"],
  ["self-hosted", "Self-hosted server"],
  ["reference", "Reference"],
  ["guides", "Guides"],
  ["help", "Help"],
  ["privacy", "Privacy and data"],
  ["licenses", "Privacy and data"],
];

/**
 * @typedef {{ id: string; title: string; description?: string; body?: string }} DocPage
 */

/** URL of a page id under the docs base, with a trailing slash like the site. */
export function pageUrl(siteUrl, id) {
  const path = id === "index" ? "" : `${id.replace(/\/index$/, "")}/`;
  return new URL(`/docs/${path}`, siteUrl).href;
}

/** English pages only: the translations repeat them. */
export function englishPages(pages) {
  return pages.filter((p) => splitLocale(p.id).locale === null);
}

/** A section's own overview page has the folder's name as its id ("automation"), its pages "automation/…". */
function section(id) {
  const head = id.split("/")[0] ?? "";
  return SECTIONS.find(([s]) => s !== "" && s === head)?.[1] ?? "Start";
}

const order = (id) => (id === "index" ? "" : id);

/** llms.txt: one link per page, grouped like the sidebar. */
export function llmsTxt(siteUrl, pages) {
  const en = englishPages(pages).sort((a, b) => order(a.id).localeCompare(order(b.id)));
  const groups = new Map();
  for (const p of en) groups.set(section(p.id), [...(groups.get(section(p.id)) ?? []), p]);
  const names = [...new Set(SECTIONS.map(([, n]) => n))].filter((n) => groups.has(n));
  const lines = [
    "# Mirage Browser",
    "",
    "> Mirage Browser is a desktop app that keeps many browser profiles apart, each with its own fingerprint, cookies, storage and proxy, and lets scripts and AI agents drive them through a Local API, SDKs for TypeScript and Python, a CLI and an MCP server.",
    "",
    `Full text of every page: ${new URL("/docs/llms-full.txt", siteUrl).href}`,
  ];
  for (const name of names) {
    lines.push("", `## ${name}`, "");
    for (const p of groups.get(name))
      lines.push(`- [${p.title}](${pageUrl(siteUrl, p.id)})${p.description ? `: ${p.description}` : ""}`);
  }
  return `${lines.join("\n")}\n`;
}

/** Makes relative site links inside documentation Markdown absolute so they work outside the site. */
function absLinks(siteUrl, markdown) {
  return markdown.replace(/\]\((\/[^)\s]*)\)/g, (_, p) => `](${new URL(p, siteUrl).href})`);
}

/** llms-full.txt: every English page in full, in the same order, each under its title and URL. */
export function llmsFullTxt(siteUrl, pages) {
  const en = englishPages(pages).sort((a, b) => order(a.id).localeCompare(order(b.id)));
  const parts = en.map(
    (p) =>
      `# ${p.title}\n\nSource: ${pageUrl(siteUrl, p.id)}\n\n${absLinks(siteUrl, (p.body ?? "").trim())}\n`,
  );
  return `${parts.join("\n---\n\n")}`;
}
