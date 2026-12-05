// Legal texts live in legal/{ru,en}. The site renders them at build time and
// fills the {{placeholders}} from the site config, so the same source serves the site and the app.
import { existsSync } from "node:fs";
import { readFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { createMarkdownProcessor, parseFrontmatter } from "@astrojs/markdown-remark";
import rehypeScrollableTables from "./rehype-scrollable-tables.mjs";
import { z } from "zod";

export const LEGAL_DOCS = ["privacy", "aup", "terms", "refunds", "open-source"] as const;
export type LegalDoc = (typeof LEGAL_DOCS)[number];
export { LOCALES, type Locale } from "./locales.js";
import type { FullLocale } from "./locales.js";
/** The legal texts exist in these languages; other languages show the English text. */
/** Legal texts exist in the full languages only. */
export type LegalLocale = FullLocale;

export const legalVarsSchema = z.object({
  operator_name: z.string().min(1),
  /** Full description of the operator used in the opening clauses. */
  operator: z.string().min(1),
  operator_country: z.string().min(1),
  site_url: z.string().min(1),
  contact_email: z.string().min(1),
  privacy_email: z.string().min(1),
  abuse_email: z.string().min(1),
  eu_representative: z.string().min(1),
});
export type LegalVars = z.infer<typeof legalVarsSchema>;

const frontmatterSchema = z.object({
  title: z.string().min(1),
  version: z.string().regex(/^\d+\.\d+\.\d+$/),
  updated: z
    .union([z.string(), z.date()])
    .transform((v) => (v instanceof Date ? v.toISOString().slice(0, 10) : v)),
  status: z.enum(["draft", "published"]),
});
export type LegalMeta = z.infer<typeof frontmatterSchema>;

const PLACEHOLDER = /\{\{\s*([a-z_]+)\s*\}\}/g;

/** Repository root: the build bundles this module elsewhere, so import.meta.url is not stable. */
function repoRoot(from = process.cwd()): string {
  let dir = from;
  while (!existsSync(join(dir, "legal", "en"))) {
    const parent = dirname(dir);
    if (parent === dir) throw new Error(`legal/ not found above ${from}`);
    dir = parent;
  }
  return dir;
}

const legalRoot = join(repoRoot(), "legal") + "/";

export function legalPath(locale: LegalLocale, doc: LegalDoc): string {
  return `${legalRoot}${locale}/${doc}.md`;
}

/** Placeholder names used in a text, sorted and unique. */
export function placeholdersOf(text: string): string[] {
  return [...new Set([...text.matchAll(PLACEHOLDER)].map((m) => m[1] ?? ""))].sort();
}

/** Replaces every {{name}}; an unknown name is a build error, never a silent blank. */
export function fillPlaceholders(text: string, vars: LegalVars): string {
  return text.replace(PLACEHOLDER, (_match, name: string) => {
    if (!Object.hasOwn(vars, name)) throw new Error(`Unknown legal placeholder {{${name}}}`);
    return vars[name as keyof LegalVars];
  });
}

/** Links between legal docs are relative (`terms.md`); on the site they become page paths. */
export function rewriteLegalLinks(markdown: string, base: string): string {
  return markdown.replace(
    /\]\((privacy|aup|terms|refunds|open-source)\.md\)/g,
    (_m, doc: string) => `](${base}${doc}/)`,
  );
}

export interface LegalSource {
  meta: LegalMeta;
  body: string;
}

export function parseLegal(source: string): LegalSource {
  const { frontmatter, content } = parseFrontmatter(source);
  return { meta: frontmatterSchema.parse(frontmatter), body: content };
}

export async function loadLegal(locale: LegalLocale, doc: LegalDoc): Promise<LegalSource> {
  return parseLegal(await readFile(legalPath(locale, doc), "utf8"));
}

export interface RenderedLegal {
  meta: LegalMeta;
  html: string;
}

let processor: Awaited<ReturnType<typeof createMarkdownProcessor>> | undefined;

export async function renderLegal(
  locale: LegalLocale,
  doc: LegalDoc,
  vars: LegalVars,
  linkBase: string,
): Promise<RenderedLegal> {
  const { meta, body } = await loadLegal(locale, doc);
  // The page renders its own title from frontmatter, so the document's H1 is dropped.
  const withoutTitle = body.replace(/^\s*# .+\n/, "");
  const markdown = rewriteLegalLinks(fillPlaceholders(withoutTitle, vars), linkBase);
  processor ??= await createMarkdownProcessor({
    syntaxHighlight: false,
    // Wide tables scroll inside a focusable region.
    rehypePlugins: [rehypeScrollableTables],
  });
  const { code } = await processor.render(markdown);
  return { meta, html: code };
}
