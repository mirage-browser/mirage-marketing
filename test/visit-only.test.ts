import { readFileSync } from "node:fs";
import { runInNewContext } from "node:vm";
import { expect, it } from "vitest";

const read = (file: string): string => readFileSync(new URL(`../${file}`, import.meta.url), "utf8");

it("the browser check counts the visit without what it shows", () => {
  const window: { mirageVisitOnly?: (type: string, payload: object) => object } = {};
  const loaded: { src?: string; dataset: Record<string, string> }[] = [];
  const document = {
    currentScript: { dataset: { counter: "https://stats.example.com/stats.js", websiteId: "id" } },
    createElement: () => ({ dataset: {} }),
    head: { append: (script: (typeof loaded)[number]) => loaded.push(script) },
  };
  runInNewContext(read("public/visit-only.js"), { window, document });
  expect(loaded).toEqual([
    {
      src: "https://stats.example.com/stats.js",
      dataset: { websiteId: "id", doNotTrack: "true", beforeSend: "mirageVisitOnly" },
    },
  ]);
  const visit = { website: "id", url: "/check/", title: "Check", referrer: "" };
  const sent = window.mirageVisitOnly?.("event", { ...visit, screen: "1280x720", language: "en-US" });
  expect(JSON.stringify(sent)).toBe(JSON.stringify(visit));
});

it("the browser check never loads the counter past that file", () => {
  expect(read("src/components/CheckPage.astro")).toMatch(/<Base [^>]*path="\/check\/"[^>]* visitOnly>/u);
  expect(read("src/components/HarViewer.astro")).toMatch(
    /<Base .*path="\/tools\/har-viewer\/".* visitOnly>/u,
  );
  const counters = read("src/layouts/Base.astro").match(/\{config\.umami && .*/gu) ?? [];
  expect(counters).toHaveLength(2);
  expect(counters.filter((line) => line.includes("src={config.umami.src}"))).toEqual([
    expect.stringMatching(/^\{config\.umami && consent && /u),
  ]);
});
