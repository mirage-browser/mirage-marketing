// Cloudflare Pages Function: POST /api/roadmap/forget
import { handleForget, roadmapDepsFromEnv, type RoadmapEnv } from "../../../src/lib/roadmap/http.js";

export const onRequestPost = ({ request, env }: { request: Request; env: RoadmapEnv }): Promise<Response> =>
  handleForget(request, roadmapDepsFromEnv(env));
