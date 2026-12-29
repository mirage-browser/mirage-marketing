import { existsSync, readFileSync, readdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { ADDONS, PLAN_LIMITS, PLAN_PRICES } from "../src/lib/billing.js";
import { describe, expect, it } from "vitest";
import { parseFrontmatter } from "../src/lib/content/frontmatter.js";
import {
  checkSignals,
  comparePage,
  comparePages,
  compareShared,
  competitors,
  doc,
  docs,
  localesOf,
  staleCompetitorFacts,
} from "../src/lib/content/load.js";
import { CONTENT_LOCALES, DOC_COLLECTIONS, type ContentLocale } from "../src/lib/content/schema.js";

const root = fileURLToPath(new URL("../content/", import.meta.url));
/** Languages every content page must exist in today; pt and es join later. */
const REQUIRED: readonly ContentLocale[] = ["en", "ru"];
const DAY_MS = 86_400_000;

const words = (text: string): number => text.trim().split(/\s+/).length;

function files(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? files(`${dir}${e.name}/`) : [`${dir}${e.name}`],
  );
}

const allDocs = DOC_COLLECTIONS.flatMap((collection) =>
  docs(collection).map((entry) => ({ collection, ...entry, ...doc(collection, entry.slug, entry.locale) })),
);

describe("competitor facts carry a source and a check date", () => {
  it("links each competitor to its own site over https and dates the check, never in the future", () => {
    for (const c of competitors()) {
      const brand = (c.product.split(" ")[0] ?? "").toLowerCase();
      expect(new URL(c.source).hostname).toContain(brand);
      expect(Date.parse(`${c.checkedOn}T00:00:00Z`)).toBeLessThanOrEqual(Date.now());
    }
  });

  it("calls facts stale only after the limit", () => {
    const checked = competitors().map((c) => Date.parse(`${c.checkedOn}T00:00:00Z`));
    expect(staleCompetitorFacts(new Date(Math.min(...checked) + 35 * DAY_MS), 35)).toEqual([]);
    expect(staleCompetitorFacts(new Date(Math.max(...checked) + 36 * DAY_MS), 35)).toHaveLength(
      checked.length,
    );
  });
});

describe("comparison pages", () => {
  const pages = comparePages();
  const slugs = [...new Set(pages.map((p) => p.slug))];

  it("has a one-to-one page for every competitor, four alternatives pages and the hub", () => {
    for (const c of competitors()) expect(slugs).toContain(`mirage-vs-${c.slug}`);
    expect(slugs.filter((s) => s.endsWith("-alternatives"))).toHaveLength(4);
    expect(slugs).toContain("index");
  });

  it("exists in English and Russian, with the same shape in every language", () => {
    for (const slug of slugs) {
      expect(localesOf(pages, slug)).toEqual(expect.arrayContaining([...REQUIRED]));
      const en = comparePage(slug, "en");
      if (en.kind === "alternatives") {
        expect(en.options.map((o) => o.product)).toContain("mirage");
        expect(en.options.map((o) => o.product)).not.toContain(en.competitor);
      }
      for (const locale of localesOf(pages, slug).filter((l) => l !== "en")) {
        const other = comparePage(slug, locale);
        expect(other.kind, `${slug}.${locale}`).toBe(en.kind);
        if (en.kind === "vs" && other.kind === "vs") {
          expect(other.competitor).toBe(en.competitor);
          expect(other.chooseThem).toHaveLength(en.chooseThem.length);
          expect(other.chooseMirage).toHaveLength(en.chooseMirage.length);
        }
        if (en.kind === "alternatives" && other.kind === "alternatives") {
          expect(other.options.map((o) => o.product)).toEqual(en.options.map((o) => o.product));
        }
      }
    }
  });

  it("answers in the first paragraph in at most 60 words", () => {
    for (const p of pages) {
      const page = comparePage(p.slug, p.locale);
      expect(words(page.answer), `${p.slug}.${p.locale}`).toBeLessThanOrEqual(60);
    }
  });

  it("names the competitor in the title of its page", () => {
    for (const p of pages) {
      const page = comparePage(p.slug, p.locale);
      if (page.kind === "hub") continue;
      const product = competitors().find((c) => c.slug === page.competitor)?.product ?? "";
      expect(page.title).toContain(product);
    }
  });

  it("shows Mirage plans as the billing contract sells them, in every language that has them", () => {
    const locales = CONTENT_LOCALES.filter((l) => existsSync(`${root}compare/_shared.${l}.json`));
    expect(locales).toEqual(expect.arrayContaining([...REQUIRED]));
    for (const locale of locales) {
      const { mirage } = compareShared(locale);
      const [free, pro, team, agency] = mirage.plans;
      expect(free?.profiles).toContain(String(PLAN_LIMITS.free.profiles));
      expect(free?.notes).toContain(String(PLAN_LIMITS.free.members));
      const cases = [
        [pro, "pro"],
        [team, "team"],
        [agency, "agency"],
      ] as const;
      for (const [row, id] of cases) {
        expect(row?.price).toContain(`$${(PLAN_PRICES[id]?.month ?? 0) / 100} `);
        expect(row?.profiles.replace(/[,.\s]/g, "")).toContain(String(PLAN_LIMITS[id].cloudProfiles));
        expect(row?.notes).toMatch(new RegExp(`^${PLAN_LIMITS[id].members} `));
      }
      expect(team?.notes).toContain(`$${(ADDONS.seat_1.planMonthCents?.team ?? 0) / 100} `);
      expect(agency?.notes).toContain(`$${(ADDONS.seat_1.planMonthCents?.agency ?? 0) / 100} `);
      expect(mirage.free).toContain(String(PLAN_LIMITS.free.profiles));
      expect(mirage.entry).toContain(`$${(PLAN_PRICES.pro?.month ?? 0) / 100} `);
    }
  });
});

