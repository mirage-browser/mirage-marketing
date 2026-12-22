import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { LOCALES } from "../src/lib/locales.js";

// The user guide (content/docs) comes from the app's repository, so the articles are held to it.
const read = (path: string): string =>
  readFileSync(fileURLToPath(new URL(`../content/${path}`, import.meta.url)), "utf8");

const agents = read("docs/automation/agents.md");
const wait = /If nobody answers within (\d+) minutes, the step is declined/.exec(agents)?.[1];
const [, least, most] =
  /a team sets this wait for its profiles, from (\d+) to (\d+) minutes/.exec(agents) ?? [];

/** The words of each `mirage-headless …` call, up to its first flag, placeholder or address. */
const commands = (text: string): string[] =>
  [...text.matchAll(/\bmirage-headless((?: [a-z]+(?![\w:.@-]))+)/g)].map((m) => (m[1] ?? "").trim());

const everyLocale = (...pages: string[]) =>
  pages.flatMap((page) => LOCALES.map((locale) => `${page}.${locale}.md`));

describe("articles about AI agents and the runner agree with the guide", () => {
  it("finds the waiting time and its limits in the guide", () => {
    expect([wait, least, most]).not.toContain(undefined);
  });

  it.each(
    everyLocale(
      "features/ai-agents-mcp",
      "features/headless-docker",
      "blog/human-in-the-loop-browser-agents",
      "blog/profile-browser-mcp-vs-playwright-mcp",
    ),
  )("%s says how long a step waits for a person", (file) => {
    const text = read(file);
    const minutes = [...text.matchAll(/(\d+) (?:minut|минут|хвилин)/g)].map((m) => m[1]);
    expect(minutes).toContain(wait);
    // 10 is the pass for one site and one kind of step.
    expect(minutes.filter((n) => ![wait, most, "10"].includes(n))).toEqual([]);
    expect(text).not.toMatch(/(five|cinco|пять|пяти|п['’]ять|п['’]яти) (minut|минут|хвилин)/i);
  });

  it.each(everyLocale("features/ai-agents-mcp", "blog/human-in-the-loop-browser-agents"))(
    "%s says what wait a team can set",
    (file) => {
      expect(read(file)).toMatch(new RegExp(`\\b${least} (to|до|a|y|e) ${most}\\b`));
    },
  );

  it("finds commands in the guide", () => {
    expect(commands(read("docs/automation/headless.md"))).toContain("agents steps");
  });

  it.each(everyLocale("features/headless-docker", "blog/browser-profiles-in-docker"))(
    "%s names only commands the guide has",
    (file) => {
      const known = new Set(commands(read("docs/automation/headless.md")));
      expect(commands(read(file)).filter((command) => !known.has(command))).toEqual([]);
    },
  );

  it.each(everyLocale("features/headless-docker", "blog/browser-profiles-in-docker"))(
    "%s has a Compose file that starts: the policy accepted, the version explained",
    (file) => {
      const text = read(file);
      const compose = /```yaml\n(services:[\s\S]*?)```/.exec(text)?.[1] ?? "";
      expect(compose).toContain("image: ghcr.io/mirage-browser/mirage-headless:vX.Y.Z");
      expect(compose).toContain("MIRAGE_ACCEPT_AUP:");
      expect(text.replace(compose, "")).toContain("`vX.Y.Z`");
    },
  );
});
