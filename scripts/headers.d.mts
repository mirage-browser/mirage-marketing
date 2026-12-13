export declare const MAX_HEADER_VALUE: number;
export declare function inlineScripts(html: string): string[];
export declare function sha256(text: string): string;
export declare function buildHeaders(opts: {
  scripts: string[];
  umamiSrc?: string | undefined;
  dnsZone?: string | undefined;
}): string;
export declare function securityHeaders(opts: {
  scripts: string[];
  umamiSrc?: string | undefined;
  wasm?: boolean;
  dnsZone?: string | undefined;
}): Record<string, string>;
export declare function inlineScriptsIn(dir: string): string[];
