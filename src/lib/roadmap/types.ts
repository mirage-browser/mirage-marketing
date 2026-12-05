// Roadmap voting. Pure logic in core.ts; Cloudflare bindings in functions/.
import type { HumanCheck, WaitlistLocale } from "../waitlist/types.js";

export interface Voter {
  id: string;
  /** HMAC-SHA256 of the normalised address with the server secret, hex. */
  emailHmac: string;
  createdAt: number;
  linkSentAt: number | null;
}

export interface VoterSession {
  /** SHA-256 of the session token, hex. The token itself only exists in the link and the browser. */
  tokenHash: string;
  voterId: string;
  createdAt: number;
  confirmedAt: number | null;
  pendingItem: string | null;
}

export interface VoteStore {
  findVoterByEmailHmac(hmac: string): Promise<Voter | null>;
  insertVoter(voter: Voter): Promise<void>;
  setLinkSentAt(voterId: string, at: number | null): Promise<void>;
  insertSession(session: VoterSession): Promise<void>;
  findSession(tokenHash: string): Promise<VoterSession | null>;
  confirmSession(tokenHash: string, at: number): Promise<void>;
  /** Idempotent: a second vote for the same item changes nothing. */
  addVote(itemId: string, voterId: string, at: number): Promise<void>;
  removeVote(itemId: string, voterId: string): Promise<void>;
  votesOf(voterId: string): Promise<string[]>;
  counts(): Promise<Record<string, number>>;
  /** Removes the voter with all sessions and votes. */
  deleteVoter(voterId: string): Promise<void>;
  /** Deletes sessions never confirmed and created before `before`, then voters left with nothing. */
  purge(before: number): Promise<void>;
}

export interface VoterLinkMail {
  to: string;
  locale: WaitlistLocale;
  link: string;
}

export interface VoterMailer {
  sendVoterLink(mail: VoterLinkMail): Promise<void>;
}

export type { HumanCheck };
