// The documentation is a Starlight project in docs-site/ that builds into docs-dist/; scripts/merge-docs.mjs
// copies it under /docs/. A site build without the bundle must not link to pages that do not exist.
import { parseFrontmatter } from "@astrojs/markdown-remark";
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";

export const HAS_DOCS = existsSync(join(process.cwd(), "docs-dist"));

/** Address of a documentation page in this locale, or null when the build has no documentation. */
export function docsHref(locale: string, path = ""): string | null {
  if (!HAS_DOCS) return null;
  return `${locale === "ru" ? "/docs/ru/" : "/docs/"}${path}`;
}

/** A documentation page as a link: its address, title and description from content/docs, in this locale's docs. */
export function docsPage(
  locale: string,
  path: string,
): { href: string; title: string; description: string } | null {
  const href = docsHref(locale, path);
  if (!href) return null;
  const file = join(
    process.cwd(),
    "content/docs",
    locale === "ru" ? "ru" : "",
    `${path.replace(/\/$/, "") || "index"}.md`,
  );
  const { frontmatter } = parseFrontmatter(readFileSync(file, "utf8"));
  return { href, title: String(frontmatter.title), description: String(frontmatter.description) };
}
