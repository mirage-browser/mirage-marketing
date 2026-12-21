import sitemap from "@astrojs/sitemap";
import starlight from "@astrojs/starlight";
import { defineConfig, passthroughImageService } from "astro/config";
import { globSync } from "node:fs";
import { TRANSLATIONS, translatedPages } from "./src/lib/locales.js";
import rehypeScrollableTables from "./src/lib/rehype-scrollable-tables.mjs";

// The site serves the docs under /docs/ (scripts/merge-docs.mjs), so canonical links and the sitemap use
// the site's own address. Previews are not indexed, like the site.
const site = process.env.MIRAGE_SITE_URL ?? "https://mirage-browser.app";
const publish = process.env.MIRAGE_SITE_PUBLISH === "1";
const { isFallback } = translatedPages(
  globSync("**/*.md", { cwd: new URL("../content/docs/", import.meta.url) }).map((file) =>
    file.replaceAll("\\", "/").replace(/\.md$/, ""),
  ),
);

export default defineConfig({
  site,
  base: "/docs",
  // The site build picks the bundle up from here.
  outDir: "../docs-dist",
  trailingSlash: "always",
  image: { service: passthroughImageService() },
  devToolbar: { enabled: false },
  // Wide tables scroll inside a focusable region.
  markdown: { rehypePlugins: [rehypeScrollableTables] },
  integrations: [
    // Starlight's own sitemap without the untranslated copies: it would list each English page three times.
    sitemap({
      filter: (page) => !isFallback(new URL(page).pathname.replace(/^\/docs/, "")),
      i18n: { defaultLocale: "root", locales: { root: "en", ...TRANSLATIONS } },
    }),
    starlight({
      title: "Mirage Browser",
      description: "Guides and API reference for Mirage Browser.",
      logo: { src: "./logo/mark-small.svg", alt: "" },
      favicon: "/favicon.svg",
      defaultLocale: "root",
      locales: {
        root: { label: "English", lang: "en" },
        ru: { label: "Русский", lang: TRANSLATIONS.ru },
        es: { label: "Español", lang: TRANSLATIONS.es },
        pt: { label: "Português", lang: TRANSLATIONS.pt },
      },
      customCss: ["./src/styles/theme.css"],
      routeMiddleware: "./src/routeData.ts",
      // Long code lines wrap instead of scrolling sideways: a 320 px screen reads them without a
      // horizontal scroll that the keyboard cannot reach (WCAG 1.4.10, 2.1.1).
      expressiveCode: { defaultProps: { wrap: true, preserveIndent: true } },
      // No telemetry, no external requests: pagefind search runs locally in the browser.
      pagefind: true,
      lastUpdated: false,
      head: publish ? [] : [{ tag: "meta", attrs: { name: "robots", content: "noindex" } }],
      sidebar: [
        {
          label: "Start",
          translations: { ru: "Начало", es: "Inicio", pt: "Início" },
          items: ["install", "updates"],
        },
        {
          label: "Guides",
          translations: { ru: "Работа в приложении", es: "Guías", pt: "Guias" },
          items: [
            "guides/profiles",
            "guides/proxies",
            "guides/migration",
            "guides/extensions-cookies",
            "guides/cloud",
            "guides/synchronizer",
            "guides/recordings",
            "guides/teams",
            "guides/plans",
            "guides/check-page",
          ],
        },
        {
          label: "Help",
          translations: { ru: "Помощь", es: "Ayuda", pt: "Ajuda" },
          items: ["help", "help/startup", "help/antivirus", "help/data"],
        },
        {
          label: "Automation",
          translations: { ru: "Автоматизация", es: "Automatización", pt: "Automação" },
          items: [
            "automation",
            "automation/sdk",
            "automation/cli",
            "automation/agents",
            "automation/scenarios",
            "automation/assistant",
            "automation/webhooks",
            "automation/connectors",
            "automation/telegram",
            "automation/cloud",
            "automation/cloud-rest-api",
            "automation/remote-commands",
            "automation/headless",
            "automation/runner-farm",
            "automation/dolphin",
          ],
        },
        {
          label: "Self-hosted server",
          translations: { ru: "Свой сервер", es: "Servidor propio", pt: "Servidor próprio" },
          items: ["self-hosted"],
        },
        {
          label: "Reference",
          translations: { ru: "Справочник", es: "Referencia", pt: "Referência" },
          items: ["reference/local-api"],
        },
        {
          label: "Privacy and data",
          translations: { ru: "Приватность и данные", es: "Privacidad y datos", pt: "Privacidade e dados" },
          items: ["privacy", "licenses"],
        },
      ],
    }),
  ],
});
