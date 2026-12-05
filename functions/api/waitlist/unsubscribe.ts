// Cloudflare Pages Function: POST /api/waitlist/unsubscribe (also RFC 8058 one-click)
import { depsFromEnv, handleUnsubscribe, type WaitlistEnv } from "../../../src/lib/waitlist/http.js";

export const onRequestPost = ({ request, env }: { request: Request; env: WaitlistEnv }): Promise<Response> =>
  handleUnsubscribe(request, depsFromEnv(env));
