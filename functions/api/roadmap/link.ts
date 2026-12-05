// Cloudflare Pages Function: POST /api/roadmap/link
import { handleLink, roadmapDepsFromEnv, type RoadmapEnv } from "../../../src/lib/roadmap/http.js";

export const onRequestPost = ({ request, env }: { request: Request; env: RoadmapEnv }): Promise<Response> =>
  handleLink(request, roadmapDepsFromEnv(env));
