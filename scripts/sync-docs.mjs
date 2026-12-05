// Copies the user documentation from a mirage-app checkout into content/docs/. The app's docs/user/ is the
// source: it changes in the same pull request as the app, and its tests check the labels against the app.
//   node scripts/sync-docs.mjs ../mirage-app
import { cpSync, existsSync, readdirSync, readFileSync, rmSync, statSync } from "node:fs";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const app = process.argv[2];
if (!app) throw new Error("usage: node scripts/sync-docs.mjs <path to a mirage-app checkout>");
const source = resolve(app, "docs/user");
if (!existsSync(source)) throw new Error(`${source} does not exist`);
const target = fileURLToPath(new URL("../content/docs/", import.meta.url));

const pages = (dir) =>
  readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    return statSync(path).isDirectory() ? pages(path) : name.endsWith(".md") ? [path] : [];
  });

// Starlight serves a page at /docs/<path>/, so a link to a .md file would be a dead link on the site.
const relativeLinks = pages(source).filter((file) =>
  /\]\((?![a-z]+:|\/|#)[^)\s]+\.md(?:#[^)\s]*)?\)/u.test(readFileSync(file, "utf8")),
);
if (relativeLinks.length > 0) {
  throw new Error(`link to /docs/<page>/ instead of a .md file in:\n${relativeLinks.join("\n")}`);
}

rmSync(target, { recursive: true, force: true });
cpSync(source, target, { recursive: true, filter: (p) => statSync(p).isDirectory() || p.endsWith(".md") });
console.warn(`synced ${pages(target).length} pages from ${source}`);
