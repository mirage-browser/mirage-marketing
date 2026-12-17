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

/** The periods the site sells: three months or a year. */
export type CalcPeriod = "quarter" | "year";

export interface CalcNeed {
  cloudProfiles: number;
  seats: number;
  storageGb: number;
  period: CalcPeriod;
}

export interface Fit {
  plan: string;
  /** What the period costs: the sum the invoice shows. */
  periodCents: number;
  /** The period's sum spread over its months, rounded to the cent; shown after the plan is chosen. */
  monthCents: number;
  /** The plan, the bundles and the extra seats for the whole period; they add up to `periodCents`. */
  baseCents: number;
  bundles: number;
  bundlesCents: number;
  extraSeats: number;
  seatsCents: number;
}

const MONTHS: Record<CalcPeriod, number> = { quarter: 3, year: 12 };

/**
 * The cheapest plan that fits, or null when only a plan sold on request does. Plans are compared by what the
 * whole period costs in cents, each add-on line rounded once for the period as the invoice does, so the choice
 * and the sum match the server's to the cent. Ties go to the smaller plan.
 */
export function cheapestFit(data: CalcData, need: CalcNeed): Fit | null {
  const months = MONTHS[need.period];
  const factor = need.period === "year" ? data.yearFactor : 1;
  const line = (monthCents: number, quantity: number) => Math.round(monthCents * quantity * months * factor);
  let best: Fit | null = null;
  for (const p of data.plans) {
    const bundles = Math.max(
      Math.ceil(Math.max(0, need.cloudProfiles - p.cloudProfiles) / data.bundleSize),
      Math.ceil(Math.max(0, need.storageGb - p.storageGb) / data.bundleStorageGb),
    );
    if (bundles > 0 && (p.bundleCents === null || (p.bundleMax !== null && bundles > p.bundleMax))) continue;
    const extraSeats = Math.max(0, need.seats - p.members);
    if (extraSeats > 0 && p.seatCents === null) continue;
    const baseCents = need.period === "year" ? p.yearCents : p.monthCents * months;
    const bundlesCents = line(p.bundleCents ?? 0, bundles);
    const seatsCents = line(p.seatCents ?? 0, extraSeats);
    const periodCents = baseCents + bundlesCents + seatsCents;
    if (best === null || periodCents < best.periodCents) {
      best = {
        plan: p.id,
        periodCents,
        monthCents: Math.round(periodCents / months),
        baseCents,
        bundles,
        bundlesCents,
        extraSeats,
        seatsCents,
      };
    }
  }
  return best;
}

/** The calculator's words, in the page's language; `{n}` and `{amount}` are filled in. */
export interface CalcStrings {
  names: Record<string, string>;
  perMonthYearly: string;
  perMonthQuarterly: string;
  yearTotal: string;
  quarterTotal: string;
  bundles: string;
  extraSeats: string;
  free: string;
  enterprise: string;
}

export interface FitText {
  plan: string;
  /** The month figure; null when no listed plan holds the request. */
  amount: string | null;
  unit: string;
  parts: string;
  total: string;
}

const fill = (text: string, values: Record<string, string | number>) =>
  Object.entries(values).reduce((out, [key, value]) => out.replace(`{${key}}`, String(value)), text);

export const dollars = (cents: number): string =>
  `$${cents % 100 === 0 ? cents / 100 : (cents / 100).toFixed(2)}`;

/**
 * What the calculator shows for a fit: the month figure under the plan, what makes up the period's sum and the
 * sum itself. The page renders it once without a script and again on every change.
 */
export function describeFit(fit: Fit | null, period: CalcPeriod, s: CalcStrings): FitText {
  if (!fit) return { plan: "Agency+", amount: null, unit: "", parts: s.enterprise, total: "" };
  const name = s.names[fit.plan] ?? fit.plan;
  const parts =
    fit.periodCents === 0
      ? [s.free]
      : [
          `${name} ${dollars(fit.baseCents)}`,
          fit.bundles > 0 ? `${fill(s.bundles, { n: fit.bundles })} ${dollars(fit.bundlesCents)}` : "",
          fit.extraSeats > 0 ? `${fill(s.extraSeats, { n: fit.extraSeats })} ${dollars(fit.seatsCents)}` : "",
        ];
  return {
    plan: name,
    amount: dollars(fit.monthCents),
    unit: period === "year" ? s.perMonthYearly : s.perMonthQuarterly,
    parts: parts.filter(Boolean).join(" + "),
    total:
      fit.periodCents > 0
        ? fill(period === "year" ? s.yearTotal : s.quarterTotal, { amount: dollars(fit.periodCents) })
        : "",
  };
}
