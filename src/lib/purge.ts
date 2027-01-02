// What the privacy policy says is deleted after a time goes on that day, not with the next visitor of a form.
import { D1VoteStore } from "./roadmap/d1-store.js";
import { LINK_TTL } from "./roadmap/core.js";
import { UNCONFIRMED_TTL } from "./waitlist/core.js";
import { D1WaitlistStore } from "./waitlist/d1-store.js";
import { json, type WaitlistEnv } from "./waitlist/http.js";

/**
 * POST /api/waitlist/purge: deletes the addresses never confirmed and the voting links never opened. The purge
 * workflow calls it every day. Anyone may: it deletes only what is past its time, and says nothing about it.
 */
export async function handlePurge(env: Pick<WaitlistEnv, "DB">, now: number): Promise<Response> {
  if (!env.DB) return json(503, { ok: false, error: "not_configured" });
  await new D1WaitlistStore(env.DB).purgeUnconfirmed(now - UNCONFIRMED_TTL);
  await new D1VoteStore(env.DB).purge(now - LINK_TTL);
  return json(200, { ok: true });
}
