import { describe, expect, it } from "vitest";

describe("visibility report", () => {
  it("reads canonical, robots, hreflang and structured data from a page", async () => {
    const { pageFacts } = await import("../scripts/visibility.mjs");
    const url = "https://example.com/pricing/";
    const html = `<head><title>Pricing</title><meta name="description" content="x">
      <link rel="canonical" href="https://example.com/pricing/"><link rel="alternate" hreflang="ru" href="/ru/pricing/">
      <script type="application/ld+json">{}</script></head>`;
    expect(pageFacts(url, html)).toEqual({
      canonicalSelf: true,
      noindex: false,
      hreflang: 1,
      title: true,
      description: true,
      jsonLd: 1,
    });
    expect(
      pageFacts(url, `<meta name="robots" content="noindex"><link rel="canonical" href="/">`),
    ).toMatchObject({
      canonicalSelf: false,
      noindex: true,
    });
  });

  it("lists every problem page in the report", async () => {
    const { pageFacts, report } = await import("../scripts/visibility.mjs");
    const good = pageFacts(
      "https://example.com/",
      `<title>a</title><meta name="description" content="b"><link rel="canonical" href="https://example.com/">`,
    );
    const text = report({
      site: "https://example.com",
      date: "2026-12-09",
      files: [{ path: "/robots.txt", status: 200 }],
      pages: [
        { url: "https://example.com/", status: 200, facts: good },
        { url: "https://example.com/gone/", status: 404, facts: good },
      ],
    });
    expect(text).toContain("| URLs in sitemaps | 2 |");
    expect(text).toContain("- https://example.com/gone/: HTTP 404");
    expect(text).not.toContain("https://example.com/: ");
  });

  it("matches AI assistant referrers only", async () => {
    const { AI_REFERRERS } = await import("../scripts/visibility.mjs");
    expect(["chatgpt.com", "www.perplexity.ai", "claude.ai"].every((h) => AI_REFERRERS.test(h))).toBe(true);
    expect(["google.com", "notclaude.ai"].some((h) => AI_REFERRERS.test(h))).toBe(false);
  });
});
