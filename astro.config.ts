import { defineConfig, passthroughImageService } from "astro/config";
import { loadSiteConfig } from "./src/lib/config.js";

const config = loadSiteConfig(process.env);

export default defineConfig({
  site: config.siteUrl,
  output: "static",
  trailingSlash: "always",
  build: { format: "directory" },
  // No raster images are processed, so sharp is never loaded.
  image: { service: passthroughImageService() },
  devToolbar: { enabled: false },
});