describe("Markdown pages", () => {
  it("exist in English and Russian", () => {
    for (const collection of DOC_COLLECTIONS) {
      const list = docs(collection);
      for (const slug of new Set(list.map((d) => d.slug))) {
        expect(localesOf(list, slug), `${collection}/${slug}`).toEqual(expect.arrayContaining([...REQUIRED]));
      }
    }
  });

  it("answer in at most 60 words and ask a question in every H2", () => {
    for (const d of allDocs) {
      const where = `${d.collection}/${d.slug}.${d.locale}`;
      expect(words(d.meta.answer), where).toBeLessThanOrEqual(60);
      const h2 = d.markdown.split("\n").filter((line) => line.startsWith("## "));
      expect(h2.length, where).toBeGreaterThan(0);
      for (const line of h2) expect(line, where).toMatch(/\?$/);
    }
  });

  it("use standard Markdown without HTML, and absolute internal links without a language prefix", () => {
    const compareSlugs = new Set([...comparePages(), ...docs("compare")].map((p) => p.slug));
    const landing = readFileSync(new URL("../src/components/Landing.astro", import.meta.url), "utf8");
    for (const d of allDocs) {
      const where = `${d.collection}/${d.slug}.${d.locale}`;
      expect(d.markdown.replace(/`[^`\n]*`/g, ""), where).not.toMatch(/<[a-z/!]/i);
      for (const [, href = ""] of d.markdown.matchAll(/\]\(([^)]+)\)/g)) {
        if (href.startsWith("https://")) continue;
        const homeSection = /^\/#([a-z0-9-]+)$/.exec(href);
        if (homeSection) {
          expect(landing, where).toContain(`id="${homeSection[1]}"`);
          continue;
        }
        expect(href, where).toMatch(/^\/(?!ru\/|uk\/|pt\/|es\/)[a-z0-9/-]*\/$/);
        const compare = /^\/compare\/([a-z0-9-]+)\/$/.exec(href);
        if (compare) expect(compareSlugs.has(compare[1] ?? ""), `${where} links to ${href}`).toBe(true);
        const page = /^\/(features|use-cases|blog)\/([a-z0-9-]+)\/$/.exec(href);
        if (page) {
          const [, collection = "", slug = ""] = page;
          expect(
            allDocs.some((p) => p.collection === collection && p.slug === slug),
            `${where} links to ${href}`,
          ).toBe(true);
        }
        const guide = /^\/docs\/([a-z0-9/-]+)\/$/.exec(href);
        if (guide) {
          const path = `${root}docs/${guide[1]}`;
          expect(
            existsSync(`${path}.md`) || existsSync(`${path}/index.md`),
            `${where} links to ${href}`,
          ).toBe(true);
        }
      }
    }
  });

  it("gives every feature page a hub position, a demo block and the same questions in every language", () => {
    const features = allDocs.filter((x) => x.collection === "features");
    const english = features.filter((d) => d.locale === "en");
    const orders = english.map((d) => d.meta.order);
    expect(orders.every((o) => o !== undefined)).toBe(true);
    expect(new Set(orders).size).toBe(orders.length);
    const h2 = (markdown: string) => markdown.split("\n").filter((line) => line.startsWith("## ")).length;
    for (const d of features) {
      const where = `features/${d.slug}.${d.locale}`;
      const en = english.find((e) => e.slug === d.slug);
      expect(d.meta.demo, where).toBeDefined();
      expect(d.meta.demo, where).toBe(en?.meta.demo);
      expect(d.meta.order, where).toBe(en?.meta.order);
      expect(h2(d.markdown), where).toBe(h2(en?.markdown ?? ""));
      expect(d.markdown, `${where} has an example`).toMatch(/```|^\d+\. /m);
    }
  });

  it("gives every blog article a publication date, tags, an author and a list of sources", () => {
    for (const d of allDocs.filter((x) => x.collection === "blog")) {
      const where = `blog/${d.slug}.${d.locale}`;
      expect(d.meta.published, where).toBeDefined();
      expect(d.meta.tags?.length ?? 0, where).toBeGreaterThan(0);
      expect(d.meta.author, where).toBeDefined();
      const last = d.markdown.slice(d.markdown.lastIndexOf("\n## "));
      expect(last.match(/^- \[.+\]\(.+\)$/gm)?.length ?? 0, where).toBeGreaterThan(0);
      const blog = /\]\(\/blog\/([a-z0-9-]+)\/\)/g;
      for (const [, slug = ""] of d.markdown.matchAll(blog)) {
        expect(
          docs("blog").some((b) => b.slug === slug),
          `${where} links to /blog/${slug}/`,
        ).toBe(true);
      }
    }
  });

  it("explains the same browser check values in both languages, each with an article that exists", () => {
    const en = checkSignals("en");
    expect(new Set(en.map((s) => s.id)).size).toBe(en.length);
    for (const locale of REQUIRED) {
      const list = checkSignals(locale);
      expect(list.map((s) => s.id)).toEqual(en.map((s) => s.id));
      for (const s of list) {
        const slug = s.learnMore.split("/")[2] ?? "";
        expect(
          docs("blog").some((b) => b.slug === slug && b.locale === locale),
          `check/signals.${locale}: ${s.id} links to ${s.learnMore}`,
        ).toBe(true);
      }
    }
  });

  it("rejects front matter that is not key: JSON value", () => {
    const parsed = parseFrontmatter('---\ntitle: "A"\ntags: ["x"]\n---\nBody', "f");
    expect(parsed).toEqual({ data: { title: "A", tags: ["x"] }, body: "Body" });
    expect(() => parseFrontmatter("---\ntitle: A\n---\n", "f")).toThrow(/must be JSON/);
    expect(() => parseFrontmatter("no front matter", "f")).toThrow(/no front matter/);
  });
});

describe("content follows the compliance copy rules", () => {
  // The list of compliance-copy.test.ts plus phrases a comparison tempts one to write.
  const BANNED = [
    /undetectab/i,
    /необнаружим/i,
    /\bno kyc\b/i,
    /без kyc/i,
    /bypass/i,
    /обход\w* (бан|блокир|верификац|капч)/i,
    /avoid (bans|blocks)/i,
    /account farm/i,
    /фарм\w* аккаунт/i,
    /multi-?account/i,
    /мультиаккаунт/i,
    /100% ?(anonym|аноним)/i,
    /\b(best|лучший|лучшая|лучшее) (antidetect|антидетект)/i,
  ];

  it("has none of the banned phrases in any content file", () => {
    const hits = files(root).flatMap((file) => {
      const text = readFileSync(file, "utf8");
      return BANNED.filter((re) => re.test(text)).map((re) => `${file.slice(root.length)}: ${String(re)}`);
    });
    expect(hits).toEqual([]);
  });
});
