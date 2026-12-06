// The site-wide link preview, public/og.png: the name, the one-line pitch and the real profiles screen
// (public/app/en/profiles-crop-2432.webp), so a shared link shows the product, not only a logo.
// Run after the app screens change: `node scripts/og-site.mjs`. The PNG is committed.
import { chromium } from "@playwright/test";
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../", import.meta.url));
const require = createRequire(import.meta.url);
const inter = require.resolve("@fontsource-variable/inter/files/inter-latin-wght-normal.woff2");
const data = (file, type) => `data:${type};base64,${readFileSync(file).toString("base64")}`;
const mark = data(`${root}public/favicon.svg`, "image/svg+xml");
const shot = data(`${root}public/app/en/profiles-crop-2432.webp`, "image/webp");

const html = `<!doctype html><html><head><style>
  @font-face { font-family: Inter; src: url("${data(inter, "font/woff2")}") format("woff2"); font-weight: 100 900; }
  html, body { margin: 0; }
  body { width: 1200px; height: 630px; overflow: hidden; position: relative; background: #0F1416; font-family: Inter, sans-serif; }
  body::before { content: ""; position: absolute; inset: 0; background: radial-gradient(60% 70% at 85% 100%, rgb(44 197 189 / 0.18), transparent 70%); }
  header { position: absolute; left: 72px; top: 60px; right: 72px; }
  .name { display: flex; align-items: center; gap: 20px; }
  .name img { width: 64px; height: 64px; }
  h1 { margin: 0; color: #E6EEF0; font-size: 60px; font-weight: 700; letter-spacing: -0.02em; }
  p { margin: 18px 0 0; color: #2CC5BD; font-size: 30px; font-weight: 500; }
  .shot { position: absolute; left: 72px; top: 252px; width: 1216px; border-radius: 14px 0 0 0;
    border: 1px solid rgb(230 238 240 / 0.14); box-shadow: 0 30px 80px rgb(0 0 0 / 0.6); }
</style></head><body>
  <header>
    <div class="name"><img src="${mark}" alt=""><h1>Mirage Browser</h1></div>
    <p>Isolated browser profiles for teams and automation</p>
  </header>
  <img class="shot" src="${shot}" alt="">
</body></html>`;

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
await page.setContent(html, { waitUntil: "load" });
await page.evaluate(() => globalThis.document.fonts.ready);
await page.screenshot({ path: `${root}public/og.png` });
await browser.close();
console.log("public/og.png 1200x630");
