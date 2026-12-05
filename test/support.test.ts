import { describe, expect, it } from "vitest";
import { loadSiteConfig } from "../src/lib/config.js";
import { safeParam, supportMailto } from "../src/lib/support.js";

const body = (mailto: string) => new URL(mailto).searchParams.get("body") ?? "";

describe("support email template", () => {
  it("fills in the app version and platform the app passes", () => {
    const link = supportMailto("help@example.test", "en", { app: "0.3.1-beta.2", os: "win32-x64" });
    expect(link.startsWith("mailto:help@example.test?")).toBe(true);
    expect(link).not.toContain("+");
    expect(new URL(link).searchParams.get("subject")).toBe("Mirage Browser: problem report");
    expect(body(link)).toContain("App version: 0.3.1-beta.2\nOperating system: win32-x64");
  });

  it("drops values with unexpected characters or length", () => {
    expect(safeParam("1.0.0\nBcc: x@y.z")).toBeUndefined();
    expect(safeParam("<script>")).toBeUndefined();
    expect(safeParam("a".repeat(41))).toBeUndefined();
    expect(safeParam("")).toBeUndefined();
    const link = supportMailto("help@example.test", "ru", { app: "1.0&cc=x", os: null });
    expect(body(link)).toContain("Версия приложения: (укажите, пожалуйста)");
    expect(body(link)).toContain("Операционная система: (укажите, пожалуйста)");
  });
});

describe("telegram links", () => {
  it("are optional and only accept t.me", () => {
    expect(loadSiteConfig({}).telegram).toEqual({ en: undefined, ru: undefined });
    expect(loadSiteConfig({ MIRAGE_TELEGRAM_RU: "https://t.me/mirage_ru" }).telegram.ru).toBe(
      "https://t.me/mirage_ru",
    );
    expect(() => loadSiteConfig({ MIRAGE_TELEGRAM_EN: "https://evil.test/x" })).toThrow();
  });
});
