import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { onRequestPost } from "../functions/api/waitlist/purge.js";
import { handlePurge } from "../src/lib/purge.js";
import { D1VoteStore } from "../src/lib/roadmap/d1-store.js";
import { DAY, confirm, signUp, type WaitlistDeps } from "../src/lib/waitlist/core.js";
import { D1WaitlistStore } from "../src/lib/waitlist/d1-store.js";
import { FakeMailer, sqliteD1 } from "./helpers.js";

const START = Date.parse("2026-12-01T00:00:00Z");

async function filled() {
  const DB = sqliteD1();
  const mailer = new FakeMailer();
  const waitlist = new D1WaitlistStore(DB);
  const deps: WaitlistDeps = {
    store: waitlist,
    mailer,
    checkHuman: () => Promise.resolve(true),
    origin: "https://example.test",
    now: () => START,
  };
  await signUp({ email: "confirmed@b.co", locale: "en" }, undefined, deps);
  await confirm(mailer.token("confirmUrl"), deps);
  await signUp({ email: "never@b.co", locale: "en" }, undefined, deps);

  const votes = new D1VoteStore(DB);
  for (const [id, confirmedAt] of [
    ["opened", START],
    ["unopened", null],
  ] as const) {
    await votes.insertVoter({ id, emailHmac: `hmac-${id}`, createdAt: START, linkSentAt: START });
    await votes.insertSession({
      tokenHash: `hash-${id}`,
      voterId: id,
      createdAt: START,
      confirmedAt,
      pendingItem: null,
    });
  }
  const left = async () => ({
    addresses: (await Promise.all(["confirmed", "never"].map((n) => waitlist.findByEmail(`${n}@b.co`))))
      .filter((e) => e !== null)
      .map((e) => e.email),
    voters: (await Promise.all(["opened", "unopened"].map((id) => votes.findVoterByEmailHmac(`hmac-${id}`))))
      .filter((v) => v !== null)
      .map((v) => v.id),
  });
  return { DB, left };
}

describe("the daily purge", () => {
  it("deletes what nobody confirmed when its time is over, with no new sign-up", async () => {
    const { DB, left } = await filled();
    const all = { addresses: ["confirmed@b.co", "never@b.co"], voters: ["opened", "unopened"] };

    await handlePurge({ DB }, START + 7 * DAY);
    expect(await left()).toEqual(all);

    await handlePurge({ DB }, START + 7 * DAY + 1);
    expect(await left()).toEqual({ ...all, voters: ["opened"] });

    await handlePurge({ DB }, START + 30 * DAY);
    expect(await left()).toEqual({ ...all, voters: ["opened"] });

    await handlePurge({ DB }, START + 30 * DAY + 1);
    expect(await left()).toEqual({ addresses: ["confirmed@b.co"], voters: ["opened"] });
  });

  it("answers the same whatever it deleted, and fails without a database", async () => {
    const { DB } = await filled();
    for (const now of [START, START + 365 * DAY]) {
      const res = await handlePurge({ DB }, now);
      expect(res.status).toBe(200);
      expect(await res.json()).toEqual({ ok: true });
    }
    expect((await onRequestPost({ env: {} })).status).toBe(503);
  });

  it("is called every day at the address the site forwards its forms to", () => {
    const read = (name: string) => readFileSync(`.github/workflows/${name}.yml`, "utf8");
    const origin = /MIRAGE_API_ORIGIN: (.*)/;
    expect(read("purge")).toMatch(/cron: "\d+ \d+ \* \* \*"/);
    expect(read("purge")).toContain('POST "$MIRAGE_API_ORIGIN/api/waitlist/purge"');
    expect(origin.exec(read("purge"))?.[1]).toBe(origin.exec(read("deploy"))?.[1]);
  });
});
