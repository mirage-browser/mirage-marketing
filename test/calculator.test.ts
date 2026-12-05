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

  it("keeps small work on Free", () => {
    expect(fit({ seats: 2 })).toMatchObject({ plan: "free", cents: 0, bundles: 0, extraSeats: 0 });
  });

  it("prices 100 cloud profiles for three people as Pro with one bundle", () => {
    expect(fit({ cloudProfiles: 100, seats: 3 })).toMatchObject({ plan: "pro", cents: 1200, bundles: 1 });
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
    // 400 cloud profiles: Pro would need 7 bundles (its cap is 5), Team needs 2.
    expect(fit({ cloudProfiles: 400 })).toMatchObject({ plan: "team", cents: 2900 + 600, bundles: 2 });
  });

  it("buys bundles for storage as well as for profiles", () => {
    // Pro includes 10 GB and a bundle adds 5 GB: 20 GB needs two bundles even with few profiles.
    expect(fit({ storageGb: 20 })).toMatchObject({ plan: "pro", bundles: 2, cents: 900 + 600 });
  });

  it("applies the yearly discount to the plan and to add-ons", () => {
    const monthly = fit({ cloudProfiles: 100, seats: 3 });
    const yearly = fit({ cloudProfiles: 100, seats: 3, yearly: true });
    // Pro is $72 a year, $6 a month; a $3 bundle costs $2 a month when paid yearly.
    expect(yearly).toMatchObject({ plan: "pro", baseCents: 600, bundlesCents: 200, cents: 800 });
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

  it("leaves a request no public plan can hold to Enterprise", () => {
    expect(fit({ cloudProfiles: 100, seats: 500, storageGb: 1 })?.plan).toBe("agency");
    expect(fit({ cloudProfiles: 10, seats: 4 })?.plan).toBe("team");
  });
});
