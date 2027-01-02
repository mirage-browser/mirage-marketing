// Build-time site configuration. Values that are not known yet (operator, domain, mailboxes)
// come from environment variables. A publish build (MIRAGE_SITE_PUBLISH=1) refuses to build
// with any of them missing, so a page with a "[placeholder]" never goes live. The operator's
// personal name is optional until paid plans open: MIRAGE_PAYMENTS_OPEN=1 requires it.
import { PUBLIC_SITE_URL } from "./billing.js";
import { z } from "zod";
import { legalVarsSchema, type LegalVars } from "./legal.js";

const envSchema = z.object({
  MIRAGE_SITE_PUBLISH: z.enum(["0", "1"]).default("0"),
  MIRAGE_PAYMENTS_OPEN: z.enum(["0", "1"]).default("0"),
  // Card payments through Paddle are open: the pricing page then offers a month or a year by card next to
  // crypto. Off until the card partner approves the account.
  MIRAGE_CARD_PAYMENTS: z.enum(["0", "1"]).default("0"),
  // "beta" and "stable" make "Download free" the main action once MIRAGE_RELEASE_URL has installers
  // (src/lib/release.ts); "stable" drops the beta wording from the download page.
  // Headline test on the home page (src/i18n/headlines.ts): each page view shows one variant at random,
  // with nothing stored on the device, and a sign-up keeps the variant it was shown. Off by default.
  MIRAGE_HEADLINE_TEST: z.enum(["0", "1"]).default("0"),
  MIRAGE_SITE_STAGE: z.enum(["waitlist", "beta", "stable"]).default("waitlist"),
  // Public base URL of the update bucket: channels/desktop/latest*.yml and releases/desktop/<version>/.
  MIRAGE_RELEASE_URL: z.url().startsWith("https://").optional(),
  MIRAGE_SITE_URL: z.url().optional(),
  MIRAGE_PADDLE_CLIENT_TOKEN: z.preprocess(
    (value) => (value === "" ? undefined : value),
    z
      .string()
      .regex(/^(test|live)_[a-zA-Z0-9]+$/)
      .optional(),
  ),
  MIRAGE_OPERATOR_NAME: z.string().min(1).optional(),
  MIRAGE_OPERATOR_COUNTRY_EN: z.string().min(1).optional(),
  MIRAGE_OPERATOR_COUNTRY_RU: z.string().min(1).optional(),
  MIRAGE_CONTACT_EMAIL: z.email().optional(),
  MIRAGE_PRIVACY_EMAIL: z.email().optional(),
  MIRAGE_ABUSE_EMAIL: z.email().optional(),
  // EU representative under GDPR Art. 27 and DSA Art. 13: name and postal address.
  // Not required to publish: until it is appointed the texts say so plainly.
  MIRAGE_EU_REPRESENTATIVE_EN: z.string().min(1).optional(),
  MIRAGE_EU_REPRESENTATIVE_RU: z.string().min(1).optional(),
  // Public Telegram chats by language (support page). Only t.me links are accepted.
  MIRAGE_TELEGRAM_EN: z.url().startsWith("https://t.me/").optional(),
  MIRAGE_TELEGRAM_RU: z.url().startsWith("https://t.me/").optional(),
  // Cloudflare Turnstile site key (public). Required for a publish build; previews may
  // run with the honeypot only.
  MIRAGE_TURNSTILE_SITE_KEY: z.string().min(1).optional(),
  // Self-hosted Umami: no cookies, no persistent id. Off when unset.
  MIRAGE_UMAMI_SRC: z.url().optional(),
  MIRAGE_UMAMI_WEBSITE_ID: z.uuid().optional(),
  // The browser check's DNS probe zone, e.g. leak.mirage-browser.app; off when unset. Its
  // results come through /api/check/dns/, which MIRAGE_DNS_CHECK_API routes to the Cloud API.
  MIRAGE_DNS_CHECK_ZONE: z
    .string()
    .regex(/^(?:[a-z0-9-]+\.)+[a-z]{2,}$/)
    .optional(),
});

export type SiteEnv = z.infer<typeof envSchema>;

