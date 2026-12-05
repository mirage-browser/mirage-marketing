import { describe, expect, it } from "vitest";
import {
  COMPETITOR_PRICES,
  PRICE_MAX_AGE_DAYS,
  assertFreshPrices,
  stalePrices,
} from "../src/lib/competitors.js";
import { MAIN_LOCALES as LOCALES } from "../src/lib/locales.js";

describe("competitor prices carry a source and a check date", () => {
  it("links each price to the competitor's own site over https", () => {
    for (const p of COMPETITOR_PRICES) {
      const url = new URL(p.source);
      expect(url.protocol).toBe("https:");
      const brand = (p.product.split(" ")[0] ?? "").toLowerCase();
      expect(url.hostname).toContain(brand);
    }
  });

  it("dates each check as YYYY-MM-DD, never in the future", () => {
    for (const p of COMPETITOR_PRICES) {
      expect(p.checkedOn).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      const when = Date.parse(`${p.checkedOn}T00:00:00Z`);
      expect(Number.isNaN(when)).toBe(false);
      expect(when).toBeLessThanOrEqual(Date.now());
    }
  });

  it("has the price in every site language", () => {
    for (const p of COMPETITOR_PRICES)
      for (const locale of LOCALES) expect(p.teamOf3With100Profiles[locale].trim()).not.toBe("");
  });

  it("calls a price stale only after the limit, and only a publish build refuses it", () => {
    const price = { ...COMPETITOR_PRICES[0]!, checkedOn: "2026-01-01" };
    const at = (days: number) => new Date(Date.parse("2026-01-01T00:00:00Z") + days * 86_400_000);
    expect(stalePrices(at(PRICE_MAX_AGE_DAYS), [price])).toEqual([]);
    expect(stalePrices(at(PRICE_MAX_AGE_DAYS + 1), [price])).toHaveLength(1);
    const far = new Date("2100-01-01T00:00:00Z");
    expect(() => assertFreshPrices(false, far)).not.toThrow();
    expect(() => assertFreshPrices(true, far)).toThrow(/Stale competitor prices/);
  });
});
