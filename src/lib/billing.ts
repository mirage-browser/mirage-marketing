// Plans, limits, prices and add-ons as Mirage Browser sells them. This file mirrors the billing contract of
// the product: when a price or a limit changes there, it changes here in the same release.
import { z } from "zod";

/** Public address of the site: canonical links, the sitemap and robots.txt use it. */
export const PUBLIC_SITE_URL = "https://mirage-browser.app";

export const planIdSchema = z.enum(["free", "pro", "team", "agency", "enterprise"]);
export type PlanId = z.infer<typeof planIdSchema>;

export const billingPeriodSchema = z.enum(["month", "year"]);
export type BillingPeriod = z.infer<typeof billingPeriodSchema>;

const GB = 1024 ** 3;
const MB = 1024 ** 2;

export const planLimitsSchema = z
  .object({
    /** Profiles of every kind, local and cloud; the app enforces it from the entitlement token. */
    profiles: z.number().int().nullable(),
    /** New profiles per calendar month (UTC), imports and copies included. */
    profileCreationsPerMonth: z.number().int().nullable(),
    cloudProfiles: z.number().int().nullable(),
    /** Ciphertext bytes of every profile snapshot chunk and workspace blob. */
    storageBytes: z.number().int().nullable(),
    maxProfileBytes: z.number().int().nullable(),
    blackboxBytes: z.number().int().nullable(),
    /** Upload to the cloud per calendar month (UTC); every chunk counts as at least 1 MB. */
    syncUploadBytesPerMonth: z.number().int().nullable(),
    /**
     * Seats: distinct people across all team workspaces of the account, the owner included
     *. More are bought with the `seat_1` add-on.
     */
    members: z.number().int().nullable(),
    /** Team workspaces the account owns; the personal one is not counted. */
    workspaces: z.number().int().nullable(),
    apiBrowsers: z.number().int().nullable(),
    syncWindows: z.number().int().nullable(),
    auditRetentionDays: z.number().int(),
    trashDays: z.number().int(),
    flexibleRoles: z.boolean(),
  })
  .meta({ id: "PlanLimits" });
export type PlanLimits = z.infer<typeof planLimitsSchema>;

export const PLAN_LIMITS: Record<PlanId, PlanLimits> = {
  free: {
    profiles: 10,
    profileCreationsPerMonth: 30,
    cloudProfiles: 10,
    storageBytes: 1 * GB,
    maxProfileBytes: 200 * MB,
    blackboxBytes: 512 * MB,
    syncUploadBytesPerMonth: 10 * GB,
    members: 2,
    workspaces: 1,
    apiBrowsers: 5,
    syncWindows: 5,
    auditRetentionDays: 7,
    trashDays: 7,
    flexibleRoles: false,
  },
  pro: {
    profiles: null,
    profileCreationsPerMonth: null,
    cloudProfiles: 50,
    storageBytes: 10 * GB,
    maxProfileBytes: 500 * MB,
    blackboxBytes: 5 * GB,
    syncUploadBytesPerMonth: 100 * GB,
    members: 3,
    workspaces: 1,
    apiBrowsers: 25,
    syncWindows: 30,
    auditRetentionDays: 30,
    trashDays: 30,
    flexibleRoles: false,
  },
  team: {
    profiles: null,
    profileCreationsPerMonth: null,
    cloudProfiles: 300,
    storageBytes: 50 * GB,
    maxProfileBytes: 1 * GB,
    blackboxBytes: 25 * GB,
    syncUploadBytesPerMonth: 500 * GB,
    members: 3,
    workspaces: 3,
    apiBrowsers: 100,
    syncWindows: 100,
    auditRetentionDays: 180,
    trashDays: 30,
    flexibleRoles: true,
  },
  agency: {
    profiles: null,
    profileCreationsPerMonth: null,
    cloudProfiles: 1000,
    storageBytes: 150 * GB,
    maxProfileBytes: 2 * GB,
    blackboxBytes: 75 * GB,
    syncUploadBytesPerMonth: 1500 * GB,
    members: 10,
    workspaces: null,
    apiBrowsers: 300,
    syncWindows: null,
    auditRetentionDays: 365,
    trashDays: 90,
    flexibleRoles: true,
  },
  enterprise: {
    profiles: null,
    profileCreationsPerMonth: null,
    cloudProfiles: null,
    storageBytes: null,
    maxProfileBytes: null,
    blackboxBytes: null,
    syncUploadBytesPerMonth: null,
    members: 25,
    workspaces: null,
    apiBrowsers: null,
    syncWindows: null,
    auditRetentionDays: 730,
    trashDays: 90,
    flexibleRoles: true,
  },
};

/** Prices in US cents per billing period (35% off yearly, shown as $6/$19/$52 a month). */
export const PLAN_PRICES: Partial<Record<PlanId, Record<BillingPeriod, number>>> = {
  pro: { month: 900, year: 7200 },
  team: { month: 2900, year: 22800 },
  agency: { month: 7900, year: 62400 },
};

export const addonKindSchema = z.enum(["cloud_profiles_50", "api_browsers_50", "workspace_1", "seat_1"]);
export type AddonKind = z.infer<typeof addonKindSchema>;

export const ADDONS: Record<
  AddonKind,
  {
    /** Price per month; `planMonthCents` overrides it on a plan. */
    monthCents: number;
    planMonthCents?: Partial<Record<PlanId, number>>;
    plans: PlanId[];
    maxQuantity: Partial<Record<PlanId, number>>;
    adds: Partial<PlanLimits>;
  }
> = {
  // Pro is capped at 5: past that Team is cheaper and gives more storage.
  cloud_profiles_50: {
    monthCents: 300,
    plans: ["pro", "team", "agency"],
    maxQuantity: { pro: 5 },
    adds: { cloudProfiles: 50, storageBytes: 5 * GB },
  },
  api_browsers_50: {
    monthCents: 1000,
    plans: ["pro", "team", "agency"],
    maxQuantity: {},
    adds: { apiBrowsers: 50 },
  },
  workspace_1: { monthCents: 500, plans: ["team"], maxQuantity: {}, adds: { workspaces: 1 } },
  // One more seat; the older the plan, the cheaper the seat.
  seat_1: {
    monthCents: 600,
    planMonthCents: { team: 600, agency: 400, enterprise: 300 },
    plans: ["team", "agency", "enterprise"],
    maxQuantity: {},
    adds: { members: 1 },
  },
};

/** Price of one add-on per month on a plan, in cents. */
export function addonMonthCents(kind: AddonKind, plan: PlanId): number {
  const spec = ADDONS[kind];
  return spec.planMonthCents?.[plan] ?? spec.monthCents;
}

export const TRIAL_DAYS = 14;
/** A seat is one person on up to this many devices online at once. */
export const SEAT_DEVICES = 3;
/** A device is online if it reached the server this recently. */
export const DEVICE_ONLINE_MS = 10 * 60_000;
/** Over-limit cloud data can only be downloaded for this long, then the cloud copy goes. */
export const OVERLIMIT_DAYS = 60;
export const OVERLIMIT_REMINDER_DAYS = [1, 30, 50, 59] as const;
/** A crypto plan ends this many days after its paid period unless it is paid again. */
export const PAST_DUE_GRACE_DAYS = { card: 7, crypto: 3 } as const;
/** Reminders before a crypto plan ends, in days. */
export const CRYPTO_REMINDER_DAYS = [7, 3, 1] as const;
