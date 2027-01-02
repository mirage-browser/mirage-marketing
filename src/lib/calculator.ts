// Data for the landing's cost calculator, derived from the billing contract so every figure
// the page shows is one the server sells. The arithmetic itself lives in calc-fit.ts.
import { ADDONS, PLAN_LIMITS, PLAN_PRICES, type PlanId } from "./billing.js";
import type { CalcData } from "./calc-fit.js";

export {
  cheapestFit,
  describeFit,
  type CalcData,
  type CalcNeed,
  type CalcPeriod,
  type CalcPlan,
  type CalcStrings,
  type Fit,
} from "./calc-fit.js";

const GB = 1024 ** 3;

/** Plans the calculator can price, cheapest first. A request past Agency is answered by email. */
export function calcData(): CalcData {
  const ids = ["free", "pro", "team", "agency"] as const satisfies readonly PlanId[];
  const bundle = ADDONS.cloud_profiles_50;
  const seat = ADDONS.seat_1;
  return {
    bundleSize: bundle.adds.cloudProfiles ?? 50,
    bundleStorageGb: (bundle.adds.storageBytes ?? 5 * GB) / GB,
    // The billing contract gives yearly add-ons the same discount as the Pro plan.
    yearFactor: (PLAN_PRICES.pro?.year ?? 0) / ((PLAN_PRICES.pro?.month ?? 1) * 12),
    plans: ids.map((id) => {
      const limits = PLAN_LIMITS[id];
      const sellsBundle = (bundle.plans as readonly PlanId[]).includes(id);
      const sellsSeat = (seat.plans as readonly PlanId[]).includes(id);
      return {
        id,
        monthCents: id === "free" ? 0 : (PLAN_PRICES[id]?.month ?? 0),
        yearCents: id === "free" ? 0 : (PLAN_PRICES[id]?.year ?? 0),
        cloudProfiles: limits.cloudProfiles ?? Number.MAX_SAFE_INTEGER,
        members: limits.members ?? Number.MAX_SAFE_INTEGER,
        storageGb: limits.storageBytes === null ? Number.MAX_SAFE_INTEGER : limits.storageBytes / GB,
        bundleCents: sellsBundle ? bundle.monthCents : null,
        bundleMax: sellsBundle ? ((bundle.maxQuantity as Partial<Record<PlanId, number>>)[id] ?? null) : null,
        seatCents: sellsSeat
          ? ((seat.planMonthCents as Partial<Record<PlanId, number>> | undefined)?.[id] ?? seat.monthCents)
          : null,
      };
    }),
  };
}
