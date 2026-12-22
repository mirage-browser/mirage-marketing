import { createHash } from "node:crypto";
import { readFile, readdir } from "node:fs/promises";
import { describe, expect, it } from "vitest";
import { loadSiteConfig } from "../src/lib/config.js";
import {
  fillPlaceholders,
  LEGAL_DOCS,
  legalPath,
  legalVarsSchema,
  placeholdersOf,
  renderLegal,
  rewriteLegalLinks,
} from "../src/lib/legal.js";

const knownVars = Object.keys(legalVarsSchema.shape).sort();

describe.each(LEGAL_DOCS)("legal document %s", (doc) => {
  it("uses only placeholders the site config fills", async () => {
    const raw = await readFile(legalPath("en", doc), "utf8");
    for (const name of placeholdersOf(raw)) expect(knownVars).toContain(name);
  });

  it("renders to HTML with every placeholder filled and links rewritten", async () => {
    const config = loadSiteConfig({});
    const { html, meta } = await renderLegal("en", doc, config.legal.en, `/legal/`);
    expect(meta.title.length).toBeGreaterThan(3);
    expect(html).not.toMatch(/\{\{|\}\}/);
    expect(html).not.toMatch(/href="[a-z]+\.md"/);
  });
});

describe("source record of the legal texts", () => {
  it("matches every text by version, date and hash", async () => {
    // legal/SOURCE.json comes from the app with the texts: a stale or hand-edited copy differs from it.
    const record: unknown = JSON.parse(
      await readFile(new URL("../legal/SOURCE.json", import.meta.url), "utf8"),
    );
    const actual: Record<string, unknown> = {};
    for (const file of await readdir(new URL("../legal/en/", import.meta.url))) {
      const text = await readFile(new URL(`../legal/en/${file}`, import.meta.url), "utf8");
      const body = text.replace(/^---\n[\s\S]*?\n---\n/, "");
      const field = (name: string) => new RegExp(`^${name}: *"?([^"\\n]+)"?$`, "m").exec(text)?.[1];
      actual[file.replace(/\.md$/, "")] = {
        en: {
          version: field("version"),
          updated: field("updated"),
          sha256: createHash("sha256").update(body).digest("hex"),
        },
      };
    }
    expect(actual).toEqual(record);
    expect(Object.keys(actual).sort()).toEqual([...LEGAL_DOCS].sort());
  });
});

describe("placeholders", () => {
  it("fails on an unknown name instead of leaving a blank", () => {
    const vars = loadSiteConfig({}).legal.en;
    expect(() => fillPlaceholders("Hi {{nobody}}", vars)).toThrow(/nobody/);
    expect(fillPlaceholders("{{ contact_email }}", vars)).toBe("[contact email]");
  });

  it("rewrites links between legal documents only", () => {
    expect(rewriteLegalLinks("[AUP](aup.md) [x](other.md)", "/legal/")).toBe(
      "[AUP](/legal/aup/) [x](other.md)",
    );
  });
});

describe("site config", () => {
  it("knows the 1.0 stage besides the waitlist and the beta", () => {
    expect(loadSiteConfig({}).stage).toBe("waitlist");
    expect(loadSiteConfig({ MIRAGE_SITE_STAGE: "stable" }).stage).toBe("stable");
    expect(() => loadSiteConfig({ MIRAGE_SITE_STAGE: "1.0" })).toThrow();
  });

  it("uses visible placeholders in preview builds", () => {
    const config = loadSiteConfig({});
    expect(config.publish).toBe(false);
    expect(config.legal.ru.operator_country).toBe("[страна]");
    expect(config.umami).toBeUndefined();
  });

  it("refuses a publish build with missing operator details", () => {
    expect(() => loadSiteConfig({ MIRAGE_SITE_PUBLISH: "1", MIRAGE_OPERATOR_NAME: "X" })).toThrow(
      /MIRAGE_SITE_URL.*MIRAGE_OPERATOR_COUNTRY_EN.*MIRAGE_TURNSTILE_SITE_KEY/,
    );
  });

  const publishEnv = {
    MIRAGE_SITE_PUBLISH: "1",
    MIRAGE_SITE_URL: "https://mirage.example",
    MIRAGE_OPERATOR_COUNTRY_EN: "Ukraine",
    MIRAGE_OPERATOR_COUNTRY_RU: "Украина",
    MIRAGE_CONTACT_EMAIL: "hello@mirage.example",
    MIRAGE_PRIVACY_EMAIL: "privacy@mirage.example",
    MIRAGE_ABUSE_EMAIL: "abuse@mirage.example",
    MIRAGE_TURNSTILE_SITE_KEY: "0x4AAAAAAA",
  };

  it("publishes without a personal name and says when the details come", () => {
    const config = loadSiteConfig(publishEnv);
    expect(config.legal.en.operator_name).toBe("Mirage");
    expect(config.legal.en.operator).toMatch(/before paid plans open/);
    expect(config.legal.ru.operator).toMatch(/до открытия платных тарифов/);
  });

  it("refuses to open payments without the operator's name", () => {
    expect(() => loadSiteConfig({ ...publishEnv, MIRAGE_PAYMENTS_OPEN: "1" })).toThrow(
      /MIRAGE_OPERATOR_NAME/,
    );
    const config = loadSiteConfig({
      ...publishEnv,
      MIRAGE_PAYMENTS_OPEN: "1",
      MIRAGE_OPERATOR_NAME: "Jane Doe",
    });
    expect(config.legal.en.operator).toBe("Jane Doe, a sole proprietor registered in Ukraine");
  });

  it("accepts a complete publish config and enables Umami only with both values", () => {
    const config = loadSiteConfig({
      MIRAGE_SITE_PUBLISH: "1",
      MIRAGE_SITE_URL: "https://mirage.example",
      MIRAGE_OPERATOR_NAME: "Jane Doe",
      MIRAGE_OPERATOR_COUNTRY_EN: "Ukraine",
      MIRAGE_OPERATOR_COUNTRY_RU: "Украина",
      MIRAGE_CONTACT_EMAIL: "hello@mirage.example",
      MIRAGE_PRIVACY_EMAIL: "privacy@mirage.example",
      MIRAGE_ABUSE_EMAIL: "abuse@mirage.example",
      MIRAGE_UMAMI_SRC: "https://stats.mirage.example/script.js",
      MIRAGE_TURNSTILE_SITE_KEY: "0x4AAAAAAA",
    });
    expect(config.legal.ru.operator_country).toBe("Украина");
    expect(config.umami).toBeUndefined();
  });
});

describe("telemetry catalogue", () => {
  it("lists every event the app can send, with enum values only", async () => {
    const { telemetryCatalogue } = await import("../src/lib/telemetry-catalogue.js");
    const { STRINGS } = await import("../src/i18n/strings.js");
    const entries = telemetryCatalogue();
    expect(entries.map((e) => e.name)).toContain("profile.created");
    for (const e of entries) {
      for (const p of e.props) expect(p.values.length).toBeGreaterThan(0);
      expect(STRINGS.en.telemetry.events[e.name]).toBeTruthy();
      expect(STRINGS.ru.telemetry.events[e.name]).toBeTruthy();
    }
  });
});
