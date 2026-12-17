import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const read = (path: string) => readFileSync(new URL(`../${path}`, import.meta.url), "utf8");

/** The `env:` block of the workflow step that builds the site and its Vercel output. */
function buildStepEnv(workflow: string): Set<string> {
  const step = workflow.split(/\n\s+- name: /u).find((s) => s.startsWith("Build the site"));
  if (!step) throw new Error("no 'Build the site' step in deploy.yml");
  return new Set(step.match(/^\s+(MIRAGE_[A-Z0-9_]+):/gmu)?.map((l) => l.trim().slice(0, -1)) ?? []);
}

describe("deploy workflow", () => {
  it("passes every variable the build reads into the build step", () => {
    // Vercel deploys the prebuilt output: variables set only in Vercel never reach the build.
    const readByBuild = new Set(
      ["src/lib/config.ts", "scripts/vercel-output.mjs", "scripts/headers.mjs"].flatMap(
        (f) => read(f).match(/MIRAGE_[A-Z0-9_]+/gu) ?? [],
      ),
    );
    const passed = buildStepEnv(read(".github/workflows/deploy.yml"));
    expect([...readByBuild].filter((v) => !passed.has(v)).sort()).toEqual([]);
  });
});
