// Blog clustering, FAQ extraction, related-post ranking and RSS generation.
// Plain TypeScript so tests and endpoints share the exact same logic without Astro imports.
import { CONTENT_UI } from "../i18n/content.js";
import { doc, docs } from "./content/load.js";
import type { Locale } from "./locales.js";
import { localized } from "./seo.js";

export const BLOG_CLUSTER_IDS = [
  "fingerprints",
  "proxies",
  "ai-agents",
  "automation",
  "security-teams",
  "choosing",
] as const;

export type BlogClusterId = (typeof BLOG_CLUSTER_IDS)[number];

const AUTOMATION_TAGS = new Set([
  "automation",
  "debugging",
  "recordings",
  "cookies",
  "playwright",
  "docker",
  "webhooks",
  "no-code",
  "qa",
]);

const SECURITY_TEAMS_TAGS = new Set(["teams", "security", "sync", "legal", "profiles", "extensions"]);
const GENERIC_TAGS = new Set(["basics", "how-to"]);

/** Primary topic cluster of a blog post, derived from its tags in deterministic precedence order. */
export function blogCluster(tags: readonly string[] | undefined): BlogClusterId {
  const set = new Set(tags ?? []);
  if (set.has("ai-agents") || set.has("mcp")) return "ai-agents";
  if (set.has("fingerprint")) return "fingerprints";
  if (set.has("proxy") || set.has("webrtc")) return "proxies";
  if ([...set].some((t) => AUTOMATION_TAGS.has(t))) return "automation";
  if ([...set].some((t) => SECURITY_TEAMS_TAGS.has(t))) return "security-teams";
  return "choosing";
}

/** Primary conversion or tool destination for each blog topic cluster. */
export const CLUSTER_CTA_PATH: Record<BlogClusterId, string> = {
  fingerprints: "/check/",
  proxies: "/features/proxy-manager/",
  "ai-agents": "/features/ai-agents-mcp/",
  automation: "/features/automation-sdk/",
  "security-teams": "/security/",
  choosing: "/compare/",
};

const REFERENCE_LINE = /^- \[.+\]\(.+\)$/;
const TABLE_SEPARATOR = /^\|(?:\s*:?-+:?\s*\|)+\s*$/;

function stripMarkdownToPlain(section: string): string {
  // Drop fenced code blocks before turning the remaining prose/tables into plain text.
  const withoutCode = section.replace(/```[\s\S]*?```/g, " ");
  const lines = withoutCode.split("\n");
  const out: string[] = [];
  let tableRows: string[] = [];
  let listItems: string[] = [];

  const flushTable = () => {
    if (tableRows.length === 0) return;
    out.push(`${tableRows.join("; ")}.`);
    tableRows = [];
  };

  const flushList = () => {
    if (listItems.length === 0) return;
    const joined = listItems.join("; ");
    out.push(/[.!?]$/.test(joined) ? joined : `${joined}.`);
    listItems = [];
  };

  for (const raw of lines) {
    const line = raw.trim();
    if (!line) {
      flushTable();
      flushList();
      continue;
    }
    if (line.startsWith("|") && line.endsWith("|")) {
      flushList();
      if (TABLE_SEPARATOR.test(line)) continue;
      const cells = line
        .slice(1, -1)
        .split("|")
        .map((c) => c.trim())
        .filter(Boolean);
      if (cells.length > 0) tableRows.push(cells.join(" — "));
      continue;
    }
    flushTable();
    if (/^(?:[-*]|\d+\.)\s+/.test(line)) {
      listItems.push(line.replace(/^(?:[-*]|\d+\.)\s+/, "").replace(/[.;]+$/, ""));
      continue;
    }
    flushList();
    if (/^#{3,6}\s+/.test(line)) {
      const heading = line.replace(/^#{3,6}\s+/, "").trim();
      out.push(/[.:!?]$/.test(heading) ? heading : `${heading}:`);
      continue;
    }
    out.push(line);
  }
  flushTable();
  flushList();

  return out
    .join(" ")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/`([^`]+)`/g, "$1")
    .replace(/\*\*([^*]+)\*\*/g, "$1")
    .replace(/(^|\s)\*([^*]+)\*(?=\s|[.,;:!?]|$)/g, "$1$2")
    .replace(/(^|\s)_([^_]+)_(?=\s|[.,;:!?]|$)/g, "$1$2")
    .replace(/\s+/g, " ")
    .trim();
}

function capAnswer(text: string, max = 500): string {
  if (text.length <= max) return text;
  const slice = text.slice(0, max);
  const sentenceEnd = Math.max(slice.lastIndexOf(". "), slice.lastIndexOf("! "), slice.lastIndexOf("? "));
  if (sentenceEnd >= 200) return slice.slice(0, sentenceEnd + 1).trim();
  const wordEnd = slice.lastIndexOf(" ");
  return `${(wordEnd > 100 ? slice.slice(0, wordEnd) : slice).replace(/[\s,;:—-]+$/, "")}…`;
}

/**
 * Extracts FAQPage Q&A pairs from the page's H1/answer and every question H2 section,
 * skipping fenced code blocks and reference-only source sections.
 */
export function extractFaqFromMarkdown(
  title: string,
  answer: string,
  markdown: string,
): { question: string; answer: string }[] {
  const items: { question: string; answer: string }[] = [];
  const seen = new Set<string>();

  const pushItem = (question: string, ans: string) => {
    const q = question.trim();
    const a = ans.trim();
    if (!q.endsWith("?") || a.length < 20) return;
    const key = q.toLowerCase();
    if (seen.has(key)) return;
    seen.add(key);
    items.push({ question: q, answer: a });
  };

  pushItem(title, answer);

  const sections: { heading: string; lines: string[] }[] = [];
  let current: { heading: string; lines: string[] } | undefined;
  let inFence = false;

  for (const line of markdown.replace(/\r\n/g, "\n").split("\n")) {
    if (line.trimStart().startsWith("```")) {
      inFence = !inFence;
      if (current) current.lines.push(line);
      continue;
    }
    if (!inFence && line.startsWith("## ")) {
      if (current) sections.push(current);
      current = { heading: line.slice(3).trim(), lines: [] };
    } else if (current) {
      current.lines.push(line);
    }
  }
  if (current) sections.push(current);

  for (const section of sections) {
    if (!section.heading.endsWith("?")) continue;
    const nonEmpty = section.lines.map((l) => l.trim()).filter(Boolean);
    if (nonEmpty.length === 0 || nonEmpty.every((l) => REFERENCE_LINE.test(l))) continue;
    const plain = stripMarkdownToPlain(section.lines.join("\n"));
    pushItem(section.heading, capAnswer(plain));
  }

  return items;
}

