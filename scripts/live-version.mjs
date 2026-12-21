// Is the live site the current main? Reads /version.json of the site and compares its commit with HEAD.
//   node scripts/live-version.mjs [site-url]   prints a Markdown report; exits 1 when the site is behind
// Runs daily in .github/workflows/live-version.yml, which opens an issue while the site is behind and closes
// it once the site has caught up. Exit code 2 means that the check itself failed.
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";

/** A deploy of a fresh commit gets this long before the site counts as behind. */
export const GRACE_MS = 2 * 60 * 60 * 1000;

/** The commit in the body of /version.json; null when the page is missing or is not what the build writes. */
export function commitOf(body) {
  try {
    const { commit } = JSON.parse(body);
    return /^[0-9a-f]{40}$/.test(commit) ? commit : null;
  } catch {
    return null;
  }
}

/**
 * Compares the live commit with main.
 * @param unpublished commits of main that the live build does not have, newest first; null when the live
 *   commit is unknown
 */
export function verdict({ site, live, unpublished, now }) {
  // The oldest commit still missing from the site says how long the deploy has been broken.
  const since = unpublished?.at(-1)?.date;
  const behind = unpublished === null || (since !== undefined && now - Date.parse(since) > GRACE_MS);
  if (!behind) return { behind, text: `${site} is up to date with main (${live}).\n` };
  return {
    behind,
    text: [
      live === null
        ? `${site} does not say which commit it was built from, or that commit is not in main.`
        : `${site} was built from ${live}. Commits of main that are not on the site: ${unpublished.length}, the oldest from ${since}.`,
      "",
      "The Deploy workflow has probably failed: look at its last runs on main. This issue closes by itself once the site has caught up.",
      "",
      ...(unpublished ?? []).slice(0, 30).map((c) => `- ${c.sha.slice(0, 7)} ${c.subject}`),
      "",
    ].join("\n"),
  };
}

const git = (...args) => execFileSync("git", args, { encoding: "utf8" });

/** Commits of HEAD that `live` does not have, newest first; null when `live` is not an ancestor of HEAD. */
function commitsSince(live) {
  try {
    git("merge-base", "--is-ancestor", live, "HEAD");
  } catch {
    return null;
  }
  return git("log", "--format=%H%x09%cI%x09%s", `${live}..HEAD`)
    .split("\n")
    .filter(Boolean)
    .map((line) => {
      const [sha, date, ...subject] = line.split("\t");
      return { sha, date, subject: subject.join("\t") };
    });
}

async function main(site) {
  // The query keeps a cached copy of the file out of the answer.
  const res = await fetch(new URL(`/version.json?t=${Date.now()}`, site), {
    signal: AbortSignal.timeout(20_000),
  });
  // A 5xx is an outage, not an old build.
  if (res.status >= 500) throw new Error(`${site} answered ${res.status}`);
  const live = res.ok ? commitOf(await res.text()) : null;
  const unpublished = live === null ? null : commitsSince(live);
  const { behind, text } = verdict({
    site,
    live: unpublished === null ? null : live,
    unpublished,
    now: Date.now(),
  });
  process.stdout.write(text);
  process.exitCode = behind ? 1 : 0;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  try {
    await main(process.argv[2] ?? process.env.MIRAGE_SITE_URL ?? "https://mirage-browser.app");
  } catch (err) {
    console.error(err);
    process.exitCode = 2;
  }
}