export interface SiteConfig {
  publish: boolean;
  siteUrl: string;
  paddle: { environment: "sandbox" | "production"; token: string } | undefined;
  legal: Record<"en" | "ru", LegalVars>;
  turnstileSiteKey: string | undefined;
  umami: { src: string; websiteId: string } | undefined;
  telegram: Record<"en" | "ru", string | undefined>;
  stage: SiteEnv["MIRAGE_SITE_STAGE"];
  releaseUrl: string | undefined;
  dnsCheckZone: string | undefined;
  cardPayments: boolean;
  headlineTest: boolean;
}

const PREVIEW_URL = PUBLIC_SITE_URL;

export function loadSiteConfig(raw: Record<string, string | undefined>): SiteConfig {
  const env = envSchema.parse(raw);
  const publish = env.MIRAGE_SITE_PUBLISH === "1";
  const token = env.MIRAGE_PADDLE_CLIENT_TOKEN;
  const prefix = publish ? "live_" : "test_";
  if (token && !token.startsWith(prefix)) {
    throw new Error(`MIRAGE_PADDLE_CLIENT_TOKEN must start with ${prefix} for this build`);
  }
  const paddle: SiteConfig["paddle"] = token
    ? { environment: publish ? "production" : "sandbox", token }
    : undefined;
  const missing: string[] = [];
  const need = (key: keyof SiteEnv, preview: string): string => {
    const value = env[key];
    if (typeof value === "string") return value;
    if (publish) missing.push(key);
    return preview;
  };

  const siteUrl = need("MIRAGE_SITE_URL", PREVIEW_URL);
  const name = env.MIRAGE_OPERATOR_NAME;
  if (env.MIRAGE_PAYMENTS_OPEN === "1" && !name) missing.push("MIRAGE_OPERATOR_NAME");
  const countryEn = need("MIRAGE_OPERATOR_COUNTRY_EN", "[country]");
  const countryRu = need("MIRAGE_OPERATOR_COUNTRY_RU", "[страна]");
  const common = {
    operator_name: name ?? "Mirage",
    site_url: siteUrl,
    contact_email: need("MIRAGE_CONTACT_EMAIL", "[contact email]"),
    privacy_email: need("MIRAGE_PRIVACY_EMAIL", "[privacy email]"),
    abuse_email: need("MIRAGE_ABUSE_EMAIL", "[abuse email]"),
  };
  const legal = {
    en: legalVarsSchema.parse({
      ...common,
      operator_country: countryEn,
      operator: name
        ? `${name}, a sole proprietor registered in ${countryEn}`
        : `a sole proprietor registered in ${countryEn}; the full name and registration details will be published here before paid plans open`,
      eu_representative: env.MIRAGE_EU_REPRESENTATIVE_EN ?? "not appointed yet",
    }),
    ru: legalVarsSchema.parse({
      ...common,
      operator_country: countryRu,
      operator: name
        ? `${name}, физическое лицо — предприниматель, ${countryRu}`
        : `физическое лицо — предприниматель, ${countryRu}; полное имя и регистрационные данные будут опубликованы здесь до открытия платных тарифов`,
      eu_representative: env.MIRAGE_EU_REPRESENTATIVE_RU ?? "пока не назначен",
    }),
  };
  if (publish && !env.MIRAGE_TURNSTILE_SITE_KEY) missing.push("MIRAGE_TURNSTILE_SITE_KEY");
  if (missing.length > 0) {
    throw new Error(`Publish build needs: ${missing.join(", ")}`);
  }
  const umami =
    env.MIRAGE_UMAMI_SRC && env.MIRAGE_UMAMI_WEBSITE_ID
      ? { src: env.MIRAGE_UMAMI_SRC, websiteId: env.MIRAGE_UMAMI_WEBSITE_ID }
      : undefined;
  const telegram = { en: env.MIRAGE_TELEGRAM_EN, ru: env.MIRAGE_TELEGRAM_RU };
  return {
    publish,
    siteUrl,
    paddle,
    legal,
    turnstileSiteKey: env.MIRAGE_TURNSTILE_SITE_KEY,
    umami,
    telegram,
    stage: env.MIRAGE_SITE_STAGE,
    releaseUrl: env.MIRAGE_RELEASE_URL,
    dnsCheckZone: env.MIRAGE_DNS_CHECK_ZONE,
    cardPayments: env.MIRAGE_CARD_PAYMENTS === "1",
    headlineTest: env.MIRAGE_HEADLINE_TEST === "1",
  };
}
