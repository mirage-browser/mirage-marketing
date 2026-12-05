import { z } from "zod";
import { DAY, RESEND_INTERVAL } from "../waitlist/core.js";
import { hashToken, newId, newToken } from "../waitlist/tokens.js";
import { LOCALES, fullLocale } from "../locales.js";
import { isVotable } from "./items.js";
import type { HumanCheck, VoteStore, VoterMailer } from "./types.js";

/** A link from the email must be opened within this time. */
export const LINK_TTL = 7 * DAY;

export const linkRequestSchema = z.object({
  email: z
    .string()
    .trim()
    .toLowerCase()
    .max(254)
    .pipe(z.email({ pattern: z.regexes.html5Email })),
  /** The page language: the link opens the roadmap in it; the email itself is English or Russian. */
  locale: z.enum(LOCALES),
  item: z.string().max(64).refine(isVotable).nullable().default(null),
  // Honeypot, as on the waitlist form.
  website: z.string().max(0).optional(),
  humanToken: z.string().max(4096).optional(),
});

export interface RoadmapDeps {
  store: VoteStore;
  mailer: VoterMailer;
  checkHuman: HumanCheck;
  /** Server secret for the email HMAC; at least 32 characters. */
  secret: string;
  origin: string;
  now: () => number;
}

export type LinkResult =
  { ok: true } | { ok: false; error: "invalid" | "bot" | "mail_failed"; issues?: string[] };
export type SessionResult =
  /** `cast`: the vote added by this confirmation, so the page can update a cached count. */
  { result: "ok"; votes: string[]; cast: string | null } | { result: "invalid" | "expired" };
export type VoteResult = { result: "ok"; votes: string[] } | { result: "invalid" | "unknown_item" };

export async function emailHmac(secret: string, email: string): Promise<string> {
  const key = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  const mac = await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(email));
  return [...new Uint8Array(mac)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

function plausibleToken(token: string): boolean {
  return token.length >= 20 && token.length <= 100;
}

/**
 * Emails a sign-in link for voting. The answer is the same for new and known addresses, and an
 * address gets at most one email per RESEND_INTERVAL, so the form cannot be used to spam anyone.
 */
export async function requestLink(
  raw: unknown,
  ip: string | undefined,
  deps: RoadmapDeps,
): Promise<LinkResult> {
  const parsed = linkRequestSchema.safeParse(raw);
  if (!parsed.success) {
    if (parsed.error.issues.every((i) => i.path[0] === "website")) return { ok: true };
    return { ok: false, error: "invalid", issues: parsed.error.issues.map((i) => i.path.join(".")) };
  }
  const input = parsed.data;
  if (!(await deps.checkHuman(input.humanToken, ip))) return { ok: false, error: "bot" };

  const now = deps.now();
  await deps.store.purge(now - LINK_TTL);

  const hmac = await emailHmac(deps.secret, input.email);
  let voter = await deps.store.findVoterByEmailHmac(hmac);
  if (voter && voter.linkSentAt !== null && now - voter.linkSentAt < RESEND_INTERVAL) return { ok: true };
  const previousLinkSentAt = voter?.linkSentAt ?? null;
  if (!voter) {
    voter = { id: newId(), emailHmac: hmac, createdAt: now, linkSentAt: null };
    await deps.store.insertVoter(voter);
  }

  const token = newToken();
  await deps.store.insertSession({
    tokenHash: await hashToken(token),
    voterId: voter.id,
    createdAt: now,
    confirmedAt: null,
    pendingItem: input.item,
  });
  await deps.store.setLinkSentAt(voter.id, now);

  const prefix = input.locale === "en" ? "" : `/${input.locale}`;
  try {
    await deps.mailer.sendVoterLink({
      to: input.email,
      locale: fullLocale(input.locale),
      link: `${deps.origin}${prefix}/roadmap/#voter=${token}`,
    });
  } catch (error) {
    console.error("roadmap: link email failed", error instanceof Error ? error.message : error);
    // Nothing was sent: a retry must send at once instead of hitting the resend interval.
    await deps.store.setLinkSentAt(voter.id, previousLinkSentAt);
    return { ok: false, error: "mail_failed" };
  }
  return { ok: true };
}

/** Confirmed session of a token, or null. */
async function activeSession(token: string, deps: Pick<RoadmapDeps, "store">) {
  if (!plausibleToken(token)) return null;
  const session = await deps.store.findSession(await hashToken(token));
  return session && session.confirmedAt !== null ? session : null;
}

/**
 * Opens the session of a link token: confirms it on first use (casting the vote the visitor
 * started with) and returns the voter's votes.
 */
export async function openSession(
  token: string,
  deps: Pick<RoadmapDeps, "store" | "now">,
): Promise<SessionResult> {
  if (!plausibleToken(token)) return { result: "invalid" };
  const tokenHash = await hashToken(token);
  const session = await deps.store.findSession(tokenHash);
  if (!session) return { result: "invalid" };
  let cast: string | null = null;
  if (session.confirmedAt === null) {
    const now = deps.now();
    if (now - session.createdAt > LINK_TTL) return { result: "expired" };
    await deps.store.confirmSession(tokenHash, now);
    if (session.pendingItem && isVotable(session.pendingItem)) {
      const before = await deps.store.votesOf(session.voterId);
      await deps.store.addVote(session.pendingItem, session.voterId, now);
      if (!before.includes(session.pendingItem)) cast = session.pendingItem;
    }
  }
  return { result: "ok", votes: await deps.store.votesOf(session.voterId), cast };
}

export async function vote(
  token: string,
  item: string,
  on: boolean,
  deps: Pick<RoadmapDeps, "store" | "now">,
): Promise<VoteResult> {
  const session = await activeSession(token, deps);
  if (!session) return { result: "invalid" };
  if (!isVotable(item)) return { result: "unknown_item" };
  if (on) await deps.store.addVote(item, session.voterId, deps.now());
  else await deps.store.removeVote(item, session.voterId);
  return { result: "ok", votes: await deps.store.votesOf(session.voterId) };
}

/** "Forget me": deletes the voter, every session and every vote. */
export async function forget(token: string, deps: Pick<RoadmapDeps, "store">): Promise<boolean> {
  const session = await activeSession(token, deps);
  if (!session) return false;
  await deps.store.deleteVoter(session.voterId);
  return true;
}

/** Vote counts of items that are still listed. */
export async function voteCounts(deps: Pick<RoadmapDeps, "store">): Promise<Record<string, number>> {
  const all = await deps.store.counts();
  return Object.fromEntries(Object.entries(all).filter(([id]) => isVotable(id)));
}
