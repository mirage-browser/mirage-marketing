// Shapes of the files under content. Content is plain data, so the site's framework
// can change without touching it; these schemas are the contract between the two.
import { z } from "zod";
import { LOCALES } from "../locales.js";

/** Languages a content page may exist in. A page exists in a language when its file does. */
export const CONTENT_LOCALES = LOCALES;
export type ContentLocale = (typeof CONTENT_LOCALES)[number];

const text = z.string().trim().min(1);
const day = z.string().regex(/^\d{4}-\d{2}-\d{2}$/);
/** Text in every language the comparison pages are published in. */
const localized = z.object({ en: text, ru: text, uk: text, pt: text, es: text });

export const competitorSlugSchema = z.enum([
  "dolphin-anty",
  "adspower",
  "gologin",
  "multilogin",
  "octo-browser",
  "kameleo",
]);
export type CompetitorSlug = z.infer<typeof competitorSlugSchema>;

export const competitorSchema = z.object({
  slug: competitorSlugSchema,
  product: text,
  /** The competitor's own public pricing page, where the plans were read. */
  source: z.url().startsWith("https://"),
  /** The day the plans were read from the source. */
  checkedOn: day,
  engine: localized,
  free: localized,
  entry: localized,
  discount: localized,
  plans: z.array(z.object({ name: text, price: localized, profiles: localized, notes: localized })).min(1),
  moreSources: z.array(z.object({ label: localized, url: z.url().startsWith("https://") })),
});
export type Competitor = z.infer<typeof competitorSchema>;

export const competitorsFileSchema = z.object({ $comment: text, competitors: z.array(competitorSchema) });

const page = {
  updated: day,
  /** The H1: the query the page answers. */
  title: text,
  /** The search result title when the H1 is longer than a result shows: at most 65 characters. */
  seoTitle: text.max(65).optional(),
  description: text,
  /** The first paragraph: a direct answer of at most 60 words. */
  answer: text,
};

export const vsPageSchema = z.object({
  kind: z.literal("vs"),
  competitor: competitorSlugSchema,
  ...page,
  chooseThem: z.array(text).min(2),
  chooseMirage: z.array(text).min(2),
  migration: text,
});
export type VsPage = z.infer<typeof vsPageSchema>;

export const alternativesPageSchema = z.object({
  kind: z.literal("alternatives"),
  competitor: competitorSlugSchema,
  ...page,
  reasons: z.array(text).min(2),
  /** Mirage takes its "fits when" from the shared file; a competitor carries its own. */
  options: z
    .array(
      z.union([
        z.object({ product: z.literal("mirage") }),
        z.object({ product: competitorSlugSchema, fits: text }),
      ]),
    )
    .min(3)
    .max(5),
  stay: z.array(text).min(2),
});
export type AlternativesPage = z.infer<typeof alternativesPageSchema>;

export const hubPageSchema = z.object({
  kind: z.literal("hub"),
  ...page,
  tableTitle: text,
  vsTitle: text,
  altTitle: text,
  switchTitle: text,
  switchText: text,
});
export type HubPage = z.infer<typeof hubPageSchema>;

export const comparePageSchema = z.discriminatedUnion("kind", [
  vsPageSchema,
  alternativesPageSchema,
  hubPageSchema,
]);
export type ComparePage = z.infer<typeof comparePageSchema>;

const miragePlan = z.object({ name: text, price: text, profiles: text, notes: text });

/** Labels and the Mirage column shared by every comparison page of one language. */
export const compareSharedSchema = z.object({
  labels: z.record(z.string(), z.union([text, z.record(z.string(), text)])),
  mirage: z.object({
    engine: text,
    availability: text,
    free: text,
    entry: text,
    discount: text,
    sync: text,
    fits: text,
    plans: z.array(miragePlan).length(4),
  }),
  criteria: z.array(text).min(3),
});
export type CompareShared = z.infer<typeof compareSharedSchema>;

/** Front matter of a Markdown page: a use case, a blog article, a feature or a guide page. */
export const docSchema = z.object({
  slug: z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/),
  title: text,
  /** The search result title when the H1 is longer than a result shows: at most 65 characters. */
  seoTitle: text.max(65).optional(),
  description: text,
  answer: text,
  updated: day,
  /** Blog only. */
  published: day.optional(),
  tags: z.array(text).optional(),
  /** Blog only: who wrote the article, shown next to the date. */
  author: text.optional(),
  /** Features only: position on the /features/ hub, from 1. */
  order: z.number().int().positive().optional(),
  /** Features only: the interactive block the site shows on the page. */
  demo: z
    .enum([
      "fingerprint",
      "proxy-check",
      "sync",
      "scenario",
      "sdk",
      "cli",
      "mcp",
      "webhooks",
      "telegram",
      "docker",
      "team",
      "recording",
      "import",
      "none",
    ])
    .optional(),
});
export type DocMeta = z.infer<typeof docSchema>;

export const DOC_COLLECTIONS = [
  "compare",
  "use-cases",
  "blog",
  "check",
  "features",
  "changelog",
  "tools",
] as const;
export type DocCollection = (typeof DOC_COLLECTIONS)[number];

/** One value the browser check shows: what it is, why a site reads it, and the article that explains it. */
export const checkSignalsSchema = z.object({
  signals: z
    .array(
      z.object({
        id: z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/),
        name: text,
        what: text,
        why: text,
        learnMore: z.string().regex(/^\/blog\/[a-z0-9-]+\/$/),
      }),
    )
    .min(1),
});
export type CheckSignal = z.infer<typeof checkSignalsSchema>["signals"][number];
