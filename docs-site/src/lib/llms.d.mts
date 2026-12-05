/** A documentation page as llms.txt needs it. */
export interface DocPage {
  id: string;
  title: string;
  description?: string | undefined;
  body?: string | undefined;
}
export function pageUrl(siteUrl: string, id: string): string;
export function englishPages<T extends DocPage>(pages: T[]): T[];
export function llmsTxt(siteUrl: string, pages: DocPage[]): string;
export function llmsFullTxt(siteUrl: string, pages: DocPage[]): string;
