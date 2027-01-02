import { beforeEach, describe, expect, it } from "vitest";
import {
  forget,
  LINK_TTL,
  openSession,
  requestLink,
  vote,
  voteCounts,
  type RoadmapDeps,
} from "../src/lib/roadmap/core.js";
import { D1VoteStore } from "../src/lib/roadmap/d1-store.js";
import {
  handleCounts,
  handleForget,
  handleLink,
  handleSession,
  handleVote,
  roadmapDepsFromEnv,
  roadmapStoreFromEnv,
} from "../src/lib/roadmap/http.js";
import { ROADMAP_ITEMS, ROADMAP_STATUSES } from "../src/lib/roadmap/items.js";
import { renderVoterLink } from "../src/lib/roadmap/mail.js";
import { RESEND_INTERVAL } from "../src/lib/waitlist/core.js";
import type { D1Database } from "../src/lib/waitlist/d1-store.js";
import { FakeVoterMailer, sqliteD1 } from "./helpers.js";

const SECRET = "s".repeat(32);
const ORIGIN = "https://example.test";

describe("roadmap items", () => {
  it("have unique ids, known statuses and texts in both languages", () => {
    const ids = ROADMAP_ITEMS.map((i) => i.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const item of ROADMAP_ITEMS) {
      expect(item.id).toMatch(/^[a-z0-9-]{2,64}$/);
      expect(ROADMAP_STATUSES).toContain(item.status);
      for (const locale of ["en", "ru"] as const) {
        expect(item.title[locale].length).toBeGreaterThan(3);
        expect(item.summary[locale].length).toBeGreaterThan(10);
      }
    }
  });

  it("names a release for finished work", () => {
    const built = ROADMAP_ITEMS.filter((i) => i.status === "built");
    expect(built.length).toBeGreaterThan(0);
    expect(built.filter((i) => i.stage === "later").map((i) => i.id)).toEqual([]);
  });
});

