// The comparisons the browser check makes between values. Pure functions, so tests reach them.

export type Verdict = "match" | "mismatch" | "unknown";

/** UTC offset in minutes of an IANA zone at a moment, or null when the zone name is not known. */
export function zoneOffsetMinutes(zone: string, at: Date = new Date()): number | null {
  try {
    const parts = new Intl.DateTimeFormat("en-US", {
      timeZone: zone,
      hourCycle: "h23",
      year: "numeric",
      month: "numeric",
      day: "numeric",
      hour: "numeric",
      minute: "numeric",
    }).formatToParts(at);
    const get = (type: string): number => Number(parts.find((p) => p.type === type)?.value);
    const local = Date.UTC(get("year"), get("month") - 1, get("day"), get("hour"), get("minute"));
    return Math.round((local - at.getTime()) / 60000);
  } catch {
    return null;
  }
}

/**
 * Browser time zone against the zone of the IP address. Zones with different names and the same clock
 * (Europe/Kyiv and Europe/Helsinki) count as a match: a site sees the same offset.
 */
export function compareTimeZones(
  browserZone: string,
  ipZone: string | null | undefined,
  at: Date = new Date(),
): Verdict {
  if (!ipZone) return "unknown";
  if (browserZone === ipZone) return "match";
  const a = zoneOffsetMinutes(browserZone, at);
  const b = zoneOffsetMinutes(ipZone, at);
  if (a === null || b === null) return "unknown";
  return a === b ? "match" : "mismatch";
}

/** Private, loopback, link-local and mDNS names: addresses that say nothing about where the browser is. */
export function isPublicAddress(address: string): boolean {
  const a = address.toLowerCase();
  if (a.endsWith(".local")) return false;
  if (a.includes(":")) {
    return !(a === "::1" || a.startsWith("fe80:") || a.startsWith("fc") || a.startsWith("fd"));
  }
  const octets = a.split(".").map(Number);
  if (octets.length !== 4 || octets.some((n) => !Number.isInteger(n) || n < 0 || n > 255)) return false;
  const [x = 0, y = 0] = octets;
  return !(
    x === 10 ||
    x === 127 ||
    x === 0 ||
    (x === 172 && y >= 16 && y <= 31) ||
    (x === 192 && y === 168) ||
    (x === 169 && y === 254) ||
    (x === 100 && y >= 64 && y <= 127)
  );
}

const isV6 = (address: string): boolean => address.includes(":");

/**
 * Public addresses from WebRTC against the IP address of the request. A public address of the same family
 * that differs is a leak. An address of the other family proves nothing: the request simply used one of two.
 */
export function compareWebrtc(addresses: readonly string[], ip: string | null | undefined): Verdict {
  if (!ip) return "unknown";
  const sameFamily = addresses.filter((a) => isPublicAddress(a) && isV6(a) === isV6(ip));
  if (sameFamily.length === 0) return "unknown";
  return sameFamily.every((a) => a.toLowerCase() === ip.toLowerCase()) ? "match" : "mismatch";
}
