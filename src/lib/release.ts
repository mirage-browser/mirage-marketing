// Desktop installers for the download page, read at build time from the update bucket that
// mirage-app's release tool writes:
//   channels/desktop/<latest|beta><suffix>.yml                  electron-updater feed, gives the version
//   releases/desktop/<version>/SHA256SUMS<-platform>.txt         checksum and file name of every installer
// The suffix is electron-builder's: "" Windows, "-mac", "-linux", "-linux-arm64".
// "beta" is the newest version of all: a stable release moves it too. The beta stage reads it, because a
// public beta such as 0.1.0-beta.3 never reaches "latest". A platform without a feed is not released.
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

export type InstallerKind = "macArm" | "macIntel" | "appimage" | "deb" | "rpm" | "exe";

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

/**
 * What a person picks by: the processor of the Mac or the package format. Null for a file this list does
 * not know, which the page then shows by its name alone.
 */
export function installerKind(name: string): InstallerKind | null {
  const mac = /[-_](arm64|x64|universal)\.dmg$/.exec(name)?.[1];
  if (mac === "arm64") return "macArm";
  if (mac === "x64") return "macIntel";
  const ext = /\.(AppImage|deb|rpm|exe)$/.exec(name)?.[1];
  return ext ? (ext.toLowerCase() as InstallerKind) : null;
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

type Fetch = (url: string) => Promise<{ ok: boolean; status: number; text(): Promise<string> }>;

/** The file, or null when the bucket does not have it. Any other failure says nothing about the release. */
async function text(fetchImpl: Fetch, url: string): Promise<string | null> {
  const res = await fetchImpl(url);
  if (res.status === 404) return null;
  if (!res.ok) throw new Error(`${url} answered ${res.status}`);
  return res.text();
}

/** Every platform with a release in this feed under `baseUrl`. */
export async function loadReleases(
  baseUrl: string,
  feed: "latest" | "beta",
  fetchImpl: Fetch,
): Promise<PlatformRelease[]> {
  const base = baseUrl.endsWith("/") ? baseUrl : `${baseUrl}/`;
  const found = await Promise.all(
    PLATFORMS.map(async ({ id, suffix, sums }): Promise<PlatformRelease | null> => {
      const yml = await text(fetchImpl, new URL(`channels/desktop/${feed}${suffix}.yml`, base).href);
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
 * release bucket (MIRAGE_RELEASE_URL). Empty otherwise, which keeps the waitlist. A publishing build of
 * those stages fails without installers: the site that is live stays, instead of losing its downloads.
 */
export function siteReleases(): Promise<PlatformRelease[]> {
  cached ??= (async () => {
    const { stage, releaseUrl, publish } = siteConfig();
    if (stage === "waitlist") return [];
    const fetchWithTimeout: Fetch = (url) => fetch(url, { signal: AbortSignal.timeout(10_000) });
    try {
      if (!releaseUrl) throw new Error("MIRAGE_RELEASE_URL is not set");
      const releases = await loadReleases(releaseUrl, stage === "beta" ? "beta" : "latest", fetchWithTimeout);
      if (releases.length === 0) throw new Error(`no installers under ${releaseUrl}`);
      return releases;
    } catch (error) {
      const why = `${stage} build: ${error instanceof Error ? error.message : String(error)}`;
      if (publish) throw new Error(why, { cause: error });
      console.warn(`${why}, keeping the waitlist`);
      return [];
    }
  })();
  return cached;
}
