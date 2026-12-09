import { blogRssXml } from "../../../lib/blog.js";
import { siteConfig } from "../../../lib/site.js";

export function GET(): Response {
  return new Response(blogRssXml(siteConfig().siteUrl, "ru", "changelog"), {
    headers: { "Content-Type": "application/rss+xml; charset=utf-8" },
  });
}
