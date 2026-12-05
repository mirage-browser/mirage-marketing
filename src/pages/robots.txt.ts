import { HAS_DOCS } from "../lib/docs.js";
import { robotsTxt } from "../lib/seo.js";
import { siteConfig } from "../lib/site.js";

export function GET(): Response {
  const config = siteConfig();
  return new Response(robotsTxt(config.siteUrl, config.publish, HAS_DOCS), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
