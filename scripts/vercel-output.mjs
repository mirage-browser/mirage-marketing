// Packs the built site for Vercel in the Build Output API v3 layout: dist/ becomes the static
// files, and the security headers that scripts/headers.mjs writes for Cloudflare Pages go into the routes.
// The Content-Security-Policy needs the hashes of the inline scripts in the built pages, so it cannot live
// in a hand-written vercel.json. Run after `pnpm build`:
//   pnpm vercel:output
import { copyFileSync, cpSync, existsSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { inlineScriptsIn, paymentPageCsp, securityHeaders } from "./headers.mjs";

/**
 * The waitlist and roadmap API runs on Cloudflare Pages Functions with D1 and is not ported to Vercel yet.
 * Until it is, /api/* answers "not configured": the forms then say that sign-up opens soon instead of
 * failing with a network error, and the roadmap stays a plain list.
 */
export const API_PLACEHOLDER = "/api-unavailable.json";

/** Where the function from scripts/vercel-ip-function.mjs is mounted. */
export const IP_FUNCTION = "/api/ip";

/** `https://host` from a variable such as MIRAGE_API_ORIGIN, or undefined when it is unset. */
export function httpsOrigin(value, name = "MIRAGE_API_ORIGIN") {
  if (!value) return undefined;
  const url = new URL(value);
  if (url.protocol !== "https:" || url.pathname !== "/" || url.search || url.hash)
    throw new Error(`${name} must be an https origin without a path, got ${value}`);
  return url.origin;
}

/**
 * Routes of the Vercel config for a set of security headers. `docsCsp` is the Content-Security-Policy of
 * the pages under /docs/: their search compiles WebAssembly, which the rest of the site does not allow. With `api`, the waitlist and roadmap API is served
 * from that deployment (the Cloudflare functions in functions/) under the site's own address. With `dnsApi`
 * (the Cloud API), the browser check reads the resolvers its DNS probe reached under the site's address too.
 */
export function vercelRoutes(headers, docsCsp, api, dnsApi, paymentCsp) {
  return [
    { src: "/(.*)", headers, continue: true },
    ...(docsCsp
      ? [{ src: "^/docs(?:/.*)?$", headers: { "Content-Security-Policy": docsCsp }, continue: true }]
      : []),
    ...(paymentCsp
      ? [{ src: "^/pay/?$", headers: { "Content-Security-Policy": paymentCsp }, continue: true }]
      : []),
    // Fingerprinted assets never change under the same name.
    {
      src: "/(_astro|docs/_astro)/(.*)",
      headers: { "Cache-Control": "public, max-age=31536000, immutable" },
      continue: true,
    },
    // The browser check asks for the visitor's own address; an Edge Function answers.
    { src: "^/api/ip/?$", dest: IP_FUNCTION },
    ...(api ? [{ src: "^/api/((?:waitlist|roadmap)(?:/.*)?)$", dest: `${api}/api/$1` }] : []),
    ...(dnsApi ? [{ src: "^/api/check/dns/([a-z0-9]{24})$", dest: `${dnsApi}/v1/check/dns/$1` }] : []),
    { src: "/api/(.*)", dest: API_PLACEHOLDER, status: 503 },
    // The legal texts are English only; old Russian addresses go to them.
    { src: "^/ru/legal/([^/]+)/?$", headers: { Location: "/legal/$1/" }, status: 308 },
    // One address per page: /pricing goes to /pricing/, as canonical and the sitemap say.
    { src: "^/((?:[^/]+/)*[^/.]+)$", headers: { Location: "/$1/" }, status: 308 },
    { handle: "filesystem" },
    { src: "/(.*)", dest: "/404.html", status: 404 },
  ];
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const dist = fileURLToPath(new URL("../dist/", import.meta.url));
  const out = fileURLToPath(new URL("../.vercel/output/", import.meta.url));
  if (!existsSync(dist)) {
    console.error("dist is missing: run `pnpm build` first.");
    process.exit(1);
  }
  rmSync(out, { recursive: true, force: true });
  mkdirSync(out, { recursive: true });
  cpSync(dist, join(out, "static"), { recursive: true });
  // Cloudflare's header file means nothing to Vercel and must not be served as a page.
  rmSync(join(out, "static", "_headers"), { force: true });
  writeFileSync(join(out, "static", API_PLACEHOLDER), JSON.stringify({ ok: false, error: "not_configured" }));
  const fn = join(out, "functions", `${IP_FUNCTION.slice(1)}.func`);
  mkdirSync(fn, { recursive: true });
  copyFileSync(fileURLToPath(new URL("./vercel-ip-function.mjs", import.meta.url)), join(fn, "index.js"));
  writeFileSync(join(fn, ".vc-config.json"), JSON.stringify({ runtime: "edge", entrypoint: "index.js" }));
  const csp = {
    scripts: inlineScriptsIn(dist),
    umamiSrc: process.env.MIRAGE_UMAMI_SRC,
    dnsZone: process.env.MIRAGE_DNS_CHECK_ZONE,
  };
  const headers = securityHeaders(csp);
  const docsCsp = existsSync(join(dist, "docs"))
    ? securityHeaders({ ...csp, wasm: true })["Content-Security-Policy"]
    : undefined;
  writeFileSync(
    join(out, "config.json"),
    JSON.stringify(
      {
        version: 3,
        routes: vercelRoutes(
          headers,
          docsCsp,
          httpsOrigin(process.env.MIRAGE_API_ORIGIN, "MIRAGE_API_ORIGIN"),
          httpsOrigin(process.env.MIRAGE_DNS_CHECK_API, "MIRAGE_DNS_CHECK_API"),
          paymentPageCsp(dist),
        ),
      },
      null,
      2,
    ),
  );
  console.warn(`Vercel output written to ${out}`);
}
