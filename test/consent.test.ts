import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const source = readFileSync(new URL("../public/consent.js", import.meta.url), "utf8");

type Button = { dataset: { consent: string }; click: () => void; focus: () => void };

/** Runs public/consent.js against a minimal page: a banner with two buttons and a settings link. */
function page(opts: { stored?: string | null; gpc?: boolean; phone?: boolean } = {}) {
  const store = new Map<string, string>(opts.stored ? [["mirage-consent", opts.stored]] : []);
  const appended: string[] = [];
  const handlers = new Map<object, () => void>();
  const button = (consent: string): Button => {
    const b = { dataset: { consent }, click: () => handlers.get(b)?.(), focus: () => undefined };
    return b;
  };
  const allow = button("granted");
  const deny = button("denied");
  const listen = (el: object) => ({
    addEventListener: (_: string, fn: (e: { preventDefault: () => void }) => void) =>
      handlers.set(el, () => fn({ preventDefault: () => undefined })),
  });
  Object.assign(allow, listen(allow));
  Object.assign(deny, listen(deny));
  const box = {
    hidden: true,
    dataset: { gtm: "GTM-TEST" },
    querySelectorAll: () => [allow, deny],
    querySelector: () => allow,
  };
  const cookies: string[] = [];
  const document = {
    getElementById: () => box,
    querySelectorAll: () => [],
    documentElement: { scrollHeight: 5000 },
    createElement: () => ({ async: false, src: "" }),
    head: { appendChild: (s: { src: string }) => appended.push(s.src) },
    get cookie() {
      return "_ga=1; theme=dark";
    },
    set cookie(v: string) {
      cookies.push(v);
    },
  };
  const scrollListeners = new Set<() => void>();
  const window = {
    dataLayer: undefined as unknown[] | undefined,
    innerHeight: 600,
    scrollY: 0,
    matchMedia: () => ({ matches: opts.phone ?? false }),
    addEventListener: (_: string, fn: () => void) => scrollListeners.add(fn),
    removeEventListener: (_: string, fn: () => void) => scrollListeners.delete(fn),
  };
  const scrollTo = (y: number) => {
    window.scrollY = y;
    for (const fn of [...scrollListeners]) fn();
  };
  const localStorage = {
    getItem: (k: string) => store.get(k) ?? null,
    setItem: (k: string, v: string) => store.set(k, v),
  };
  const location = { hostname: "mirage-browser.app", reload: () => undefined };
  const navigator = { globalPrivacyControl: opts.gpc ?? false };
  new Function("document", "window", "navigator", "localStorage", "location", source)(
    document,
    window,
    navigator,
    localStorage,
    location,
  );
  return { box, allow, deny, appended, store, window, cookies, scrollTo };
}

describe("consent.js", () => {
  it("asks first and loads nothing from Google before consent", () => {
    const p = page();
    expect(p.box.hidden).toBe(false);
    expect(p.appended).toEqual([]);
    expect(p.window.dataLayer).toBeUndefined();
  });

  it("on a phone waits for half a screen of scrolling, and loads nothing meanwhile", () => {
    const p = page({ phone: true });
    expect(p.box.hidden).toBe(true);
    p.scrollTo(200);
    expect(p.box.hidden).toBe(true);
    p.scrollTo(300);
    expect(p.box.hidden).toBe(false);
    expect(p.appended).toEqual([]);
    p.deny.click();
    p.scrollTo(900);
    expect(p.box.hidden).toBe(true);
  });

  it("loads the tag with advertising denied after Allow and remembers it", () => {
    const p = page();
    p.allow.click();
    expect(p.box.hidden).toBe(true);
    expect(p.appended).toEqual(["https://www.googletagmanager.com/gtm.js?id=GTM-TEST"]);
    expect(p.store.get("mirage-consent")).toBe("granted");
    const consent = Array.from(p.window.dataLayer?.[0] as ArrayLike<unknown>);
    expect(consent).toEqual([
      "consent",
      "default",
      {
        analytics_storage: "granted",
        ad_storage: "denied",
        ad_user_data: "denied",
        ad_personalization: "denied",
      },
    ]);
    expect(page({ stored: "granted" }).appended).toHaveLength(1);
  });

  it("No thanks loads nothing, deletes Analytics cookies and is not asked again", () => {
    const p = page();
    p.deny.click();
    expect(p.appended).toEqual([]);
    expect(p.cookies.some((c) => c.startsWith("_ga=; Max-Age=0"))).toBe(true);
    expect(p.cookies.some((c) => c.startsWith("theme="))).toBe(false);
    const again = page({ stored: "denied" });
    expect(again.box.hidden).toBe(true);
    expect(again.appended).toEqual([]);
  });

  it("treats Global Privacy Control as a refusal, even over an earlier Allow", () => {
    const p = page({ gpc: true, stored: "granted" });
    expect(p.box.hidden).toBe(true);
    expect(p.appended).toEqual([]);
  });
});
