/* global window, document, localStorage, sessionStorage, indexedDB, fetch, File, DataTransfer, DragEvent -- these lines run inside the page under test. */
// Checks the HAR viewer of the built site in Chromium, under the site's own Content-Security-Policy: an opened file
// makes no request and leaves nothing in storage, its text never becomes HTML, a saved clean copy has no secrets,
// and bad files get a message. Run after `pnpm build`: pnpm har
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { join } from "node:path";
import { chromium } from "@playwright/test";
import { distRoot, serveDist } from "./static-server.mjs";

if (!existsSync(join(distRoot, "_headers"))) {
  console.error("dist is missing: run `pnpm build` first.");
  process.exit(1);
}
const csp = /Content-Security-Policy: (.*)/.exec(readFileSync(join(distRoot, "_headers"), "utf8"))?.[1];
assert(csp, "dist/_headers has no Content-Security-Policy");
const axeSource = readFileSync(createRequire(import.meta.url).resolve("axe-core/axe.min.js"), "utf8");

const SECRET = "Qx7-Zt93-Lm40-Secret";
const ATTACK = `"><img src=x onerror="window.hacked=1"><script>window.hacked=1</script>`;
const hostile = {
  log: {
    version: "1.2",
    entries: [
      {
        startedDateTime: "2026-12-05T10:15:02.120Z",
        time: 1820,
        request: {
          method: `GET${ATTACK}`,
          url: `https://leak.example/a?access_token=${SECRET}&x=${ATTACK}`,
          headers: [
            { name: "Cookie", value: `sid=${SECRET}` },
            { name: "Authorization", value: `Bearer ${SECRET}` },
            { name: `X-${ATTACK}`, value: ATTACK },
          ],
          queryString: [{ name: "access_token", value: SECRET }],
          cookies: [{ name: "sid", value: SECRET }],
        },
        response: {
          status: 200,
          statusText: ATTACK,
          headers: [{ name: "X-Custom", value: SECRET }],
          content: {
            size: 2048,
            mimeType: "text/html",
            text: `<link rel="stylesheet" href="https://leak.example/s.css">${ATTACK}Привет ${SECRET}`,
          },
        },
        timings: { wait: 1800, receive: 20 },
      },
      { request: { method: "POST", url: "https://api.example/orders" }, response: { status: 503 }, time: 9 },
      null,
      ...Array.from({ length: 700 }, (_, i) => ({
        request: { method: "GET", url: `https://cdn.example/${i}.png` },
        response: { status: 200, content: { mimeType: "image/png", size: 10 } },
      })),
    ],
  },
};
const asFile = (name, body) => ({ name, mimeType: "application/json", buffer: Buffer.from(body) });

