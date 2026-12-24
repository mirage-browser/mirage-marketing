// The main button of the site: the waitlist, or the download page once a beta or stable build has installers.
import { STRINGS } from "../i18n/strings.js";
import type { Locale } from "./locales.js";
import { siteReleases } from "./release.js";
import { pageHref } from "./seo.js";

export interface MainAction {
  href: string;
  label: string;
  /** The button leads to the installers, so a page's own "join the waitlist" wording does not fit it. */
  download: boolean;
}

export async function mainAction(locale: Locale): Promise<MainAction> {
  const { nav } = STRINGS[locale];
  return (await siteReleases()).length > 0
    ? { href: pageHref(locale, "/download/"), label: nav.downloadFree, download: true }
    : { href: `${pageHref(locale, "/")}#waitlist`, label: nav.join, download: false };
}
