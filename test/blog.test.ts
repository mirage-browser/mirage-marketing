import { describe, expect, it } from "vitest";
import {
  BLOG_CLUSTER_IDS,
  blogCluster,
  blogRssXml,
  extractFaqFromMarkdown,
  relatedBlogPosts,
} from "../src/lib/blog.js";
import { doc, docs } from "../src/lib/content/load.js";
import { GET as getLlmsFullTxt } from "../src/pages/llms-full.txt.js";
import { GET as getLlmsTxt } from "../src/pages/llms.txt.js";

describe("blog clustering", () => {
  it("classifies every existing blog article into a known cluster", () => {
    const valid = new Set<string>(BLOG_CLUSTER_IDS);
    for (const entry of docs("blog")) {
      const { meta } = doc("blog", entry.slug, entry.locale);
      expect(valid.has(blogCluster(meta.tags)), `${entry.slug}.${entry.locale}`).toBe(true);
    }
    expect(blogCluster(["ai-agents", "security", "mcp"])).toBe("ai-agents");
    expect(blogCluster(["basics", "fingerprint"])).toBe("fingerprints");
    expect(blogCluster(["basics", "webrtc", "proxy"])).toBe("proxies");
    expect(blogCluster(["automation", "docker", "how-to"])).toBe("automation");
    expect(blogCluster(["teams", "security", "how-to"])).toBe("security-teams");
    expect(blogCluster(["engine", "choosing"])).toBe("choosing");
  });
});

describe("extractFaqFromMarkdown", () => {
  it("extracts H1 and H2 Q&As while skipping fenced code blocks and reference-only sections", () => {
    const markdown = `
## How does a test work?

This is a **plain** _emphasized_ answer with [a link](https://example.com) and \`inline\`.

### Steps

1. First step
2. Second step

\`\`\`sh
## Not a heading?
echo "hello"
\`\`\`

## What about a table?

| Signal | Meaning |
|---|---|
| Canvas | GPU rendering hash |
| WebGL | Graphics card driver |

## Where do these facts come from?

- [Source One](https://example.com/1)
- [Source Two](https://example.com/2)
`;
    const items = extractFaqFromMarkdown(
      "What is a test?",
      "A concise direct answer of enough characters for the schema.",
      markdown,
    );
    expect(items.map((item) => item.question)).toEqual([
      "What is a test?",
      "How does a test work?",
      "What about a table?",
    ]);
    expect(items[1]?.answer).toBe(
      "This is a plain emphasized answer with a link and inline. Steps: First step; Second step.",
    );
    expect(items[2]?.answer).toContain("Signal — Meaning");
    expect(items[2]?.answer).toContain("Canvas — GPU rendering hash");
  });
});

describe("relatedBlogPosts", () => {
  it("returns up to limit posts in the same locale, excluding the current slug and preferring the same cluster", () => {
    const related = relatedBlogPosts("what-is-browser-fingerprinting", "en", 3);
    expect(related).toHaveLength(3);
    expect(related.some((r) => r.slug === "what-is-browser-fingerprinting")).toBe(false);
    for (const r of related) {
      expect(blogCluster(doc("blog", r.slug, "en").meta.tags)).toBe("fingerprints");
    }
  });
});

describe("blogRssXml", () => {
  it("builds valid RSS 2.0 XML for a locale", () => {
    const xml = blogRssXml("https://example.com", "en");
    expect(xml).toContain('<?xml version="1.0" encoding="UTF-8"?>');
    expect(xml).toContain('<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">');
    expect(xml).toContain("<language>en</language>");
    expect(xml).toContain('<atom:link href="https://example.com/blog/rss.xml" rel="self"');
    expect(xml).toContain("<pubDate>");
    expect(xml).toContain("<item>");

    const ruXml = blogRssXml("https://example.com", "ru");
    expect(ruXml).toContain("<language>ru</language>");
    expect(ruXml).toContain("https://example.com/ru/blog/rss.xml");
  });
});

describe("llms.txt", () => {
  it("lists the blog RSS feed, product pages with descriptions, and groups blog articles by cluster", async () => {
    const res = getLlmsTxt();
    const text = await res.text();
    expect(text).toContain("Blog RSS feed: https://mirage-browser.app/blog/rss.xml");
    expect(text).toContain("full text at https://mirage-browser.app/docs/llms-full.txt");
    expect(text).toContain("[Pricing](https://mirage-browser.app/pricing/): ");
    expect(text).toContain("[Support](https://mirage-browser.app/support/): ");
    expect(text).toContain("[What the app reports](https://mirage-browser.app/telemetry/): ");
    expect(text).toContain("### Browser fingerprints and signals");
    expect(text).toContain("### AI agents and MCP");
  });

  it("includes changelog and browser check in llms-full.txt with absolute links", async () => {
    const res = getLlmsFullTxt();
    const text = await res.text();
    expect(text).toContain("URL: https://mirage-browser.app/check/");
    expect(text).toContain("# What's new");
    expect(text).not.toMatch(/\]\(\//);
  });
});
