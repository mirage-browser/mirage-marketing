import { docsSchema } from "@astrojs/starlight/schema";
import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";

// The pages live in content/docs next to the rest of the site's content.
// Same options as Starlight's docsLoader, only the base directory differs.
export const collections = {
  docs: defineCollection({
    loader: glob({ base: "../content/docs", pattern: "**/[^_]*.{md,mdx}" }),
    schema: docsSchema(),
  }),
};
