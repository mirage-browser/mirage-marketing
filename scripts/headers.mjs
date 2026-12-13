// Writes dist/_headers for Cloudflare Pages: a Content-Security-Policy that allows our own
// files, the hashes of the inline scripts actually in the built pages (theme switch, Starlight), Turnstile,
// the Google tag and the configured Umami host, plus frame, referrer and sniffing protection.
import { createHash } from "node:crypto";
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const TURNSTILE = "https://challenges.cloudflare.com";
/** The GTM container loader, plus the endpoints Google Analytics and Ads tags call. */
const GOOGLE_TAG = "https://www.googletagmanager.com";
const GOOGLE_ENDPOINTS = [
  GOOGLE_TAG,
  "https://www.google-analytics.com",
  "https://region1.google-analytics.com",
  "https://www.googleadservices.com",
  "https://googleads.g.doubleclick.net",
  "https://www.google.com",
];
/** Cloudflare Pages ignores header values longer than this. */
export const MAX_HEADER_VALUE = 2000;

/** Bodies of executable inline scripts (no src, JavaScript or module type) in an HTML page. */
export function inlineScripts(html) {
  const out = [];
  for (const m of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)) {
    const attrs = m[1] ?? "";
    if (/\bsrc\s*=/i.test(attrs)) continue;
    const type = /\btype\s*=\s*["']?([^"'\s>]+)/i.exec(attrs)?.[1]?.toLowerCase();
    if (type && type !== "module" && type !== "text/javascript" && type !== "application/javascript")
      continue;
    out.push(m[2] ?? "");
  }
  return out;
}

export const sha256 = (text) => `'sha256-${createHash("sha256").update(text, "utf8").digest("base64")}'`;

/**
 * Security headers for a set of inline script bodies and an optional Umami script URL, as name → value.
 * `dnsZone`: the browser check looks up names under it to see which DNS resolver answers.
 */
export function securityHeaders({ scripts, umamiSrc, wasm = false, dnsZone }) {
  const umami = umamiSrc ? new URL(umamiSrc).origin : undefined;
  const hashes = [...new Set(scripts.map(sha256))].sort();
  const csp = [
    "default-src 'self'",
    // `wasm`: the documentation search (Pagefind) compiles a WebAssembly module.
    `script-src 'self' ${[...(wasm ? ["'wasm-unsafe-eval'"] : []), ...hashes, TURNSTILE, GOOGLE_TAG, ...(umami ? [umami] : [])].join(" ")}`,
    // Astro and Starlight put styles in attributes and <style> blocks.
    "style-src 'self' 'unsafe-inline'",
    `img-src 'self' data: ${GOOGLE_ENDPOINTS.join(" ")}`,
    "font-src 'self' data:",
    `connect-src 'self'${umami ? ` ${umami}` : ""}${dnsZone ? ` https://*.${dnsZone}` : ""} ${GOOGLE_ENDPOINTS.join(" ")}`,
    `frame-src ${TURNSTILE}`,
    "frame-ancestors 'none'",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
  ].join("; ");
  if (csp.length > MAX_HEADER_VALUE) {
    throw new Error(
      `Content-Security-Policy is ${csp.length} characters (limit ${MAX_HEADER_VALUE}): move inline scripts to files`,
    );
  }
  return {
    "Content-Security-Policy": csp,
    "Referrer-Policy": "no-referrer",
    "X-Content-Type-Options": "nosniff",
    "X-Frame-Options": "DENY",
    "Strict-Transport-Security": "max-age=63072000; includeSubDomains",
    "Permissions-Policy": "camera=(), microphone=(), geolocation=(), interest-cohort=()",
  };
}

/** The _headers file (Cloudflare Pages) for a set of inline script bodies and an optional Umami script URL. */
export function buildHeaders(opts) {
  const lines = Object.entries(securityHeaders(opts)).map(([name, value]) => `  ${name}: ${value}`);
  return ["/*", ...lines, ""].join("\n");
}

/** Bodies of every executable inline script in the HTML pages under a folder. */
export function inlineScriptsIn(dir) {
  return htmlFiles(dir).flatMap((f) => inlineScripts(readFileSync(f, "utf8")));
}

function htmlFiles(dir) {
  return readdirSync(dir, { withFileTypes: true, recursive: true })
    .filter((e) => e.isFile() && e.name.endsWith(".html"))
    .map((e) => join(e.parentPath ?? e.path, e.name));
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const dist = fileURLToPath(new URL("../dist/", import.meta.url));
  const scripts = inlineScriptsIn(dist);
  const headers = buildHeaders({
    scripts,
    umamiSrc: process.env.MIRAGE_UMAMI_SRC,
    dnsZone: process.env.MIRAGE_DNS_CHECK_ZONE,
  });
  writeFileSync(join(dist, "_headers"), headers);
  console.warn(`_headers written (${new Set(scripts.map(sha256)).size} inline script hashes)`);
}