const { base, close } = await serveDist();
const browser = await chromium.launch();
try {
  const context = await browser.newContext({ locale: "en-US", acceptDownloads: true });
  const page = await context.newPage();
  // The static server sends no headers, so the page gets the policy visitors get.
  await page.route("**/tools/har-viewer/", async (route) => {
    const response = await route.fetch();
    await route.fulfill({ response, headers: { ...response.headers(), "content-security-policy": csp } });
  });
  const requests = [];
  const errors = [];
  page.on("request", (request) => requests.push(request.url()));
  page.on("websocket", (socket) => requests.push(socket.url()));
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto(`${base}/tools/har-viewer/`, { waitUntil: "networkidle" });
  assert(requests.length > 0, "the request log works");

  const stored = () =>
    page.evaluate(async () => ({
      local: JSON.stringify(localStorage),
      session: JSON.stringify(sessionStorage),
      cookies: document.cookie,
      databases: (await indexedDB.databases()).length,
    }));
  const storedBefore = await stored();
  requests.length = 0;
  const input = page.locator("[data-file]");
  const message = page.locator("[data-message]");
  const rows = page.locator("[data-rows] > tr");

  // Files that cannot be opened.
  for (const [name, body, expected] of [
    ["empty.har", "", /empty/],
    ["cut.har", '{"log":{"entries":[{', /not valid JSON/],
    ["other.json", '{"a":1}', /not a HAR file/],
  ]) {
    await input.setInputFiles(asFile(name, body));
    await message.filter({ hasText: expected }).waitFor();
    assert(await page.locator("[data-opened]").isHidden(), `${name} shows no list`);
  }
  // A file over the limit is refused by its size alone, before it is read.
  await page.evaluate(() => {
    const file = new File(["{}"], "huge.har");
    Object.defineProperty(file, "size", { value: 300 * 1024 * 1024 });
    Object.defineProperty(file, "text", { value: () => (window.hacked = 1) });
    const event = new Event("drop", { bubbles: true, cancelable: true });
    Object.defineProperty(event, "dataTransfer", { value: { files: [file] } });
    document.querySelector("[data-drop]").dispatchEvent(event);
  });
  await message.filter({ hasText: "300 MB" }).waitFor();

  // The hostile file opens as text.
  await input.setInputFiles(asFile("shop.har", JSON.stringify(hostile)));
  await page.locator("[data-opened]").waitFor();
  assert.match(await page.locator("[data-summary]").innerText(), /703 requests/);
  assert.equal(await rows.count(), 300, "a long list comes in parts");
  await page.locator("[data-more]").click();
  assert.equal(await rows.count(), 600);
  await rows.first().locator("button").click();
  const details = page.locator(".details");
  assert.match(await details.innerText(), /onerror=/, "markup from the file is shown as text");
  assert.equal(await page.locator(".viewer :is(img, script, link, iframe)").count(), 0);

  // axe and the width of a phone, with a request open.
  await page.evaluate(axeSource);
  const violations = await page.evaluate(async () =>
    (await window.axe.run(document.querySelector(".viewer"))).violations.map(
      (v) => `${v.id}: ${v.nodes[0]?.target.join(" ")}`,
    ),
  );
  assert.deepEqual(violations, []);
  await page.setViewportSize({ width: 320, height: 800 });
  await rows.first().locator("button").click();
  await rows.first().locator("button").click();
  const width = await page.evaluate(() => document.documentElement.scrollWidth);
  assert(width <= 320, `the page is ${width} px wide on a 320 px screen`);
  const address = await rows.first().locator("button").boundingBox();
  assert(address && address.width >= 90, `an address has ${address?.width} px on a 320 px screen`);
  await page.setViewportSize({ width: 1280, height: 800 });

  // Search and filters.
  const shown = page.locator("[data-shown]");
  await page.locator("[data-status]").selectOption("5");
  await shown.filter({ hasText: "1 of 1" }).waitFor();
  await page.locator("[data-status]").selectOption("all");
  await page.locator("[data-type]").selectOption("image");
  await shown.filter({ hasText: "of 700" }).waitFor();
  await page.locator("[data-search]").fill("/699.png");
  await shown.filter({ hasText: "1 of 1" }).waitFor();
  await page.locator("[data-type]").selectOption("all");
  await page.locator("[data-search]").fill("");
  await shown.filter({ hasText: "of 703" }).waitFor();

  // The clean copy, as shown and as saved.
  await page.locator("[data-clean]").click();
  await page.locator("[data-save]").waitFor();
  await rows.first().locator("button").click();
  assert(!(await page.locator(".viewer").innerText()).includes(SECRET), "the list shows the clean copy");
  const [download] = await Promise.all([page.waitForEvent("download"), page.locator("[data-save]").click()]);
  assert.equal(download.suggestedFilename(), "shop-clean.har");
  const saved = readFileSync(await download.path(), "utf8");
  assert(!saved.includes(SECRET), "the saved copy has no secret");
  assert.equal(JSON.parse(saved).log.entries.length, 703);
  await page.locator("[data-bodies]").check();
  assert(await page.locator("[data-save]").isHidden(), "another option needs another cleaning");

  // Nothing left the page, and the browser refuses to let it.
  assert.deepEqual(
    requests.filter((url) => !url.startsWith("blob:")),
    [],
    "an opened file makes no request",
  );
  assert.equal(await page.evaluate(() => window.hacked), undefined, "nothing in the file ran");
  assert.deepEqual(await stored(), storedBefore, "an opened file leaves nothing in storage");
  const blocked = await page.evaluate(() =>
    fetch("/version.json").then(
      () => false,
      () => true,
    ),
  );
  assert(blocked, "the page has cut off its own network");
  assert.deepEqual(errors, []);

  // How long a large file keeps the tab busy: shown for information. The file is made in the page, because handing
  // it over from here takes longer than the cleaning.
  const megabytes = await page.evaluate(() => {
    const entries = Array.from({ length: 4000 }, (_, i) => ({
      request: { method: "GET", url: `https://api.example/${i}?token=t${i}`, headers: [] },
      response: {
        status: 200,
        content: {
          mimeType: "application/json",
          text: JSON.stringify({ id: i, text: "lorem ipsum ".repeat(900) }),
        },
      },
    }));
    const file = new File([JSON.stringify({ log: { version: "1.2", entries } })], "big.har");
    const dataTransfer = new DataTransfer();
    dataTransfer.items.add(file);
    document
      .querySelector("[data-drop]")
      .dispatchEvent(new DragEvent("drop", { dataTransfer, bubbles: true }));
    return Math.round(file.size / 1e6);
  });
  await page.locator("[data-summary]").filter({ hasText: "4,000 requests" }).waitFor();
  await page.locator("[data-bodies]").uncheck();
  const started = Date.now();
  await page.locator("[data-clean]").click();
  await page.locator("[data-save]").waitFor({ timeout: 60_000 });
  console.warn(`HAR viewer: all checks passed; cleaning ${megabytes} MB took ${Date.now() - started} ms`);
} finally {
  await browser.close();
  close();
}
