import { describe, expect, it } from "vitest";
import { docs, doc } from "../src/lib/content/load.js";
import { DOC_COLLECTIONS } from "../src/lib/content/schema.js";
import { needsPackagesNote } from "../src/lib/packages.js";

// Nobody can install the SDK, the command line or the image yet, so no page may show them without saying so.
describe("pages that use the unpublished packages", () => {
  it("get the note, in every language the same", () => {
    const noted = new Set<string>();
    const plain = new Set<string>();
    for (const collection of DOC_COLLECTIONS)
      for (const { slug, locale } of docs(collection)) {
        const page = `${collection}/${slug}`;
        (needsPackagesNote(page, doc(collection, slug, locale).markdown) ? noted : plain).add(page);
      }
    expect([...noted].sort()).toEqual([
      "blog/automate-browser-profiles-n8n-make-webhooks",
      "blog/cdp-vs-webdriver-bidi",
      "blog/connect-playwright-to-browser-profile",
      "blog/geo-qa-testing-with-browser-profiles",
      "blog/playwright-vs-puppeteer-vs-selenium-profiles",
      "blog/verify-webhook-signature",
      "features/webhooks",
    ]);
    expect([...noted].filter((page) => plain.has(page))).toEqual([]);
  });

  it("do not get it when they already say it in their own words", () => {
    expect(needsPackagesNote("features/command-line", "npm install -g @mirage-browser/cli")).toBe(false);
    expect(needsPackagesNote("blog/new-page", "npm install -g @mirage-browser/cli")).toBe(true);
  });
});
