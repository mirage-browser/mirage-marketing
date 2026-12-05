// llms.txt and llms-full.txt for the documentation. Coding agents such as Claude Code
// read them to learn an API; search crawlers do not, so the marketing site has none.
// Format: https://llmstxt.org — an H1, a one-line summary in a quote, then sections of links.

/** Sidebar groups by the first path segment of a page id; other pages are "Start". */
const SECTIONS = [
  ["", "Start"],
  ["automation", "Automation"],
  ["reference", "Reference"],
  ["guides", "Guides"],
  ["help", "Help"],
];

/**
 * @typedef {{ id: string; title: string; description?: string; body?: string }} DocPage
 */

/** URL of a page id under the docs base, with a trailing slash like the site. */
export function pageUrl(siteUrl, id) {
  const path = id === "index" ? "" : `${id.replace(/\/index$/, "")}/`;
  return new URL(`/docs/${path}`, siteUrl).href;
}

/** Folders of translated pages (Starlight locales other than the root); they repeat the English content. */
const TRANSLATIONS = ["ru"];

/** English pages only. */
export function englishPages(pages) {
  return pages.filter((p) => !TRANSLATIONS.some((l) => p.id === l || p.id.startsWith(`${l}/`)));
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
  const names = SECTIONS.map(([, n]) => n).filter((n) => groups.has(n));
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

/** llms-full.txt: every English page in full, in the same order, each under its title and URL. */
export function llmsFullTxt(siteUrl, pages) {
  const en = englishPages(pages).sort((a, b) => order(a.id).localeCompare(order(b.id)));
  const parts = en.map(
    (p) => `# ${p.title}\n\nSource: ${pageUrl(siteUrl, p.id)}\n\n${(p.body ?? "").trim()}\n`,
  );
  return `${parts.join("\n---\n\n")}`;
}
