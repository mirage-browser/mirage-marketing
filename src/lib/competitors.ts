// Competitor prices the site shows. One place, each with its source and the day it
// was checked: comparative claims must be verifiable. A publish
// build refuses prices older than PRICE_MAX_AGE_DAYS, so the monthly check in
// docs/marketing/seo/calendar.md cannot be skipped silently; tests do not depend on today's date.
import type { Locale } from "./locales.js";

export interface CompetitorPrice {
  product: string;
  /** The competitor's own public pricing page. */
  source: string;
  /** YYYY-MM-DD, the day the price was read from the source. */
  checkedOn: string;
  /** The landing example: 100 cloud profiles for a team of three, per month. */
  teamOf3With100Profiles: Record<Locale, string>;
}

export const PRICE_MAX_AGE_DAYS = 35;

export const COMPETITOR_PRICES: readonly CompetitorPrice[] = [
  {
    product: "Dolphin Anty",
    source: "https://docs.dolphin-anty.com/en/personal-cabinet/plans-in-dolphin-anty",
    checkedOn: "2026-12-04",
    teamOf3With100Profiles: {
      en: "~$89 + extra seats",
      ru: "~$89 + доплата за места",
      uk: "~$89 + доплата за місця",
      pt: "~US$ 89 + lugares extras",
      es: "~89 $ + puestos extra",
    },
  },
  {
    product: "GoLogin",
    source: "https://gologin.com/pricing/",
    checkedOn: "2026-12-04",
    teamOf3With100Profiles: {
      en: "~$39, teams only on Business",
      ru: "~$39, команда только на Business",
      uk: "~$39, команда лише на Business",
      pt: "~US$ 39, equipes só no Business",
      es: "~39 $, equipos solo en Business",
    },
  },
  {
    product: "AdsPower",
    source: "https://www.adspower.com/pricing",
    checkedOn: "2026-12-04",
    teamOf3With100Profiles: {
      en: "~$36 + seats",
      ru: "~$36 + места",
      uk: "~$36 + місця",
      pt: "~US$ 36 + lugares",
      es: "~36 $ + puestos",
    },
  },
  {
    product: "MoreLogin",
    source: "https://www.morelogin.com/pricing/",
    checkedOn: "2026-12-04",
    teamOf3With100Profiles: {
      en: "~$35 + $5 per seat",
      ru: "~$35 + $5 за место",
      uk: "~$35 + $5 за місце",
      pt: "~US$ 35 + US$ 5 por lugar",
      es: "~35 $ + 5 $ por puesto",
    },
  },
];

const DAY_MS = 24 * 60 * 60 * 1000;

/** Prices whose check is older than the limit on `now`, as messages for the build log. */
export function stalePrices(now: Date, prices: readonly CompetitorPrice[] = COMPETITOR_PRICES): string[] {
  return prices
    .filter((p) => (now.getTime() - Date.parse(`${p.checkedOn}T00:00:00Z`)) / DAY_MS > PRICE_MAX_AGE_DAYS)
    .map(
      (p) =>
        `${p.product}: price checked on ${p.checkedOn}, more than ${PRICE_MAX_AGE_DAYS} days ago. ` +
        `Check ${p.source} and update src/lib/competitors.ts.`,
    );
}

/** Throws in a publish build when a price is stale; previews and tests build regardless of the date. */
export function assertFreshPrices(publish: boolean, now: Date = new Date()): void {
  if (!publish) return;
  const stale = stalePrices(now);
  if (stale.length > 0) throw new Error(`Stale competitor prices:\n${stale.join("\n")}`);
}
