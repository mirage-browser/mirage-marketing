import { describe, expect, it } from "vitest";
import { buildHeaders, inlineScripts, securityHeaders, sha256 } from "../scripts/headers.mjs";
import { API_PLACEHOLDER, docsOrigin, vercelRoutes } from "../scripts/vercel-output.mjs";

describe("_headers", () => {
  it("hashes only executable inline scripts", () => {
    const html = `<script>a()</script><script type="module">b()</script>
      <script src="/x.js"></script><script type="application/ld+json">{}</script>`;
    expect(inlineScripts(html)).toEqual(["a()", "b()"]);
  });

  it("allows our files, the inline hashes, Turnstile and the Umami host, and nothing framed", () => {
    const headers = buildHeaders({
      scripts: ["a()", "a()"],
      umamiSrc: "https://stats.example.com/script.js",
    });
    const csp = /Content-Security-Policy: (.*)/.exec(headers)?.[1] ?? "";
    expect(csp).toContain(
      `script-src 'self' ${sha256("a()")} https://challenges.cloudflare.com https://stats.example.com`,
    );
    expect(csp.match(/sha256-/g)).toHaveLength(1);
    expect(csp).toContain("connect-src 'self' https://stats.example.com");
    expect(csp).toContain("frame-ancestors 'none'");
    expect(headers).toContain("Referrer-Policy: no-referrer");
    expect(buildHeaders({ scripts: [] })).toContain("connect-src 'self';");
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
    const redirect = routes.find((r) => "status" in r && r.status === 308) as { src: string };
    const re = new RegExp(redirect.src);
    expect(re.test("/pricing")).toBe(true);
    expect(re.test("/ru/legal/privacy")).toBe(true);
    expect(re.test("/pricing/")).toBe(false);
    expect(re.test("/robots.txt")).toBe(false);
    expect(re.test("/")).toBe(false);
  });
});

describe("documentation from a separate deployment", () => {
  const routes = vercelRoutes({ "X-Frame-Options": "DENY" }, "https://docs.example.test") as {
    src: string;
    dest?: string;
  }[];

  it("serves /docs/ from that deployment and leaves its headers alone", () => {
    const [first, docs] = routes;
    expect(new RegExp(first!.src).test("/pricing/")).toBe(true);
    expect(new RegExp(first!.src).test("/docs/ru/start/")).toBe(false);
    expect(new RegExp(first!.src).test("/docsearch/")).toBe(true);
    expect(docs!.dest).toBe("https://docs.example.test/docs$1");
    expect(new RegExp(docs!.src).test("/docs")).toBe(true);
    expect(new RegExp(docs!.src).test("/docs/_astro/a.js")).toBe(true);
  });

  it("accepts only an https origin without a path", () => {
    expect(docsOrigin(undefined)).toBeUndefined();
    expect(docsOrigin("")).toBeUndefined();
    expect(docsOrigin("https://docs.example.test/")).toBe("https://docs.example.test");
    expect(() => docsOrigin("http://docs.example.test")).toThrow(/https origin/);
    expect(() => docsOrigin("https://docs.example.test/docs/")).toThrow(/https origin/);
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
