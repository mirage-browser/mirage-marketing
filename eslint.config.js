import js from "@eslint/js";
import prettier from "eslint-config-prettier";
import tseslint from "typescript-eslint";

export default tseslint.config(
  {
    ignores: [
      "dist/**",
      "docs-site/.astro/**",
      ".astro/**",
      ".vercel/**",
      "node_modules/**",
      "docs-dist/**",
      "**/*.d.ts",
      "**/*.d.mts",
    ],
  },
  js.configs.recommended,
  ...tseslint.configs.recommended,
  {
    files: ["scripts/**/*.mjs", "src/**/*.mjs", "docs-site/**/*.mjs"],
    // Node scripts, some with callbacks that run inside a browser page: TypeScript does not check them.
    rules: { "no-undef": "off" },
  },
  prettier,
);
