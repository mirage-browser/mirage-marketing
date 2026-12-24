// The SDK, the command line and the Docker image are not in npm, PyPI or the image registry yet, so a page
// that uses them says so. Once they are published, delete this file and src/components/PackagesNote.astro.
// The commands of the `mirage` program count too: it comes with the command line package.
const PACKAGE = /@mirage-browser\/|mirage-browser-sdk|\bmirage_sdk\b|mirage-headless|(?:^\s*|`)mirage [a-z]/m;

/** Pages that say it in their own words, in every language; test/packages.test.ts looks for the words. */
export const SAID_ON_PAGE: readonly string[] = [
  "features/automation-sdk",
  "features/command-line",
  "features/headless-docker",
  "use-cases/ai-agents",
];

export function needsPackagesNote(page: string, markdown: string): boolean {
  return PACKAGE.test(markdown) && !SAID_ON_PAGE.includes(page);
}
