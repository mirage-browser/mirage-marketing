// Packs the built site for Vercel in the Build Output API v3 layout: dist/ becomes the static
// files, and the security headers that scripts/headers.mjs writes for Cloudflare Pages go into the routes.
// The Content-Security-Policy needs the hashes of the inline scripts in the built pages, so it cannot live
// in a hand-written vercel.json. Run after `pnpm build`:
//   pnpm vercel:output
import { copyFileSync, cpSync, existsSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { inlineScriptsIn, securityHeaders } from "./headers.mjs";

/**
 * The waitlist and roadmap API runs on Cloudflare Pages Functions with D1 and is not ported to Vercel yet.
 * Until it is, /api/* answers "not configured": the forms then say that sign-up opens soon instead of
 * failing with a network error, and the roadmap stays a plain list.
 */
export const API_PLACEHOLDER = "/api-unavailable.json";

/** Where the function from scripts/vercel-ip-function.mjs is mounted. */
export const IP_FUNCTION = "/api/ip";

/** Routes of the Vercel config for a set of security headers. */
export function vercelRoutes(headers) {
  return [
    { src: "/(.*)", headers, continue: true },
    // Fingerprinted assets never change under the same name.
    {
      src: "/(_astro|docs/_astro)/(.*)",
      headers: { "Cache-Control": "public, max-age=31536000, immutable" },
      continue: true,
    },
    // The browser check asks for the visitor's own address; an Edge Function answers.
    { src: "^/api/ip/?$", dest: IP_FUNCTION },
    { src: "/api/(.*)", dest: API_PLACEHOLDER, status: 503 },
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
  const headers = securityHeaders({ scripts: inlineScriptsIn(dist), umamiSrc: process.env.MIRAGE_UMAMI_SRC });
  writeFileSync(
    join(out, "config.json"),
    JSON.stringify({ version: 3, routes: vercelRoutes(headers) }, null, 2),
  );
  console.warn(`Vercel output written to ${out}`);
}
