import { readFile } from "node:fs/promises";
import { describe, expect, it } from "vitest";
import { loadSiteConfig } from "../src/lib/config.js";
import {
  fillPlaceholders,
  LEGAL_DOCS,
  legalPath,
  legalVarsSchema,
  loadLegal,
  placeholdersOf,
  renderLegal,
  rewriteLegalLinks,
} from "../src/lib/legal.js";

const knownVars = Object.keys(legalVarsSchema.shape).sort();

describe.each(LEGAL_DOCS)("legal document %s", (doc) => {
  it("has matching version, status and placeholders in RU and EN", async () => {
    const [en, ru] = await Promise.all([loadLegal("en", doc), loadLegal("ru", doc)]);
    expect(ru.meta.version).toBe(en.meta.version);
    expect(ru.meta.status).toBe(en.meta.status);
    const [enRaw, ruRaw] = await Promise.all([
      readFile(legalPath("en", doc), "utf8"),
      readFile(legalPath("ru", doc), "utf8"),
    ]);
    expect(placeholdersOf(ruRaw)).toEqual(placeholdersOf(enRaw));
    for (const name of placeholdersOf(enRaw)) expect(knownVars).toContain(name);
  });

  it("renders to HTML with every placeholder filled and links rewritten", async () => {
    const config = loadSiteConfig({});
    for (const locale of ["en", "ru"] as const) {
      const { html, meta } = await renderLegal(locale, doc, config.legal[locale], `/legal/`);
      expect(meta.title.length).toBeGreaterThan(3);
      expect(html).not.toMatch(/\{\{|\}\}/);
      expect(html).not.toMatch(/href="[a-z]+\.md"/);
    }
  });
});

describe("placeholders", () => {
  it("fails on an unknown name instead of leaving a blank", () => {
    const vars = loadSiteConfig({}).legal.en;
    expect(() => fillPlaceholders("Hi {{nobody}}", vars)).toThrow(/nobody/);
    expect(fillPlaceholders("{{ contact_email }}", vars)).toBe("[contact email]");
  });

  it("rewrites links between legal documents only", () => {
    expect(rewriteLegalLinks("[AUP](aup.md) [x](other.md)", "/ru/legal/")).toBe(
      "[AUP](/ru/legal/aup/) [x](other.md)",
    );
  });
});

describe("site config", () => {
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
