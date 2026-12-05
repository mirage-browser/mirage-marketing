// Turns a content page's Markdown into HTML for a locale. Content links are absolute paths without a
// language prefix, so the renderer adds it; /docs has its own locales and is left alone.
import { createMarkdownProcessor } from "@astrojs/markdown-remark";
import rehypeCodeFrame from "../rehype-code-frame.mjs";
import rehypeScrollableTables from "../rehype-scrollable-tables.mjs";

let processor: Awaited<ReturnType<typeof createMarkdownProcessor>> | undefined;

/** `/pricing/` becomes `/ru/pricing/` for Russian; external links and /docs stay as they are. */
export function localizeLinks(markdown: string, prefix: string): string {
  if (!prefix) return markdown;
  return markdown.replace(/\]\((\/(?!docs\/)[^)\s]*)\)/g, (_, path: string) => `](${prefix}${path})`);
}

export async function renderMarkdown(markdown: string, prefix: string): Promise<string> {
  processor ??= await createMarkdownProcessor({
    // Token colours come from the site's palette through CSS variables (see .prose in site.css).
    syntaxHighlight: "shiki",
    shikiConfig: { theme: "css-variables" },
    rehypePlugins: [rehypeScrollableTables, rehypeCodeFrame],
  });
  const { code } = await processor.render(localizeLinks(markdown, prefix));
  return code;
}

/** "2026-12-05" as a date a person reads, in the page's language. */
export function formatDay(day: string, locale: string): string {
  return new Intl.DateTimeFormat(locale, { dateStyle: "long", timeZone: "UTC" }).format(
    new Date(`${day}T00:00:00Z`),
  );
}

/** Fills {product} and {date} in a label. */
export function fill(label: string, values: Record<string, string>): string {
  return label.replace(/\{(\w+)\}/g, (whole, key: string) => values[key] ?? whole);
}
