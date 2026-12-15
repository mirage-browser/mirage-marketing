import { ADDONS, PLAN_LIMITS, PLAN_PRICES, TRIAL_DAYS } from "../src/lib/billing.js";
import { describe, expect, it } from "vitest";
import { STRINGS } from "../src/i18n/strings.js";
import { PAYMENT_TERMS, addons, fill, formatBytes, plans, yearlySavingPercent } from "../src/lib/pricing.js";

describe("pricing from the billing contract", () => {
  it("describes the optional Team trial from Free in each language", () => {
    for (const { pricing } of Object.values(STRINGS)) {
      expect(pricing.trial).toContain("Free");
      expect(pricing.trial).toContain("{days}");
      expect(pricing.trial).toContain("Team");
      expect(pricing.trial).toContain("{storage}");
      expect(pricing.steps[0]?.text).toContain("Free");
      expect(pricing.steps[0]?.text).toContain("{trial}");
    }
  });

  it("shows the prices and limits the server sells", () => {
    for (const p of plans()) {
      expect(p.limits).toEqual(PLAN_LIMITS[p.id]);
      const price = PLAN_PRICES[p.id];
      if (price) {
        expect(p.monthly).toBe(price.month / 100);
        expect(p.yearlyMonthly).toBe(Math.round(price.year / 12) / 100);
      }
    }
    expect(plans().find((p) => p.id === "free")?.monthly).toBe(0);
    expect(plans().map((p) => p.id)).not.toContain("enterprise");
    expect(addons().map((a) => a.monthly * 100)).toEqual(addons().map((a) => ADDONS[a.kind].monthCents));
  });

  it("never overstates the yearly discount", () => {
    const saving = yearlySavingPercent();
    for (const p of Object.values(PLAN_PRICES)) {
      expect(p.year).toBeLessThanOrEqual(p.month * 12 * (1 - (saving - 1) / 100));
    }
    expect(saving).toBeLessThan(35);
  });

  it("fills every placeholder of the pricing copy", () => {
    for (const strings of Object.values(STRINGS)) {
      const t = strings.pricing;
      const texts = [
        fill(t.trial, { days: TRIAL_DAYS, storage: formatBytes(PLAN_LIMITS.pro.storageBytes!, "en") }),
        ...t.steps.map((x) => fill(x.text, PAYMENT_TERMS)),
        ...t.payFor.map((x) => fill(x.text, { free: 10, devices: 3 })),
      ];
      for (const text of texts) expect(text).not.toMatch(/\{\w+\}/);
    }
  });

  it("formats storage in the page language", () => {
    expect(formatBytes(512 * 1024 ** 2, "en")).toBe("512 MB");
    expect(formatBytes(1024 ** 3, "ru")).toBe("1 ГБ");
  });
});
