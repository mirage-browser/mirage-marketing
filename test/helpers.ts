import { readdirSync, readFileSync } from "node:fs";
import { DatabaseSync } from "node:sqlite";
import type { D1Database, D1PreparedStatement } from "../src/lib/waitlist/d1-store.js";
import type { VoterLinkMail, VoterMailer } from "../src/lib/roadmap/types.js";
import type { ConfirmationMail, Mailer } from "../src/lib/waitlist/types.js";

const migrations = new URL("../migrations/", import.meta.url);

/** Runs D1 statements on node:sqlite with the real migrations, so the SQL is tested as shipped. */
export function sqliteD1(): D1Database {
  const db = new DatabaseSync(":memory:");
  for (const file of readdirSync(migrations)
    .filter((f) => f.endsWith(".sql"))
    .sort()) {
    db.exec(readFileSync(new URL(file, migrations), "utf8"));
  }
  const statement = (sql: string, params: unknown[]): D1PreparedStatement => {
    // D1 uses ?1, ?2…; node:sqlite binds them positionally as well.
    const bound = params as (string | number | null)[];
    return {
      bind: (...values) => statement(sql, values),
      first: <T>() => Promise.resolve((db.prepare(sql).get(...bound) as T | undefined) ?? null),
      all: <T>() => Promise.resolve({ results: db.prepare(sql).all(...bound) as T[] }),
      run: () => {
        const r = db.prepare(sql).run(...bound);
        return Promise.resolve({ meta: { changes: Number(r.changes) } });
      },
    };
  };
  return { prepare: (sql) => statement(sql, []) };
}

export class FakeMailer implements Mailer {
  readonly sent: ConfirmationMail[] = [];
  fail = false;
  sendConfirmation(mail: ConfirmationMail): Promise<void> {
    if (this.fail) return Promise.reject(new Error("smtp down"));
    this.sent.push(mail);
    return Promise.resolve();
  }
  /** Token from the fragment of the last link of this kind (or of the mail at `index`). */
  token(kind: "confirmUrl" | "unsubscribeUrl", index = -1): string {
    const last = this.sent.at(index);
    if (!last) throw new Error("no mail sent");
    return new URL(last[kind]).hash.replace("#token=", "");
  }
}

export class FakeVoterMailer implements VoterMailer {
  readonly sent: VoterLinkMail[] = [];
  fail = false;
  sendVoterLink(mail: VoterLinkMail): Promise<void> {
    if (this.fail) return Promise.reject(new Error("smtp down"));
    this.sent.push(mail);
    return Promise.resolve();
  }
  /** Voter token from the fragment of the last link. */
  token(): string {
    const last = this.sent.at(-1);
    if (!last) throw new Error("no mail sent");
    return new URL(last.link).hash.replace("#voter=", "");
  }
}
