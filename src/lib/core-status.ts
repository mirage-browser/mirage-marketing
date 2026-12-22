// The browser core against stable Firefox for the changelog page, read at build time:
//   <MIRAGE_RELEASE_URL>/channels/cores/camoufox/stable.json   the signed manifest the app installs cores from
//   product-details.mozilla.org                                stable Firefox and the day of every major release
// A source that cannot be read or does not add up leaves its part out, and the page says so. It never fails
// the build and never falls back to a figure written by hand.
import { z } from "zod";
import { siteConfig } from "./site.js";

const MANIFEST_PATH = "channels/cores/camoufox/stable.json";
export const FIREFOX_VERSIONS_URL = "https://product-details.mozilla.org/1.0/firefox_versions.json";
export const FIREFOX_MAJORS_URL =
  "https://product-details.mozilla.org/1.0/firefox_history_major_releases.json";
const DAY_MS = 86_400_000;

const envelopeSchema = z.object({ payload: z.string() });
// "159.0-mirage.2": the Firefox version the core is built from, then our build number.
const manifestSchema = z.object({
  coreKind: z.literal("camoufox"),
  channel: z.literal("stable"),
  version: z.string().regex(/^\d+(?:\.\d+)+-mirage\.\d+$/),
});
const versionsSchema = z.object({ LATEST_FIREFOX_VERSION: z.string().regex(/^\d+(?:\.\d+)+$/) });
const majorsSchema = z.record(z.string(), z.iso.date());

/** A Firefox version and the day its major version came out. */
export interface FirefoxRelease {
  version: string;
  major: number;
  released: string;
}

export interface CoreGap {
  /** The Firefox the core is built from. */
  base: FirefoxRelease;
  stable: FirefoxRelease;
  /** Major Firefox versions released after the core's one, up to the stable one. */
  releasesBehind: number;
  /** Days between the releases of the two major versions. */
  daysBetween: number;
}

export interface CoreStatus {
  /** Null when the manifest could not be read. */
  version: string | null;
  /** Null when Mozilla's data could not be read or does not cover both versions. */
  gap: CoreGap | null;
  /** The day of the check, YYYY-MM-DD. */
  checkedOn: string;
}

type FetchJson = (url: string) => Promise<unknown>;

const majorOf = (version: string): number => Number(version.split(".")[0]);

/** Compares a core with stable Firefox; null when the release days of either version are missing. */
export function coreGap(
  coreVersion: string,
  stableVersion: string,
  majors: Record<string, string>,
): CoreGap | null {
  // Keys are "159.0"; old ones such as "1.5" and "3.6" were major releases too, but only `N.0` counts here.
  const days = new Map(
    Object.entries(majors)
      .filter(([version]) => /^\d+\.0$/.test(version))
      .map(([version, day]) => [majorOf(version), day] as const),
  );
  const release = (version: string): FirefoxRelease | null => {
    const major = majorOf(version);
    const released = days.get(major);
    return released === undefined ? null : { version, major, released };
  };
  const base = release(coreVersion.replace(/-mirage\.\d+$/, ""));
  const stable = release(stableVersion);
  if (!base || !stable) return null;
  return {
    base,
    stable,
    releasesBehind: [...days.keys()].filter((m) => m > base.major && m <= stable.major).length,
    daysBetween: Math.max(0, (Date.parse(stable.released) - Date.parse(base.released)) / DAY_MS),
  };
}

export async function loadCoreStatus(baseUrl: string, fetchJson: FetchJson, now: Date): Promise<CoreStatus> {
  const read = async <T>(what: string, load: () => Promise<T>): Promise<T | null> => {
    try {
      return await load();
    } catch (error) {
      console.warn(
        `core status: ${what} left out: ${error instanceof Error ? error.message : String(error)}`,
      );
      return null;
    }
  };
  const checkedOn = now.toISOString().slice(0, 10);
  const version = await read("the core version", async () => {
    const url = new URL(MANIFEST_PATH, baseUrl.endsWith("/") ? baseUrl : `${baseUrl}/`).href;
    const { payload } = envelopeSchema.parse(await fetchJson(url));
    return manifestSchema.parse(JSON.parse(payload)).version;
  });
  if (version === null) return { version, gap: null, checkedOn };
  const gap = await read("the gap to stable Firefox", async () => {
    const [versions, majors] = await Promise.all([
      fetchJson(FIREFOX_VERSIONS_URL),
      fetchJson(FIREFOX_MAJORS_URL),
    ]);
    const stable = versionsSchema.parse(versions).LATEST_FIREFOX_VERSION;
    const found = coreGap(version, stable, majorsSchema.parse(majors));
    if (!found) throw new Error(`no release day for the Firefox of ${version} or for ${stable}`);
    return found;
  });
  return { version, gap, checkedOn };
}

let cached: Promise<CoreStatus | null> | undefined;

/** The core block of the changelog; null in a build without MIRAGE_RELEASE_URL, which has nowhere to look. */
export function siteCoreStatus(): Promise<CoreStatus | null> {
  cached ??= (async () => {
    const { releaseUrl } = siteConfig();
    if (!releaseUrl) return null;
    return loadCoreStatus(
      releaseUrl,
      async (url) => {
        const res = await fetch(url, { signal: AbortSignal.timeout(10_000) });
        if (!res.ok) throw new Error(`${url} answered ${res.status}`);
        return res.json();
      },
      new Date(),
    );
  })();
  return cached;
}
