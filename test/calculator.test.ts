import { describe, expect, it } from "vitest";
import { calcData, cheapestFit, type CalcNeed } from "../src/lib/calculator.js";

describe("landing cost calculator", () => {
  const data = calcData();
  const need = (over: Partial<CalcNeed>): CalcNeed => ({
    cloudProfiles: 10,
    seats: 1,
    storageGb: 1,
    yearly: false,
    ...over,
  });
  const fit = (over: Partial<CalcNeed>) => cheapestFit(data, need(over));

  it("compares whole periods before rounding the monthly equivalent", () => {
    const team = { cloudProfiles: 300, storageGb: 50, seats: 14 };
    expect(fit({ ...team, yearly: true })).toMatchObject({
      plan: "agency",
      periodCents: 75200,
      cents: 6267,
      seatsCents: 1067,
    });
    expect(fit(team)).toMatchObject({ plan: "team", periodCents: 28500, cents: 9500 });
    expect(fit({ ...team, seats: 50, yearly: true })).toMatchObject({ periodCents: 190400 });
  });

  it("keeps small work on Free", () => {
    expect(fit({ cloudProfiles: 5 })).toMatchObject({ plan: "free", cents: 0, bundles: 0, extraSeats: 0 });
  });

  it("prices 100 cloud profiles for one person as Pro with one bundle", () => {
    expect(fit({ cloudProfiles: 100 })).toMatchObject({ plan: "pro", cents: 1500 + 300, bundles: 1 });
  });

  it("puts two or more people on Team: Free and Pro are for one", () => {
    expect(fit({ cloudProfiles: 5, seats: 2 })).toMatchObject({ plan: "team", cents: 2900 });
    expect(fit({ cloudProfiles: 100, seats: 3 })).toMatchObject({ plan: "team", cents: 2900, extraSeats: 0 });
  });

  it("moves to a plan that sells seats when the team is larger than Pro allows", () => {
    expect(fit({ cloudProfiles: 100, seats: 5 })).toMatchObject({
      plan: "team",
      extraSeats: 2,
      seatsCents: 1200,
      cents: 2900 + 1200,
    });
  });

  it("respects the cap on bundles and prefers the cheaper total", () => {
    expect(fit({ cloudProfiles: 250 })).toMatchObject({ plan: "pro", bundles: 4, periodCents: 8100 });
    for (const cloudProfiles of [251, 300]) {
      expect(fit({ cloudProfiles })).toMatchObject({ plan: "team", bundles: 0, periodCents: 8700 });
      expect(fit({ cloudProfiles, yearly: true })).toMatchObject({ plan: "team", periodCents: 22800 });
    }
    // 400 cloud profiles: Pro would need 7 bundles (its cap is 5), Team needs 2.
    expect(fit({ cloudProfiles: 400 })).toMatchObject({ plan: "team", cents: 2900 + 600, bundles: 2 });
  });

  it("buys bundles for storage as well as for profiles", () => {
    // Pro includes 10 GB and a bundle adds 5 GB: 20 GB needs two bundles even with few profiles.
    expect(fit({ storageGb: 20 })).toMatchObject({ plan: "pro", bundles: 2, cents: 1500 + 600 });
  });

  it("applies the yearly discount to the plan and to add-ons", () => {
    const monthly = fit({ cloudProfiles: 100 });
    const yearly = fit({ cloudProfiles: 100, yearly: true });
    // Pro is $120 a year, $10 a month; a $3 bundle costs $2 a month when paid yearly.
    expect(yearly).toMatchObject({ plan: "pro", baseCents: 1000, bundlesCents: 200, cents: 1200 });
    expect(yearly!.cents).toBeLessThan(monthly!.cents);
  });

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
});
