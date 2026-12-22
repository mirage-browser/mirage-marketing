import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { CONTENT_UI } from "../src/i18n/content.js";
import { coreGap, FIREFOX_MAJORS_URL, FIREFOX_VERSIONS_URL, loadCoreStatus } from "../src/lib/core-status.js";
import { LOCALES } from "../src/lib/locales.js";

const BASE = "https://updates.example.test";
const MANIFEST_URL = `${BASE}/channels/cores/camoufox/stable.json`;
const NOW = new Date("2026-12-22T23:30:00Z");
const MAJORS = {
  "3.6": "2010-01-21",
  "158.0": "2026-10-13",
  "159.0": "2026-10-27",
  "160.0": "2026-11-10",
  "161.0": "2026-11-24",
  "162.0": "2026-12-08",
};

const envelope = (manifest: object) => ({ payload: JSON.stringify(manifest), signatures: [] });
const MANIFEST = { coreKind: "camoufox", channel: "stable", version: "159.0-mirage.2" };
const SOURCES: Record<string, unknown> = {
  [MANIFEST_URL]: envelope(MANIFEST),
  [FIREFOX_VERSIONS_URL]: { LATEST_FIREFOX_VERSION: "162.0.2" },
  [FIREFOX_MAJORS_URL]: MAJORS,
};

/** Loads the status with some sources replaced; `undefined` makes a source unreachable. */
function load(changed: Record<string, unknown> = {}) {
  const sources = { ...SOURCES, ...changed };
  return loadCoreStatus(
    BASE,
    (url) =>
      sources[url] === undefined ? Promise.reject(new Error("offline")) : Promise.resolve(sources[url]),
    NOW,
  );
}

describe("core status", () => {
  beforeEach(() => void vi.spyOn(console, "warn").mockImplementation(() => undefined));
  afterEach(() => vi.restoreAllMocks());

  it("compares the published core with stable Firefox", async () => {
    expect(await load()).toEqual({
      version: "159.0-mirage.2",
      checkedOn: "2026-12-22",
      gap: {
        base: { version: "159.0", major: 159, released: "2026-10-27" },
        stable: { version: "162.0.2", major: 162, released: "2026-12-08" },
        releasesBehind: 3,
        daysBetween: 42,
      },
    });
  });

  it("counts releases and days separately", () => {
    // The same three releases over another number of days: one figure never comes from the other.
    const slower = { ...MAJORS, "162.0": "2027-01-27" };
    expect(coreGap("159.0-mirage.2", "162.0", slower)).toMatchObject({ releasesBehind: 3, daysBetween: 92 });
  });

  it("is not behind when the core is on stable Firefox or ahead of it", () => {
    for (const core of ["162.0.2-mirage.1", "162.0-mirage.4"])
      expect(coreGap(core, "162.0.2", MAJORS)).toMatchObject({ releasesBehind: 0, daysBetween: 0 });
    expect(coreGap("162.0-mirage.1", "161.0", MAJORS)).toMatchObject({ releasesBehind: 0, daysBetween: 0 });
  });

  it.each([
    ["unreachable", undefined],
    ["not a manifest", { hello: "world" }],
    ["another channel", envelope({ ...MANIFEST, channel: "beta" })],
    ["another core", envelope({ ...MANIFEST, coreKind: "chromium" })],
    ["a version it cannot read", envelope({ ...MANIFEST, version: "latest" })],
  ])("shows no figure at all when the manifest is %s", async (_case, manifest) => {
    expect(await load({ [MANIFEST_URL]: manifest })).toEqual({
      version: null,
      gap: null,
      checkedOn: "2026-12-22",
    });
    expect(console.warn).toHaveBeenCalledOnce();
  });

  it.each([
    ["the stable version is unreachable", { [FIREFOX_VERSIONS_URL]: undefined }],
    ["the release days are unreachable", { [FIREFOX_MAJORS_URL]: undefined }],
    ["the core's Firefox has no release day", { [FIREFOX_MAJORS_URL]: { "162.0": "2026-12-08" } }],
    ["stable Firefox has no release day", { [FIREFOX_VERSIONS_URL]: { LATEST_FIREFOX_VERSION: "163.0" } }],
    ["a release day is not a date", { [FIREFOX_MAJORS_URL]: { ...MAJORS, "160.0": "soon" } }],
  ])("keeps the core version and leaves the gap out when %s", async (_case, changed) => {
    expect(await load(changed)).toEqual({ version: "159.0-mirage.2", gap: null, checkedOn: "2026-12-22" });
    expect(console.warn).toHaveBeenCalledOnce();
  });

  it("has its copy in every language, with the dates it fills in", () => {
    for (const locale of LOCALES) {
      const t = CONTENT_UI[locale].coreStatus;
      expect(Object.keys(t).sort(), locale).toEqual(Object.keys(CONTENT_UI.en.coreStatus).sort());
      expect(t.released, locale).toMatch(/\{major\}.*\{date\}/);
      expect(t.checked, locale).toContain("{date}");
    }
  });
});
