// Cloudflare Pages Function: POST /api/roadmap/vote
import { handleVote, roadmapDepsFromEnv, type RoadmapEnv } from "../../../src/lib/roadmap/http.js";

export const onRequestPost = ({ request, env }: { request: Request; env: RoadmapEnv }): Promise<Response> =>
  handleVote(request, roadmapDepsFromEnv(env));
