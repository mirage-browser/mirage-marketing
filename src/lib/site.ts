// Page-level helpers shared by .astro files.
import { loadSiteConfig, type SiteConfig } from "./config.js";

let cached: SiteConfig | undefined;
export function siteConfig(): SiteConfig {
  cached ??= loadSiteConfig(process.env);
  return cached;
}
