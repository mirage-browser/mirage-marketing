import { describe, expect, it } from "vitest";
import { cleanHar, isSecretName, REMOVED } from "../src/lib/har/clean.js";
import { matches, parseHar, readRequest, type HarFile, type Json } from "../src/lib/har/parse.js";

const har = (...entries: Json[]): HarFile => ({ log: { version: "1.2", entries } });
const clean = (entry: Json, bodies = false) => cleanHar(har(entry), { bodies });
/** The cleaned copy of one entry as text, to search for what must be gone. */
const cleaned = (entry: Json, bodies = false): string => JSON.stringify(clean(entry, bodies).har);
const body = (text: string, mimeType = "application/json"): Json => ({
  request: { url: "https://a.example/" },
  response: { status: 200, content: { mimeType, text } },
});

describe("HAR viewer: opening a file", () => {
  it("names what is wrong with a file it cannot open", () => {
    expect(parseHar("  ")).toEqual({ error: "empty" });
    expect(parseHar('{"log": {"entries": [')).toEqual({ error: "notJson" });
    for (const text of ["[]", "null", "1", '{"log":null}', '{"log":{"entries":{}}}'])
      expect(parseHar(text), text).toEqual({ error: "notHar" });
    expect(parseHar('\uFEFF{"log":{"entries":[]}}')).toHaveProperty("har");
  });

  it("reads entries of any shape without failing", () => {
    for (const entry of [null, 5, "x", [], {}, { request: [], response: 1 }, { response: { content: null } }])
      expect(readRequest(entry as Json)).toMatchObject({ status: 0, url: "", size: null, time: null });
    expect(
      readRequest({
        time: 12.5,
        request: { method: "POST", url: "https://a.example/x", headers: [null, { name: "A", value: 1 }] },
        response: {
          status: 404,
          bodySize: -1,
          content: { mimeType: "application/json; charset=utf-8", size: 9 },
        },
      }),
    ).toMatchObject({
      method: "POST",
      status: 404,
      type: "api",
      size: 9,
      time: 12.5,
      requestHeaders: [{ name: "A", value: "1" }],
    });
  });

  it("filters by type, status and text", () => {
    const request = readRequest({
      _resourceType: "fetch",
      request: { method: "GET", url: "https://a.example/Orders" },
      response: { status: 503, content: { text: "down for repairs" } },
    });
    const all = { search: "", type: "all", status: "all" } as const;
    expect(matches(request, all)).toBe(true);
    expect(matches(request, { ...all, type: "api", status: "5", search: "orders" })).toBe(true);
    expect(matches(request, { ...all, search: "repairs" })).toBe(true);
    expect(matches(request, { ...all, status: "0" })).toBe(false);
    expect(matches(request, { ...all, type: "image" })).toBe(false);
    expect(matches(request, { ...all, search: "nothing" })).toBe(false);
  });
});

