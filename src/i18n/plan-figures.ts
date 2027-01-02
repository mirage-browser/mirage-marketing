// Plan figures the copy quotes. Copy never writes a limit itself (CLAUDE.md): it takes the number from
// src/lib/billing.ts here, so a new Free limit or a new add-on size changes every sentence that names it.
import { ADDONS, PLAN_LIMITS, TRIAL_DAYS, type PlanId } from "../lib/billing.js";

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
/** Gigabytes of cloud storage during the Team trial: the server gives the Pro amount, not the Team one. */
export const TRIAL_GB = limit(PLAN_LIMITS.pro.storageBytes, "pro.storageBytes") / GB;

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

type Locale = Parameters<typeof count>[0];

const PROFILES: Record<Locale, Forms> = {
  en: { one: "profile", other: "profiles" },
  ru: { one: "профиль", few: "профиля", many: "профилей", other: "профиля" },
  uk: { one: "профіль", few: "профілі", many: "профілів", other: "профілю" },
  pt: { one: "perfil", other: "perfis" },
  es: { one: "perfil", other: "perfiles" },
};

const BROWSERS: Record<Locale, Forms> = {
  en: { one: "browser", other: "browsers" },
  ru: { one: "браузер", few: "браузера", many: "браузеров", other: "браузера" },
  uk: { one: "браузер", few: "браузери", many: "браузерів", other: "браузера" },
  pt: { one: "navegador", other: "navegadores" },
  es: { one: "navegador", other: "navegadores" },
};

const SEATS: Record<Locale, Forms> = {
  en: { one: "seat", other: "seats" },
  ru: { one: "место", few: "места", many: "мест", other: "места" },
  uk: { one: "місце", few: "місця", many: "місць", other: "місця" },
  pt: { one: "assento", other: "assentos" },
  es: { one: "puesto", other: "puestos" },
};

const DAYS: Record<Locale, Forms> = {
  en: { one: "day", other: "days" },
  ru: { one: "день", few: "дня", many: "дней", other: "дня" },
  uk: { one: "день", few: "дні", many: "днів", other: "дня" },
  pt: { one: "dia", other: "dias" },
  es: { one: "día", other: "días" },
};

/** The length of the Team trial with the word for days the language needs: "14 days", "14 дней". */
export const trialDays = (locale: Locale): string => count(locale, TRIAL_DAYS, DAYS[locale]);

const NOUNS = { profiles: PROFILES, cloudProfiles: PROFILES, apiBrowsers: BROWSERS, members: SEATS } as const;

function figure(name: string): { n: number; forms: Record<Locale, Forms> } | undefined {
  const [plan = "", field = ""] = name.split(".");
  if (!(plan in PLAN_LIMITS) || !(field in NOUNS)) return undefined;
  const key = field as keyof typeof NOUNS;
  return { n: limit(PLAN_LIMITS[plan as PlanId][key], name), forms: NOUNS[key] };
}

/**
 * Fills plan figures in Markdown content: `{free.profiles}` is the number with its noun in the page's
 * language ("10 profiles", "10 профилей"), `{free.profiles#}` the bare number ("5 of them in the cloud").
 * Any plan of billing.ts works with profiles, cloudProfiles, apiBrowsers and members (seats). An unknown name, or a limit
 * the plan does not cap, fails the build rather than reach a page.
 */
export function fillPlanFigures(text: string, locale: Locale, file: string): string {
  return text.replace(/\{((?:free|pro|team|agency)\.\w+)(#?)\}/g, (_, name: string, bare: string) => {
    const found = figure(name);
    if (!found) throw new Error(`${file}: no plan figure {${name}}`);
    return bare ? String(found.n) : count(locale, found.n, found.forms[locale]);
  });
}