describe("roadmap voting", () => {
  let now: number;
  let mailer: FakeVoterMailer;
  let db: D1Database;
  let deps: RoadmapDeps;
  let human: boolean;

  beforeEach(() => {
    now = Date.UTC(2026, 11, 3);
    mailer = new FakeVoterMailer();
    human = true;
    db = sqliteD1();
    deps = {
      store: new D1VoteStore(db),
      mailer,
      checkHuman: () => Promise.resolve(human),
      secret: SECRET,
      origin: ORIGIN,
      now: () => now,
    };
  });

  const signIn = async (email = "a@b.co", item: string | null = null) => {
    await expect(requestLink({ email, locale: "en", item }, undefined, deps)).resolves.toEqual({ ok: true });
    const token = mailer.token();
    return { token, session: await openSession(token, deps) };
  };

  it("emails a localised link with the token in the fragment", async () => {
    await requestLink({ email: " Alice@Example.COM ", locale: "ru" }, undefined, deps);
    expect(mailer.sent).toHaveLength(1);
    expect(mailer.sent[0]?.to).toBe("alice@example.com");
    expect(mailer.sent[0]?.link).toMatch(/^https:\/\/example\.test\/ru\/roadmap\/#voter=[\w-]{43}$/);
    expect(renderVoterLink(mailer.sent[0]!).text).toContain(mailer.sent[0]!.link);
  });

  it("writes the email in the page's language and links back to it", async () => {
    await requestLink({ email: "a@b.co", locale: "es" }, undefined, deps);
    expect(mailer.sent[0]?.locale).toBe("es");
    expect(mailer.sent[0]?.link).toMatch(/^https:\/\/example\.test\/es\/roadmap\/#voter=/);
  });

  it("casts the vote the visitor started with when the link is opened", async () => {
    const { session } = await signIn("a@b.co", "mobile-app");
    expect(session).toEqual({ result: "ok", votes: ["mobile-app"], cast: "mobile-app" });
    await expect(voteCounts(deps)).resolves.toEqual({ "mobile-app": 1 });
  });

  it("counts one vote per voter and item, and removes it", async () => {
    const { token } = await signIn();
    await vote(token, "import-more", true, deps);
    await expect(vote(token, "import-more", true, deps)).resolves.toEqual({
      result: "ok",
      votes: ["import-more"],
    });
    await expect(voteCounts(deps)).resolves.toEqual({ "import-more": 1 });
    await vote(token, "import-more", false, deps);
    await expect(voteCounts(deps)).resolves.toEqual({});
  });

  it("recognises the same address on another device and keeps both sessions", async () => {
    const first = await signIn("a@b.co", "self-hosted");
    now += RESEND_INTERVAL + 1;
    const second = await signIn("A@B.co");
    expect(second.session).toEqual({ result: "ok", votes: ["self-hosted"], cast: null });
    await vote(first.token, "mobile-fingerprints", true, deps);
    await expect(openSession(second.token, deps)).resolves.toEqual({
      result: "ok",
      votes: ["mobile-fingerprints", "self-hosted"],
      cast: null,
    });
  });

  it("sends at most one email per address in the resend window, answering the same", async () => {
    await requestLink({ email: "a@b.co", locale: "en" }, undefined, deps);
    await expect(requestLink({ email: "a@b.co", locale: "en" }, undefined, deps)).resolves.toEqual({
      ok: true,
    });
    expect(mailer.sent).toHaveLength(1);
  });

  it("rejects votes for shipped or unknown items and from unconfirmed or unknown tokens", async () => {
    await expect(
      requestLink({ email: "a@b.co", locale: "en", item: "no-such-item" }, undefined, deps),
    ).resolves.toMatchObject({ ok: false, error: "invalid" });
    await requestLink({ email: "a@b.co", locale: "en" }, undefined, deps);
    const unconfirmed = mailer.token();
    await expect(vote(unconfirmed, "self-hosted", true, deps)).resolves.toEqual({ result: "invalid" });
    await openSession(unconfirmed, deps);
    await expect(vote(unconfirmed, "no-such-item", true, deps)).resolves.toEqual({ result: "unknown_item" });
    await expect(vote("x".repeat(43), "self-hosted", true, deps)).resolves.toEqual({ result: "invalid" });
    await expect(openSession("short", deps)).resolves.toEqual({ result: "invalid" });
  });

  it("expires links after 7 days and purges what was never confirmed", async () => {
    await requestLink({ email: "a@b.co", locale: "en" }, undefined, deps);
    const token = mailer.token();
    now += LINK_TTL + 1;
    await expect(openSession(token, deps)).resolves.toEqual({ result: "expired" });
    await requestLink({ email: "c@d.co", locale: "en" }, undefined, deps);
    const rows = await db.prepare("SELECT COUNT(*) AS n FROM roadmap_voters").first<{ n: number }>();
    expect(rows?.n).toBe(1);
  });

  it("forgets the voter with every session and vote", async () => {
    const { token } = await signIn("a@b.co", "self-hosted");
    await expect(forget(token, deps)).resolves.toBe(true);
    await expect(voteCounts(deps)).resolves.toEqual({});
    await expect(openSession(token, deps)).resolves.toEqual({ result: "invalid" });
    for (const table of ["roadmap_voters", "roadmap_sessions", "roadmap_votes"]) {
      const row = await db.prepare(`SELECT COUNT(*) AS n FROM ${table}`).first<{ n: number }>();
      expect(row?.n, table).toBe(0);
    }
  });

  it("stores neither the address nor the token in clear", async () => {
    const { token } = await signIn("alice@example.com", "self-hosted");
    const dump = JSON.stringify([
      (await db.prepare("SELECT * FROM roadmap_voters").all()).results,
      (await db.prepare("SELECT * FROM roadmap_sessions").all()).results,
    ]);
    expect(dump).not.toContain("alice");
    expect(dump).not.toContain(token);
    expect(dump).toMatch(/[0-9a-f]{64}/);
  });

  it("refuses bots and keeps the honeypot quiet", async () => {
    human = false;
    await expect(requestLink({ email: "a@b.co", locale: "en" }, undefined, deps)).resolves.toEqual({
      ok: false,
      error: "bot",
    });
    human = true;
    await expect(
      requestLink({ email: "a@b.co", locale: "en", website: "spam" }, undefined, deps),
    ).resolves.toEqual({ ok: true });
    expect(mailer.sent).toHaveLength(0);
  });

  it("reports a failed email and sends at once on retry", async () => {
    mailer.fail = true;
    await expect(requestLink({ email: "a@b.co", locale: "en" }, undefined, deps)).resolves.toEqual({
      ok: false,
      error: "mail_failed",
    });
    mailer.fail = false;
    await signIn();
    expect(mailer.sent).toHaveLength(1);
  });
});

describe("roadmap HTTP", () => {
  const post = (path: string, body: unknown, origin = ORIGIN) =>
    new Request(`${ORIGIN}${path}`, {
      method: "POST",
      body: JSON.stringify(body),
      headers: { "content-type": "application/json", origin },
    });

  it("needs D1, mail and a long enough secret", async () => {
    const db = sqliteD1();
    const env = { DB: db, SITE_ORIGIN: ORIGIN, RESEND_API_KEY: "k", MAIL_FROM: "x@y.z" };
    expect(roadmapDepsFromEnv(env)).toBeNull();
    expect(roadmapDepsFromEnv({ ...env, ROADMAP_SECRET: "short" })).toBeNull();
    // No bot check in production means no forms.
    expect(roadmapDepsFromEnv({ ...env, ROADMAP_SECRET: SECRET })).toBeNull();
    expect(roadmapDepsFromEnv({ ...env, ROADMAP_SECRET: SECRET, TURNSTILE_SECRET: "t" })).not.toBeNull();
    expect(roadmapDepsFromEnv({ ...env, ROADMAP_SECRET: SECRET, TURNSTILE_OPTIONAL: "1" })).not.toBeNull();
    expect(
      roadmapDepsFromEnv({ ...env, SITE_ORIGIN: "http://localhost:4321", ROADMAP_SECRET: SECRET }),
    ).not.toBeNull();
    expect((await handleLink(post("/api/roadmap/link", {}), null)).status).toBe(503);
    expect((await handleCounts(roadmapStoreFromEnv({}))).status).toBe(503);
    // Counts work with the database alone.
    expect((await handleCounts(roadmapStoreFromEnv({ DB: db }))).status).toBe(200);
  });

  it("runs the whole flow through the endpoints and refuses other origins", async () => {
    const mailer = new FakeVoterMailer();
    const store = new D1VoteStore(sqliteD1());
    const deps: RoadmapDeps = {
      store,
      mailer,
      checkHuman: () => Promise.resolve(true),
      secret: SECRET,
      origin: ORIGIN,
      now: Date.now,
    };
    expect(
      (
        await handleLink(
          post("/api/roadmap/link", { email: "a@b.co", locale: "en" }, "https://evil.test"),
          deps,
        )
      ).status,
    ).toBe(403);
    expect(
      (
        await handleLink(
          post("/api/roadmap/link", { email: "a@b.co", locale: "en", item: "self-hosted" }),
          deps,
        )
      ).status,
    ).toBe(200);
    const token = mailer.token();

    const session = await handleSession(post("/api/roadmap/session", { token }), deps);
    await expect(session.json()).resolves.toEqual({
      ok: true,
      result: "ok",
      votes: ["self-hosted"],
      cast: "self-hosted",
    });

    const voted = await handleVote(
      post("/api/roadmap/vote", { token, item: "mobile-fingerprints", on: true }),
      deps,
    );
    await expect(voted.json()).resolves.toMatchObject({ votes: ["mobile-fingerprints", "self-hosted"] });
    expect(
      (await handleVote(post("/api/roadmap/vote", { token: "nope".repeat(10), item: "self-hosted" }), deps))
        .status,
    ).toBe(401);
    expect((await handleVote(post("/api/roadmap/vote", { token, item: "nope" }), deps)).status).toBe(400);

    const counts = await handleCounts(store);
    expect(counts.headers.get("cache-control")).toBe("public, max-age=60");
    await expect(counts.json()).resolves.toEqual({
      ok: true,
      counts: { "mobile-fingerprints": 1, "self-hosted": 1 },
    });

    expect((await handleForget(post("/api/roadmap/forget", { token }), deps)).status).toBe(200);
    expect((await handleForget(post("/api/roadmap/forget", { token }), deps)).status).toBe(401);
  });
});
