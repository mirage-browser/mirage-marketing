import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import {
  buildHeaders,
  inlineScriptsIn,
  paymentPageCsp,
  securityHeaders,
  sha256,
} from "../scripts/headers.mjs";
import { vercelRoutes } from "../scripts/vercel-output.mjs";
import { loadSiteConfig } from "../src/lib/config.js";
import { checkoutPaymentUrl, startCheckout } from "../src/lib/paddle-checkout.js";

describe("payment link configuration", () => {
  it("keeps checkout disabled until a public token is configured", () => {
    expect(loadSiteConfig({}).paddle).toBeUndefined();
    expect(loadSiteConfig({ MIRAGE_PADDLE_CLIENT_TOKEN: "" }).paddle).toBeUndefined();
  });

  it("accepts a sandbox client-side token only outside a publishing build", () => {
    expect(loadSiteConfig({ MIRAGE_PADDLE_CLIENT_TOKEN: "test_placeholder" }).paddle).toEqual({
      environment: "sandbox",
      token: "test_placeholder",
    });
    expect(() =>
      loadSiteConfig({ MIRAGE_SITE_PUBLISH: "1", MIRAGE_PADDLE_CLIENT_TOKEN: "test_placeholder" }),
    ).toThrow(/live_/);
    expect(() => loadSiteConfig({ MIRAGE_PADDLE_CLIENT_TOKEN: "live_placeholder" })).toThrow(/test_/);
    expect(() => loadSiteConfig({ MIRAGE_PADDLE_CLIENT_TOKEN: "pdl_sdbx_apikey_placeholder" })).toThrow();
  });

  it("accepts a live client-side token for a publishing build", () => {
    const config = loadSiteConfig({
      MIRAGE_SITE_PUBLISH: "1",
      MIRAGE_PADDLE_CLIENT_TOKEN: "live_placeholder",
      MIRAGE_SITE_URL: "https://mirage.example",
      MIRAGE_OPERATOR_COUNTRY_EN: "Ukraine",
      MIRAGE_OPERATOR_COUNTRY_RU: "Украина",
      MIRAGE_CONTACT_EMAIL: "hello@mirage.example",
      MIRAGE_PRIVACY_EMAIL: "privacy@mirage.example",
      MIRAGE_ABUSE_EMAIL: "abuse@mirage.example",
      MIRAGE_TURNSTILE_SITE_KEY: "0x4AAAAAAA",
    });
    expect(config.paddle).toEqual({ environment: "production", token: "live_placeholder" });
  });

  it("initializes only for a single valid Paddle transaction in the payment link", () => {
    const txn = "txn_01h04vsbhqc62t8hmd4z3b578c";
    const page = "https://mirage.example/pay/";
    expect(checkoutPaymentUrl(`${page}?_ptxn=${txn}&paddle_env=production#_paction=unexpected`)?.href).toBe(
      `${page}?_ptxn=${txn}`,
    );
    expect(checkoutPaymentUrl(`${page}?_ptxn=${txn}&_ptxn=${txn}`)).toBeUndefined();
    expect(checkoutPaymentUrl(`${page}?_ptxn=invalid`)).toBeUndefined();
    expect(checkoutPaymentUrl(page)).toBeUndefined();
  });
});

it("allows only the selected Paddle environment, only on /pay/ on both hosts", () => {
  const base = securityHeaders({ scripts: [] });
  const sandboxCsp = securityHeaders({ scripts: [], paddle: "sandbox" })["Content-Security-Policy"]!;
  const liveCsp = securityHeaders({ scripts: [], paddle: "production" })["Content-Security-Policy"]!;
  expect(base["Content-Security-Policy"]).not.toContain("paddle.com");
  expect(sandboxCsp).toContain("https://sandbox-buy.paddle.com");
  expect(sandboxCsp).not.toContain("https://buy.paddle.com");
  expect(sandboxCsp).not.toContain("googletagmanager.com");
  expect(liveCsp).toContain("https://buy.paddle.com");
  expect(liveCsp).not.toContain("sandbox-");
  expect(buildHeaders({ scripts: [], paymentCsp: sandboxCsp })).toContain(
    `/pay/\n  ! Content-Security-Policy\n  Content-Security-Policy: ${sandboxCsp}`,
  );
  const routes = vercelRoutes(base, undefined, undefined, undefined, sandboxCsp);
  expect(routes).toContainEqual({
    src: "^/pay/?$",
    headers: { "Content-Security-Policy": sandboxCsp },
    continue: true,
  });
  const paymentRoute = routes.find((r) => r.src === "^/pay/?$");
  const path = new RegExp(String(paymentRoute?.src));
  expect(path.test("/pay/")).toBe(true);
  expect(path.test("/billing/")).toBe(false);
  expect(sandboxCsp).toContain("frame-src https://sandbox-buy.paddle.com https://sandbox-cdn.paddle.com;");
  expect(sandboxCsp).toContain("frame-ancestors 'none'");
});

