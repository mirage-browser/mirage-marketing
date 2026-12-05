// Vercel Edge Function behind /api/ip: answers with the address the request came from, plus the country
// and time zone Vercel derives from it. The browser check needs this because a browser cannot see its own
// public address. The function keeps nothing and writes nothing to the log.
export default function handler(request) {
  const h = request.headers;
  const ip = (h.get("x-real-ip") ?? h.get("x-forwarded-for") ?? "").split(",")[0].trim();
  const body = {
    ip: ip || null,
    country: h.get("x-vercel-ip-country") || null,
    timeZone: h.get("x-vercel-ip-timezone") || null,
  };
  return new Response(JSON.stringify(body), {
    status: 200,
    headers: {
      "content-type": "application/json; charset=utf-8",
      // The answer differs per visitor and must never be cached or shared.
      "cache-control": "no-store",
    },
  });
}
