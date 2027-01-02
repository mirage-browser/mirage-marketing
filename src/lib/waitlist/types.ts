// Waitlist with double opt-in. Pure logic here; Cloudflare bindings in functions/.
import { LOCALES } from "../locales.js";
export const USE_CASES = [
  "agency",
  "ecommerce",
  "affiliate",
  "automation",
  "privacy",
  "qa",
  "other",
] as const;
export type UseCase = (typeof USE_CASES)[number];
/** The system a person wants the alpha build for, in release order: Windows comes last. */
export const PLATFORMS = ["macos", "linux", "windows"] as const;
export type Platform = (typeof PLATFORMS)[number];
/**
 * Home-page headline a visitor saw when signing up: "a" is the page's own title, "b" and "c" are the
 * alternatives under test. Sign-ups from before the test, or without JavaScript, have none.
 */
export const HEADLINE_VARIANTS = ["a", "b", "c"] as const;
export type HeadlineVariant = (typeof HEADLINE_VARIANTS)[number];
/** Every site language: its pages and the confirmation email come in it. */
export const WAITLIST_LOCALES = LOCALES;
export type WaitlistLocale = (typeof WAITLIST_LOCALES)[number];

export interface WaitlistEntry {
  id: string;
  email: string;
  locale: WaitlistLocale;
  useCase: UseCase | null;
  platform: Platform | null;
  /** Kept from the first sign-up: asking for a new link never moves an address to another group. */
  headline: HeadlineVariant | null;
  createdAt: number;
  confirmTokenHash: string | null;
  confirmSentAt: number | null;
  confirmedAt: number | null;
  unsubscribeTokenHash: string;
}

export interface WaitlistStore {
  findByEmail(email: string): Promise<WaitlistEntry | null>;
  findByConfirmHash(hash: string): Promise<WaitlistEntry | null>;
  findByUnsubscribeHash(hash: string): Promise<WaitlistEntry | null>;
  insert(entry: WaitlistEntry): Promise<void>;
  update(entry: WaitlistEntry): Promise<void>;
  delete(id: string): Promise<void>;
  /** Deletes entries never confirmed and created before `before` (privacy policy: 30 days). */
  /** Unconfirmed sign-ups whose last link (or creation, if none was sent) is older than `before`. */
  purgeUnconfirmed(before: number): Promise<number>;
  /** How many addresses are confirmed. */
  countConfirmed(): Promise<number>;
}

export interface ConfirmationMail {
  to: string;
  locale: WaitlistLocale;
  confirmUrl: string;
  unsubscribeUrl: string;
  /** RFC 8058 one-click endpoint for the List-Unsubscribe header. */
  oneClickUnsubscribeUrl: string;
}

export interface Mailer {
  sendConfirmation(mail: ConfirmationMail): Promise<void>;
}

/** Bot check (Cloudflare Turnstile). Returns true when the token is valid or checks are off. */
export type HumanCheck = (token: string | undefined, ip: string | undefined) => Promise<boolean>;