it("keeps payment script hashes out of the site policy, including when checkout is disabled", () => {
  const dir = mkdtempSync(join(tmpdir(), "mirage-payment-csp-"));
  try {
    const siteScripts = Array.from({ length: 22 }, (_, i) => `site${i}()`);
    writeFileSync(join(dir, "index.html"), siteScripts.map((s) => `<script>${s}</script>`).join(""));
    mkdirSync(join(dir, "pay"));
    writeFileSync(join(dir, "pay", "index.html"), "<script>payment()</script>");
    const site = securityHeaders({
      scripts: inlineScriptsIn(dir),
      umamiSrc: "https://stats.mirage-browser.app/stats.js",
    })["Content-Security-Policy"]!;
    const payment = paymentPageCsp(dir);
    expect(`  Content-Security-Policy: ${site}`.length).toBeLessThanOrEqual(2000);
    expect(site).not.toContain(sha256("payment()"));
    expect(payment).toContain(sha256("payment()"));
    expect(payment).not.toContain("paddle.com");
    expect(payment).not.toContain("googletagmanager.com");
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

it("keeps the DNS check and the payment policy apart when both are configured", () => {
  const zone = "dns.example.test";
  const payment = securityHeaders({ scripts: [], paddle: "sandbox" })["Content-Security-Policy"]!;
  const site = securityHeaders({ scripts: [], dnsZone: zone });
  const routes = vercelRoutes(site, undefined, undefined, "https://cloud.example.test", payment) as {
    src: string;
    dest?: string;
    headers?: Record<string, string>;
  }[];
  expect(routes.find((r) => r.dest?.includes("/v1/check/dns/"))?.dest).toBe(
    "https://cloud.example.test/v1/check/dns/$1",
  );
  expect(routes.find((r) => r.src === "^/pay/?$")?.headers?.["Content-Security-Policy"]).toBe(payment);
  expect(payment).not.toContain(zone);
  const pages = buildHeaders({ scripts: [], dnsZone: zone, paymentCsp: payment });
  expect(pages).toContain(site["Content-Security-Policy"]);
  expect(pages).toContain(payment);
});

describe("checkout start", () => {
  const txn = "txn_01h04vsbhqc62t8hmd4z3b578c";
  const link = `https://mirage.example/pay/?_ptxn=${txn}&paddle_env=production`;

  function run(data: { paddleToken?: string; paddleEnvironment?: string }, href = link) {
    const calls: unknown[] = [];
    let load = () => {};
    const win = {
      location: { href },
      history: { state: null, replaceState: (_: unknown, __: string, url: URL) => calls.push(url.href) },
      document: {
        createElement: () => ({
          src: "",
          addEventListener: (_: string, listener: () => void) => (load = listener),
        }),
        head: { append: (script: { src: string }) => calls.push(script.src) },
      },
      Paddle: {
        Environment: { set: (environment: string) => calls.push(["set", environment]) },
        Initialize: (options: { token: string }) => calls.push(["initialize", options.token]),
      },
    };
    startCheckout(data, win as unknown as Parameters<typeof startCheckout>[1]);
    load();
    return calls;
  }

  const cleaned = `https://mirage.example/pay/?_ptxn=${txn}`;
  const sdk = "https://cdn.paddle.com/paddle/v2/paddle.js";

  it("loads nothing without a token or a transaction", () => {
    expect(run({})).toEqual([]);
    expect(run({ paddleToken: "test_placeholder" }, "https://mirage.example/pay/")).toEqual([]);
  });

  it("selects the sandbox before initializing", () => {
    expect(run({ paddleToken: "test_placeholder", paddleEnvironment: "sandbox" })).toEqual([
      cleaned,
      sdk,
      ["set", "sandbox"],
      ["initialize", "test_placeholder"],
    ]);
  });

  it("leaves the environment alone in production", () => {
    expect(run({ paddleToken: "live_placeholder", paddleEnvironment: "production" })).toEqual([
      cleaned,
      sdk,
      ["initialize", "live_placeholder"],
    ]);
  });
});
