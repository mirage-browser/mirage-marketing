// Languages of the documentation: what search engines are told about pages that are not translated yet.
import { globSync, readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { honestHead, splitLocale, translatedPages } from "../docs-site/src/lib/locales.js";
import { englishPages } from "../docs-site/src/lib/llms.mjs";

const root = fileURLToPath(new URL("../", import.meta.url));
const ids = ["index", "install", "guides/teams", "help/index", "ru/index", "ru/help/index", "es/install"];
const alternate = (hreflang: string) => ({
  tag: "link",
  attrs: { rel: "alternate", hreflang, href: `/${hreflang}` },
});
const head = [
  { tag: "title", content: "Teams" },
  { tag: "link", attrs: { rel: "canonical", href: "https://example.com/docs/es/guides/teams/" } },
  { tag: "meta", attrs: { property: "og:url", content: "https://example.com/docs/es/guides/teams/" } },
  { tag: "meta", attrs: { property: "og:locale", content: "es" } },
  ...["en", "ru", "es", "pt-BR", "x-default"].map(alternate),
];
const alternates = (els: { attrs?: Record<string, string> }[]) =>
  els.flatMap((el) => (el.attrs?.rel === "alternate" ? [el.attrs.hreflang] : []));

describe("documentation languages", () => {
  const pages = translatedPages(ids);

  it("splits the locale from ids and paths", () => {
    expect(splitLocale("es/guides/teams")).toEqual({ locale: "es", page: "guides/teams" });
    expect(splitLocale("/ru/")).toEqual({ locale: "ru", page: "" });
    expect(splitLocale("/guides/teams/")).toEqual({ locale: null, page: "guides/teams" });
    expect(splitLocale("")).toEqual({ locale: null, page: "" });
  });

  it("names only the languages a page is written in", () => {
    expect(pages.languages("")).toEqual(["en", "ru"]);
    expect(pages.languages("help")).toEqual(["en", "ru"]);
    expect(pages.languages("install")).toEqual(["en", "es"]);
    expect(pages.languages("guides/teams")).toEqual(["en"]);
  });

  it("finds the English copies under other languages", () => {
    expect(["/es/guides/teams/", "/pt/", "/ru/install/"].filter(pages.isFallback)).toHaveLength(3);
    expect(["/", "/guides/teams/", "/es/install/", "/ru/help/"].filter(pages.isFallback)).toEqual([]);
  });

  it("points a copy to the English page and drops its languages", () => {
    const copyOf = "https://example.com/docs/guides/teams/";
    const out = honestHead(head, { languages: ["en", "ru"], copyOf });
    expect(alternates(out)).toEqual([]);
    expect(out).toContainEqual({ tag: "link", attrs: { rel: "canonical", href: copyOf } });
    expect(out).toContainEqual({ tag: "meta", attrs: { property: "og:url", content: copyOf } });
    expect(out).toContainEqual({ tag: "meta", attrs: { property: "og:locale", content: "en" } });
    expect(out[0]).toEqual(head[0]);
  });

  it("keeps the alternates of a translated page and leaves the rest alone", () => {
    const out = honestHead(head, { languages: ["en", "es"], copyOf: null });
    expect(alternates(out)).toEqual(["en", "es", "x-default"]);
    expect(out.slice(0, 4)).toEqual(head.slice(0, 4));
  });

  it("keeps every translation out of llms.txt", () => {
    expect(englishPages(ids.map((id) => ({ id, title: id }))).map((p) => p.id)).toEqual(ids.slice(0, 4));
  });
});

describe("documentation sidebar", () => {
  it("links every page, so none can be reached only by its address", () => {
    const config = readFileSync(`${root}docs-site/astro.config.ts`, "utf8");
    const missing = globSync("**/*.md", { cwd: `${root}content/docs` })
      .map((file) => file.replaceAll("\\", "/").replace(/(\/index)?\.md$/, ""))
      .filter((id) => id !== "index" && splitLocale(id).locale === null)
      .filter((id) => !config.includes(`"${id}"`));
    expect(missing).toEqual([]);
  });
});
