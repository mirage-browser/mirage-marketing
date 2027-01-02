// Reads a HAR file somebody opened in the HAR viewer. The file is hostile input: any field can be missing or of
// another type, so every value goes through text() or amount() and nothing is trusted to be there.

export type Json = null | boolean | number | string | Json[] | { [key: string]: Json };
export type JsonObject = { [key: string]: Json };

/** shortcut: the whole file is parsed on the main thread, so this stops the tab from freezing; use a worker to raise it. */
export const MAX_HAR_BYTES = 100 * 1024 * 1024;

export type HarError = "tooBig" | "empty" | "notJson" | "notHar";
export type HarFile = { log: JsonObject & { entries: Json[] } } & JsonObject;

export const isObject = (value: Json | undefined): value is JsonObject =>
  typeof value === "object" && value !== null && !Array.isArray(value);
const object = (value: Json | undefined): JsonObject => (isObject(value) ? value : {});
const text = (value: Json | undefined): string =>
  typeof value === "string" ? value : typeof value === "number" ? String(value) : "";
/** A size or a duration. HAR writes -1 for "unknown". */
const amount = (value: Json | undefined): number | null =>
  typeof value === "number" && Number.isFinite(value) && value >= 0 ? value : null;

export function parseHar(source: string): { har: HarFile } | { error: HarError } {
  const trimmed = source.replace(/^\uFEFF/, "").trim();
  if (!trimmed) return { error: "empty" };
  let data: Json;
  try {
    data = JSON.parse(trimmed) as Json;
  } catch {
    return { error: "notJson" };
  }
  const log = isObject(data) ? data.log : undefined;
  if (!isObject(log) || !Array.isArray(log.entries)) return { error: "notHar" };
  return { har: data as HarFile };
}

export const REQUEST_TYPES = [
  "document",
  "api",
  "script",
  "style",
  "image",
  "font",
  "media",
  "other",
] as const;
export type RequestType = (typeof REQUEST_TYPES)[number];

/** Chrome and Edge name the type of a request in `_resourceType`; for other browsers it follows from the MIME type. */
function requestType(resourceType: string, mime: string): RequestType {
  if (resourceType === "xhr" || resourceType === "fetch" || resourceType === "websocket") return "api";
  if (resourceType === "stylesheet") return "style";
  const named = REQUEST_TYPES.find((type) => type === resourceType);
  if (named && named !== "other") return named;
  if (/html/i.test(mime)) return "document";
  if (/css/i.test(mime)) return "style";
  if (/^image\//i.test(mime)) return "image";
  if (/font|woff/i.test(mime)) return "font";
  if (/^(audio|video)\//i.test(mime)) return "media";
  if (/javascript|ecmascript/i.test(mime)) return "script";
  if (/json|xml|protobuf|grpc|event-stream/i.test(mime)) return "api";
  return "other";
}

export interface Pair {
  name: string;
  value: string;
}
const pairs = (value: Json | undefined): Pair[] =>
  Array.isArray(value)
    ? value.filter(isObject).map((item) => ({ name: text(item.name), value: text(item.value) }))
    : [];

export interface HarRequest {
  method: string;
  url: string;
  /** 0 when the request got no answer: blocked, cancelled or failed. */
  status: number;
  statusText: string;
  type: RequestType;
  mime: string;
  /** Bytes of the response body, or null when the file does not say. */
  size: number | null;
  /** Milliseconds, or null when the file does not say. */
  time: number | null;
  started: string;
  requestHeaders: Pair[];
  responseHeaders: Pair[];
  query: Pair[];
  cookies: Pair[];
  requestBody: string;
  responseBody: string;
  /** The body is stored as base64, as browsers do with images and other binary data. */
  binary: boolean;
  timings: { name: string; ms: number }[];
}

export function readRequest(entry: Json): HarRequest {
  const item = object(entry);
  const request = object(item.request);
  const response = object(item.response);
  const content = object(response.content);
  const post = object(request.postData);
  const mime = text(content.mimeType);
  const params = pairs(post.params);
  return {
    method: text(request.method) || "?",
    url: text(request.url),
    status: amount(response.status) ?? 0,
    statusText: text(response.statusText),
    type: requestType(text(item._resourceType), mime),
    mime,
    size: amount(content.size) ?? amount(response.bodySize),
    time: amount(item.time),
    started: text(item.startedDateTime),
    requestHeaders: pairs(request.headers),
    responseHeaders: pairs(response.headers),
    query: pairs(request.queryString),
    cookies: [...pairs(request.cookies), ...pairs(response.cookies)],
    requestBody: text(post.text) || params.map(({ name, value }) => `${name}=${value}`).join("\n"),
    responseBody: text(content.text),
    binary: content.encoding === "base64",
    timings: Object.entries(object(item.timings)).flatMap(([name, value]) => {
      const ms = amount(value);
      return ms === null ? [] : [{ name, ms }];
    }),
  };
}

export type StatusFilter = "all" | "2" | "3" | "4" | "5" | "0";
export interface Filter {
  search: string;
  type: RequestType | "all";
  status: StatusFilter;
}

/** The search looks at the address, the method, the status and both sides' headers and bodies. */
export function matches(request: HarRequest, filter: Filter): boolean {
  if (filter.type !== "all" && request.type !== filter.type) return false;
  if (filter.status !== "all" && Math.floor(request.status / 100) !== Number(filter.status)) return false;
  const needle = filter.search.trim().toLowerCase();
  if (!needle) return true;
  const has = (value: string): boolean => value.toLowerCase().includes(needle);
  return (
    has(request.url) ||
    has(`${request.method} ${request.status}`) ||
    [...request.requestHeaders, ...request.responseHeaders].some((h) => has(h.name) || has(h.value)) ||
    has(request.requestBody) ||
    (!request.binary && has(request.responseBody))
  );
}
