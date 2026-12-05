// Cloudflare Pages Function: POST /api/roadmap/session
import { handleSession, roadmapDepsFromEnv, type RoadmapEnv } from "../../../src/lib/roadmap/http.js";

export const onRequestPost = ({ request, env }: { request: Request; env: RoadmapEnv }): Promise<Response> =>
  handleSession(request, roadmapDepsFromEnv(env));
