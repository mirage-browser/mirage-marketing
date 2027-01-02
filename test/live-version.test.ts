import { afterEach, describe, expect, it, vi } from "vitest";
import { commitOf, GRACE_MS, verdict } from "../scripts/live-version.mjs";
import { GET } from "../src/pages/version.json.js";

const LIVE = "a".repeat(40);
const site = "https://example.com";
const now = Date.parse("2026-12-21T06:41:00Z");
const commit = (ageMs: number, subject: string) => ({
  sha: "b".repeat(40),
  date: new Date(now - ageMs).toISOString(),
  subject,
});

describe("live version", () => {
  afterEach(() => vi.unstubAllEnvs());

  it("reads the commit that the build wrote into /version.json", async () => {
    vi.stubEnv("GITHUB_SHA", LIVE);
    expect(commitOf(await GET().text())).toBe(LIVE);
    vi.stubEnv("GITHUB_SHA", undefined);
    expect(commitOf(await GET().text())).toBeNull();
    // A host may answer 200 with a page of its own.
    expect(commitOf("<!doctype html>")).toBeNull();
    expect(commitOf("null")).toBeNull();
  });

  it("is quiet while the site is current or a deploy is still running", () => {
    expect(verdict({ site, live: LIVE, unpublished: [], now }).behind).toBe(false);
    expect(verdict({ site, live: LIVE, unpublished: [commit(GRACE_MS, "new")], now }).behind).toBe(false);
  });

  it("counts from the oldest missing commit, so a fresh one does not hide a broken deploy", () => {
    const { behind, text } = verdict({
      site,
      live: LIVE,
      unpublished: [commit(1000, "fresh"), commit(GRACE_MS + 1, "stuck")],
      now,
    });
    expect(behind).toBe(true);
    expect(text).toContain("not on the site: 2");
    expect(text).toContain("- bbbbbbb stuck");
  });

  it("reports a site that does not say its commit", () => {
    const { behind, text } = verdict({ site, live: null, unpublished: null, now });
    expect(behind).toBe(true);
    expect(text).toContain("does not say which commit");
  });
});
