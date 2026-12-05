// Cloudflare Pages Function: POST /api/waitlist
import { depsFromEnv, handleSignUp, type WaitlistEnv } from "../../src/lib/waitlist/http.js";

export const onRequestPost = ({ request, env }: { request: Request; env: WaitlistEnv }): Promise<Response> =>
  handleSignUp(request, depsFromEnv(env));
