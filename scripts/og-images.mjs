// Link previews of the built site: a 1200×630 PNG with the page title, in its language, with what kind of page it
// is. Each page's og:image (ogImagePath in lib/seo) says where its preview goes; pages that point at the site-wide
// /og.png get none. Runs after `astro build`. Text is drawn by satori into paths, so the result does not depend on system fonts.
import { Resvg } from "@resvg/resvg-js";
import { mkdirSync, readFileSync, readdirSync, statSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, join, relative } from "node:path";
import satori from "satori";
import { distRoot } from "./static-server.mjs";

const require = createRequire(import.meta.url);
const font = (file) => readFileSync(require.resolve(`@fontsource/inter/files/${file}`));
// Satori keeps one font per name and weight, so each subset gets its own name and the card lists them all.
const SUBSETS = ["latin", "latin-ext", "cyrillic"];
const fonts = [400, 700].flatMap((weight) =>
  SUBSETS.map((subset) => ({
    name: `Inter ${subset}`,
    weight,
    style: "normal",
    data: font(`inter-${subset}-${weight}-normal.woff`),
  })),
);
const logo = `data:image/svg+xml;base64,${readFileSync(join(distRoot, "favicon.svg")).toString("base64")}`;

/** Built folders without pages, not worth walking. */
const SKIP = new Set(["_astro", "app", "og", "pagefind"]);
const LOCALES = new Set(["ru", "uk", "pt", "es"]);

/** What kind of page it is, by the first part of its path, in the page language. */
const KINDS = {
  "": {
    en: "Antidetect browser",
    ru: "Антидетект-браузер",
    uk: "Антидетект-браузер",
    pt: "Navegador antidetect",
    es: "Navegador antidetect",
  },
  blog: { en: "Blog", ru: "Блог", uk: "Блог", pt: "Blog", es: "Blog" },
  compare: { en: "Comparison", ru: "Сравнение", uk: "Порівняння", pt: "Comparação", es: "Comparativa" },
  features: { en: "Features", ru: "Функции", uk: "Функції", pt: "Recursos", es: "Funciones" },
  "use-cases": { en: "Use cases", ru: "Сценарии", uk: "Сценарії", pt: "Casos de uso", es: "Casos de uso" },
  pricing: { en: "Pricing", ru: "Тарифы", uk: "Тарифи", pt: "Preços", es: "Precios" },
  security: { en: "Security", ru: "Безопасность", uk: "Безпека", pt: "Segurança", es: "Seguridad" },
  check: {
    en: "Browser check",
    ru: "Проверка браузера",
    uk: "Перевірка браузера",
    pt: "Verificação",
    es: "Comprobación",
  },
  download: { en: "Download", ru: "Скачать", uk: "Завантажити", pt: "Baixar", es: "Descargar" },
  roadmap: { en: "Roadmap", ru: "Дорожная карта", uk: "Дорожня карта", pt: "Roteiro", es: "Hoja de ruta" },
  legal: { en: "Legal", ru: "Документы", uk: "Документи", pt: "Legal", es: "Legal" },
  support: { en: "Support", ru: "Поддержка", uk: "Підтримка", pt: "Suporte", es: "Soporte" },
  telemetry: { en: "Telemetry", ru: "Телеметрия", uk: "Телеметрія", pt: "Telemetria", es: "Telemetría" },
};

/** Every index.html of the site, as its directory relative to dist ("" for the home page). */
function pages(dir) {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) return dir === distRoot && SKIP.has(name) ? [] : pages(path);
    return name === "index.html" ? [relative(distRoot, dir)] : [];
  });
}

const decode = (s) =>
  s
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&amp;/g, "&");

function card({ title, kind }) {
  const size = title.length > 70 ? 52 : title.length > 45 ? 60 : 68;
  return {
    type: "div",
    props: {
      style: {
        width: 1200,
        height: 630,
        boxSizing: "border-box",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "64px 72px",
        background: "radial-gradient(900px 520px at 100% 0%, #123432, #0F1416 70%)",
        color: "#E6EEF0",
        fontFamily: SUBSETS.map((subset) => `Inter ${subset}`).join(", "),
      },
      children: [
        {
          type: "div",
          props: {
            style: { display: "flex", alignItems: "center", justifyContent: "space-between" },
            children: [
              {
                type: "div",
                props: {
                  style: { display: "flex", alignItems: "center", gap: 18, fontSize: 32, fontWeight: 700 },
                  children: [{ type: "img", props: { src: logo, width: 56, height: 56 } }, "Mirage Browser"],
                },
              },
              {
                type: "div",
                props: {
                  style: {
                    fontSize: 26,
                    color: "#2CC5BD",
                    border: "2px solid #2CC5BD",
                    borderRadius: 999,
                    padding: "8px 22px",
                  },
                  children: kind,
                },
              },
            ],
          },
        },
        {
          type: "div",
          props: {
            style: {
              fontSize: size,
              fontWeight: 700,
              lineHeight: 1.12,
              letterSpacing: -1.5,
              display: "flex",
            },
            children: title,
          },
        },
        {
          type: "div",
          props: {
            style: { display: "flex", alignItems: "center", gap: 20, fontSize: 26, color: "#9FB0B5" },
            children: [
              {
                type: "div",
                props: { style: { width: 64, height: 6, borderRadius: 3, background: "#2CC5BD" } },
              },
              { type: "div", props: { children: "mirage-browser.app" } },
            ],
          },
        },
      ],
    },
  };
}

const started = Date.now();
let count = 0;
for (const dir of pages(distRoot)) {
  const html = readFileSync(join(distRoot, dir, "index.html"), "utf8");
  const image = html.match(/<meta property="og:image" content="([^"]*)"/)?.[1];
  const raw = html.match(/<meta property="og:title" content="([^"]*)"/)?.[1];
  // Every structured-data block must parse and name its schema.org type, or the build fails.
  for (const [, json] of html.matchAll(/<script type="application\/ld\+json">([^<]*)<\/script>/g)) {
    const data = JSON.parse(json);
    if (data["@context"] !== "https://schema.org" || !data["@type"])
      throw new Error(`${dir || "/"}: JSON-LD without @context or @type`);
  }
  const target = image && new URL(image).pathname;
  if (!raw || !target?.startsWith("/og/")) continue;
  const parts = dir.split("/").filter(Boolean);
  const locale = LOCALES.has(parts[0]) ? parts.shift() : "en";
  const kind = (KINDS[parts[0] ?? ""] ?? KINDS[""])[locale];
  const title = decode(raw).replace(/ · Mirage Browser$/, "");
  const svg = await satori(card({ title, kind }), { width: 1200, height: 630, fonts });
  const png = new Resvg(svg, { fitTo: { mode: "width", value: 1200 } }).render().asPng();
  const out = join(distRoot, target);
  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, png);
  count += 1;
}
console.log(`og images: ${count} pages in ${((Date.now() - started) / 1000).toFixed(1)} s`);
