import type { HumanCheck } from "./types.js";

/** Cloudflare Turnstile server-side check. Without a secret the check is off (dev, preview). */
export function turnstileCheck(secret: string | undefined, fetchImpl: typeof fetch = fetch): HumanCheck {
  if (!secret) return () => Promise.resolve(true);
  return async (token, ip) => {
    if (!token) return false;
    const body = new FormData();
    body.set("secret", secret);
    body.set("response", token);
    if (ip) body.set("remoteip", ip);
    const response = await fetchImpl("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      body,
    });
    if (!response.ok) return false;
    const result = (await response.json()) as { success?: boolean };
    return result.success === true;
  };
}
