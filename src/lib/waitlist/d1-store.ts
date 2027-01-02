// WaitlistStore over Cloudflare D1. Only the subset of the D1 API we use is typed here, so the
// site does not depend on @cloudflare/workers-types; tests run the same SQL on node:sqlite.
import type {
  HeadlineVariant,
  Platform,
  UseCase,
  WaitlistEntry,
  WaitlistLocale,
  WaitlistStore,
} from "./types.js";

export interface D1Result {
  meta: { changes: number };
}
export interface D1PreparedStatement {
  bind(...values: unknown[]): D1PreparedStatement;
  first<T = Record<string, unknown>>(): Promise<T | null>;
  all<T = Record<string, unknown>>(): Promise<{ results: T[] }>;
  run(): Promise<D1Result>;
}
export interface D1Database {
  prepare(sql: string): D1PreparedStatement;
}

interface Row {
  id: string;
  email: string;
  locale: string;
  use_case: string | null;
  platform: string | null;
  headline: string | null;
  created_at: number;
  confirm_token_hash: string | null;
  confirm_sent_at: number | null;
  confirmed_at: number | null;
  unsubscribe_token_hash: string;
}

const COLUMNS =
  "id, email, locale, use_case, created_at, confirm_token_hash, confirm_sent_at, confirmed_at, unsubscribe_token_hash, platform, headline";

function fromRow(row: Row): WaitlistEntry {
  return {
    id: row.id,
    email: row.email,
    locale: row.locale as WaitlistLocale,
    useCase: row.use_case as UseCase | null,
    platform: row.platform as Platform | null,
    headline: row.headline as HeadlineVariant | null,
    createdAt: Number(row.created_at),
    confirmTokenHash: row.confirm_token_hash,
    confirmSentAt: row.confirm_sent_at === null ? null : Number(row.confirm_sent_at),
    confirmedAt: row.confirmed_at === null ? null : Number(row.confirmed_at),
    unsubscribeTokenHash: row.unsubscribe_token_hash,
  };
}

function values(e: WaitlistEntry): unknown[] {
  return [
    e.id,
    e.email,
    e.locale,
    e.useCase,
    e.createdAt,
    e.confirmTokenHash,
    e.confirmSentAt,
    e.confirmedAt,
    e.unsubscribeTokenHash,
    e.platform,
    e.headline,
  ];
}

export class D1WaitlistStore implements WaitlistStore {
  constructor(private readonly db: D1Database) {}

  private async one(where: string, value: string): Promise<WaitlistEntry | null> {
    const row = await this.db
      .prepare(`SELECT ${COLUMNS} FROM waitlist WHERE ${where} = ?1`)
      .bind(value)
      .first<Row>();
    return row ? fromRow(row) : null;
  }

  findByEmail(email: string) {
    return this.one("email", email);
  }
  findByConfirmHash(hash: string) {
    return this.one("confirm_token_hash", hash);
  }
  findByUnsubscribeHash(hash: string) {
    return this.one("unsubscribe_token_hash", hash);
  }

  async insert(entry: WaitlistEntry): Promise<void> {
    await this.db
      .prepare(`INSERT INTO waitlist (${COLUMNS}) VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8, ?9, ?10, ?11)`)
      .bind(...values(entry))
      .run();
  }

  async update(entry: WaitlistEntry): Promise<void> {
    await this.db
      .prepare(
        `UPDATE waitlist SET email = ?2, locale = ?3, use_case = ?4, created_at = ?5, confirm_token_hash = ?6,
         confirm_sent_at = ?7, confirmed_at = ?8, unsubscribe_token_hash = ?9, platform = ?10, headline = ?11 WHERE id = ?1`,
      )
      .bind(...values(entry))
      .run();
  }

  async delete(id: string): Promise<void> {
    await this.db.prepare("DELETE FROM waitlist WHERE id = ?1").bind(id).run();
  }

  async purgeUnconfirmed(before: number): Promise<number> {
    const result = await this.db
      // By the last link sent, so an address that asked again keeps its fresh link.
      .prepare(
        "DELETE FROM waitlist WHERE confirmed_at IS NULL AND COALESCE(confirm_sent_at, created_at) < ?1",
      )
      .bind(before)
      .run();
    return result.meta.changes;
  }

  async countConfirmed(): Promise<number> {
    const row = await this.db
      .prepare("SELECT COUNT(*) AS n FROM waitlist WHERE confirmed_at IS NOT NULL")
      .first<{ n: number }>();
    return row?.n ?? 0;
  }
}
