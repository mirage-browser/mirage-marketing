// The documentation is a Starlight project in docs-site/ that builds into docs-dist/; scripts/merge-docs.mjs
// copies it under /docs/. A site build without the bundle must not link to pages that do not exist.
import { existsSync } from "node:fs";
import { join } from "node:path";

export const HAS_DOCS = existsSync(join(process.cwd(), "docs-dist"));

/** Address of a documentation page in this locale, or null when the build has no documentation. */
export function docsHref(locale: string, path = ""): string | null {
  if (!HAS_DOCS) return null;
  return `${locale === "ru" ? "/docs/ru/" : "/docs/"}${path}`;
}
