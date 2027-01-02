import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { beforeEach, describe, expect, it } from "vitest";
import {
  confirm,
  DAY,
  PUBLIC_COUNT_MIN,
  publicCount,
  RESEND_INTERVAL,
  signUp,
  unsubscribe,
  type WaitlistDeps,
} from "../src/lib/waitlist/core.js";
import { loadSiteConfig } from "../src/lib/config.js";
import { HEADLINES } from "../src/i18n/headlines.js";
import { HEADLINE_VARIANTS } from "../src/lib/waitlist/types.js";
import { D1WaitlistStore } from "../src/lib/waitlist/d1-store.js";
import { MemoryWaitlistStore } from "../src/lib/waitlist/memory-store.js";
import type { WaitlistStore } from "../src/lib/waitlist/types.js";
import { FakeMailer, sqliteD1 } from "./helpers.js";

const stores: [string, () => WaitlistStore][] = [
  ["memory", () => new MemoryWaitlistStore()],
  ["d1 (sqlite)", () => new D1WaitlistStore(sqliteD1())],
];

describe.each(stores)("waitlist on %s store", (_name, makeStore) => {
  let now: number;
  let mailer: FakeMailer;
  let deps: WaitlistDeps;
  let human: boolean;

  beforeEach(() => {
    now = Date.UTC(2026, 11, 3);
    mailer = new FakeMailer();
    human = true;
    deps = {
      store: makeStore(),
      mailer,
      checkHuman: () => Promise.resolve(human),
      origin: "https://example.test",
      now: () => now,
    };
  });

  it("normalises the address and sends a localised confirmation", async () => {
    await expect(
      signUp(
        { email: "  Alice@Example.COM ", locale: "ru", useCase: "agency", platform: "macos" },
        undefined,
        deps,
      ),
    ).resolves.toEqual({
      ok: true,
    });
    expect(mailer.sent).toHaveLength(1);
    const mail = mailer.sent[0]!;
    expect(mail.to).toBe("alice@example.com");
    expect(mail.confirmUrl).toMatch(/^https:\/\/example\.test\/ru\/waitlist\/confirm\/#token=[\w-]{43}$/);
    expect(mail.oneClickUnsubscribeUrl).toMatch(
      /^https:\/\/example\.test\/api\/waitlist\/unsubscribe\?token=/,
    );
    const stored = await deps.store.findByEmail("alice@example.com");
    expect(stored?.useCase).toBe("agency");
    expect(stored?.platform).toBe("macos");
    // Only the hash is stored.
    expect(stored?.confirmTokenHash).toMatch(/^[0-9a-f]{64}$/);
    expect(stored?.confirmTokenHash).not.toContain(mailer.token("confirmUrl"));
  });

  it("takes every site language and links to that language's pages", async () => {
    for (const [i, locale] of (["uk", "pt", "es"] as const).entries()) {
      await expect(signUp({ email: `${locale}@b.co`, locale }, undefined, deps)).resolves.toEqual({
        ok: true,
      });
      expect(mailer.sent[i]?.confirmUrl).toMatch(
        new RegExp(`^https://example\\.test/${locale}/waitlist/confirm/#token=`),
      );
      await expect(deps.store.findByEmail(`${locale}@b.co`)).resolves.toMatchObject({ locale });
    }
  });

  it("shows the public count only from its threshold, rounded down to tens", async () => {
    await expect(publicCount(deps.store)).resolves.toBeNull();
    for (let i = 0; i < PUBLIC_COUNT_MIN + 7; i += 1) {
      await signUp({ email: `p${i}@b.co`, locale: "en" }, undefined, deps);
      if (i === 0) await expect(publicCount(deps.store)).resolves.toBeNull();
      await confirm(mailer.token("confirmUrl"), deps);
    }
    await signUp({ email: "pending@b.co", locale: "en" }, undefined, deps);
    await expect(publicCount(deps.store)).resolves.toBe(PUBLIC_COUNT_MIN);
  });

  it("confirms once, then reports already confirmed", async () => {
    await signUp({ email: "a@b.co", locale: "en" }, undefined, deps);
    const token = mailer.token("confirmUrl");
    await expect(confirm(token, deps)).resolves.toBe("confirmed");
    await expect(confirm(token, deps)).resolves.toBe("already");
    expect((await deps.store.findByEmail("a@b.co"))?.confirmedAt).toBe(now);
  });

  it("rejects unknown, malformed and expired confirmation tokens", async () => {
    await expect(confirm("x".repeat(43), deps)).resolves.toBe("invalid");
    await expect(confirm("short", deps)).resolves.toBe("invalid");
    await signUp({ email: "a@b.co", locale: "en" }, undefined, deps);
    now += 8 * DAY;
    await expect(confirm(mailer.token("confirmUrl"), deps)).resolves.toBe("expired");
  });

  it("answers the same for known addresses without sending more mail", async () => {
    await signUp({ email: "a@b.co", locale: "en" }, undefined, deps);
    await confirm(mailer.token("confirmUrl"), deps);
    await expect(signUp({ email: "a@b.co", locale: "en" }, undefined, deps)).resolves.toEqual({ ok: true });
    expect(mailer.sent).toHaveLength(1);
  });

  it("throttles resends for pending addresses, then rotates the token", async () => {
    await signUp({ email: "a@b.co", locale: "en" }, undefined, deps);
    const first = mailer.token("confirmUrl");
    await signUp({ email: "a@b.co", locale: "en" }, undefined, deps);
    expect(mailer.sent).toHaveLength(1);
    now += RESEND_INTERVAL + 1;
    await signUp({ email: "a@b.co", locale: "en" }, undefined, deps);
    expect(mailer.sent).toHaveLength(2);
    await expect(confirm(first, deps)).resolves.toBe("invalid");
    await expect(confirm(mailer.token("confirmUrl"), deps)).resolves.toBe("confirmed");
  });

  it("keeps the headline of the first sign-up through resends and confirmation", async () => {
    await signUp({ email: "a@b.co", locale: "en", headline: "b" }, undefined, deps);
    now += RESEND_INTERVAL + 1;
    await signUp({ email: "a@b.co", locale: "en", headline: "c" }, undefined, deps);
    await confirm(mailer.token("confirmUrl"), deps);
    await signUp({ email: "a@b.co", locale: "en", headline: "a" }, undefined, deps);
    const stored = await deps.store.findByEmail("a@b.co");
    expect(stored?.headline).toBe("b");
    expect(stored?.confirmedAt).toBe(now);
    await expect(deps.store.countConfirmed()).resolves.toBe(1);
  });

  it("leaves a sign-up from before the test without a headline, and drops unknown codes", async () => {
    await signUp({ email: "old@b.co", locale: "en" }, undefined, deps);
    now += RESEND_INTERVAL + 1;
    await signUp({ email: "old@b.co", locale: "en", headline: "b" }, undefined, deps);
    expect((await deps.store.findByEmail("old@b.co"))?.headline).toBeNull();
    await expect(
      signUp({ email: "new@b.co", locale: "en", headline: "<script>" }, undefined, deps),
    ).resolves.toEqual({ ok: true });
    expect((await deps.store.findByEmail("new@b.co"))?.headline).toBeNull();
  });

  it("forgets the headline with the address on unsubscribe", async () => {
    await signUp({ email: "a@b.co", locale: "en", headline: "c" }, undefined, deps);
    await confirm(mailer.token("confirmUrl"), deps);
    await expect(unsubscribe(mailer.token("unsubscribeUrl"), deps)).resolves.toBe(true);
    await expect(deps.store.findByEmail("a@b.co")).resolves.toBeNull();
    await expect(deps.store.countConfirmed()).resolves.toBe(0);
  });

  it("deletes the address on unsubscribe", async () => {
    await signUp({ email: "a@b.co", locale: "en" }, undefined, deps);
    const token = mailer.token("unsubscribeUrl");
    await expect(unsubscribe(token, deps)).resolves.toBe(true);
    await expect(deps.store.findByEmail("a@b.co")).resolves.toBeNull();
    await expect(unsubscribe(token, deps)).resolves.toBe(false);
  });

  it("purges unconfirmed addresses after 30 days but keeps confirmed ones", async () => {
    await signUp({ email: "old@b.co", locale: "en" }, undefined, deps);
    await signUp({ email: "kept@b.co", locale: "en" }, undefined, deps);
    await confirm(mailer.token("confirmUrl"), deps);
    now += 31 * DAY;
    await signUp({ email: "new@b.co", locale: "en" }, undefined, deps);
    await expect(deps.store.findByEmail("old@b.co")).resolves.toBeNull();
    await expect(deps.store.findByEmail("kept@b.co")).resolves.not.toBeNull();
  });

  it("keeps a pending address that asked for a new link late", async () => {
    await signUp({ email: "late@b.co", locale: "en" }, undefined, deps);
    now += 29 * DAY;
    await signUp({ email: "late@b.co", locale: "en" }, undefined, deps); // a fresh 7-day link
    now += 2 * DAY;
    await signUp({ email: "other@b.co", locale: "en" }, undefined, deps); // runs the purge
    await expect(confirm(mailer.token("confirmUrl", 1), deps)).resolves.toBe("confirmed");
  });

  it("rejects invalid input, fakes success to honeypot bots and blocks failed human checks", async () => {
    await expect(signUp({ email: "not-an-email", locale: "en" }, undefined, deps)).resolves.toMatchObject({
      ok: false,
      error: "invalid",
    });
    await expect(signUp({ email: "a@b.co", locale: "de" }, undefined, deps)).resolves.toMatchObject({
      ok: false,
    });
    await expect(
      signUp({ email: "a@b.co", locale: "en", useCase: "carding" }, undefined, deps),
    ).resolves.toMatchObject({
      ok: false,
    });
    await expect(
      signUp({ email: "a@b.co", locale: "en", platform: "amiga" }, undefined, deps),
    ).resolves.toMatchObject({
      ok: false,
    });
    await expect(
      signUp({ email: "a@b.co", locale: "en", website: "http://spam" }, undefined, deps),
    ).resolves.toEqual({
      ok: true,
    });
    human = false;
    await expect(signUp({ email: "a@b.co", locale: "en" }, undefined, deps)).resolves.toEqual({
      ok: false,
      error: "bot",
    });
    expect(mailer.sent).toHaveLength(0);
  });

  it("reports a mail failure so the form can ask to retry", async () => {
    mailer.fail = true;
    await expect(signUp({ email: "a@b.co", locale: "en" }, undefined, deps)).resolves.toEqual({
      ok: false,
      error: "mail_failed",
    });
    // Nothing was sent, so nothing is kept and a retry sends at once.
    await expect(deps.store.findByEmail("a@b.co")).resolves.toBeNull();
    mailer.fail = false;
    await signUp({ email: "a@b.co", locale: "en" }, undefined, deps);
    expect(mailer.sent).toHaveLength(1);
  });
});

describe("headline test", () => {
  it("is off unless the build turns it on", () => {
    expect(loadSiteConfig({}).headlineTest).toBe(false);
    expect(loadSiteConfig({ MIRAGE_HEADLINE_TEST: "1" }).headlineTest).toBe(true);
  });

  it("has every alternative in English and Russian, and the page title as variant a", () => {
    const alternatives = HEADLINE_VARIANTS.filter((v) => v !== "a");
    for (const copy of Object.values(HEADLINES)) expect(Object.keys(copy).sort()).toEqual(alternatives);
    expect(Object.keys(HEADLINES).sort()).toEqual(["en", "ru"]);
  });
});

describe("sign-up form", () => {
  const form = readFileSync(
    fileURLToPath(new URL("../src/components/WaitlistForm.astro", import.meta.url)),
    "utf8",
  );

  it("shows the anti-bot check before the button, because a form sent without it is refused", () => {
    const check = form.indexOf('class="cf-turnstile"');
    expect(check).toBeGreaterThan(0);
    expect(form.indexOf('type="submit"')).toBeGreaterThan(check);
  });
});
