/* global window, document, getComputedStyle -- these lines run inside the page under test. */
// Accessibility check of the built site and documentation: every HTML page in dist/ goes through
// axe-core (WCAG 2.0, 2.1 and 2.2, levels A and AA) in the light and dark theme, at 1280 px and at 320 px, and at
// 320 px the page must not scroll sideways (WCAG 1.4.10). Run after `pnpm build`:
//   pnpm a11y          one page of each template in each language, and every page at 320 px (CI)
//   pnpm a11y --all    every page
//   pnpm a11y /pricing/ /docs/    only these pages
// Needs a Chromium for Playwright (`pnpm exec playwright install chromium` once).
import { chromium } from "@playwright/test";
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { createRequire } from "node:module";
import { availableParallelism } from "node:os";
import { join, relative } from "node:path";
import { distRoot, serveDist } from "./static-server.mjs";

/** One load serves both widths: the layout follows the viewport through CSS. */
const WIDTHS = [1280, 320];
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
/** Texts whose contrast axe could not work out, over all pages, themes and widths. */
let unmeasured = 0;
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
const args = process.argv.slice(2);
const named = args.filter((arg) => arg !== "--all");
const list = named.length > 0 ? named : args.includes("--all") ? pages(root) : sample(pages(root).sort());

/**
 * Runs in the page. axe skips the contrast of any text that has a gradient or a pseudo-element behind it, and
 * the page glow is behind nearly all of the text of the site. So gradients become flat colours before the
 * check: a surface takes the lightest solid colour of its gradient on a dark page and the darkest on a light
 * one, the worst case for its text; a translucent glow goes away.
 */
function flattenBackgrounds() {
  const luminance = (c) => 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
  const dark = getComputedStyle(document.documentElement).colorScheme === "dark";
  for (const el of document.querySelectorAll("body, body *")) {
    const style = getComputedStyle(el);
    if (!style.backgroundImage.includes("gradient(")) continue;
    const solid = [...style.backgroundImage.matchAll(/rgb\([^)]+\)/g)]
      // A line drawn in the colour of the text is an underline, not a surface.
      .filter(([color]) => color !== style.color)
      .map(([color]) => ({ color, value: luminance(color.match(/[\d.]+/g).map(Number)) }))
      .sort((a, b) => (dark ? b.value - a.value : a.value - b.value));
    el.style.setProperty("background-image", "none", "important");
    if (solid.length > 0) el.style.setProperty("background-color", solid[0].color, "important");
  }
  const pseudo = document.createElement("style");
  pseudo.textContent = "*::before, *::after { background-image: none !important; }";
  document.head.append(pseudo);
}

/** Runs axe at each of `widths`, then checks that the page does not scroll sideways at 320 px. */
async function check(path, colorScheme, widths) {
  const context = await browser.newContext({
    viewport: { width: WIDTHS[0], height: 800 },
    colorScheme,
    // Blocks fade in on scroll; halfway through, their text has less contrast than it ends up with.
    reducedMotion: "reduce",
  });
  const page = await context.newPage();
  // Third-party scripts (analytics, the captcha) are not part of the page under test.
  await page.route(/^https?:\/\/(?!127\.0\.0\.1)/, (route) => route.abort());
  await page.goto(base + path, { waitUntil: "load" });
  if (widths.length > 0) {
    await page.evaluate(flattenBackgrounds);
    await page.addScriptTag({ content: axeSource });
  }
  for (const width of widths) {
    await page.setViewportSize({ width, height: 800 });
    const { violations, incomplete } = await page.evaluate(async (values) => {
      const { violations, incomplete } = await window.axe.run(document, {
        runOnly: { type: "tag", values },
        // Not a WCAG criterion, but people with a screen reader move through a page by its headings.
        rules: { "heading-order": { enabled: true } },
        resultTypes: ["violations", "incomplete"],
      });
      return { violations, incomplete };
    }, TAGS);
    unmeasured += incomplete.find((v) => v.id === "color-contrast")?.nodes.length ?? 0;
    const where = `${path} ${colorScheme} ${width}px`;
    for (const v of violations)
      for (const node of v.nodes)
        if (!allowed(v.id, node.target.join(" ")))
          note(`${v.id}: ${node.target.join(" ")}: ${v.help}`, where);
  }
  await page.setViewportSize({ width: 320, height: 800 });
  const extra = await page.evaluate(async () => {
    // Right after a resize some pages are still laid out for the old width: wait for two frames.
    for (let i = 0; i < 2; i++) await new Promise((done) => window.requestAnimationFrame(done));
    return document.documentElement.scrollWidth - document.documentElement.clientWidth;
  });
  if (extra > 1) note(`reflow: the page scrolls sideways by ${extra}px at 320px`, `${path} ${colorScheme}`);
  await context.close();
}

const queue = [
  ...list.flatMap((path) => ["light", "dark"].map((colorScheme) => [path, colorScheme, WIDTHS])),
  // Whether a page scrolls sideways depends on its content, not on its template, and is quick to see.
  ...(named.length > 0 ? [] : pages(root))
    .filter((path) => !list.includes(path))
    .map((path) => [path, "dark", []]),
];
const total = new Set(queue.map(([path]) => path)).size;
// One worker per core: the time goes into axe, which keeps a core busy.
await Promise.all(
  Array.from({ length: availableParallelism() }, async () => {
    for (let job = queue.shift(); job; job = queue.shift()) await check(...job);
  }),
);
await browser.close();
close();

console.log(
  `${list.length} pages through axe, ${total} at 320 px, contrast not measured for ${unmeasured} texts`,
);
if (found.size > 0) {
  for (const [key, where] of found)
    console.error(
      `${key}\n    ${where.slice(0, 4).join("; ")}${where.length > 4 ? ` (+${where.length - 4})` : ""}`,
    );
  console.error(`${found.size} accessibility problems`);
  process.exit(1);
}
