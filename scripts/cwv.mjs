/* global window -- these lines run inside the page under test. */
// Core Web Vitals budget of the built site. Each page template loads in Chromium with
// the Lighthouse mobile profile (412x823, 4x CPU slowdown, 150 ms RTT, 1.6 Mbit/s down) three times; the
// median must stay within LCP < 1800 ms, TBT < 60 ms (lab stand-in for INP) and CLS < 0.01. Run after
// `pnpm build`:
//   pnpm cwv
// Needs a Chromium for Playwright (`pnpm exec playwright install chromium` once).
import { chromium, devices } from "@playwright/test";
import { existsSync } from "node:fs";
import { join } from "node:path";
import { distRoot, serveDist } from "./static-server.mjs";

const BUDGET = { lcp: 1800, tbt: 60, cls: 0.01 };
const RUNS = 3;
/** One page per template; a missing page is reported and skipped. */
const TEMPLATES = [
  { name: "home", path: "/" },
  { name: "home ru", path: "/ru/" },
  { name: "home uk", path: "/uk/" },
  { name: "pricing", path: "/pricing/" },
  { name: "content", path: "/security/" },
  { name: "docs", path: "/docs/" },
  { name: "comparison", path: "/compare/mirage-vs-adspower/" },
  { name: "blog article", path: "/blog/what-is-an-antidetect-browser/" },
  { name: "feature", path: "/features/proxy-manager/" },
  { name: "feature sync", path: "/features/cloud-sync/" },
  { name: "check", path: "/check/" },
];

if (!existsSync(distRoot)) {
  console.error("dist is missing: run `pnpm build` first.");
  process.exit(1);
}

/** Collects LCP, layout shifts and long tasks from the first byte on. */
function observe() {
  const w = /** @type {any} */ (window);
  w.__cwv = { lcp: 0, cls: 0, longTasks: [], fcp: 0 };
  new PerformanceObserver((list) => {
    for (const e of list.getEntries()) w.__cwv.lcp = e.startTime;
  }).observe({ type: "largest-contentful-paint", buffered: true });
  new PerformanceObserver((list) => {
    for (const e of /** @type {any[]} */ (list.getEntries())) if (!e.hadRecentInput) w.__cwv.cls += e.value;
  }).observe({ type: "layout-shift", buffered: true });
  new PerformanceObserver((list) => {
    for (const e of list.getEntries()) w.__cwv.longTasks.push({ start: e.startTime, duration: e.duration });
  }).observe({ type: "longtask" });
  new PerformanceObserver((list) => {
    for (const e of list.getEntries()) if (e.name === "first-contentful-paint") w.__cwv.fcp = e.startTime;
  }).observe({ type: "paint", buffered: true });
}

const median = (xs) => [...xs].sort((a, b) => a - b)[Math.floor(xs.length / 2)];

const { base, close } = await serveDist();
const browser = await chromium.launch();
const failures = [];
const rows = [];
for (const template of TEMPLATES) {
  const file = join(distRoot, template.path, "index.html");
  if (!existsSync(file)) {
    rows.push(`${template.name.padEnd(14)} ${template.path.padEnd(14)} skipped: no such page yet`);
    continue;
  }
  const runs = [];
  for (let i = 0; i < RUNS; i++) {
    const context = await browser.newContext({
      ...devices["Moto G4"],
      viewport: { width: 412, height: 823 },
    });
    const page = await context.newPage();
    // Third-party scripts (analytics, the captcha) are not part of the page under test.
    await page.route(/^https?:\/\/(?!127\.0\.0\.1)/, (route) => route.abort());
    const cdp = await context.newCDPSession(page);
    await cdp.send("Network.enable");
    await cdp.send("Network.emulateNetworkConditions", {
      offline: false,
      latency: 150,
      downloadThroughput: (1.6 * 1024 * 1024) / 8,
      uploadThroughput: (750 * 1024) / 8,
    });
    await cdp.send("Emulation.setCPUThrottlingRate", { rate: 4 });
    await page.addInitScript(observe);
    await page.goto(base + template.path, { waitUntil: "load" });
    await page.waitForTimeout(1500);
    const m = await page.evaluate(() => /** @type {any} */ (window).__cwv);
    const tbt = m.longTasks
      .filter((t) => t.start >= m.fcp)
      .reduce((sum, t) => sum + Math.max(0, t.duration - 50), 0);
    runs.push({ lcp: m.lcp, tbt, cls: m.cls });
    await context.close();
  }
  const result = {
    lcp: median(runs.map((r) => r.lcp)),
    tbt: median(runs.map((r) => r.tbt)),
    cls: median(runs.map((r) => r.cls)),
  };
  rows.push(
    `${template.name.padEnd(14)} ${template.path.padEnd(14)} LCP ${Math.round(result.lcp)} ms  TBT ${Math.round(result.tbt)} ms  CLS ${result.cls.toFixed(3)}`,
  );
  for (const key of /** @type {const} */ (["lcp", "tbt", "cls"]))
    if (result[key] >= BUDGET[key])
      failures.push(
        `${template.path}: ${key.toUpperCase()} ${result[key]} is over the budget ${BUDGET[key]}`,
      );
}
await browser.close();
close();

console.log(rows.join("\n"));
if (failures.length > 0) {
  console.error(failures.join("\n"));
  process.exit(1);
}
console.log(
  `Core Web Vitals within budget (LCP < ${BUDGET.lcp} ms, TBT < ${BUDGET.tbt} ms, CLS < ${BUDGET.cls})`,
);
