// Structured data for every documentation page: a TechArticle with its breadcrumb, so search engines
// and AI assistants read what the page is, in which language, and where it sits. The site's own pages
// carry theirs from src/lib/seo.ts; JSON-LD is not executable, so the CSP hashes skip it.
// A page without a translation is served in English under the other language's address; its head names
// the English page (lib/locales.ts), so search engines do not see the same text as three pages.
import { defineRouteMiddleware } from "@astrojs/starlight/route-data";
import { getCollection } from "astro:content";
import interLatinUrl from "@fontsource-variable/inter/files/inter-latin-wght-normal.woff2?url";
import interCyrillicUrl from "@fontsource-variable/inter/files/inter-cyrillic-wght-normal.woff2?url";
import { honestHead, splitLocale, translatedPages } from "./lib/locales.js";

export const onRequest = defineRouteMiddleware(async (context) => {
  const route = context.locals.starlightRoute;
  const site = context.site ?? context.url;
  const { page } = splitLocale(context.url.pathname.replace(/^\/docs/, ""));
  const locale = route.isFallback ? undefined : route.locale;
  const docsHome = new URL(locale ? `/docs/${locale}/` : "/docs/", site).href;
  const url = new URL(page ? `${page}/` : "", docsHome).href;
  const { languages } = translatedPages((await getCollection("docs")).map((entry) => entry.id));
  route.head = honestHead(route.head, {
    languages: languages(page),
    copyOf: route.isFallback ? url : null,
  });
  route.head.unshift({
    tag: "link",
    attrs: { rel: "preload", as: "font", type: "font/woff2", href: interLatinUrl, crossorigin: "" },
  });
  if (locale === "ru") {
    route.head.unshift({
      tag: "link",
      attrs: { rel: "preload", as: "font", type: "font/woff2", href: interCyrillicUrl, crossorigin: "" },
    });
  }
  const { title, description } = route.entry.data;
  const siteRoot = new URL("/", site).href;
  const siteHome = new URL(locale ? `/${locale}/` : "/", site).href;
  const org = { "@type": "Organization", "@id": `${siteRoot}#org`, name: "Mirage Browser", url: siteRoot };
  const objects = [
    {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      headline: title,
      ...(description ? { description } : {}),
      inLanguage: route.isFallback ? "en" : route.lang,
      url,
      mainEntityOfPage: url,
      isPartOf: { "@type": "WebSite", name: "Mirage Browser documentation", url: docsHome },
      publisher: org,
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Mirage Browser", item: siteHome },
        { "@type": "ListItem", position: 2, name: "Docs", item: docsHome },
        ...(url === docsHome ? [] : [{ "@type": "ListItem", position: 3, name: title, item: url }]),
      ],
    },
  ];
  // One script per object, like the site's pages; "<" escaped so a title can never close the element.
  for (const data of objects) {
    route.head.push({
      tag: "script",
      attrs: { type: "application/ld+json" },
      content: JSON.stringify(data).replace(/</g, "\\u003c"),
    });
  }
});
