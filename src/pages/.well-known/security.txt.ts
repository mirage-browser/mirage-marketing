// RFC 9116 contact for vulnerability reports. Expires a year after the build, so a site that is
// never rebuilt stops claiming a contact nobody reads.
import { siteConfig } from "../../lib/site.js";

export function GET(): Response {
  const config = siteConfig();
  const expires = new Date(Date.now() + 365 * 24 * 3600 * 1000).toISOString().replace(/\.\d+Z$/, "Z");
  const body = [
    `Contact: mailto:${config.legal.en.contact_email}`,
    `Expires: ${expires}`,
    "Preferred-Languages: en, ru",
    `Canonical: ${new URL("/.well-known/security.txt", config.siteUrl).href}`,
    `Policy: ${new URL("/security/", config.siteUrl).href}`,
    "",
  ].join("\n");
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
