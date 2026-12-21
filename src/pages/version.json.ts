// Which commit the site was built from. The Live version workflow compares it with main
// (scripts/live-version.mjs), so a deploy that stopped working does not stay unnoticed.
export function GET(): Response {
  return new Response(`${JSON.stringify({ commit: process.env.GITHUB_SHA ?? null })}\n`, {
    headers: { "Content-Type": "application/json; charset=utf-8" },
  });
}
