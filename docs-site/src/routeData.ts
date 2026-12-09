// Structured data for every documentation page: a TechArticle with its breadcrumb, so search engines
// and AI assistants read what the page is, in which language, and where it sits. The site's own pages
// carry theirs from src/lib/seo.ts; JSON-LD is not executable, so the CSP hashes skip it.
import { defineRouteMiddleware } from "@astrojs/starlight/route-data";

export const onRequest = defineRouteMiddleware((context) => {
  const route = context.locals.starlightRoute;
  const site = context.site ?? context.url;
  const url = new URL(context.url.pathname, site).href;
  const docsHome = new URL(route.locale ? `/docs/${route.locale}/` : "/docs/", site).href;
  const { title, description } = route.entry.data;
  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "TechArticle",
        headline: title,
        ...(description ? { description } : {}),
        inLanguage: route.lang,
        url,
        isPartOf: { "@type": "WebSite", name: "Mirage Browser documentation", url: docsHome },
        publisher: { "@type": "Organization", name: "Mirage Browser", url: new URL("/", site).href },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Docs", item: docsHome },
          ...(url === docsHome ? [] : [{ "@type": "ListItem", position: 2, name: title, item: url }]),
        ],
      },
    ],
  };
  route.head.push({
    tag: "script",
    attrs: { type: "application/ld+json" },
    // "<" escaped so a title can never close the script element.
    content: JSON.stringify(graph).replace(/</g, "\\u003c"),
  });
});
