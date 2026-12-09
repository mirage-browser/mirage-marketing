import { describe, expect, it } from "vitest";
import { feedVersion, loadReleases, parseSums } from "../src/lib/release.js";

const A = "a".repeat(64);
const B = "b".repeat(64);
const BASE = "https://updates.example.test/";

function fakeFetch(files: Record<string, string>) {
  return (url: string) =>
    Promise.resolve({ ok: url in files, text: () => Promise.resolve(files[url] ?? "") });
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

  it("gives nothing when the bucket is empty or unreachable", async () => {
    expect(await loadReleases(BASE, fakeFetch({}))).toEqual([]);
    expect(await loadReleases(BASE, () => Promise.reject(new Error("offline")))).toEqual([]);
  });
});
