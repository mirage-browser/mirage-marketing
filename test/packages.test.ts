import { describe, expect, it } from "vitest";
import { docs, doc } from "../src/lib/content/load.js";
import { DOC_COLLECTIONS } from "../src/lib/content/schema.js";
import { needsPackagesNote, SAID_ON_PAGE } from "../src/lib/packages.js";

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
      "blog/browser-profiles-in-docker",
      "blog/cdp-vs-webdriver-bidi",
      "blog/connect-claude-cursor-codex-browser-mcp",
      "blog/connect-playwright-to-browser-profile",
      "blog/cookie-file-formats",
      "blog/geo-qa-testing-with-browser-profiles",
      "blog/headless-vs-headful-browser-on-server",
      "blog/offboard-contractor-shared-browser-profiles",
      "blog/playwright-vs-puppeteer-vs-selenium-profiles",
      "blog/verify-webhook-signature",
      "blog/where-browser-stores-session-cookies-indexeddb",
      "features/browser-profiles",
      "features/cloud-sync",
      "features/extensions-cookies-passwords",
      "features/proxy-manager",
      "features/webhooks",
    ]);
    expect([...noted].filter((page) => plain.has(page))).toEqual([]);
  });

  it("say it themselves in every language when they are left out", () => {
    const words = {
      en: /not published yet/,
      ru: /(?:ещё|пока) не опубликован/i,
      uk: /(?:ще|поки) не опублікован/i,
      es: /aún no está[n]? publicad/i,
      pt: /ainda não (?:foi|foram) publicad/i,
    };
    const silent = DOC_COLLECTIONS.flatMap((collection) =>
      docs(collection)
        .filter(({ slug }) => SAID_ON_PAGE.includes(`${collection}/${slug}`))
        .filter(({ slug, locale }) => {
          const { meta, markdown } = doc(collection, slug, locale);
          return !words[locale].test(`${meta.answer}\n${markdown}`);
        })
        .map(({ slug, locale }) => `${collection}/${slug} (${locale})`),
    );
    expect(silent).toEqual([]);
  });

  it("get it for the commands alone, without a package name", () => {
    expect(needsPackagesNote("blog/new-page", "Run `mirage cookies import`.")).toBe(true);
    expect(needsPackagesNote("blog/new-page", "```sh\nmirage profiles list\n```")).toBe(true);
    expect(needsPackagesNote("blog/new-page", "Install Mirage and open a profile.")).toBe(false);
  });

  it("do not get it when they already say it in their own words", () => {
    expect(needsPackagesNote("features/command-line", "npm install -g @mirage-browser/cli")).toBe(false);
    expect(needsPackagesNote("blog/new-page", "npm install -g @mirage-browser/cli")).toBe(true);
  });
});
