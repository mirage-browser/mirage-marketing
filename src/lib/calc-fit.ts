// The arithmetic of the landing's cost calculator, free of imports so the page can ship it to the browser
// without pulling the billing contract along. The data comes from calculator.ts.

export interface CalcPlan {
  id: string;
  /** Cents a month; 0 for Free. */
  monthCents: number;
  cloudProfiles: number;
  members: number;
  /** Cents for one bundle of cloud profiles; null when the plan does not sell it. */
  bundleCents: number | null;
  /** The most bundles the plan sells; null for no cap. */
  bundleMax: number | null;
  /** Cents for one extra seat; null when the plan does not sell seats. */
  seatCents: number | null;
}

export interface CalcData {
  /** Cloud profiles in one bundle. */
  bundleSize: number;
  /** Plans with a public price, cheapest first. */
  plans: CalcPlan[];
}

export interface Fit {
  plan: string;
  cents: number;
  bundles: number;
  extraSeats: number;
}

/** The cheapest plan that fits, or null when only a plan sold on request does. Ties go to the smaller plan. */
export function cheapestFit(data: CalcData, cloudProfiles: number, seats: number): Fit | null {
  let best: Fit | null = null;
  for (const p of data.plans) {
    const missing = Math.max(0, cloudProfiles - p.cloudProfiles);
    const bundles = Math.ceil(missing / data.bundleSize);
    if (bundles > 0 && (p.bundleCents === null || (p.bundleMax !== null && bundles > p.bundleMax))) continue;
    const extraSeats = Math.max(0, seats - p.members);
    if (extraSeats > 0 && p.seatCents === null) continue;
    const cents = p.monthCents + bundles * (p.bundleCents ?? 0) + extraSeats * (p.seatCents ?? 0);
    if (best === null || cents < best.cents) best = { plan: p.id, cents, bundles, extraSeats };
  }
  return best;
}
