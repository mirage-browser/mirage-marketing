// VoteStore over Cloudflare D1 (migration 0002_roadmap_votes.sql). Tests run the same SQL on node:sqlite.
import type { D1Database } from "../waitlist/d1-store.js";
import type { Voter, VoterSession, VoteStore } from "./types.js";

interface VoterRow {
  id: string;
  email_hmac: string;
  created_at: number;
  link_sent_at: number | null;
}
interface SessionRow {
  token_hash: string;
  voter_id: string;
  created_at: number;
  confirmed_at: number | null;
  pending_item: string | null;
}

const num = (v: number | null): number | null => (v === null ? null : Number(v));

export class D1VoteStore implements VoteStore {
  constructor(private readonly db: D1Database) {}

  async findVoterByEmailHmac(hmac: string): Promise<Voter | null> {
    const row = await this.db
      .prepare("SELECT id, email_hmac, created_at, link_sent_at FROM roadmap_voters WHERE email_hmac = ?1")
      .bind(hmac)
      .first<VoterRow>();
    if (!row) return null;
    return {
      id: row.id,
      emailHmac: row.email_hmac,
      createdAt: Number(row.created_at),
      linkSentAt: num(row.link_sent_at),
    };
  }

  async insertVoter(v: Voter): Promise<void> {
    await this.db
      .prepare(
        "INSERT INTO roadmap_voters (id, email_hmac, created_at, link_sent_at) VALUES (?1, ?2, ?3, ?4)",
      )
      .bind(v.id, v.emailHmac, v.createdAt, v.linkSentAt)
      .run();
  }

  async setLinkSentAt(voterId: string, at: number | null): Promise<void> {
    await this.db
      .prepare("UPDATE roadmap_voters SET link_sent_at = ?2 WHERE id = ?1")
      .bind(voterId, at)
      .run();
  }

  async insertSession(s: VoterSession): Promise<void> {
    await this.db
      .prepare(
        `INSERT INTO roadmap_sessions (token_hash, voter_id, created_at, confirmed_at, pending_item)
         VALUES (?1, ?2, ?3, ?4, ?5)`,
      )
      .bind(s.tokenHash, s.voterId, s.createdAt, s.confirmedAt, s.pendingItem)
      .run();
  }

  async findSession(tokenHash: string): Promise<VoterSession | null> {
    const row = await this.db
      .prepare(
        `SELECT token_hash, voter_id, created_at, confirmed_at, pending_item
         FROM roadmap_sessions WHERE token_hash = ?1`,
      )
      .bind(tokenHash)
      .first<SessionRow>();
    if (!row) return null;
    return {
      tokenHash: row.token_hash,
      voterId: row.voter_id,
      createdAt: Number(row.created_at),
      confirmedAt: num(row.confirmed_at),
      pendingItem: row.pending_item,
    };
  }

  async confirmSession(tokenHash: string, at: number): Promise<void> {
    await this.db
      .prepare("UPDATE roadmap_sessions SET confirmed_at = ?2, pending_item = NULL WHERE token_hash = ?1")
      .bind(tokenHash, at)
      .run();
  }

  async addVote(itemId: string, voterId: string, at: number): Promise<void> {
    await this.db
      .prepare(
        "INSERT INTO roadmap_votes (item_id, voter_id, created_at) VALUES (?1, ?2, ?3) ON CONFLICT DO NOTHING",
      )
      .bind(itemId, voterId, at)
      .run();
  }

  async removeVote(itemId: string, voterId: string): Promise<void> {
    await this.db
      .prepare("DELETE FROM roadmap_votes WHERE item_id = ?1 AND voter_id = ?2")
      .bind(itemId, voterId)
      .run();
  }

  async votesOf(voterId: string): Promise<string[]> {
    const { results } = await this.db
      .prepare("SELECT item_id FROM roadmap_votes WHERE voter_id = ?1 ORDER BY item_id")
      .bind(voterId)
      .all<{ item_id: string }>();
    return results.map((r) => r.item_id);
  }

  async counts(): Promise<Record<string, number>> {
    const { results } = await this.db
      .prepare("SELECT item_id, COUNT(*) AS n FROM roadmap_votes GROUP BY item_id")
      .all<{ item_id: string; n: number }>();
    return Object.fromEntries(results.map((r) => [r.item_id, Number(r.n)]));
  }

  async deleteVoter(voterId: string): Promise<void> {
    // Explicit deletes rather than relying on ON DELETE CASCADE being enabled.
    await this.db.prepare("DELETE FROM roadmap_votes WHERE voter_id = ?1").bind(voterId).run();
    await this.db.prepare("DELETE FROM roadmap_sessions WHERE voter_id = ?1").bind(voterId).run();
    await this.db.prepare("DELETE FROM roadmap_voters WHERE id = ?1").bind(voterId).run();
  }

  async purge(before: number): Promise<void> {
    await this.db
      .prepare("DELETE FROM roadmap_sessions WHERE confirmed_at IS NULL AND created_at < ?1")
      .bind(before)
      .run();
    await this.db
      .prepare(
        `DELETE FROM roadmap_voters
         WHERE created_at < ?1
           AND NOT EXISTS (SELECT 1 FROM roadmap_sessions s WHERE s.voter_id = roadmap_voters.id)
           AND NOT EXISTS (SELECT 1 FROM roadmap_votes v WHERE v.voter_id = roadmap_voters.id)`,
      )
      .bind(before)
      .run();
  }
}
