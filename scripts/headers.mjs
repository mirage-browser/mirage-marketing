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
const PAYMENT_PAGE = "pay/index.html";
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
 * `paddle`: the policy of the payment page, which loads no analytics.
 */
export function securityHeaders({ scripts, umamiSrc, wasm = false, dnsZone, paddle }) {
  const umami = umamiSrc && !paddle ? new URL(umamiSrc).origin : undefined;
  const hashes = [...new Set(scripts.map(sha256))].sort();
  const paddleEnabled = paddle === "sandbox" || paddle === "production";
  const google = paddle ? [] : GOOGLE_ENDPOINTS;
  const prefix = paddle === "sandbox" ? "sandbox-" : "";
  const paddleCdn = `https://${prefix}cdn.paddle.com`;
  const paddleBuy = `https://${prefix}buy.paddle.com`;
  const externalScripts = paddleEnabled ? ["https://cdn.paddle.com"] : paddle ? [] : [TURNSTILE, GOOGLE_TAG];
  const externalStyles = paddleEnabled ? ` ${paddleCdn}` : "";
  const externalImages = paddleEnabled ? [paddleCdn] : google;
  const externalConnections = paddleEnabled
    ? [`https://${prefix}api.paddle.com`, `https://${prefix}create-checkout.paddle.com`, paddleBuy, paddleCdn]
    : google;
  const frames = paddleEnabled ? `${paddleBuy} ${paddleCdn}` : paddle ? "'none'" : TURNSTILE;
  const csp = [
    "default-src 'self'",
    // `wasm`: the documentation search (Pagefind) compiles a WebAssembly module.
    `script-src 'self' ${[...(wasm ? ["'wasm-unsafe-eval'"] : []), ...hashes, ...externalScripts, ...(umami ? [umami] : [])].join(" ")}`,
    // Astro and Starlight put styles in attributes and <style> blocks.
    `style-src 'self' 'unsafe-inline'${externalStyles}`,
    `img-src 'self' data: ${externalImages.join(" ")}`,
    "font-src 'self' data:",
    `connect-src 'self'${umami ? ` ${umami}` : ""}${dnsZone ? ` https://*.${dnsZone}` : ""} ${externalConnections.join(" ")}`,
    `frame-src ${frames}`,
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
export function buildHeaders({ paymentCsp, ...opts }) {
  const lines = Object.entries(securityHeaders(opts)).map(([name, value]) => `  ${name}: ${value}`);
  // Pages combines overlapping rules unless the more specific rule removes the inherited header.
  const payment = paymentCsp
    ? ["", "/pay/", "  ! Content-Security-Policy", `  Content-Security-Policy: ${paymentCsp}`]
    : [];
  return ["/*", ...lines, ...payment, ""].join("\n");
}

/** The payment page needs only its own hashes and the Paddle environment baked into the page. */
export function paymentPageCsp(dist) {
  const html = readFileSync(join(dist, PAYMENT_PAGE), "utf8");
  const paddle = /data-paddle-environment="(sandbox|production)"/.exec(html)?.[1] ?? "disabled";
  return securityHeaders({ scripts: inlineScripts(html), paddle })["Content-Security-Policy"];
}

/** Bodies of executable inline scripts for the site policy. The payment page uses its own hashes. */
export function inlineScriptsIn(dir) {
  const payment = join(dir, PAYMENT_PAGE);
  return htmlFiles(dir)
    .filter((f) => f !== payment)
    .flatMap((f) => inlineScripts(readFileSync(f, "utf8")));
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
    paymentCsp: paymentPageCsp(dist),
    dnsZone: process.env.MIRAGE_DNS_CHECK_ZONE,
  });
  writeFileSync(join(dist, "_headers"), headers);
  console.warn(`_headers written (${new Set(scripts.map(sha256)).size} inline script hashes)`);
}
