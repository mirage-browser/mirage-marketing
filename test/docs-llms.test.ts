// llms.txt and llms-full.txt of the documentation.
import assert from "node:assert/strict";
import { test } from "vitest";
import { llmsFullTxt, llmsTxt, pageUrl } from "../docs-site/src/lib/llms.mjs";

const pages = [
  {
    id: "automation/sdk",
    title: "SDK",
    description: "Drive profiles from code.",
    body: "## Install\n\nnpm i\n\nSee [install](/docs/install/).",
  },
  { id: "index", title: "Mirage Browser documentation", description: "Start here.", body: "Hello." },
  { id: "ru/automation/sdk", title: "SDK", description: "По-русски.", body: "Привет" },
  { id: "help/startup", title: "The app does not start", body: "Steps." },
  { id: "automation", title: "Automation overview", body: "Overview." },
  { id: "self-hosted", title: "Self-hosted server", description: "Run it yourself.", body: "Compose." },
  { id: "privacy", title: "What the app sends", description: "Telemetry and cloud.", body: "Details." },
];

test("builds page URLs under /docs/ with a trailing slash", () => {
  assert.equal(pageUrl("https://example.com/", "index"), "https://example.com/docs/");
  assert.equal(pageUrl("https://example.com/", "automation/sdk"), "https://example.com/docs/automation/sdk/");
  assert.equal(pageUrl("https://example.com/", "automation/index"), "https://example.com/docs/automation/");
});

test("llms.txt has the title, the summary, sections like the sidebar and English pages only", () => {
  const txt = llmsTxt("https://example.com/", pages);
  assert.match(txt, /^# Mirage Browser\n\n> /);
  assert.match(txt, /Full text of every page: https:\/\/example\.com\/docs\/llms-full\.txt/);
  assert.match(
    txt,
    /## Start\n\n- \[Mirage Browser documentation\]\(https:\/\/example\.com\/docs\/\): Start here\./,
  );
  assert.match(
    txt,
    /- \[SDK\]\(https:\/\/example\.com\/docs\/automation\/sdk\/\): Drive profiles from code\./,
  );
  assert.match(txt, /- \[The app does not start\]\(https:\/\/example\.com\/docs\/help\/startup\/\)\n/);
  assert.ok(txt.indexOf("## Start") < txt.indexOf("## Automation"));
  assert.ok(!txt.includes("/ru/"));
  assert.match(
    txt,
    /## Automation\n\n- \[Automation overview\]\(https:\/\/example\.com\/docs\/automation\/\)\n/,
  );
  assert.match(
    txt,
    /## Self-hosted server\n\n- \[Self-hosted server\]\(https:\/\/example\.com\/docs\/self-hosted\/\): Run it yourself\./,
  );
  assert.match(
    txt,
    /## Privacy and data\n\n- \[What the app sends\]\(https:\/\/example\.com\/docs\/privacy\/\): Telemetry and cloud\./,
  );
});

test("llms-full.txt carries each English page in full with its source URL and absolute links", () => {
  const full = llmsFullTxt("https://example.com/", pages);
  assert.match(
    full,
    /# SDK\n\nSource: https:\/\/example\.com\/docs\/automation\/sdk\/\n\n## Install\n\nnpm i\n\nSee \[install\]\(https:\/\/example\.com\/docs\/install\/\)\.\n/,
  );
  assert.ok(!full.includes("Привет"));
  assert.equal(full.split("\n---\n").length, 6);
});
