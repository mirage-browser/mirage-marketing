// Reads content at build time. Plain TypeScript on node:fs and zod: no framework
// imports, so any static site generator can call it.
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { fillPlanFigures } from "../../i18n/plan-figures.js";
import { parseFrontmatter } from "./frontmatter.js";
import {
  CONTENT_LOCALES,
  checkSignalsSchema,
  comparePageSchema,
  compareSharedSchema,
  competitorsFileSchema,
  docSchema,
  type CheckSignal,
  type ComparePage,
  type CompareShared,
  type Competitor,
  type CompetitorSlug,
  type ContentLocale,
  type DocCollection,
  type DocMeta,
} from "./schema.js";

const ROOT = fileURLToPath(new URL("../../../content/", import.meta.url));
const read = (rel: string): string => readFileSync(`${ROOT}${rel}`, "utf8");
const json = (rel: string): unknown => JSON.parse(read(rel)) as unknown;

export function competitors(): Competitor[] {
  return competitorsFileSchema.parse(json("competitors.json")).competitors;
}

export function competitor(slug: CompetitorSlug): Competitor {
  const found = competitors().find((c) => c.slug === slug);
  if (!found) throw new Error(`No competitor "${slug}" in content/competitors.json`);
  return found;
}

/** Files of a folder as slug and locale: "name.en.json" is { slug: "name", locale: "en" }. */
function entries(dir: string, ext: string): { slug: string; locale: ContentLocale }[] {
  if (!existsSync(`${ROOT}${dir}`)) return [];
  const out: { slug: string; locale: ContentLocale }[] = [];
  for (const file of readdirSync(`${ROOT}${dir}`).sort()) {
    const match = new RegExp(`^([a-z0-9-]+)\\.([a-z]{2})\\.${ext}$`).exec(file);
    if (!match) continue;
    const [, slug = "", locale = ""] = match;
    if (!(CONTENT_LOCALES as readonly string[]).includes(locale)) {
      throw new Error(`content/${dir}/${file}: unknown language "${locale}"`);
    }
    out.push({ slug, locale: locale as ContentLocale });
  }
  return out;
}

/** Comparison pages that exist. The hub has the slug "index" and lives at /compare/. */
export function comparePages(): { slug: string; locale: ContentLocale }[] {
  return entries("compare", "json");
}

/** A page's JSON in one language, with plan figures filled from billing.ts. */
const localized = (rel: string, locale: ContentLocale): unknown =>
  JSON.parse(fillPlanFigures(read(rel), locale, `content/${rel}`)) as unknown;

export function comparePage(slug: string, locale: ContentLocale): ComparePage {
  return comparePageSchema.parse(localized(`compare/${slug}.${locale}.json`, locale));
}

export function compareShared(locale: ContentLocale): CompareShared {
  return compareSharedSchema.parse(localized(`compare/_shared.${locale}.json`, locale));
}

export interface Doc {
  meta: DocMeta;
  /** Standard Markdown with GFM tables, no HTML. Internal links are absolute paths without a locale prefix. */
  markdown: string;
}

/** Markdown pages of a collection that exist. */
export function docs(collection: DocCollection): { slug: string; locale: ContentLocale }[] {
  return entries(collection, "md");
}

export function doc(collection: DocCollection, slug: string, locale: ContentLocale): Doc {
  const file = `${collection}/${slug}.${locale}.md`;
  const { data, body } = parseFrontmatter(
    fillPlanFigures(read(file), locale, `content/${file}`),
    `content/${file}`,
  );
  const meta = docSchema.parse(data);
  if (meta.slug !== slug)
    throw new Error(`content/${file}: slug "${meta.slug}" does not match the file name`);
  return { meta, markdown: body };
}

/** Explanations for the values the browser check shows, keyed by `id` in the page code. */
export function checkSignals(locale: ContentLocale): CheckSignal[] {
  return checkSignalsSchema.parse(json(`check/signals.${locale}.json`)).signals;
}

/** Languages a page exists in, for hreflang. */
export function localesOf(
  pages: readonly { slug: string; locale: ContentLocale }[],
  slug: string,
): ContentLocale[] {
  return CONTENT_LOCALES.filter((locale) => pages.some((p) => p.slug === slug && p.locale === locale));
}

const DAY_MS = 24 * 60 * 60 * 1000;

/** Competitor facts checked more than `maxAgeDays` before `now`, as messages for the build log. */
export function staleCompetitorFacts(now: Date, maxAgeDays: number): string[] {
  return competitors()
    .filter((c) => (now.getTime() - Date.parse(`${c.checkedOn}T00:00:00Z`)) / DAY_MS > maxAgeDays)
    .map(
      (c) =>
        `${c.product}: plans checked on ${c.checkedOn}, more than ${maxAgeDays} days ago. ` +
        `Check ${c.source} and update content/competitors.json.`,
    );
}
