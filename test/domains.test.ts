import { describe, expect, it } from "vitest";
import { domainBody, parseDomains } from "../scripts/vercel-domains.mjs";

describe("Vercel domains", () => {
  it("makes the first domain primary and redirects the others to it", () => {
    const [primary, www] = parseDomains("mirage-browser.app  www.mirage-browser.app");
    expect(domainBody(primary!, primary)).toEqual({ name: "mirage-browser.app" });
    expect(domainBody(www!, primary)).toEqual({
      name: "www.mirage-browser.app",
      redirect: "mirage-browser.app",
      redirectStatusCode: 308,
    });
  });

  it("rejects anything that is not a domain name", () => {
    expect(parseDomains(undefined)).toEqual([]);
    expect(() => parseDomains("https://mirage-browser.app")).toThrow(/Not a domain/);
    expect(() => parseDomains("mirage-browser.app/x")).toThrow(/Not a domain/);
  });
});
