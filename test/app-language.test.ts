import { existsSync, readdirSync, readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { CROPS, shotImage, WINDOWS, type CropShot } from "../src/lib/app-shots.js";
import { LOCALES } from "../src/lib/locales.js";

const root = fileURLToPath(new URL("../", import.meta.url));

/** Emphasised words that stay English in Spanish and Portuguese text. A label of the app is never here. */
const NOT_TRANSLATED = new Set([
  // Names of products, languages, keys and web standards.
  ..."API,Local API,Chrome,Firefox,Codex,Cursor,Claude Code,Claude Desktop,AdsPower,Dolphin Anty".split(","),
  ..."Excel,Python,TypeScript,Webhook,Prompts,W3C WebDriver BiDi,Cache API".split(","),
  ..."Origin Private File System (OPFS),Cmd+Shift+M,Ctrl+Shift+M".split(","),
  // Buttons of other products: n8n, Make and AdsPower.
  ..."Raw Body,Custom webhook,Execute Command".split(","),
  // The Telegram bot answers in English, Russian and Ukrainian only.
  ..."Start,Allow once".split(","),
  // An example of a profile's name, and a word that Portuguese shares with English.
  ..."Client A,site".split(","),
]);

/** The words between asterisks, without those that are code. */
const emphasised = (markdown: string): string[] =>
  [...markdown.matchAll(/(\*{1,2})(?=[^\s*])([^*\n]+)\1/g)]
    .map((m) => m[2] ?? "")
    .filter((text) => !text.includes("`"));

/** Spanish and Portuguese articles with their English originals. */
const translations = ["blog", "features", "use-cases", "compare"].flatMap((dir) =>
  readdirSync(`${root}content/${dir}`)
    .filter((name) => /\.(es|pt)\.md$/.test(name))
    .map((name) => ({
      name: `${dir}/${name}`,
      text: readFileSync(`${root}content/${dir}/${name}`, "utf8"),
      english: readFileSync(`${root}content/${dir}/${name.replace(/\.(es|pt)\.md$/, ".en.md")}`, "utf8"),
    })),
);

describe("the app speaks every language of the site", () => {
  it.each(LOCALES)("shows the app's screens in %s", (locale) => {
    const images = [
      ...WINDOWS.flatMap((name) => [shotImage(locale, name, false), shotImage(locale, name, false, "light")]),
      ...(Object.keys(CROPS) as CropShot[]).map((name) => shotImage(locale, name, true)),
    ];
    const files = images.flatMap((image) => image.srcset.split(", ").map((s) => s.split(" ")[0] ?? ""));
    expect(files.filter((file) => !file.startsWith(`/app/${locale}/`))).toEqual([]);
    expect(files.filter((file) => !existsSync(`${root}public${file}`))).toEqual([]);
  });

  it("names the app's buttons in the reader's language, not in English", () => {
    expect(translations.length).toBeGreaterThan(80);
    const english = translations.flatMap(({ name, text, english: original }) => {
      const source = new Set(emphasised(original));
      return emphasised(text)
        .filter((label) => source.has(label) && !NOT_TRANSLATED.has(label))
        .map((label) => `${name}: ${label}`);
    });
    expect(english).toEqual([]);
  });
});
