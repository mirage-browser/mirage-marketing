export declare const AI_REFERRERS: RegExp;
export interface PageFacts {
  canonicalSelf: boolean;
  noindex: boolean;
  hreflang: number;
  title: boolean;
  description: boolean;
  jsonLd: number;
}
export declare function pageFacts(url: string, html: string): PageFacts;
export declare function report(input: {
  site: string;
  date: string;
  files: { path: string; status: number }[];
  pages: { url: string; status: number; facts: PageFacts }[];
}): string;
