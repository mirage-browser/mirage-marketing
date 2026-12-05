// Cloudflare Pages Function: GET /api/roadmap/votes
import { handleCounts, roadmapStoreFromEnv, type RoadmapEnv } from "../../../src/lib/roadmap/http.js";

export const onRequestGet = ({ env }: { env: RoadmapEnv }): Promise<Response> =>
  handleCounts(roadmapStoreFromEnv(env));
