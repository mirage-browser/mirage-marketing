export declare const API_PLACEHOLDER: string;
export declare function httpsOrigin(value: string | undefined, name?: string): string | undefined;
export declare function vercelRoutes(
  headers: Record<string, string>,
  docsCsp?: string,
  api?: string,
  dnsApi?: string,
  paymentCsp?: string,
): Record<string, unknown>[];

export const IP_FUNCTION: string;
