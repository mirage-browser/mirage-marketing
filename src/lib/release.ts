// Desktop installers for the download page, read at build time from the update bucket that
// mirage-app's release tool writes:
//   channels/desktop/latest<suffix>.yml                         electron-updater feed, gives the version
//   releases/desktop/<version>/SHA256SUMS<-platform>.txt         checksum and file name of every installer
// The suffix is electron-builder's: "" Windows, "-mac", "-linux", "-linux-arm64".
// A platform whose feed or checksums cannot be read is left out; with none the site stays in waitlist mode.
// shortcut: read once per build, so a new release shows after the next deploy; trigger the site's Deploy
// workflow from the app's release workflow when releases become frequent.
import { siteConfig } from "./site.js";

export const PLATFORMS = [
  { id: "windows", suffix: "", sums: "-win" },
  { id: "macos", suffix: "-mac", sums: "-mac" },
  { id: "linux", suffix: "-linux", sums: "-linux" },
  { id: "linux-arm64", suffix: "-linux-arm64", sums: "-linux-arm64" },
] as const;
export type PlatformId = (typeof PLATFORMS)[number]["id"];

export interface Installer {
  name: string;
  url: string;
  sha256: string;
}

export interface PlatformRelease {
  platform: PlatformId;
  version: string;
  sumsUrl: string;
  installers: Installer[];
}

/** Files people install by hand; the macOS .zip and the blockmaps exist only for the updater. */
const INSTALLER = /\.(exe|dmg|AppImage|deb|rpm|tar\.gz)$/;

/** The version line of an electron-updater feed, or null. */
export function feedVersion(yml: string): string | null {
  const m = /^version:\s*["']?([0-9A-Za-z.+-]+)["']?\s*$/m.exec(yml);
  return m?.[1] ?? null;
}

/** Installers listed in a SHA256SUMS file, with their absolute URLs next to it. */
export function parseSums(text: string, dirUrl: string): Installer[] {
  return text
    .split("\n")
    .map((line) => /^([0-9a-f]{64}) [ *]([^/\\]+)$/.exec(line.trim()))
    .filter((m): m is RegExpExecArray => m !== null && INSTALLER.test(m[2] ?? ""))
    .map(([, sha256 = "", name = ""]) => ({
      name,
      sha256,
      url: new URL(encodeURIComponent(name), dirUrl).href,
    }));
}

type Fetch = (url: string) => Promise<{ ok: boolean; text(): Promise<string> }>;

async function text(fetchImpl: Fetch, url: string): Promise<string | null> {
  try {
    const res = await fetchImpl(url);
    return res.ok ? await res.text() : null;
  } catch {
    return null;
  }
}

/** Every platform with a published stable release under `baseUrl`. */
export async function loadReleases(baseUrl: string, fetchImpl: Fetch): Promise<PlatformRelease[]> {
  const base = baseUrl.endsWith("/") ? baseUrl : `${baseUrl}/`;
  const found = await Promise.all(
    PLATFORMS.map(async ({ id, suffix, sums }): Promise<PlatformRelease | null> => {
      const yml = await text(fetchImpl, new URL(`channels/desktop/latest${suffix}.yml`, base).href);
      const version = yml && feedVersion(yml);
      if (!version) return null;
      const dirUrl = new URL(`releases/desktop/${encodeURIComponent(version)}/`, base).href;
      const sumsUrl = new URL(`SHA256SUMS${sums}.txt`, dirUrl).href;
      const list = await text(fetchImpl, sumsUrl);
      const installers = list ? parseSums(list, dirUrl) : [];
      return installers.length > 0 ? { platform: id, version, sumsUrl, installers } : null;
    }),
  );
  return found.filter((r): r is PlatformRelease => r !== null);
}

let cached: Promise<PlatformRelease[]> | undefined;

/**
 * Releases the download buttons point to: only in a beta or stable build (MIRAGE_SITE_STAGE) with a
 * release bucket (MIRAGE_RELEASE_URL). Empty otherwise, which keeps the waitlist.
 */
export function siteReleases(): Promise<PlatformRelease[]> {
  cached ??= (async () => {
    const { stage, releaseUrl } = siteConfig();
    if (stage === "waitlist" || !releaseUrl) return [];
    const fetchWithTimeout: Fetch = (url) => fetch(url, { signal: AbortSignal.timeout(10_000) });
    const releases = await loadReleases(releaseUrl, fetchWithTimeout);
    if (releases.length === 0)
      console.warn(`${stage} build: no installers under ${releaseUrl}, keeping the waitlist`);
    return releases;
  })();
  return cached;
}
