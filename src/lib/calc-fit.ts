// The arithmetic of the landing's cost calculator, free of imports so the page can ship it to the browser
// without pulling the billing contract along. The data comes from calculator.ts.

export interface CalcPlan {
  id: string;
  /** Cents a month when billed monthly; 0 for Free. */
  monthCents: number;
  /** Cents a year when billed yearly; 0 for Free. */
  yearCents: number;
  cloudProfiles: number;
  members: number;
  storageGb: number;
  /** Cents a month for one capacity bundle; null when the plan does not sell it. */
  bundleCents: number | null;
  /** The most bundles the plan sells; null for no cap. */
  bundleMax: number | null;
  /** Cents a month for one extra seat; null when the plan does not sell seats. */
  seatCents: number | null;
}

export interface CalcData {
  /** Cloud profiles one capacity bundle adds. */
  bundleSize: number;
  /** Gigabytes of cloud storage the same bundle adds. */
  bundleStorageGb: number;
  /** What a yearly add-on costs per month, as a share of its monthly price. */
  yearFactor: number;
  /** Plans with a public price, cheapest first. */
  plans: CalcPlan[];
}

export interface CalcNeed {
  cloudProfiles: number;
  seats: number;
  storageGb: number;
  yearly: boolean;
}

export interface Fit {
  plan: string;
  /** Total per month; with yearly billing, the yearly total divided by twelve. */
  cents: number;
  baseCents: number;
  bundles: number;
  bundlesCents: number;
  extraSeats: number;
  seatsCents: number;
}

/** The cheapest plan that fits, or null when only a plan sold on request does. Ties go to the smaller plan. */
export function cheapestFit(data: CalcData, need: CalcNeed): Fit | null {
  const addon = (cents: number) => (need.yearly ? Math.round(cents * data.yearFactor) : cents);
  let best: Fit | null = null;
  for (const p of data.plans) {
    const bundles = Math.max(
      Math.ceil(Math.max(0, need.cloudProfiles - p.cloudProfiles) / data.bundleSize),
      Math.ceil(Math.max(0, need.storageGb - p.storageGb) / data.bundleStorageGb),
    );
    if (bundles > 0 && (p.bundleCents === null || (p.bundleMax !== null && bundles > p.bundleMax))) continue;
    const extraSeats = Math.max(0, need.seats - p.members);
    if (extraSeats > 0 && p.seatCents === null) continue;
    const baseCents = need.yearly ? Math.round(p.yearCents / 12) : p.monthCents;
    const bundlesCents = bundles * addon(p.bundleCents ?? 0);
    const seatsCents = extraSeats * addon(p.seatCents ?? 0);
    const cents = baseCents + bundlesCents + seatsCents;
    if (best === null || cents < best.cents) {
      best = { plan: p.id, cents, baseCents, bundles, bundlesCents, extraSeats, seatsCents };
    }
  }
  return best;
}
