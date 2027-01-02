import { describe, expect, it } from "vitest";
import { ADDONS, PLAN_LIMITS, priceCents, type AddonKind, type PlanId } from "../src/lib/billing.js";
import {
  calcData,
  cheapestFit,
  describeFit,
  type CalcNeed,
  type CalcStrings,
} from "../src/lib/calculator.js";

describe("landing cost calculator", () => {
  const data = calcData();
  const need = (over: Partial<CalcNeed>): CalcNeed => ({
    cloudProfiles: 10,
    seats: 1,
    storageGb: 1,
    period: "quarter",
    ...over,
  });
  const fit = (over: Partial<CalcNeed>) => cheapestFit(data, need(over));

  it("keeps small work on Free", () => {
    expect(fit({ cloudProfiles: 5 })).toMatchObject({
      plan: "free",
      periodCents: 0,
      bundles: 0,
      extraSeats: 0,
    });
  });

  it("prices 100 cloud profiles for one person as Pro with one bundle", () => {
    expect(fit({ cloudProfiles: 100 })).toMatchObject({
      plan: "pro",
      periodCents: (1500 + 300) * 3,
      monthCents: 1800,
      bundles: 1,
    });
  });

  it("puts two or more people on Team: Free and Pro are for one", () => {
    expect(fit({ cloudProfiles: 5, seats: 2 })).toMatchObject({ plan: "team", monthCents: 2900 });
    expect(fit({ cloudProfiles: 100, seats: 3 })).toMatchObject({
      plan: "team",
      monthCents: 2900,
      extraSeats: 0,
    });
  });

  it("moves to a plan that sells seats when the team is larger than Pro allows", () => {
    expect(fit({ cloudProfiles: 100, seats: 5 })).toMatchObject({
      plan: "team",
      extraSeats: 2,
      seatsCents: 1200 * 3,
      periodCents: (2900 + 1200) * 3,
    });
  });

  it("respects the cap on bundles and prefers the cheaper total", () => {
    // 400 cloud profiles: Pro would need 7 bundles (its cap is 5), Team needs 2.
    expect(fit({ cloudProfiles: 400 })).toMatchObject({ plan: "team", monthCents: 2900 + 600, bundles: 2 });
  });

  it("buys bundles for storage as well as for profiles", () => {
    // Pro includes 10 GB and a bundle adds 5 GB: 20 GB needs two bundles even with few profiles.
    expect(fit({ storageGb: 20 })).toMatchObject({ plan: "pro", bundles: 2, monthCents: 1500 + 600 });
  });

  it("applies the yearly discount to the plan and to add-ons", () => {
    const quarter = fit({ cloudProfiles: 100 });
    const year = fit({ cloudProfiles: 100, period: "year" });
    // Pro is $120 a year; a $3 bundle costs $24 for the year.
    expect(year).toMatchObject({ plan: "pro", baseCents: 12000, bundlesCents: 2400, periodCents: 14400 });
    expect(year?.monthCents).toBe(1200);
    expect(year!.monthCents).toBeLessThan(quarter!.monthCents);
  });

  it("chooses by the period's sum before any rounding to a month", () => {
    // 14 people, 300 cloud profiles, 50 GB: Team with 11 seats and Agency with 4 cost $285 a quarter each, so
    // the smaller plan stays; for a year Agency is $752 against Team's $756.
    expect(fit({ seats: 14, cloudProfiles: 300, storageGb: 50 })).toMatchObject({
      plan: "team",
      extraSeats: 11,
      periodCents: 28_500,
    });
    expect(fit({ seats: 14, cloudProfiles: 300, storageGb: 50, period: "year" })).toMatchObject({
      plan: "agency",
      extraSeats: 4,
      periodCents: 75_200,
      monthCents: 6267,
    });
    // 50 people on Agency for a year: $1 904; 5 people and 300 profiles: $324 a year, $123 a quarter.
    expect(fit({ seats: 50, cloudProfiles: 300, storageGb: 50, period: "year" })?.periodCents).toBe(190_400);
    expect(fit({ seats: 5, cloudProfiles: 300, storageGb: 50, period: "year" })?.periodCents).toBe(32_400);
    expect(fit({ seats: 5, cloudProfiles: 300, storageGb: 50 })?.periodCents).toBe(12_300);
  });

  it("agrees with the billing contract's invoice price on the whole grid of the sliders", () => {
    // Every slider position for both periods: the plan and the sum match the cheapest invoice the billing
    // contract would issue, ties going to the smaller plan.
    const ids = ["free", "pro", "team", "agency"] as const satisfies readonly PlanId[];
    const GB = 1024 ** 3;
    const bundle = ADDONS.cloud_profiles_50;
    const seat = ADDONS.seat_1;
    const invoice = (n: CalcNeed) => {
      let best: { plan: PlanId; cents: number } | null = null;
      for (const id of ids) {
        const limits = PLAN_LIMITS[id];
        const bundles = Math.max(
          Math.ceil(Math.max(0, n.cloudProfiles - (limits.cloudProfiles ?? Infinity)) / 50),
          Math.ceil(Math.max(0, n.storageGb * GB - (limits.storageBytes ?? Infinity)) / (5 * GB)),
        );
        const seats = Math.max(0, n.seats - (limits.members ?? Infinity));
        if (bundles > 0 && !(bundle.plans as readonly PlanId[]).includes(id)) continue;
        if (bundles > (bundle.maxQuantity[id] ?? Infinity)) continue;
        if (seats > 0 && !(seat.plans as readonly PlanId[]).includes(id)) continue;
        const addons: { kind: AddonKind; quantity: number }[] = [];
        if (bundles > 0) addons.push({ kind: "cloud_profiles_50", quantity: bundles });
        if (seats > 0) addons.push({ kind: "seat_1", quantity: seats });
        const cents = id === "free" ? 0 : (priceCents(id, n.period, addons) ?? Infinity);
        if (best === null || cents < best.cents) best = { plan: id, cents };
      }
      return best;
    };
    let checked = 0;
    const wrong: string[] = [];
    for (const period of ["quarter", "year"] as const) {
      for (let seats = 1; seats <= 50; seats++) {
        for (let cloudProfiles = 0; cloudProfiles <= 1500; cloudProfiles += 10) {
          for (let storageGb = 1; storageGb <= 300; storageGb++) {
            const n = { seats, cloudProfiles, storageGb, period };
            const ours = cheapestFit(data, n);
            const theirs = invoice(n);
            checked++;
            if (ours?.plan !== theirs?.plan || (ours && ours.periodCents !== theirs?.cents)) {
              if (wrong.length < 5) wrong.push(JSON.stringify({ n, ours, theirs }));
            }
          }
        }
      }
    }
    expect(wrong).toEqual([]);
    expect(checked).toBe(2 * 50 * 151 * 300);
  }, 120_000);

  it("never returns a plan that cannot hold the request", () => {
    for (const cloudProfiles of [1, 50, 51, 300, 301, 1000, 5000]) {
      for (const seats of [1, 3, 4, 10, 40]) {
        for (const storageGb of [1, 11, 60, 400]) {
          const best = fit({ cloudProfiles, seats, storageGb });
          if (!best) continue;
          const p = data.plans.find((x) => x.id === best.plan);
          expect(p).toBeDefined();
          if (!p) continue;
          expect(p.cloudProfiles + best.bundles * data.bundleSize).toBeGreaterThanOrEqual(cloudProfiles);
          expect(p.storageGb + best.bundles * data.bundleStorageGb).toBeGreaterThanOrEqual(storageGb);
          expect(p.members + best.extraSeats).toBeGreaterThanOrEqual(seats);
        }
      }
    }
  });

  it("fits large requests on Agency with add-ons", () => {
    expect(fit({ cloudProfiles: 100, seats: 500, storageGb: 1 })?.plan).toBe("agency");
    expect(fit({ cloudProfiles: 10, seats: 4 })?.plan).toBe("team");
  });

  it("describes the fit: the month figure, what the sum is made of and the sum", () => {
    const s: CalcStrings = {
      names: { team: "Team", agency: "Agency", free: "Free" },
      perMonthYearly: "per month, billed yearly",
      perMonthQuarterly: "per month, billed every 3 months",
      yearTotal: "{amount} for 12 months",
      quarterTotal: "{amount} for 3 months",
      bundles: "{n} × bundle",
      extraSeats: "{n} extra seats",
      free: "Free plan covers this",
      enterprise: "Write to us",
    };
    const n = { seats: 14, cloudProfiles: 300, storageGb: 50 };
    expect(describeFit(fit({ ...n, period: "year" }), "year", s)).toEqual({
      plan: "Agency",
      amount: "$62.67",
      unit: "per month, billed yearly",
      parts: "Agency $624 + 4 extra seats $128",
      total: "$752 for 12 months",
    });
    expect(describeFit(fit(n), "quarter", s)).toMatchObject({
      plan: "Team",
      amount: "$95",
      parts: "Team $87 + 11 extra seats $198",
      total: "$285 for 3 months",
    });
    expect(describeFit(fit({ cloudProfiles: 5 }), "quarter", s)).toMatchObject({
      parts: "Free plan covers this",
      total: "",
    });
    expect(describeFit(null, "year", s)).toMatchObject({
      plan: "Agency+",
      amount: null,
      parts: "Write to us",
    });
  });
});
