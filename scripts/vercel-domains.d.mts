export declare function domainBody(
  name: string,
  primary: string | undefined,
): { name: string; redirect?: string; redirectStatusCode?: number };
export declare function parseDomains(value: string | undefined): string[];
