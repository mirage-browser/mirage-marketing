import { describe, expect, it } from "vitest";
import { ABOUT } from "../src/i18n/about.js";
import { CONTENT_UI } from "../src/i18n/content.js";
import { HEADLINES } from "../src/i18n/headlines.js";
import { LANDING } from "../src/i18n/landing.js";
import { STRINGS } from "../src/i18n/strings.js";
import { PLAN_LIMITS } from "../src/lib/billing.js";
import { ROADMAP_ITEMS } from "../src/lib/roadmap/items.js";

// Phrases the site must not use: merchants of record
// and ad networks read the site, and these read as "made for breaking other platforms' rules".
const BANNED = [
  /undetectab/i,
  /необнаружим/i,
  /\bno kyc\b/i,
  /без kyc/i,
  /bypass/i,
  /обход\w* (бан|блокир|верификац|капч)/i,
  /avoid (bans|blocks)/i,
  /account farm/i,
  /фарм\w* аккаунт/i,
  // Ukrainian, Portuguese and Spanish.
  /невиявлюван/i,
  /обх[іо]д\w* (бан|блокуван|верифікац|капч)/i,
  /ферм\w* акаунт/i,
  /indetect[aá]vel/i,
  /indetectable/i,
  /\bsem kyc\b/i,
  /\bsin kyc\b/i,
  /(evitar|contornar|burlar|eludir) (bans|banimentos|bloqueios|bloqueos|baneos)/i,
  /(fazenda|granja) de contas|granja de cuentas/i,
];

/** Every string in a nested object, with its path for the failure message. */
function strings(value: unknown, path: string, out: [string, string][] = []): [string, string][] {
  if (typeof value === "string") out.push([path, value]);
  else if (Array.isArray(value)) value.forEach((v, i) => strings(v, `${path}[${i}]`, out));
  else if (value && typeof value === "object")
    for (const [k, v] of Object.entries(value)) strings(v, `${path}.${k}`, out);
  return out;
}

describe("site copy follows the compliance copy rules", () => {
  it("has none of the banned phrases in site strings or the roadmap", () => {
    const all = [
      ...strings(STRINGS, "STRINGS"),
      ...strings(LANDING, "LANDING"),
      ...strings(CONTENT_UI, "CONTENT_UI"),
      ...strings(HEADLINES, "HEADLINES"),
      ...strings(ROADMAP_ITEMS, "ROADMAP"),
    ];
    const hits = all.filter(([, text]) => BANNED.some((re) => re.test(text))).map(([p, t]) => `${p}: ${t}`);
    expect(hits).toEqual([]);
  });

  it("does not promise every feature on the free plan while custom roles start with a paid one", () => {
    expect(PLAN_LIMITS.free.flexibleRoles).toBe(false);
    const EVERY =
      /(with|has|and) every feature|every feature works|вс(е|еми) функци|(усі|усіма) функці|todas las funciones|todos os recursos/i;
    const all = [...strings(STRINGS, "STRINGS"), ...strings(LANDING, "LANDING"), ...strings(ABOUT, "ABOUT")];
    expect(all.filter(([, text]) => EVERY.test(text)).map(([p, t]) => `${p}: ${t}`)).toEqual([]);
  });

  it("promises no card payments or automatic renewal while plans are paid in crypto only", () => {
    // Payments launch with crypto only: a card partner and auto-renewal are not there yet.
    const NOT_YET = [
      /merchant[ -]of[ -]record/i,
      /renews? automatically/i,
      /el plan se renueva/i,
      /renova automaticamente/i,
      /продлевается автоматически/i,
      /продовжується автоматично/i,
    ];
    const all = [
      ...strings(STRINGS, "STRINGS"),
      ...strings(LANDING, "LANDING"),
      ...strings(CONTENT_UI, "CONTENT_UI"),
    ];
    // The card copy waits under `pricing.card` and shows only with MIRAGE_CARD_PAYMENTS=1 (paymentCopy).
    const shown = all.filter(([p]) => !/\.pricing\.card\./.test(p));
    const hits = shown
      .filter(([, text]) => NOT_YET.some((re) => re.test(text)))
      .map(([p, t]) => `${p}: ${t}`);
    expect(hits).toEqual([]);
  });

  it("attributes third-party trademarks in the footer in both languages", () => {
    expect(STRINGS.en.footer.trademarks).toMatch(/Firefox is a trademark of the Mozilla Foundation/);
    expect(STRINGS.ru.footer.trademarks).toMatch(/Firefox — товарный знак Mozilla Foundation/);
  });
});
