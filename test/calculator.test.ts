import { describe, expect, it } from "vitest";
import { calcData, cheapestFit } from "../src/lib/calculator.js";

describe("landing cost calculator", () => {
  const data = calcData();
  const plans = data;

  it("keeps small work on Free", () => {
    expect(cheapestFit(plans, 10, 2)).toEqual({ plan: "free", cents: 0, bundles: 0, extraSeats: 0 });
  });

  it("matches the comparison example: 100 cloud profiles for three people", () => {
    // Pro holds 50 cloud profiles and 3 seats; one bundle adds the other 50.
    expect(cheapestFit(plans, 100, 3)).toEqual({ plan: "pro", cents: 1200, bundles: 1, extraSeats: 0 });
  });

  it("moves to a plan that sells seats when the team is larger than Pro allows", () => {
    const fit = cheapestFit(plans, 100, 5);
    expect(fit?.plan).toBe("team");
    expect(fit?.extraSeats).toBe(2);
    expect(fit?.cents).toBe(2900 + 2 * 600);
  });

  it("respects the cap on bundles and prefers the cheaper total", () => {
    // 400 cloud profiles: Pro would need 7 bundles (cap is 5), Team needs 2.
    expect(cheapestFit(plans, 400, 1)).toEqual({
      plan: "team",
      cents: 2900 + 600,
      bundles: 2,
      extraSeats: 0,
    });
  });

  it("never returns a plan that cannot hold the request", () => {
    for (const profiles of [1, 50, 51, 300, 301, 1000, 5000]) {
      for (const seats of [1, 3, 4, 10, 40]) {
        const fit = cheapestFit(plans, profiles, seats);
        if (!fit) continue;
        const p = data.plans.find((x) => x.id === fit.plan);
        expect(p).toBeDefined();
        if (!p) continue;
        expect(p.cloudProfiles + fit.bundles * 50).toBeGreaterThanOrEqual(profiles);
        expect(p.members + fit.extraSeats).toBeGreaterThanOrEqual(seats);
      }
    }
  });
});
