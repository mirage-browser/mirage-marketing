// Removes secrets from a HAR file. It works by names ("authorization", "access_token"), by the shape of well-known
// keys, and then takes out every other copy of a value it has already removed. A secret under a name that says
// nothing stays: the page tells the reader so.
import { isObject, type HarFile, type Json, type JsonObject } from "./parse.js";

export const REMOVED = "[removed]";

/** Words that mark a name as secret: "x-csrf-token" and "csrfToken" both contain "csrf" and "token". */
const SECRET_WORDS = new Set(
  (
    "password passwd pwd pass passphrase passcode pin otp totp mfa secret secrets token tokens auth authorization " +
    "authentication bearer jwt session sid csrf xsrf credential credentials cookie cookies signature sig hmac " +
    "assertion samlresponse samlrequest apikey cvv cvc iban"
  ).split(" "),
);
/** The same, for names written in one piece or whose words mean something only together. */
const SECRET_PARTS =
  /apikey|accesskey|privatekey|secretkey|authkey|sessionkey|subscriptionkey|accesstoken|refreshtoken|idtoken|authtoken|sessid|sessionid|clientsecret|password|cardnumber|recoverycode|verificationcode/;
/** Short names that are secret in an address or a form, but ordinary in JSON, where `code` is an error code. */
const SECRET_PARAMS = new Set(["code", "key", "ticket"]);

const words = (name: string): string[] =>
  name
    .replace(/([a-z0-9])([A-Z])/g, "$1 $2")
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter(Boolean);

export function isSecretName(name: string, param = false): boolean {
  // CORS answers such as Access-Control-Allow-Credentials say yes or no, and are what people debug.
  if (name.length > 200 || /^access-control-/i.test(name)) return false;
  const parts = words(name);
  return (
    parts.some((word) => SECRET_WORDS.has(word)) ||
    SECRET_PARTS.test(parts.join("")) ||
    (param && SECRET_PARAMS.has(parts.join("")))
  );
}

/** Keys and tokens that can be told by their shape, whatever the field is called. */
const SHAPES: readonly [label: string, shape: RegExp][] = [
  ["private key", /-----BEGIN [A-Z ]{0,30}PRIVATE KEY-----[^-]*(?:-----END [A-Z ]{0,30}PRIVATE KEY-----)?/g],
  ["JWT", /\beyJ[\w-]{8,}\.[\w-]{8,}(?:\.[\w-]*)?/g],
  ["AWS key", /\b(?:AKIA|ASIA)[0-9A-Z]{16}\b/g],
  ["Google key", /\bAIza[\w-]{35}/g],
  ["GitHub token", /\b(?:gh[pousr]_\w{20,}|github_pat_\w{20,})/g],
  ["GitLab token", /\bglpat-[\w-]{20,}/g],
  ["Slack token", /\bxox[a-z]-[\w-]{10,}/g],
  ["API key", /\b(?:sk|pk|rk)[-_][\w-]{20,}/g],
];

const MAX_DEPTH = 60;

const decode = (value: string): string => {
  try {
    return decodeURIComponent(value.replace(/\+/g, " "));
  } catch {
    return value;
  }
};

class Cleaner {
  /** What was removed → how many times. */
  readonly removed = new Map<string, number>();
  /** Pieces of removed values, to find their copies elsewhere in the file. */
  readonly #copies = new Set<string>();

