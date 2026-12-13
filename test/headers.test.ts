import { describe, expect, it } from "vitest";
import { buildHeaders, inlineScripts, securityHeaders, sha256 } from "../scripts/headers.mjs";
import { API_PLACEHOLDER, vercelRoutes } from "../scripts/vercel-output.mjs";

describe("_headers", () => {
  it("hashes only executable inline scripts", () => {
    const html = `<script>a()</script><script type="module">b()</script>
      <script src="/x.js"></script><script type="application/ld+json">{}</script>`;
    expect(inlineScripts(html)).toEqual(["a()", "b()"]);
  });

  it("allows our files, the inline hashes, Turnstile, the Google tag and the Umami host, and nothing framed", () => {
    const headers = buildHeaders({
      scripts: ["a()", "a()"],
      umamiSrc: "https://stats.example.com/script.js",
    });
    const csp = /Content-Security-Policy: (.*)/.exec(headers)?.[1] ?? "";
    expect(csp).toContain(
      `script-src 'self' ${sha256("a()")} https://challenges.cloudflare.com https://www.googletagmanager.com https://stats.example.com`,
    );
    expect(csp.match(/sha256-/g)).toHaveLength(1);
    expect(csp).toContain(
      "connect-src 'self' https://stats.example.com https://www.googletagmanager.com https://www.google-analytics.com",
    );
    expect(csp).toContain(
      "img-src 'self' data: https://www.googletagmanager.com https://www.google-analytics.com",
    );
    expect(csp).toContain("frame-ancestors 'none'");
    expect(headers).toContain("Referrer-Policy: no-referrer");
    expect(buildHeaders({ scripts: [] })).toContain("connect-src 'self' https://www.googletagmanager.com");
    expect(buildHeaders({ scripts: [] })).not.toContain("stats.example.com");
  });

  it("refuses a policy Cloudflare would drop", () => {
    const many = Array.from({ length: 60 }, (_, i) => `s${i}()`);
    expect(() => buildHeaders({ scripts: many })).toThrow(/move inline scripts/);
  });
});

describe("Vercel output", () => {
  const routes = vercelRoutes(securityHeaders({ scripts: ["a()"] }));

  it("sends the same security headers on every path as Cloudflare does", () => {
    const first = routes[0] as { src: string; headers: Record<string, string>; continue: boolean };
    expect(first.src).toBe("/(.*)");
    expect(first.continue).toBe(true);
    expect(first.headers["Content-Security-Policy"]).toContain(sha256("a()"));
    expect(buildHeaders({ scripts: ["a()"] })).toContain(first.headers["Content-Security-Policy"]);
    expect(first.headers["X-Frame-Options"]).toBe("DENY");
  });

  it("answers the API with 'not configured' before any file is looked up", () => {
    const api = routes.findIndex((r) => "dest" in r && r.dest === API_PLACEHOLDER);
    const files = routes.findIndex((r) => "handle" in r && r.handle === "filesystem");
    expect(api).toBeGreaterThan(-1);
    expect(api).toBeLessThan(files);
    expect(routes[api]).toMatchObject({ src: "/api/(.*)", status: 503 });
  });

  it("redirects a page address without the trailing slash, and leaves files alone", () => {
    const redirect = (routes as { src?: string; headers?: Record<string, string> }[]).find(
      (r) => r.headers?.Location === "/$1/",
    ) as { src: string };
    const re = new RegExp(redirect.src);
    expect(re.test("/pricing")).toBe(true);
    expect(re.test("/ru/legal/privacy")).toBe(true);
    expect(re.test("/pricing/")).toBe(false);
    expect(re.test("/robots.txt")).toBe(false);
    expect(re.test("/")).toBe(false);
  });
});

describe("documentation pages", () => {
  it("get a policy that lets the search compile WebAssembly, and only they do", () => {
    const base = securityHeaders({ scripts: ["a()"] });
    const docsCsp = securityHeaders({ scripts: ["a()"], wasm: true })["Content-Security-Policy"]!;
    expect(base["Content-Security-Policy"]).not.toContain("wasm-unsafe-eval");
    expect(docsCsp).toContain("'wasm-unsafe-eval'");
    const routes = vercelRoutes(base, docsCsp) as { src: string; headers?: Record<string, string> }[];
    const docs = routes[1]!;
    expect(docs.headers).toEqual({ "Content-Security-Policy": docsCsp });
    const re = new RegExp(docs.src);
    expect(re.test("/docs/")).toBe(true);
    expect(re.test("/docs/ru/install/")).toBe(true);
    expect(re.test("/docsearch/")).toBe(false);
    expect(re.test("/pricing/")).toBe(false);
  });
});

describe("waitlist and roadmap API from a separate deployment", () => {
  it("sends only those paths there and keeps the address function and the placeholder", () => {
    const routes = vercelRoutes({}, undefined, "https://api.example.test") as {
      src: string;
      dest?: string;
    }[];
    const api = routes.find((r) => r.dest?.startsWith("https://api.example.test"));
    expect(api?.dest).toBe("https://api.example.test/api/$1");
    const re = new RegExp(api!.src);
    expect(re.test("/api/waitlist")).toBe(true);
    expect(re.test("/api/waitlist/confirm")).toBe(true);
    expect(re.test("/api/roadmap/votes")).toBe(true);
    expect(re.test("/api/ip")).toBe(false);
    expect(re.test("/api/waitlists")).toBe(false);
    expect(routes.indexOf(api!)).toBeLessThan(routes.findIndex((r) => r.dest === API_PLACEHOLDER));
  });
});

describe("DNS leak check", () => {
  it("allows lookups under the probe zone only when it is set", () => {
    const csp = (zone?: string) =>
      securityHeaders({ scripts: [], dnsZone: zone })["Content-Security-Policy"]!;
    expect(csp("leak.example.test")).toContain("connect-src 'self' https://*.leak.example.test ");
    expect(csp()).not.toContain("leak");
  });

  it("reads the resolvers from the Cloud API under the site's own address", () => {
    const routes = vercelRoutes({}, undefined, undefined, "https://cloud.example.test") as {
      src: string;
      dest?: string;
    }[];
    const dns = routes.find((r) => r.dest?.startsWith("https://cloud.example.test"));
    expect(dns?.dest).toBe("https://cloud.example.test/v1/check/dns/$1");
    const re = new RegExp(dns!.src);
    expect(re.test("/api/check/dns/abcdefghijklmnopqrstuvwx")).toBe(true);
    expect(re.test("/api/check/dns/../../v1/me")).toBe(false);
    expect(routes.indexOf(dns!)).toBeLessThan(routes.findIndex((r) => r.dest === API_PLACEHOLDER));
    expect(vercelRoutes({}).some((r) => (r as { dest?: string }).dest?.includes("/v1/check/dns/"))).toBe(
      false,
    );
  });
});

describe("legal texts in English only", () => {
  it("moves the old Russian addresses to the English pages before the filesystem", () => {
    const routes = vercelRoutes({}) as {
      src?: string;
      status?: number;
      headers?: Record<string, string>;
      handle?: string;
    }[];
    const legal = routes.find((r) => r.headers?.Location === "/legal/$1/");
    expect(legal?.status).toBe(308);
    const re = new RegExp(legal!.src!);
    expect("/ru/legal/terms/".replace(re, "/legal/$1/")).toBe("/legal/terms/");
    expect(re.test("/ru/legal/privacy")).toBe(true);
    expect(re.test("/ru/pricing/")).toBe(false);
    expect(routes.indexOf(legal!)).toBeLessThan(routes.findIndex((r) => r.handle === "filesystem"));
  });
});
