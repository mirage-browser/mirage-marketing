// Data for the landing's cost calculator, derived from the billing contract so every figure
// the page shows is one the server sells. The arithmetic itself lives in calc-fit.ts.
import { ADDONS, PLAN_LIMITS, PLAN_PRICES, type PlanId } from "./billing.js";
import type { CalcData } from "./calc-fit.js";

export { cheapestFit, type CalcData, type CalcPlan, type Fit } from "./calc-fit.js";

/** Plans the calculator can price, cheapest first. Enterprise is sold on request, so it is the fallback. */
export function calcData(): CalcData {
  const ids = ["free", "pro", "team", "agency"] as const satisfies readonly PlanId[];
  const bundle = ADDONS.cloud_profiles_50;
  const seat = ADDONS.seat_1;
  return {
    bundleSize: bundle.adds.cloudProfiles ?? 50,
    plans: ids.map((id) => {
      const limits = PLAN_LIMITS[id];
      const sellsBundle = (bundle.plans as readonly PlanId[]).includes(id);
      const sellsSeat = (seat.plans as readonly PlanId[]).includes(id);
      return {
        id,
        monthCents: id === "free" ? 0 : (PLAN_PRICES[id]?.month ?? 0),
        cloudProfiles: limits.cloudProfiles ?? Number.MAX_SAFE_INTEGER,
        members: limits.members ?? Number.MAX_SAFE_INTEGER,
        bundleCents: sellsBundle ? bundle.monthCents : null,
        bundleMax: sellsBundle ? ((bundle.maxQuantity as Partial<Record<PlanId, number>>)[id] ?? null) : null,
        seatCents: sellsSeat
          ? ((seat.planMonthCents as Partial<Record<PlanId, number>> | undefined)?.[id] ?? seat.monthCents)
          : null,
      };
    }),
  };
}
