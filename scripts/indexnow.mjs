// IndexNow: tells Bing, Yandex, Seznam and Naver which pages are new or changed, so they crawl them
// sooner. Runs in the deploy workflow in two steps:
//   node scripts/indexnow.mjs diff    before the deploy: compares each page in dist/ with the live one
//   node scripts/indexnow.mjs submit  after the deploy: submits the pages that differed
// INDEXNOW_ALL=1 makes diff list every page, to resubmit after a submission was refused.
// The key is the public file dist/<key>.txt (from public/), as the protocol asks.
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = fileURLToPath(new URL("../", import.meta.url));
const DIST = join(ROOT, "dist");
const STATE = join(ROOT, ".indexnow", "urls.json");
const ENDPOINT = "https://api.indexnow.org/indexnow";
const BATCH = 10_000;

/** The IndexNow key: the name of the only 32-character hex .txt file at the site root. */
export function indexNowKey(files) {
  const keys = files.filter((f) => /^[0-9a-f]{32}\.txt$/.test(f)).map((f) => f.slice(0, -4));
  if (keys.length !== 1)
    throw new Error(`expected one IndexNow key file at the site root, found ${keys.length}`);
  return keys[0];
}

/** Every <loc> of a sitemap or sitemap index. */
export function sitemapLocs(xml) {
  return [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].replace(/&amp;/g, "&"));
}

/** Page URLs of the build: the site sitemap and the documentation sitemaps. */
function buildUrls() {
  const urls = sitemapLocs(readFileSync(join(DIST, "sitemap.xml"), "utf8"));
  const docs = join(DIST, "docs");
  if (existsSync(docs)) {
    for (const file of readdirSync(docs).filter((f) => /^sitemap-\d+\.xml$/.test(f))) {
      urls.push(...sitemapLocs(readFileSync(join(docs, file), "utf8")));
    }
  }
  return urls;
}

/** The built file for a page URL on this site. */
function fileOf(url) {
  const path = decodeURIComponent(new URL(url).pathname);
  return join(DIST, path.endsWith("/") ? `${path}index.html` : path);
}

function writeState(urls) {
  mkdirSync(join(ROOT, ".indexnow"), { recursive: true });
  writeFileSync(STATE, JSON.stringify(urls));
}

const hash = (text) => createHash("sha256").update(text).digest("hex");

async function liveHash(url) {
  try {
    const res = await fetch(url, { redirect: "manual", headers: { "User-Agent": "mirage-site-deploy" } });
    return res.ok ? hash(await res.text()) : null;
  } catch {
    return null;
  }
}

async function diff() {
  const urls = buildUrls();
  if (process.env.INDEXNOW_ALL === "1") {
    writeState(urls);
    console.log(`IndexNow: listing all ${urls.length} pages`);
    return;
  }
  const changed = [];
  for (let i = 0; i < urls.length; i += 8) {
    const batch = urls.slice(i, i + 8);
    const live = await Promise.all(batch.map(liveHash));
    batch.forEach((url, j) => {
      const file = fileOf(url);
      if (!existsSync(file) || live[j] !== hash(readFileSync(file, "utf8"))) changed.push(url);
    });
  }
  writeState(changed);
  console.log(`IndexNow: ${changed.length} of ${urls.length} pages are new or changed`);
}

async function submit() {
  const site = process.env.MIRAGE_SITE_URL;
  if (!site) throw new Error("MIRAGE_SITE_URL is not set");
  if (!existsSync(STATE)) {
    console.log("IndexNow: no list of changed pages, nothing to submit");
    return;
  }
  const changed = JSON.parse(readFileSync(STATE, "utf8"));
  if (changed.length === 0) {
    console.log("IndexNow: nothing changed");
    return;
  }
  const key = indexNowKey(readdirSync(DIST));
  const host = new URL(site).host;
  for (let i = 0; i < changed.length; i += BATCH) {
    const urlList = changed.slice(i, i + BATCH);
    const res = await fetch(ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json; charset=utf-8" },
      body: JSON.stringify({ host, key, keyLocation: new URL(`/${key}.txt`, site).href, urlList }),
    });
    // 200 and 202 mean accepted. A failure must not fail the deploy that already went out.
    if (res.status === 200 || res.status === 202) console.log(`IndexNow: submitted ${urlList.length} pages`);
    else console.log(`::warning::IndexNow answered ${res.status}: ${(await res.text()).slice(0, 300)}`);
  }
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const mode = process.argv[2];
  if (mode === "diff") await diff();
  else if (mode === "submit") await submit();
  else {
    console.error("usage: node scripts/indexnow.mjs diff|submit");
    process.exit(2);
  }
}
