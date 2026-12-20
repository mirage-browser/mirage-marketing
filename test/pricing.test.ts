import { ADDONS, PLAN_LIMITS, PLAN_PRICES, priceCents } from "../src/lib/billing.js";
import { describe, expect, it } from "vitest";
import { STRINGS } from "../src/i18n/strings.js";
import { loadSiteConfig } from "../src/lib/config.js";
import {
  PAYMENT_TERMS,
  addons,
  fill,
  formatBytes,
  paymentCopy,
  plans,
  yearlySavingPercent,
} from "../src/lib/pricing.js";

describe("pricing from the billing contract", () => {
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
        fill(t.trial, { days: 14 }),
        ...t.steps.map((x) => fill(x.text, PAYMENT_TERMS)),
        ...paymentCopy(t, true).steps.map((x) => fill(x.text, PAYMENT_TERMS)),
        ...t.payFor.map((x) => fill(x.text, { free: 10, devices: 3 })),
      ];
      for (const text of texts) expect(text).not.toMatch(/\{\w+\}/);
    }
  });

  it("caps an add-on where the next plan already costs no more, as the cap note says", () => {
    const caps = addons().flatMap((a) => a.caps.map((c) => ({ ...c, kind: a.kind })));
    expect(caps.length).toBeGreaterThan(0);
    for (const c of caps) {
      for (const period of ["month", "year"] as const) {
        const capped = priceCents(c.plan, period, [{ kind: c.kind, quantity: c.max }]) ?? 0;
        expect(capped).toBeGreaterThanOrEqual(priceCents(c.next, period) ?? Infinity);
      }
    }
  });

  it("formats storage in the page language", () => {
    expect(formatBytes(512 * 1024 ** 2, "en")).toBe("512 MB");
    expect(formatBytes(1024 ** 3, "ru")).toBe("1 ГБ");
  });

  it("offers a card only once card payments open", () => {
    expect(loadSiteConfig({}).cardPayments).toBe(false);
    expect(loadSiteConfig({ MIRAGE_CARD_PAYMENTS: "1" }).cardPayments).toBe(true);
    for (const strings of Object.values(STRINGS)) {
      const t = strings.pricing;
      const crypto = paymentCopy(t, false);
      const card = paymentCopy(t, true);
      // Crypto only: the steps as they are, nothing about a card partner or renewal by card.
      expect(crypto.steps).toEqual(t.steps);
      expect(crypto.refundsText).toBe(t.refundsText);
      expect(JSON.stringify(crypto)).not.toMatch(/Paddle/);
      // With cards: same number of steps, the first and the last ones kept, choose/pay/renew by card.
      expect(card.steps).toHaveLength(t.steps.length);
      expect(card.steps[0]).toEqual(t.steps[0]);
      expect(card.steps.at(-1)).toEqual(t.steps.at(-1));
      expect(card.steps.slice(1, 4)).toEqual([t.card.choose, t.card.pay, t.card.extend]);
      expect(card.refundsText).toBe(t.card.refundsText);
      expect(JSON.stringify(card)).toMatch(/Paddle/);
    }
  });
});
