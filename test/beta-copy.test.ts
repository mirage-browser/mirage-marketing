import { readdirSync, readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

// The product is in public beta: no page may send a visitor back to the closed alpha or its invitations.
const ROOT = new URL("../", import.meta.url);
const CLOSED_ALPHA =
  /\balpha\b|(?<![а-яё])альф|\balfas?\b|by invitation|invitation links|рассылаются по приглашени|доступ по приглашени|за запрошеннями|por convite|por invitación/iu;
const UNTIL_BETA =
  /(?:until|before|with) the public beta|(?:до|с) публичной бет|(?:до|з|із) публічно[їю] бет|(?:até a|antes do|com [ao]) beta p[úu]blic|(?:hasta|antes de|con) la beta pública/iu;

/** The December page tells how builds were sent at that time. */
const HISTORY = /^content\/changelog\/2026-12\./u;

function files(dir: string): string[] {
  return readdirSync(new URL(dir, ROOT), { recursive: true, withFileTypes: true })
    .filter((f) => f.isFile() && /\.(?:md|json|ts|astro)$/u.test(f.name))
    .map((f) => `${f.parentPath}/${f.name}`.slice(ROOT.pathname.length).replace(/^\/+/u, ""));
}

const sources = ["content/", "src/"].flatMap(files).filter((f) => !HISTORY.test(f));

describe("copy of the public beta", () => {
  it("reads every page and string in all five languages", () => {
    for (const part of [
      "src/i18n/strings.ts",
      "src/i18n/uk.ts",
      "src/i18n/pt.ts",
      "src/i18n/es.ts",
      "content/compare/_shared.ru.json",
    ])
      expect(sources).toContain(part);
  });

  it.each([
    ["the closed alpha", CLOSED_ALPHA],
    ["something that waits for the public beta", UNTIL_BETA],
  ])("does not mention %s", (_, pattern) => {
    const found = sources.flatMap((file) =>
      readFileSync(new URL(file, ROOT), "utf8")
        .split("\n")
        .flatMap((line, i) => {
          const hit = pattern.exec(line);
          return hit ? [`${file}:${i + 1}: ${hit[0]}`] : [];
        }),
    );
    expect(found).toEqual([]);
  });
});
