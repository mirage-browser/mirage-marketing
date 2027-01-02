import { readFileSync } from "node:fs";
import { runInNewContext } from "node:vm";
import { expect, it } from "vitest";

const read = (file: string): string => readFileSync(new URL(`../${file}`, import.meta.url), "utf8");

it("the browser check counts the visit without what it shows", () => {
  const window: { mirageVisitOnly?: (type: string, payload: object) => object } = {};
  runInNewContext(read("public/visit-only.js"), { window });
  const visit = {
    website: "id",
    hostname: "mirage-browser.app",
    url: "/check/",
    title: "Check",
    referrer: "",
  };
  expect(window.mirageVisitOnly?.("event", { ...visit, screen: "1280x720", language: "en-US" })).toEqual(
    visit,
  );
  expect(read("src/components/CheckPage.astro")).toMatch(/<Base [^>]*path="\/check\/"[^>]* visitOnly>/u);
});
