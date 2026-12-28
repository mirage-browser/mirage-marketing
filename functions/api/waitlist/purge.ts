// Cloudflare Pages Function: POST /api/waitlist/purge
import { handlePurge } from "../../../src/lib/purge.js";
import type { WaitlistEnv } from "../../../src/lib/waitlist/http.js";

export const onRequestPost = ({ env }: { env: WaitlistEnv }): Promise<Response> =>
  handlePurge(env, Date.now());
