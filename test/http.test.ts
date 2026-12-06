import { describe, expect, it } from "vitest";
import {
  handleConfirm,
  handleCount,
  handleSignUp,
  handleUnsubscribe,
  depsFromEnv,
} from "../src/lib/waitlist/http.js";
import { MemoryWaitlistStore } from "../src/lib/waitlist/memory-store.js";
import type { WaitlistDeps } from "../src/lib/waitlist/core.js";
import { FakeMailer, sqliteD1 } from "./helpers.js";

function setup(): { deps: WaitlistDeps; mailer: FakeMailer } {
  const mailer = new FakeMailer();
  return {
    mailer,
    deps: {
      store: new MemoryWaitlistStore(),
      mailer,
      checkHuman: () => Promise.resolve(true),
      origin: "https://example.test",
      now: Date.now,
    },
  };
}

const post = (path: string, body: BodyInit, type: string, origin = "https://example.test") =>
  new Request(`https://example.test${path}`, {
    method: "POST",
    body,
    headers: { "content-type": type, origin },
  });

describe("waitlist HTTP", () => {
  it("is unavailable until D1, the site origin and mail are configured", async () => {
    expect(depsFromEnv({})).toBeNull();
    expect(depsFromEnv({ DB: sqliteD1(), SITE_ORIGIN: "https://x.test" })).toBeNull();
    const res = await handleSignUp(post("/api/waitlist", "{}", "application/json"), null);
    expect(res.status).toBe(503);
  });

  it("accepts JSON and the full flow works through the endpoints", async () => {
    const { deps, mailer } = setup();
    const res = await handleSignUp(
      post("/api/waitlist", JSON.stringify({ email: "a@b.co", locale: "en" }), "application/json"),
      deps,
    );
    expect(res.status).toBe(200);
    expect(res.headers.get("cache-control")).toBe("no-store");
    const confirmRes = await handleConfirm(
      post(
        "/api/waitlist/confirm",
        JSON.stringify({ token: mailer.token("confirmUrl") }),
        "application/json",
      ),
      deps,
    );
    await expect(confirmRes.json()).resolves.toEqual({ ok: true, result: "confirmed" });

    // RFC 8058 one-click: token in the query, no Origin header.
    const oneClick = new Request(mailer.sent[0]!.oneClickUnsubscribeUrl, {
      method: "POST",
      body: "List-Unsubscribe=One-Click",
      headers: { "content-type": "application/x-www-form-urlencoded" },
    });
    await expect((await handleUnsubscribe(oneClick, deps)).json()).resolves.toEqual({
      ok: true,
      removed: true,
    });
    await expect(deps.store.findByEmail("a@b.co")).resolves.toBeNull();
  });

  it("redirects plain form posts to a page in the visitor's language", async () => {
    const { deps } = setup();
    const ok = await handleSignUp(
      post(
        "/api/waitlist",
        "email=a%40b.co&locale=ru&useCase=&website=",
        "application/x-www-form-urlencoded",
      ),
      deps,
    );
    expect(ok.status).toBe(303);
    expect(ok.headers.get("location")).toBe("https://example.test/ru/waitlist/check-email/");
    const bad = await handleSignUp(
      post("/api/waitlist", "email=nope&locale=en", "application/x-www-form-urlencoded"),
      deps,
    );
    expect(bad.headers.get("location")).toBe("https://example.test/waitlist/error/?reason=invalid");
    const pt = await handleSignUp(
      post("/api/waitlist", "email=nope&locale=pt", "application/x-www-form-urlencoded"),
      deps,
    );
    expect(pt.headers.get("location")).toBe("https://example.test/pt/waitlist/error/?reason=invalid");
    const unknown = await handleSignUp(
      post("/api/waitlist", "email=nope&locale=xx", "application/x-www-form-urlencoded"),
      deps,
    );
    expect(unknown.headers.get("location")).toBe("https://example.test/waitlist/error/?reason=invalid");
  });

  it("answers the public count from the database alone, and not configured without one", async () => {
    expect((await handleCount({})).status).toBe(503);
    const res = await handleCount({ DB: sqliteD1() });
    expect(res.headers.get("cache-control")).toBe("public, max-age=300");
    await expect(res.json()).resolves.toEqual({ ok: true, count: null });
  });

  it("refuses cross-site posts", async () => {
    const { deps } = setup();
    const res = await handleSignUp(
      post(
        "/api/waitlist",
        JSON.stringify({ email: "a@b.co", locale: "en" }),
        "application/json",
        "https://evil.test",
      ),
      deps,
    );
    expect(res.status).toBe(403);
  });
});
