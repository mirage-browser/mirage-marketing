# Rules for coding agents

- Code, comments and commit messages are in English. Copy lives in `src/i18n/` and `content/` in English and Russian with identical keys.
- Run `pnpm check` before a pull request. Do not disable a test to get it green.
- Prices and limits come only from `src/lib/billing.ts`. Do not write a figure into copy.
- Follow the copy rules in `README.md`. `test/compliance-copy.test.ts` must pass.
- This repository is public: no secrets, tokens, internal tracker ids or links to private repositories. Configuration comes from environment variables.
- Dependencies through pnpm only, lifecycle scripts stay blocked (`pnpm-workspace.yaml`).
