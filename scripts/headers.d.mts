export declare const MAX_HEADER_VALUE: number;
export declare function inlineScripts(html: string): string[];
export declare function sha256(text: string): string;
export declare function buildHeaders(opts: {
  scripts: string[];
  umamiSrc?: string | undefined;
  paymentCsp?: string | undefined;
  dnsZone?: string | undefined;
}): string;
export declare function securityHeaders(opts: {
  scripts: string[];
  umamiSrc?: string | undefined;
  wasm?: boolean;
  paddle?: "sandbox" | "production" | "disabled";
  dnsZone?: string | undefined;
}): Record<string, string>;
export declare function paymentPageCsp(dist: string): string;
export declare function inlineScriptsIn(dir: string): string[];
