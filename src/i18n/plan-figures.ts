// Plan figures the copy quotes. Copy never writes a limit itself (CLAUDE.md): it takes the number from
// src/lib/billing.ts here, so a new Free limit or a new add-on size changes every sentence that names it.
import { ADDONS, PLAN_LIMITS } from "../lib/billing.js";

const GB = 1024 ** 3;

function limit(value: number | null | undefined, name: string): number {
  if (value === null || value === undefined) throw new Error(`copy quotes ${name}, which has no number`);
  return value;
}

const capacity = ADDONS.cloud_profiles_50.adds;

/** Profiles on Free, local and cloud together. */
export const FREE_PROFILES = limit(PLAN_LIMITS.free.profiles, "free.profiles");
/** Of them, profiles Free keeps in the cloud. */
export const FREE_CLOUD_PROFILES = limit(PLAN_LIMITS.free.cloudProfiles, "free.cloudProfiles");
/** Cloud profiles one capacity add-on brings. */
export const PACK_PROFILES = limit(capacity.cloudProfiles, "cloud_profiles_50.cloudProfiles");
/** Gigabytes of storage one capacity add-on brings. */
export const PACK_GB = limit(capacity.storageBytes, "cloud_profiles_50.storageBytes") / GB;

type Forms = Partial<Record<Intl.LDMLPluralRule, string>> & { other: string };

const rules = new Map<string, Intl.PluralRules>();

/**
 * `n` with the form of the words after it that the language's plural rules ask for: English, Spanish and
 * Portuguese use `one` and `other`; Russian and Ukrainian `one`, `few` and `many`.
 */
export function count(locale: "en" | "ru" | "uk" | "pt" | "es", n: number, forms: Forms): string {
  let rule = rules.get(locale);
  if (!rule) rules.set(locale, (rule = new Intl.PluralRules(locale)));
  return `${n} ${forms[rule.select(n)] ?? forms.other}`;
}
