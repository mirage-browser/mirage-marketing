// The documentation is built elsewhere. It reaches the site in one of two ways: as a ready bundle in
// docs-dist/ (scripts/merge-docs.mjs), or as a separate deployment that /docs/ is rewritten to, named by
// MIRAGE_DOCS_ORIGIN. A build with neither must not link to pages that do not exist.
import { existsSync } from "node:fs";
import { join } from "node:path";

export const HAS_DOCS =
  existsSync(join(process.cwd(), "docs-dist")) || Boolean(process.env.MIRAGE_DOCS_ORIGIN);

/** Address of a documentation page in this locale, or null when the build has no documentation. */
export function docsHref(locale: string, path = ""): string | null {
  if (!HAS_DOCS) return null;
  return `${locale === "ru" ? "/docs/ru/" : "/docs/"}${path}`;
}