  #take(name: string, value: string): string {
    if (value === "" || value === REMOVED) return value;
    this.removed.set(name, (this.removed.get(name) ?? 0) + 1);
    for (const [piece] of decode(value).matchAll(PIECE)) if (isTelling(piece)) this.#copies.add(piece);
    return REMOVED;
  }

  /** Everything under a secret name goes, whatever its shape. Yes, no and null give nothing away. */
  #takeAll(name: string, value: Json, depth: number): Json {
    if (value === null || typeof value === "boolean") return value;
    if (typeof value !== "object") return this.#take(name, String(value));
    if (depth > MAX_DEPTH) return this.#take(name, "nested");
    if (Array.isArray(value)) return value.map((item) => this.#takeAll(name, item, depth + 1));
    return Object.fromEntries(
      Object.entries(value).map(([key, item]) => [key, this.#takeAll(name, item, depth + 1)]),
    );
  }

  value(value: Json, depth = 0): Json {
    if (typeof value === "string") return this.text(value, depth);
    if (typeof value !== "object" || value === null) return value;
    // Real files are a few levels deep. What hides deeper cannot be checked, so it goes.
    if (depth > MAX_DEPTH) return this.#take("nested data", "nested");
    if (Array.isArray(value)) return value.map((item) => this.value(item, depth + 1));
    return this.#object(value, depth);
  }

  #object(source: JsonObject, depth: number): JsonObject {
    // A header, a cookie, a form field or a query parameter: the name is a value here.
    const pair = typeof source.name === "string" && "value" in source ? source.name : null;
    return Object.fromEntries(
      Object.entries(source).map(([key, item]): [string, Json] => {
        if (pair !== null && key === "value" && item !== undefined && isSecretName(pair, true))
          return [key, this.#takeAll(pair, item, depth + 1)];
        // The cookie lists keep the names and rules of the cookies and lose the values.
        if (key === "cookies" && Array.isArray(item))
          return [key, item.map((c) => this.#cookie(c, depth + 1))];
        if (key === "content" && isObject(item)) return [key, this.#content(item, depth + 1)];
        if (isSecretName(key)) return [key, this.#takeAll(key, item, depth + 1)];
        return [key, this.value(item, depth + 1)];
      }),
    );
  }

  #cookie(cookie: Json, depth: number): Json {
    if (!isObject(cookie)) return this.#takeAll("cookies", cookie, depth);
    return Object.fromEntries(
      Object.entries(cookie).map(([key, item]) => [
        key,
        key === "value" ? this.#takeAll("cookies", item, depth) : this.value(item, depth),
      ]),
    );
  }

  /** A response body. Browsers store some text as base64, where a search for names would find nothing. */
  #content(content: JsonObject, depth: number): JsonObject {
    const mime = typeof content.mimeType === "string" ? content.mimeType : "";
    if (content.encoding !== "base64" || typeof content.text !== "string")
      return this.#object(content, depth);
    // A picture or a font: a search for names in its base64 takes long and finds nothing.
    if (!/^text\/|json|xml|javascript|urlencoded/i.test(mime))
      return { ...this.#object(omit(content, "text"), depth), text: content.text };
    const plain = fromBase64(content.text);
    if (plain === null) return { ...content, text: this.#take("unreadable body", content.text) };
    return this.#object({ ...omit(content, "encoding"), text: plain }, depth);
  }

  text(source: string, depth: number): string {
    if (source.length < 4) return source;
    if (depth > MAX_DEPTH) return this.#take("nested data", source);
    const start = source.trimStart();
    if (start.startsWith("{") || start.startsWith("[")) {
      try {
        const data = JSON.parse(source) as Json;
        const before = this.#total();
        const cleaned = this.value(data, depth + 1);
        // A body without secrets keeps its own spacing.
        return this.#total() === before ? source : JSON.stringify(cleaned);
      } catch {
        // Not JSON after all, or cut short: it is cleaned as plain text below.
      }
    }
    let out = source;
    if (/form-data/i.test(out)) out = this.#multipart(out);
    for (const [label, shape] of SHAPES) out = out.replace(shape, (key) => this.#take(label, key));
    return (
      out
        .replace(
          /\b(Bearer|Basic)(\s+)([\w.~+/=-]{8,})/gi,
          (whole, scheme: string, space: string, token: string) =>
            /[\d=]/.test(token) ? `${scheme}${space}${this.#take(scheme, token)}` : whole,
        )
        // https://user:password@host
        .replace(
          /(:\/\/)([^/?#\s"'<>@]{1,300})@/g,
          (_, slashes: string, login: string) => `${slashes}${this.#take("login in an address", login)}@`,
        )
        // "name": "value" and name = 'value' in scripts, and in JSON that was cut short
        .replace(
          /(["']?)([\w.$-]{1,100})\1(\s{0,20}[:=]\s{0,20})(?:"((?:[^"\\]|\\.)*)"|'((?:[^'\\]|\\.)*)')/g,
          (whole, quote: string, name: string, colon: string, double?: string, single?: string) =>
            isSecretName(name)
              ? `${quote}${name}${quote}${colon}"${this.#take(name, double ?? single ?? "")}"`
              : whole,
        )
        // <input name="csrf_token" value="…"> and <meta name="csrf-token" content="…">
        .replace(/<(?:input|meta)\b[^<>]{0,4000}>/gi, (tag) => this.#tag(tag))
        // name=value in addresses, forms and cookies
        .replace(
          /(^|[?&#;]\s?)([^=&#;?\s"'<>]{1,100})=([^&#;\s"'<>]+)/g,
          (_, before: string, name: string, value: string) =>
            `${before}${name}=${this.#param(decode(name), value, depth)}`,
        )
    );
  }

  #param(name: string, value: string, depth: number): string {
    if (isSecretName(name, true)) return this.#take(name, value);
    // An address inside an address: ?next=https%3A%2F%2F…%3Ftoken%3D…
    if (!value.includes("%")) return value;
    const plain = decode(value);
    const cleaned = plain === value ? value : this.text(plain, depth + 1);
    return cleaned === plain ? value : encodeURIComponent(cleaned);
  }

  #tag(tag: string): string {
    const name = /\b(?:name|id|property)\s*=\s*["']?([\w.:-]{1,100})/i.exec(tag)?.[1] ?? "";
    if (!isSecretName(name)) return tag;
    return tag.replace(
      /\b(value|content)(\s*=\s*)("[^"]*"|'[^']*'|[^\s"'>]+)/gi,
      (_, attribute: string, equals: string, value: string) =>
        `${attribute}${equals}"${this.#take(name, value.replace(/^["']|["']$/g, ""))}"`,
    );
  }

  #multipart(source: string): string {
    return source
      .split(/(\r?\n--)/)
      .map((part) => {
        const name = /\bname="([^"]{1,200})"/i.exec(part)?.[1];
        const gap = /\r?\n\r?\n/.exec(part);
        if (!name || !gap || !isSecretName(name, true)) return part;
        const body = gap.index + gap[0].length;
        return part.slice(0, body) + this.#take(name, part.slice(body));
      })
      .join("");
  }

  /** Second pass: other copies of what was removed, such as a token that came in a body and left in a custom header. */
  copies(value: Json, key = ""): Json {
    // The time of a request is not a copy of anything, and a viewer needs it to open the file.
    if (this.#copies.size === 0 || key === "startedDateTime") return value;
    if (typeof value === "string")
      return value.replace(PIECE, (piece) =>
        this.#copies.has(piece) ? this.#take("copies of a removed value", piece) : piece,
      );
    if (Array.isArray(value)) return value.map((item) => this.copies(item));
    if (!isObject(value)) return value;
    return Object.fromEntries(Object.entries(value).map(([k, item]) => [k, this.copies(item, k)]));
  }

  #total(): number {
    let sum = 0;
    for (const count of this.removed.values()) sum += count;
    return sum;
  }
}

const PIECE = /[\w~+-]{12,}/g;
/** Long enough and mixed enough to be a key and not a word, a number or a date. */
const isTelling = (piece: string): boolean =>
  /\d/.test(piece) && /[a-z]/i.test(piece) && !/^\d{4}-\d\d-\d\d/.test(piece);

function fromBase64(source: string): string | null {
  try {
    const bytes = Uint8Array.from(atob(source), (c) => c.charCodeAt(0));
    return new TextDecoder("utf-8", { fatal: true }).decode(bytes);
  } catch {
    return null;
  }
}

const omit = (source: JsonObject, ...keys: string[]): JsonObject =>
  Object.fromEntries(Object.entries(source).filter(([key]) => !keys.includes(key)));

/** Drops what was sent and received, and keeps addresses, headers, sizes and times. */
function withoutBodies(entry: Json): Json {
  if (!isObject(entry)) return entry;
  const out = omit(entry, "_webSocketMessages");
  if (isObject(out.request)) out.request = omit(out.request, "postData");
  if (isObject(out.response) && isObject(out.response.content))
    out.response = { ...out.response, content: omit(out.response.content, "text", "encoding") };
  return out;
}

export interface CleanResult {
  har: HarFile;
  removed: Map<string, number>;
}

/** A cleaned copy; the file passed in stays as it was. */
export function cleanHar(har: HarFile, options: { bodies: boolean }): CleanResult {
  const cleaner = new Cleaner();
  const source: Json = options.bodies
    ? { ...har, log: { ...har.log, entries: har.log.entries.map(withoutBodies) } }
    : har;
  const first = cleaner.value(source);
  return { har: cleaner.copies(first) as HarFile, removed: cleaner.removed };
}
