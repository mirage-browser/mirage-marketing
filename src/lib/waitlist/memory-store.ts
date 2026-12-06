import type { WaitlistEntry, WaitlistStore } from "./types.js";

/** In-memory store for tests and `astro dev` without D1. */
export class MemoryWaitlistStore implements WaitlistStore {
  readonly entries = new Map<string, WaitlistEntry>();

  private find(pred: (e: WaitlistEntry) => boolean): Promise<WaitlistEntry | null> {
    for (const e of this.entries.values()) if (pred(e)) return Promise.resolve({ ...e });
    return Promise.resolve(null);
  }
  findByEmail(email: string) {
    return this.find((e) => e.email === email);
  }
  findByConfirmHash(hash: string) {
    return this.find((e) => e.confirmTokenHash === hash);
  }
  findByUnsubscribeHash(hash: string) {
    return this.find((e) => e.unsubscribeTokenHash === hash);
  }
  insert(entry: WaitlistEntry) {
    if ([...this.entries.values()].some((e) => e.email === entry.email)) {
      return Promise.reject(new Error("UNIQUE constraint failed: waitlist.email"));
    }
    this.entries.set(entry.id, { ...entry });
    return Promise.resolve();
  }
  update(entry: WaitlistEntry) {
    this.entries.set(entry.id, { ...entry });
    return Promise.resolve();
  }
  delete(id: string) {
    this.entries.delete(id);
    return Promise.resolve();
  }
  countConfirmed() {
    return Promise.resolve([...this.entries.values()].filter((e) => e.confirmedAt !== null).length);
  }

  purgeUnconfirmed(before: number) {
    let n = 0;
    for (const [id, e] of this.entries) {
      if (e.confirmedAt === null && (e.confirmSentAt ?? e.createdAt) < before) {
        this.entries.delete(id);
        n += 1;
      }
    }
    return Promise.resolve(n);
  }
}
