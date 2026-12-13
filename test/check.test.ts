import { describe, expect, it } from "vitest";
import { probeToken } from "../src/lib/check/collect.js";
import handler from "../scripts/vercel-ip-function.mjs";
import {
  compareTimeZones,
  compareWebrtc,
  isPublicAddress,
  zoneOffsetMinutes,
} from "../src/lib/check/consistency.js";

const winter = new Date("2026-01-15T12:00:00Z");

describe("browser check: comparisons", () => {
  it("reads the offset of a zone and rejects an unknown one", () => {
    expect(zoneOffsetMinutes("Europe/Kyiv", winter)).toBe(120);
    expect(zoneOffsetMinutes("America/New_York", winter)).toBe(-300);
    expect(zoneOffsetMinutes("Mars/Olympus", winter)).toBeNull();
  });

  it("treats zones with the same clock as a match", () => {
    expect(compareTimeZones("Europe/Kyiv", "Europe/Kyiv", winter)).toBe("match");
    expect(compareTimeZones("Europe/Kyiv", "Europe/Helsinki", winter)).toBe("match");
    expect(compareTimeZones("Europe/Kyiv", "America/New_York", winter)).toBe("mismatch");
    expect(compareTimeZones("Europe/Kyiv", null, winter)).toBe("unknown");
  });

  it("tells public addresses from local ones", () => {
    for (const a of ["10.0.0.4", "192.168.1.20", "172.20.1.1", "127.0.0.1", "169.254.3.3", "100.64.0.9"])
      expect(isPublicAddress(a)).toBe(false);
    for (const a of ["0c1f6a1e-aaaa.local", "::1", "fe80::1", "fd12::9", "not-an-address"])
      expect(isPublicAddress(a)).toBe(false);
    expect(isPublicAddress("203.0.113.7")).toBe(true);
    expect(isPublicAddress("2001:db8::7")).toBe(true);
  });

  it("flags a WebRTC address that differs from the request address", () => {
    expect(compareWebrtc(["192.168.1.20", "203.0.113.7"], "203.0.113.7")).toBe("match");
    expect(compareWebrtc(["203.0.113.7"], "198.51.100.2")).toBe("mismatch");
    // Only local addresses, or an address of the other family, prove nothing.
    expect(compareWebrtc(["192.168.1.20", "abc.local"], "203.0.113.7")).toBe("unknown");
    expect(compareWebrtc(["2001:db8::7"], "203.0.113.7")).toBe("unknown");
    expect(compareWebrtc(["203.0.113.7"], null)).toBe("unknown");
  });
});

describe("browser check: DNS probe", () => {
  it("makes tokens the name server and the API accept", () => {
    const tokens = new Set(Array.from({ length: 50 }, () => probeToken()));
    expect(tokens.size).toBe(50);
    for (const t of tokens) expect(t).toMatch(/^[a-z0-9]{24}$/);
  });
});

describe("browser check: address function", () => {
  it("answers with the first forwarded address and never allows caching", async () => {
    const res = handler(
      new Request("https://example.test/api/ip", {
        headers: {
          "x-forwarded-for": "203.0.113.7, 10.0.0.1",
          "x-vercel-ip-country": "UA",
          "x-vercel-ip-timezone": "Europe/Kyiv",
        },
      }),
    );
    expect(res.headers.get("cache-control")).toBe("no-store");
    await expect(res.json()).resolves.toEqual({ ip: "203.0.113.7", country: "UA", timeZone: "Europe/Kyiv" });
  });

  it("answers with nulls when the platform gives no address", async () => {
    const res = handler(new Request("https://example.test/api/ip"));
    await expect(res.json()).resolves.toEqual({ ip: null, country: null, timeZone: null });
  });
});
