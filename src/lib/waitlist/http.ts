// HTTP layer of the waitlist, shared by Cloudflare Pages Functions and tests.
import { confirm, pagePrefix, publicCount, signUp, unsubscribe, type WaitlistDeps } from "./core.js";
import { D1WaitlistStore, type D1Database } from "./d1-store.js";
import { ResendMailer } from "./mail.js";
import { turnstileCheck } from "./turnstile.js";
import { WAITLIST_LOCALES, type WaitlistLocale } from "./types.js";

export interface WaitlistEnv {
  DB?: D1Database;
  SITE_ORIGIN?: string;
  RESEND_API_KEY?: string;
  MAIL_FROM?: string;
  TURNSTILE_SECRET?: string;
  /** "1" lets the forms run without Turnstile (preview deployments); never set it in production. */
  TURNSTILE_OPTIONAL?: string;
}

/**
 * The bot check of the forms. Without a secret the forms would send mail to anyone who posts, so
 * they stay off unless the site runs on localhost or Turnstile was made optional.
 */
export function humanCheckFromEnv(env: WaitlistEnv): ReturnType<typeof turnstileCheck> | null {
  if (env.TURNSTILE_SECRET) return turnstileCheck(env.TURNSTILE_SECRET);
  const local = URL.canParse(env.SITE_ORIGIN ?? "")
    ? ["localhost", "127.0.0.1"].includes(new URL(env.SITE_ORIGIN ?? "").hostname)
    : false;
  return local || env.TURNSTILE_OPTIONAL === "1" ? turnstileCheck(undefined) : null;
}

export const json = (status: number, body: unknown): Response =>
  new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" },
  });

export function depsFromEnv(env: WaitlistEnv): WaitlistDeps | null {
  if (!env.DB || !env.SITE_ORIGIN || !env.RESEND_API_KEY || !env.MAIL_FROM) return null;
  const checkHuman = humanCheckFromEnv(env);
  if (!checkHuman) return null;
  return {
    store: new D1WaitlistStore(env.DB),
    mailer: new ResendMailer(env.RESEND_API_KEY, env.MAIL_FROM),
    checkHuman,
    origin: env.SITE_ORIGIN.replace(/\/$/, ""),
    now: Date.now,
  };
}

export function isForm(request: Request): boolean {
  const type = request.headers.get("content-type") ?? "";
  return type.startsWith("application/x-www-form-urlencoded") || type.startsWith("multipart/form-data");
}

export async function readBody(request: Request): Promise<Record<string, unknown>> {
  if (isForm(request)) {
    const form = await request.formData();
    const out: Record<string, unknown> = {};
    for (const [key, value] of form) if (typeof value === "string") out[key] = value;
    // Turnstile's widget posts its token under this name.
    if (typeof out["cf-turnstile-response"] === "string") out.humanToken = out["cf-turnstile-response"];
    if (out.useCase === "") out.useCase = null;
    if (out.platform === "") out.platform = null;
    return out;
  }
  try {
    const body: unknown = await request.json();
    return body && typeof body === "object" ? (body as Record<string, unknown>) : {};
  } catch {
    return {};
  }
}

/** True when a browser sent the request from another site (forms and fetch set Origin). */
export function crossSite(request: Request, deps: { origin: string }): boolean {
  const origin = request.headers.get("origin");
  return origin !== null && origin !== deps.origin;
}

export async function handleSignUp(request: Request, deps: WaitlistDeps | null): Promise<Response> {
  if (!deps) return json(503, { ok: false, error: "not_configured" });
  if (crossSite(request, deps)) return json(403, { ok: false, error: "forbidden" });
  const body = await readBody(request);
  const ip = request.headers.get("cf-connecting-ip") ?? undefined;
  const result = await signUp(body, ip, deps);
  if (isForm(request)) {
    // No-JS fallback: back to a page instead of a JSON body.
    const locale = (WAITLIST_LOCALES as readonly unknown[]).includes(body.locale)
      ? (body.locale as WaitlistLocale)
      : "en";
    const prefix = pagePrefix(locale);
    const target = result.ok
      ? `${prefix}/waitlist/check-email/`
      : `${prefix}/waitlist/error/?reason=${result.error}`;
    return Response.redirect(`${deps.origin}${target}`, 303);
  }
  if (result.ok) return json(200, result);
  return json(result.error === "mail_failed" ? 502 : 400, result);
}

export async function handleConfirm(request: Request, deps: WaitlistDeps | null): Promise<Response> {
  if (!deps) return json(503, { ok: false, error: "not_configured" });
  if (crossSite(request, deps)) return json(403, { ok: false, error: "forbidden" });
  const body = await readBody(request);
  const token = typeof body.token === "string" ? body.token : "";
  const result = await confirm(token, deps);
  return json(result === "confirmed" || result === "already" ? 200 : 400, { ok: true, result });
}

export async function handleUnsubscribe(request: Request, deps: WaitlistDeps | null): Promise<Response> {
  if (!deps) return json(503, { ok: false, error: "not_configured" });
  // RFC 8058: the mail client POSTs to the List-Unsubscribe URL, token in the query, no Origin.
  const fromQuery = new URL(request.url).searchParams.get("token");
  const body = fromQuery ? {} : await readBody(request);
  const token = fromQuery ?? (typeof body.token === "string" ? body.token : "");
  const removed = await unsubscribe(token, deps);
  return json(200, { ok: true, removed });
}

/** GET /api/waitlist/count: the public count, which needs only the database. Cached for five minutes. */
export async function handleCount(env: Pick<WaitlistEnv, "DB">): Promise<Response> {
  if (!env.DB) return json(503, { ok: false, error: "not_configured" });
  const count = await publicCount(new D1WaitlistStore(env.DB));
  return new Response(JSON.stringify({ ok: true, count }), {
    headers: { "content-type": "application/json; charset=utf-8", "cache-control": "public, max-age=300" },
  });
}