describe("HAR viewer: removing secrets", () => {
  it("tells secret names from ordinary ones", () => {
    for (const name of [
      "Authorization",
      "x-csrf-token",
      "csrfToken",
      "X-Api-Key",
      "PHPSESSID",
      "access_token",
      "set-cookie",
      "user[password]",
      "X-Amz-Signature",
    ])
      expect(isSecretName(name), name).toBe(true);
    for (const name of [
      "content-type",
      "author",
      "monkey",
      "passenger",
      "Access-Control-Allow-Credentials",
      "code",
      "design",
    ])
      expect(isSecretName(name), name).toBe(false);
    expect(isSecretName("code", true)).toBe(true);
  });

  it("empties cookies and authorization headers and keeps the rest of the entry", () => {
    const { har: out, removed } = clean({
      startedDateTime: "2026-12-05T10:15:02.120Z",
      request: {
        method: "GET",
        url: "https://a.example/",
        headers: [
          { name: "Cookie", value: "sid=s3cr3t-one; theme=dark" },
          { name: "authorization", value: "Basic dXNlcjpwYXNz" },
          { name: "Accept", value: "text/html" },
        ],
        cookies: [{ name: "sid", value: "s3cr3t-one", httpOnly: true }],
      },
      response: { status: 200, headers: [{ name: "Set-Cookie", value: "sid=s3cr3t-two" }], cookies: [] },
    });
    const text = JSON.stringify(out);
    expect(text).not.toMatch(/s3cr3t|dXNlcjpwYXNz|theme=dark/);
    expect(text).toContain('{"name":"Accept","value":"text/html"}');
    expect(text).toContain('"2026-12-05T10:15:02.120Z"');
    expect(text).toContain('{"name":"sid","value":"[removed]","httpOnly":true}');
    expect(removed.get("Cookie")).toBe(1);
  });

  it("finds tokens in addresses, also inside another address", () => {
    const text = cleaned({
      request: {
        url: "https://user:hunter2@a.example/cb?code=abc123&page=2&access%5Ftoken=zzz999#id_token=frag77",
        queryString: [
          { name: "code", value: "abc123" },
          { name: "page", value: "2" },
        ],
        headers: [
          {
            name: "Referer",
            value: "https://a.example/?next=https%3A%2F%2Fb.example%2F%3Ftoken%3Dinner55%26x%3D1",
          },
          { name: ":path", value: "/cb?sig=qqq111" },
        ],
      },
    });
    expect(text).not.toMatch(/hunter2|abc123|zzz999|frag77|inner55|qqq111/);
    expect(text).toContain("page=2");
    expect(text).toContain("b.example");
  });

  it("finds secrets in bodies: JSON, JSON in JSON, forms, multipart, HTML, scripts and cut JSON", () => {
    const cases: [string, string][] = [
      ['{"user":{"password":"pw-1","name":"Ann"}}', "application/json"],
      ['{"data":"{\\"refreshToken\\":\\"pw-1\\"}","name":"Ann"}', "application/json"],
      ['{"session":{"deep":["pw-1"]},"name":"Ann"}', "application/json"],
      ['{"name":"Ann","client_secret":"pw-1","list":[1,', "application/json"],
      ["name=Ann&password=pw-1", "application/x-www-form-urlencoded"],
      ['<p>Ann</p><input type="hidden" value="pw-1" name="csrf_token">', "text/html"],
      ["window.Ann = {'apiKey': 'pw-1'}", "text/javascript"],
      ['const who = "Ann", authToken = "pw-1";', "text/javascript"],
      [
        '--b\r\nContent-Disposition: form-data; name="who"\r\n\r\nAnn\r\n--b\r\nContent-Disposition: form-data; name="password"\r\n\r\npw-1\r\n--b--',
        "multipart/form-data",
      ],
    ];
    for (const [text, mime] of cases) {
      const out = cleaned(body(text, mime));
      expect(out, text).not.toContain("pw-1");
      expect(out, text).toContain("Ann");
      expect(out, text).toContain(REMOVED);
    }
  });

  it("knows common keys by their shape", () => {
    const jwt = `eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiIxMjM0In0.${"a".repeat(20)}`;
    for (const key of [jwt, `AKIA${"A".repeat(16)}`, `ghp_${"b".repeat(36)}`, `Bearer ${"c1".repeat(10)}`])
      expect(cleaned({ custom: `see ${key} here` }), key).toContain(`${REMOVED} here`);
  });

  it("reads text stored as base64, and leaves pictures alone", () => {
    const entry = (mimeType: string, text: string): Json => ({
      response: { content: { mimeType, encoding: "base64", text: btoa(text) } },
    });
    const text = cleaned(entry("application/json", '{"token":"pw-1","ok":1}'));
    expect(text).toContain("ok");
    expect(text).not.toContain("base64");
    expect(text).not.toContain("pw-1");
    expect(cleaned(entry("image/png", "pixels"))).toContain(btoa("pixels"));
  });

  it("removes other copies of a value it has removed, even under a name that says nothing", () => {
    const { har: out, removed } = cleanHar(
      har(body('{"access_token":"Zx81-Kq72-Lm93-Op"}'), {
        request: {
          url: "https://a.example/u/Zx81-Kq72-Lm93-Op/me",
          headers: [{ name: "X-Shop", value: "Zx81-Kq72-Lm93-Op" }],
        },
      }),
      { bodies: false },
    );
    expect(JSON.stringify(out)).not.toContain("Zx81");
    expect(removed.get("copies of a removed value")).toBe(2);
  });

  it("drops all bodies when asked", () => {
    const out = cleaned(
      {
        _webSocketMessages: [{ data: "private chat" }],
        request: { url: "https://a.example/", postData: { mimeType: "text/plain", text: "private note" } },
        response: { content: { mimeType: "text/plain", size: 12, text: "private page" } },
      },
      true,
    );
    expect(out).not.toContain("private");
    expect(out).toContain('"size":12');
  });

  it("leaves the opened file and a file without secrets as they were", () => {
    const source = har(body('{ "total":  3 }'), { request: { headers: [{ name: "Cookie", value: "a=b" }] } });
    const before = JSON.stringify(source);
    expect(JSON.stringify(cleanHar(source, { bodies: false }).har)).not.toBe(before);
    expect(JSON.stringify(source)).toBe(before);
    const plain = har(body('{ "total":  3 }'));
    expect(cleanHar(plain, { bodies: false })).toEqual({ har: plain, removed: new Map() });
  });

  it("survives hostile files: deep nesting, prototype keys and long runs", () => {
    const deep = `${"[".repeat(5000)}"pw-1"${"]".repeat(5000)}`;
    expect(cleaned(body(deep))).not.toContain("pw-1");
    const proto = JSON.parse('{"__proto__":{"polluted":"yes"},"request":{}}') as Json;
    cleaned(proto);
    expect(({} as { polluted?: string }).polluted).toBeUndefined();
    const started = performance.now();
    for (const run of [
      "=",
      "a=",
      '"',
      "\\",
      "<input ",
      'name="',
      "\r\n--",
      "://",
      "eyJ",
      "%",
      "-----BEGIN PRIVATE KEY-----",
    ])
      cleaned(body(run.repeat(40_000), "multipart/form-data"));
    expect(performance.now() - started).toBeLessThan(20_000);
  }, 30_000);
});
