import { describe, expect, it } from "vitest";
import { evaluate, loadAllowlist, type Advisory } from "../scripts/audit.mjs";

const now = new Date("2026-12-06T00:00:00Z");
const adv = (over: Partial<Advisory> = {}): Advisory => ({
  module_name: "tar",
  severity: "high",
  vulnerable_versions: "<8.0.0",
  github_advisory_id: "GHSA-aaaa",
  title: "t",
  findings: [{ version: "7.5.1", paths: [".>vercel>@vercel/cli-support>tar"] }],
  ...over,
});
const entry = { package: "tar", via: "@vercel/cli-support", reason: "r", until: "2027-01-06" };

describe("vulnerability gate", () => {
  it("fails on high advisories unless accepted; moderate ones only warn", () => {
    const r = evaluate({ 1: adv(), 2: adv({ module_name: "glob", severity: "moderate" }) }, [], now);
    expect(r.failures).toHaveLength(1);
    expect(r.warnings).toHaveLength(1);
  });

  it("accepts only paths through `via`, and fails on an expired entry", () => {
    expect(evaluate({ 1: adv() }, [entry], now).failures).toEqual([]);
    const other = adv({ findings: [{ paths: [".>astro>tar"] }] });
    expect(evaluate({ 1: other }, [entry], now).failures).toHaveLength(1);
    expect(evaluate({}, [{ ...entry, until: "2026-12-01" }], now).failures[0]).toMatch(/expired/);
  });

  it("every allowlist entry has a reason and a date", () => {
    for (const e of loadAllowlist()) {
      expect(e.reason.length, e.package).toBeGreaterThan(20);
      expect(Date.parse(e.until), e.package).not.toBeNaN();
    }
  });
});
