// Copies a built documentation bundle (Starlight with base /docs) into the site's output when one is
// present in docs-dist/, so one project serves both. Without the bundle the site ships without /docs.
import { cpSync, existsSync } from "node:fs";
import { fileURLToPath } from "node:url";

const docs = fileURLToPath(new URL("../docs-dist/", import.meta.url));
const target = fileURLToPath(new URL("../dist/docs/", import.meta.url));

if (existsSync(docs)) {
  cpSync(docs, target, { recursive: true });
  console.warn(`docs merged into ${target}`);
} else {
  console.warn("docs-dist/ is absent: the site is built without /docs");
}
