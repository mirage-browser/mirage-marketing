import { sitemapXml } from "../lib/seo.js";
import { siteConfig } from "../lib/site.js";

export function GET(): Response {
  return new Response(sitemapXml(siteConfig().siteUrl), {
    headers: { "Content-Type": "application/xml; charset=utf-8" },
  });
}
