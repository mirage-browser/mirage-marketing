// HTTP layer of roadmap voting, shared by Cloudflare Pages Functions and tests.
import { crossSite, humanCheckFromEnv, json, readBody, type WaitlistEnv } from "../waitlist/http.js";
import { forget, openSession, requestLink, vote, voteCounts, type RoadmapDeps } from "./core.js";
import { D1VoteStore } from "./d1-store.js";
import { ResendVoterMailer } from "./mail.js";
import type { VoteStore } from "./types.js";

export interface RoadmapEnv extends WaitlistEnv {
  /** Pages secret, at least 32 random characters. Changing it makes known voters look new. */
  ROADMAP_SECRET?: string;
}

export function roadmapDepsFromEnv(env: RoadmapEnv): RoadmapDeps | null {
  if (!env.DB || !env.SITE_ORIGIN || !env.RESEND_API_KEY || !env.MAIL_FROM) return null;
  if (!env.ROADMAP_SECRET || env.ROADMAP_SECRET.length < 32) return null;
  const checkHuman = humanCheckFromEnv(env);
  if (!checkHuman) return null;
  return {
    store: new D1VoteStore(env.DB),
    mailer: new ResendVoterMailer(env.RESEND_API_KEY, env.MAIL_FROM),
    checkHuman,
    secret: env.ROADMAP_SECRET,
    origin: env.SITE_ORIGIN.replace(/\/$/, ""),
    now: Date.now,
  };
}

const notConfigured = () => json(503, { ok: false, error: "not_configured" });
const forbidden = () => json(403, { ok: false, error: "forbidden" });
const str = (v: unknown): string => (typeof v === "string" ? v : "");

/** Counts need only the database, so they work before email is set up. */
export function roadmapStoreFromEnv(env: RoadmapEnv): VoteStore | null {
  return env.DB ? new D1VoteStore(env.DB) : null;
}

/** GET /api/roadmap/votes: public counts, cached briefly at the edge and in the browser. */
export async function handleCounts(store: VoteStore | null): Promise<Response> {
  if (!store) return notConfigured();
  const counts = await voteCounts({ store });
  return new Response(JSON.stringify({ ok: true, counts }), {
    headers: { "content-type": "application/json; charset=utf-8", "cache-control": "public, max-age=60" },
  });
}

/** POST /api/roadmap/link: email a sign-in link. */
export async function handleLink(request: Request, deps: RoadmapDeps | null): Promise<Response> {
  if (!deps) return notConfigured();
  if (crossSite(request, deps)) return forbidden();
  const body = await readBody(request);
  if (body.item === "") body.item = null;
  const result = await requestLink(body, request.headers.get("cf-connecting-ip") ?? undefined, deps);
  if (result.ok) return json(200, result);
  return json(result.error === "mail_failed" ? 502 : 400, result);
}

/** POST /api/roadmap/session: confirm a link token on first use and return the voter's votes. */
export async function handleSession(request: Request, deps: RoadmapDeps | null): Promise<Response> {
  if (!deps) return notConfigured();
  if (crossSite(request, deps)) return forbidden();
  const body = await readBody(request);
  const result = await openSession(str(body.token), deps);
  return json(result.result === "ok" ? 200 : 401, { ok: result.result === "ok", ...result });
}

/** POST /api/roadmap/vote: add (`on: true`) or remove a vote. */
export async function handleVote(request: Request, deps: RoadmapDeps | null): Promise<Response> {
  if (!deps) return notConfigured();
  if (crossSite(request, deps)) return forbidden();
  const body = await readBody(request);
  const result = await vote(str(body.token), str(body.item), body.on !== false, deps);
  const status = result.result === "ok" ? 200 : result.result === "invalid" ? 401 : 400;
  return json(status, { ok: result.result === "ok", ...result });
}

/** POST /api/roadmap/forget: delete the voter with every session and vote. */
export async function handleForget(request: Request, deps: RoadmapDeps | null): Promise<Response> {
  if (!deps) return notConfigured();
  if (crossSite(request, deps)) return forbidden();
  const body = await readBody(request);
  const removed = await forget(str(body.token), deps);
  return json(removed ? 200 : 401, { ok: removed, removed });
}
