import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { LOCALES } from "../src/lib/locales.js";

// The user guide (content/docs) comes from the app's repository, so the articles are held to it.
const read = (path: string): string =>
  readFileSync(fileURLToPath(new URL(`../content/${path}`, import.meta.url)), "utf8");

const wait = /If nobody answers within (\d+) minutes, the step is declined/.exec(
  read("docs/automation/agents.md"),
)?.[1];

describe("articles about AI agents and the runner agree with the guide", () => {
  it("finds the waiting time in the guide", () => {
    expect(wait).toBeDefined();
  });

  it.each(
    [
      "features/ai-agents-mcp",
      "blog/human-in-the-loop-browser-agents",
      "blog/profile-browser-mcp-vs-playwright-mcp",
    ].flatMap((page) => LOCALES.map((locale) => `${page}.${locale}.md`)),
  )("%s says how long a step waits for a person", (file) => {
    const text = read(file);
    expect(text).toMatch(new RegExp(`\\b${wait} (minutes|минут|хвилин|minutos)`));
    expect(text).not.toMatch(/(five|cinco|пять|пяти|п['’]ять|п['’]яти) (minut|минут|хвилин)/i);
  });

  it.each(
    ["features/headless-docker", "blog/browser-profiles-in-docker"].flatMap((page) =>
      LOCALES.map((locale) => `${page}.${locale}.md`),
    ),
  )("%s accepts the policy, without which the runner starts no profile", (file) => {
    const compose = /```yaml\n(services:[\s\S]*?)```/.exec(read(file))?.[1] ?? "";
    expect(compose).toContain("image: ghcr.io/mirage-browser/mirage-headless:");
    expect(compose).toContain("MIRAGE_ACCEPT_AUP:");
  });
});
