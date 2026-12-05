import { defineConfig, passthroughImageService } from "astro/config";
import { loadSiteConfig } from "./src/lib/config.js";
import { staleCompetitorFacts } from "./src/lib/content/load.js";

const config = loadSiteConfig(process.env);

// A publishing build must not ship a competitor's price that nobody has re-checked for over a month.
const stale = config.publish ? staleCompetitorFacts(new Date(), 35) : [];
if (stale.length > 0) throw new Error(`Competitor prices are out of date:\n${stale.join("\n")}`);

export default defineConfig({
  site: config.siteUrl,
  output: "static",
  trailingSlash: "always",
  build: { format: "directory" },
  // No raster images are processed, so sharp is never loaded.
  image: { service: passthroughImageService() },
  devToolbar: { enabled: false },
});
