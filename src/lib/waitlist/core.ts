import { z } from "zod";
import { hashToken, newId, newToken } from "./tokens.js";
import {
  HEADLINE_VARIANTS,
  PLATFORMS,
  USE_CASES,
  WAITLIST_LOCALES,
  type HumanCheck,
  type Mailer,
  type WaitlistEntry,
  type WaitlistLocale,
  type WaitlistStore,
} from "./types.js";

export const DAY = 24 * 60 * 60 * 1000;
/** Unconfirmed addresses are deleted after this (privacy policy §3.2). */
export const UNCONFIRMED_TTL = 30 * DAY;
/** A confirmation link stops working after this; signing up again sends a fresh one. */
export const CONFIRM_TOKEN_TTL = 7 * DAY;
/** At most one confirmation email per address in this window, so the form cannot spam anyone. */
export const RESEND_INTERVAL = 10 * 60 * 1000;

export const signUpSchema = z.object({
  email: z
    .string()
    .trim()
    .toLowerCase()
    .max(254)
    .pipe(z.email({ pattern: z.regexes.html5Email })),
  locale: z.enum(WAITLIST_LOCALES),
  useCase: z.enum(USE_CASES).nullable().default(null),
  platform: z.enum(PLATFORMS).nullable().default(null),
  // Analytics only: an unknown code is dropped rather than costing the person their sign-up.
  headline: z.enum(HEADLINE_VARIANTS).nullable().default(null).catch(null),
  // Honeypot: a field hidden from people. Bots fill it in.
  website: z.string().max(0).optional(),
  humanToken: z.string().max(4096).optional(),
});
export type SignUpInput = z.input<typeof signUpSchema>;

export interface WaitlistDeps {
  store: WaitlistStore;
  mailer: Mailer;
  checkHuman: HumanCheck;
  /** Absolute site origin for links in emails, e.g. https://example.com */
  origin: string;
  now: () => number;
}

export type SignUpResult =
  { ok: true } | { ok: false; error: "invalid" | "bot" | "mail_failed"; issues?: string[] };

/** The public count shows only from this many confirmed addresses: a small number tells visitors nothing good. */
export const PUBLIC_COUNT_MIN = 100;

/** Confirmed addresses rounded down to tens, or null below PUBLIC_COUNT_MIN. */
export async function publicCount(store: WaitlistStore): Promise<number | null> {
  const n = await store.countConfirmed();
  return n < PUBLIC_COUNT_MIN ? null : Math.floor(n / 10) * 10;
}

/** Path prefix of the waitlist pages in a language: English lives at the root. */
export function pagePrefix(locale: WaitlistLocale): string {
  return locale === "en" ? "" : `/${locale}`;
}

function links(origin: string, locale: WaitlistLocale, confirmToken: string, unsubscribeToken: string) {
  const prefix = pagePrefix(locale);
  return {
    confirmUrl: `${origin}${prefix}/waitlist/confirm/#token=${confirmToken}`,
    unsubscribeUrl: `${origin}${prefix}/waitlist/unsubscribe/#token=${unsubscribeToken}`,
    oneClickUnsubscribeUrl: `${origin}/api/waitlist/unsubscribe?token=${unsubscribeToken}`,
  };
}

/**
 * Adds an address to the waitlist and sends a confirmation link. The answer is the same whether
 * the address is new, pending or already confirmed, so the form does not reveal who signed up.
 */
export async function signUp(
  raw: unknown,
  ip: string | undefined,
  deps: WaitlistDeps,
): Promise<SignUpResult> {
  const parsed = signUpSchema.safeParse(raw);
  if (!parsed.success) {
    if (
      parsed.error.issues.some((i) => i.path[0] === "website") &&
      parsed.error.issues.every((i) => i.path[0] === "website")
    ) {
      // Pretend success to the bot.
      return { ok: true };
    }
    return { ok: false, error: "invalid", issues: parsed.error.issues.map((i) => i.path.join(".")) };
  }
  const input = parsed.data;
  if (!(await deps.checkHuman(input.humanToken, ip))) return { ok: false, error: "bot" };

  const now = deps.now();
  await deps.store.purgeUnconfirmed(now - UNCONFIRMED_TTL);

  const existing = await deps.store.findByEmail(input.email);
  if (existing && existing.confirmedAt !== null) return { ok: true };
  if (
    existing &&
    existing.confirmedAt === null &&
    existing.confirmSentAt !== null &&
    now - existing.confirmSentAt < RESEND_INTERVAL
  ) {
    return { ok: true };
  }

  const confirmToken = newToken();
  const unsubscribeToken = newToken();
  const entry: WaitlistEntry = {
    id: existing?.id ?? newId(),
    email: input.email,
    locale: input.locale,
    useCase: input.useCase,
    platform: input.platform,
    headline: existing ? existing.headline : input.headline,
    createdAt: existing?.createdAt ?? now,
    confirmTokenHash: await hashToken(confirmToken),
    confirmSentAt: now,
    confirmedAt: null,
    unsubscribeTokenHash: await hashToken(unsubscribeToken),
  };
  if (existing) await deps.store.update(entry);
  else await deps.store.insert(entry);

  try {
    await deps.mailer.sendConfirmation({
      to: entry.email,
      locale: entry.locale,
      ...links(deps.origin, entry.locale, confirmToken, unsubscribeToken),
    });
  } catch (error) {
    console.error("waitlist: confirmation email failed", error instanceof Error ? error.message : error);
    // Nothing was sent: undo, so a retry sends at once instead of hitting the resend interval.
    if (existing) await deps.store.update(existing);
    else await deps.store.delete(entry.id);
    return { ok: false, error: "mail_failed" };
  }
  return { ok: true };
}

export type ConfirmResult = "confirmed" | "already" | "expired" | "invalid";

export async function confirm(
  token: string,
  deps: Pick<WaitlistDeps, "store" | "now">,
): Promise<ConfirmResult> {
  if (token.length < 20 || token.length > 100) return "invalid";
  const entry = await deps.store.findByConfirmHash(await hashToken(token));
  if (!entry) return "invalid";
  if (entry.confirmedAt !== null) return "already";
  const now = deps.now();
  if (entry.confirmSentAt === null || now - entry.confirmSentAt > CONFIRM_TOKEN_TTL) return "expired";
  await deps.store.update({ ...entry, confirmedAt: now });
  return "confirmed";
}

export async function unsubscribe(
  token: string,
  deps: Pick<WaitlistDeps, "store" | "now">,
): Promise<boolean> {
  if (token.length < 20 || token.length > 100) return false;
  const entry = await deps.store.findByUnsubscribeHash(await hashToken(token));
  if (!entry) return false;
  // Privacy policy §3.2: the address is kept only until unsubscribe.
  await deps.store.delete(entry.id);
  return true;
}
