import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { feedVersion, installerKind, loadReleases, parseSums } from "../src/lib/release.js";

const A = "a".repeat(64);
const B = "b".repeat(64);
const BASE = "https://updates.example.test/";

function fakeFetch(files: Record<string, string>) {
  return (url: string) =>
    Promise.resolve({
      ok: url in files,
      status: url in files ? 200 : 404,
      text: () => Promise.resolve(files[url] ?? ""),
    });
}

describe("release feed", () => {
  it("reads the version of an electron-updater feed", () => {
    expect(feedVersion("version: 1.2.0\nfiles:\n  - url: x\n")).toBe("1.2.0");
    expect(feedVersion("version: '1.3.0-beta.1'\n")).toBe("1.3.0-beta.1");
    expect(feedVersion("files: []\n")).toBeNull();
  });

  it("keeps installers from SHA256SUMS and drops updater-only files", () => {
    const sums = `${A}  Mirage-1.2.0-arm64.dmg\n${B}  Mirage-1.2.0-arm64-mac.zip\n${A}  ../evil.exe\n`;
    expect(parseSums(sums, `${BASE}releases/desktop/1.2.0/`)).toEqual([
      {
        name: "Mirage-1.2.0-arm64.dmg",
        sha256: A,
        url: `${BASE}releases/desktop/1.2.0/Mirage-1.2.0-arm64.dmg`,
      },
    ]);
  });

  it("lists only platforms with a feed and installers", async () => {
    const releases = await loadReleases(
      BASE,
      "latest",
      fakeFetch({
        [`${BASE}channels/desktop/latest-mac.yml`]: "version: 1.2.0\n",
        [`${BASE}releases/desktop/1.2.0/SHA256SUMS-mac.txt`]: `${A}  Mirage-1.2.0.dmg\n`,
        // Linux feed without a checksum file: left out.
        [`${BASE}channels/desktop/latest-linux.yml`]: "version: 1.2.0\n",
      }),
    );
    expect(releases).toEqual([
      {
        platform: "macos",
        version: "1.2.0",
        sumsUrl: `${BASE}releases/desktop/1.2.0/SHA256SUMS-mac.txt`,
        installers: [
          { name: "Mirage-1.2.0.dmg", sha256: A, url: `${BASE}releases/desktop/1.2.0/Mirage-1.2.0.dmg` },
        ],
      },
    ]);
  });

  it("finds a pre-release in the beta feed, which the stable feed never gets", async () => {
    const files = fakeFetch({
      [`${BASE}channels/desktop/beta-linux.yml`]: "version: 0.1.0-beta.3\n",
      [`${BASE}releases/desktop/0.1.0-beta.3/SHA256SUMS-linux.txt`]: `${A}  Mirage-0.1.0-beta.3.AppImage\n`,
    });
    expect((await loadReleases(BASE, "beta", files)).map((r) => [r.platform, r.version])).toEqual([
      ["linux", "0.1.0-beta.3"],
    ]);
    expect(await loadReleases(BASE, "latest", files)).toEqual([]);
  });

  it("gives nothing for an empty bucket, but does not take a failure for one", async () => {
    expect(await loadReleases(BASE, "beta", fakeFetch({}))).toEqual([]);
    await expect(loadReleases(BASE, "beta", () => Promise.reject(new Error("offline")))).rejects.toThrow(
      "offline",
    );
    const down = () => Promise.resolve({ ok: false, status: 503, text: () => Promise.resolve("") });
    await expect(loadReleases(BASE, "beta", down)).rejects.toThrow("503");
  });
});

describe("installerKind", () => {
  it.each([
    ["Mirage Browser-0.1.0-beta.3-mac-arm64.dmg", "macArm"],
    ["Mirage Browser-0.1.0-beta.3-mac-x64.dmg", "macIntel"],
    ["Mirage Browser-0.1.0-beta.3-linux-x86_64.AppImage", "appimage"],
    ["mirage-browser_0.1.0-beta.3_amd64.deb", "deb"],
    ["mirage-browser-0.1.0-beta.3.x86_64.rpm", "rpm"],
    ["Mirage Browser-0.1.0-beta.3-win-x64.exe", "exe"],
    ["Mirage Browser-0.1.0-beta.3-linux-x64.tar.gz", null],
  ])("names %s by what a person picks", (file, kind) => {
    expect(installerKind(file)).toBe(kind);
  });
});

describe("downloads of a beta build", () => {
  const releases = async (env: { stage?: string; publish?: boolean }) => {
    vi.resetModules();
    vi.doMock("../src/lib/site.js", () => ({
      siteConfig: () => ({ stage: "beta", publish: false, releaseUrl: BASE, ...env }),
    }));
    return (await import("../src/lib/release.js")).siteReleases();
  };

  beforeEach(() => {
    vi.stubGlobal("fetch", fakeFetch({}));
    vi.spyOn(console, "warn").mockImplementation(() => undefined);
  });
  afterEach(() => {
    vi.doUnmock("../src/lib/site.js");
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it("stops a publishing build without installers, so the live site keeps its downloads", async () => {
    await expect(releases({ publish: true })).rejects.toThrow("no installers");
  });

  it("keeps the waitlist in a preview without installers, and says why", async () => {
    expect(await releases({})).toEqual([]);
    expect(console.warn).toHaveBeenCalledWith(expect.stringContaining("keeping the waitlist"));
  });

  it("does not look for installers in the waitlist stage", async () => {
    expect(await releases({ stage: "waitlist", publish: true })).toEqual([]);
  });
});
