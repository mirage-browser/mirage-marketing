// Plans as the site shows them, derived from the billing contract so prices and limits never drift from
// what the server sells.
import {
  ADDONS,
  CRYPTO_REMINDER_DAYS,
  PAST_DUE_GRACE_DAYS,
  SEAT_DEVICES,
  addonMonthCents,
  OVERLIMIT_DAYS,
  PLAN_LIMITS,
  PLAN_PRICES,
  TRIAL_DAYS,
  type AddonKind,
  type PlanId,
  type PlanLimits,
} from "./billing.js";
import { BYTE_UNITS, INTL_TAG, type Locale } from "./locales.js";

export { OVERLIMIT_DAYS, SEAT_DEVICES, TRIAL_DAYS };

/** Numbers the payment steps on the pricing page refer to. */
export const PAYMENT_TERMS = {
  trial: TRIAL_DAYS,
  reminder: Math.max(...CRYPTO_REMINDER_DAYS),
  grace: PAST_DUE_GRACE_DAYS.crypto,
  overlimit: OVERLIMIT_DAYS,
} as const;

export const PLAN_ORDER = ["free", "pro", "team", "agency"] as const satisfies readonly PlanId[];
export const ADDON_ORDER = [
  "cloud_profiles_50",
  "api_browsers_50",
  "workspace_1",
  "seat_1",
] as const satisfies readonly AddonKind[];

const NAMES: Record<PlanId, string> = {
  free: "Free",
  pro: "Pro",
  team: "Team",
  agency: "Agency",
};

export interface PlanView {
  id: PlanId;
  name: string;
  /** Dollars a month; null when the plan is sold on request. */
  monthly: number | null;
  /** Dollars a month when billed yearly; null when there is no yearly price. */
  yearlyMonthly: number | null;
  limits: PlanLimits;
}

/** Plans the site lists. */
function isListed(id: PlanId): boolean {
  return (PLAN_ORDER as readonly PlanId[]).includes(id);
}

export function planName(id: PlanId): string {
  return NAMES[id];
}

export function plans(): PlanView[] {
  return PLAN_ORDER.map((id) => {
    const price = PLAN_PRICES[id];
    const free = id === "free";
    return {
      id,
      name: NAMES[id],
      monthly: free ? 0 : price ? price.month / 100 : null,
      yearlyMonthly: free ? 0 : price ? Math.round(price.year / 12) / 100 : null,
      limits: PLAN_LIMITS[id],
    };
  });
}

/** The largest yearly discount, rounded down, so "up to N%" is never an overstatement. */
export function yearlySavingPercent(): number {
  const savings = Object.values(PLAN_PRICES).map((p) => Math.floor((1 - p.year / (p.month * 12)) * 100));
  return Math.max(...savings);
}

export interface AddonView {
  kind: AddonKind;
  /** Dollars a month on every plan that sells it. */
  monthly: number;
  /** Set when the price depends on the plan, as for an extra seat. */
  prices: { plan: PlanId; monthly: number }[] | null;
  plans: PlanId[];
  /** The most a plan sells; at that many the next plan (`next`) costs no more (test/pricing.test.ts). */
  caps: { plan: PlanId; max: number; next: PlanId }[];
}

export function addons(): AddonView[] {
  return ADDON_ORDER.map((kind) => {
    const a = ADDONS[kind];
    return {
      kind,
      monthly: a.monthCents / 100,
      prices: a.planMonthCents
        ? a.plans.filter(isListed).map((plan) => ({ plan, monthly: addonMonthCents(kind, plan) / 100 }))
        : null,
      plans: a.plans.filter(isListed),
      caps: Object.entries(a.maxQuantity)
        .filter(([plan]) => isListed(plan as PlanId))
        .flatMap(([plan, max]) => {
          const next = PLAN_ORDER[PLAN_ORDER.indexOf(plan as (typeof PLAN_ORDER)[number]) + 1];
          return next ? [{ plan: plan as PlanId, max: max ?? 0, next }] : [];
        }),
    };
  });
}

/** "1 GB", "512 MB", "1,5 ГБ": binary units, as the server counts them. */
export function formatBytes(bytes: number, locale: Locale): string {
  const gb = bytes / 1024 ** 3;
  const units = BYTE_UNITS[locale];
  const nf = new Intl.NumberFormat(INTL_TAG[locale], { maximumFractionDigits: 1 });
  return gb >= 1 ? `${nf.format(gb)} ${units.gb}` : `${nf.format(bytes / 1024 ** 2)} ${units.mb}`;
}

/** Fills {name} placeholders in a site string. */
export function fill(text: string, vars: Record<string, string | number>): string {
  return text.replace(/\{(\w+)\}/g, (m, k: string) => (k in vars ? String(vars[k]) : m));
}

interface PaymentStep {
  title: string;
  text: string;
}

/**
 * The steps of "How payment works". While plans are paid in crypto only, the page promises no card and no
 * automatic renewal; once card payments open, the steps that choose, pay and renew a plan say how a card does
 * it, and the refund line names the card.
 */
export function paymentCopy(
  t: {
    steps: readonly PaymentStep[];
    refundsText: string;
    card: { choose: PaymentStep; pay: PaymentStep; extend: PaymentStep; refundsText: string };
  },
  cardPayments: boolean,
): { steps: PaymentStep[]; refundsText: string } {
  if (!cardPayments) return { steps: [...t.steps], refundsText: t.refundsText };
  const [start, , , , ...rest] = t.steps;
  return {
    steps: [...(start ? [start] : []), t.card.choose, t.card.pay, t.card.extend, ...rest],
    refundsText: t.card.refundsText,
  };
}
