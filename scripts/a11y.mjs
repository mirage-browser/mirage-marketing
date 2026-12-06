/* global window, document -- these lines run inside the page under test. */
// Accessibility check of the built site and documentation: every HTML page in dist/ goes through
// axe-core (WCAG 2.0, 2.1 and 2.2, levels A and AA) in the light and dark theme, at 1280 px and at 320 px, and at
// 320 px the page must not scroll sideways (WCAG 1.4.10). Run after `pnpm build`:
//   pnpm a11y          one page of each template in each language (CI)
//   pnpm a11y --all    every page
// Needs a Chromium for Playwright (`pnpm exec playwright install chromium` once).
import { chromium } from "@playwright/test";
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { createRequire } from "node:module";
import { join, relative } from "node:path";
import { distRoot, serveDist } from "./static-server.mjs";

const TAGS = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"];
/**
 * Known false positives, each with its reason. Starlight's search button is named "Search" and also shows its
 * shortcut "Ctrl K"; the name starts with the visible label, which is what WCAG 2.5.3 asks for, and the shortcut is
 * exposed through aria-keyshortcuts. axe's heuristic counts the shortcut as part of the label.
 */
const ALLOWED = [{ rule: "label-content-name-mismatch", target: "button[data-open-modal]" }];
const allowed = (rule, target) =>
  ALLOWED.some((a) => a.rule === rule && target.replace(/=""/g, "") === a.target);
const root = distRoot;
if (!existsSync(root)) {
  console.error("dist is missing: run `pnpm build` first.");
  process.exit(1);
}
const axeSource = readFileSync(createRequire(import.meta.url).resolve("axe-core/axe.min.js"), "utf8");

/** Every page of the build, as a URL path. Pagefind's own files are not pages. */
function pages(dir) {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) return name === "_astro" || name === "pagefind" ? [] : pages(path);
    return name.endsWith(".html") ? [`/${relative(root, path).replace(/index\.html$/, "")}`] : [];
  });
}

const { base, close } = await serveDist(root);

const browser = await chromium.launch();
/** Violation → where it was seen. */
const found = new Map();
const note = (key, where) => found.set(key, [...(found.get(key) ?? []), where]);
/**
 * One page of each template: pages that share a parent (/blog/x/, /blog/y/) are one template, so the first
 * of them stands for the rest. Top-level pages and section indexes are always checked.
 */
function sample(paths) {
  const seen = new Set();
  return paths.filter((path) => {
    const parts = path.split("/").filter(Boolean);
    if (parts.length < 2 || (parts.length === 2 && LOCALE_PREFIXES.has(parts[0]))) return true;
    const key = parts.slice(0, -1).join("/");
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}
const LOCALE_PREFIXES = new Set(["ru", "uk", "pt", "es"]);
const list = process.argv.includes("--all") ? pages(root) : sample(pages(root).sort());
for (const path of list) {
  for (const colorScheme of /** @type {const} */ (["light", "dark"])) {
    for (const width of [1280, 320]) {
      const context = await browser.newContext({ viewport: { width, height: 800 }, colorScheme });
      const page = await context.newPage();
      // Third-party scripts (analytics, the captcha) are not part of the page under test.
      await page.route(/^https?:\/\/(?!127\.0\.0\.1)/, (route) => route.abort());
      await page.goto(base + path, { waitUntil: "load" });
      await page.addScriptTag({ content: axeSource });
      const result = await page.evaluate(
        (values) => window.axe.run(document, { runOnly: { type: "tag", values } }),
        TAGS,
      );
      const where = `${path} ${colorScheme} ${width}px`;
      for (const v of result.violations)
        for (const node of v.nodes)
          if (!allowed(v.id, node.target.join(" ")))
            note(`${v.id}: ${node.target.join(" ")}: ${v.help}`, where);
      if (width === 320) {
        const extra = await page.evaluate(
          () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
        );
        if (extra > 1) note(`reflow: the page scrolls sideways by ${extra}px at 320px`, where);
      }
      await context.close();
    }
  }
}
await browser.close();
close();

console.log(`${list.length} pages checked`);
if (found.size > 0) {
  for (const [key, where] of found)
    console.error(
      `${key}\n    ${where.slice(0, 4).join("; ")}${where.length > 4 ? ` (+${where.length - 4})` : ""}`,
    );
  console.error(`${found.size} accessibility problems`);
  process.exit(1);
}
