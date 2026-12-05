// Cloudflare Pages Function: POST /api/waitlist/confirm
import { depsFromEnv, handleConfirm, type WaitlistEnv } from "../../../src/lib/waitlist/http.js";

export const onRequestPost = ({ request, env }: { request: Request; env: WaitlistEnv }): Promise<Response> =>
  handleConfirm(request, depsFromEnv(env));
