// Cloudflare Pages Function: GET /api/waitlist/count
import { handleCount, type WaitlistEnv } from "../../../src/lib/waitlist/http.js";

export const onRequestGet = ({ env }: { env: WaitlistEnv }): Promise<Response> => handleCount(env);
