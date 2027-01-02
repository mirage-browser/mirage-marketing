// The SDK, the command line and the Docker image are not in npm, PyPI or the image registry yet, so a page
// that uses them says so. Once they are published, delete this file and src/components/PackagesNote.astro.
const PACKAGE = /@mirage-browser\/|mirage-browser-sdk|\bmirage_sdk\b|mirage-headless/;

/** Pages that say it in their own words, in every language. */
const SAID_ON_PAGE: readonly string[] = [
  "features/automation-sdk",
  "features/command-line",
  "features/headless-docker",
  "use-cases/ai-agents",
  "blog/browser-profiles-in-docker",
  "blog/headless-vs-headful-browser-on-server",
];

export function needsPackagesNote(page: string, markdown: string): boolean {
  return PACKAGE.test(markdown) && !SAID_ON_PAGE.includes(page);
}
