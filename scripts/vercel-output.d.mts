export declare const API_PLACEHOLDER: string;
export declare function httpsOrigin(value: string | undefined, name?: string): string | undefined;
export declare const docsOrigin: typeof httpsOrigin;
export declare function vercelRoutes(
  headers: Record<string, string>,
  docs?: string,
  api?: string,
): Record<string, unknown>[];

export const IP_FUNCTION: string;