export interface RelatedPost {
  slug: string;
  title: string;
  description: string;
}

/** Ranks other blog posts in the same language by cluster match and shared tags. */
export function relatedBlogPosts(slug: string, locale: Locale, limit = 3): RelatedPost[] {
  const current = doc("blog", slug, locale).meta;
  const currentCluster = blogCluster(current.tags);
  const currentTags = new Set(current.tags ?? []);

  return docs("blog")
    .filter((entry) => entry.locale === locale && entry.slug !== slug)
    .map((entry) => {
      const { meta } = doc("blog", entry.slug, locale);
      let score = blogCluster(meta.tags) === currentCluster ? 3 : 0;
      for (const tag of meta.tags ?? []) {
        if (currentTags.has(tag)) score += GENERIC_TAGS.has(tag) ? 0.5 : 2;
      }
      return { meta, score };
    })
    .sort(
      (a, b) =>
        b.score - a.score ||
        (b.meta.published ?? "").localeCompare(a.meta.published ?? "") ||
        a.meta.slug.localeCompare(b.meta.slug),
    )
    .slice(0, limit)
    .map(({ meta }) => ({
      slug: meta.slug,
      title: meta.title,
      description: meta.description,
    }));
}

function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

/** RSS 2.0 feed for one language's blog articles or monthly changelog entries, newest first. */
export function blogRssXml(
  siteUrl: string,
  locale: Locale,
  collection: "blog" | "changelog" = "blog",
): string {
  const ui = CONTENT_UI[locale];
  const channel =
    collection === "blog"
      ? { title: ui.blogTitle, description: ui.blogDescription }
      : { title: ui.changelogTitle, description: ui.changelogDescription };
  const blogUrl = new URL(localized(locale, `/${collection}/`), siteUrl).href;
  const selfUrl = new URL(localized(locale, `/${collection}/rss.xml`), siteUrl).href;
  const posts = docs(collection)
    .filter((entry) => entry.locale === locale)
    .map((entry) => doc(collection, entry.slug, locale).meta)
    .sort((a, b) => (b.published ?? "").localeCompare(a.published ?? "") || a.slug.localeCompare(b.slug));

  const items = posts.map((post) => {
    const link = new URL(localized(locale, `/${collection}/${post.slug}/`), siteUrl).href;
    const pubDate = new Date(`${post.published ?? post.updated}T00:00:00Z`).toUTCString();
    const categories = collection === "blog" ? [blogCluster(post.tags), ...(post.tags ?? [])] : [];
    const uniqueCategories = [...new Set(categories)];
    return [
      "    <item>",
      `      <title>${escapeXml(post.title)}</title>`,
      `      <link>${escapeXml(link)}</link>`,
      `      <guid isPermaLink="true">${escapeXml(link)}</guid>`,
      `      <pubDate>${escapeXml(pubDate)}</pubDate>`,
      `      <description>${escapeXml(post.description)}</description>`,
      ...uniqueCategories.map((c) => `      <category>${escapeXml(c)}</category>`),
      "    </item>",
    ].join("\n");
  });

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">',
    "  <channel>",
    `    <title>${escapeXml(channel.title)}</title>`,
    `    <link>${escapeXml(blogUrl)}</link>`,
    `    <description>${escapeXml(channel.description)}</description>`,
    `    <language>${escapeXml(locale)}</language>`,
    `    <atom:link href="${escapeXml(selfUrl)}" rel="self" type="application/rss+xml" />`,
    ...items,
    "  </channel>",
    "</rss>",
    "",
  ].join("\n");
}
