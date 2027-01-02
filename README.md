# Mirage Browser website

Source of [mirage-browser.app](https://mirage-browser.app): landing, pricing, security, download, comparisons, legal pages and the waitlist. Static site on [Astro](https://astro.build), English at the root and Russian under `/ru/`.

## Develop

```bash
pnpm install
pnpm dev          # http://localhost:4321
pnpm check        # format, lint, typecheck, tests, build
pnpm a11y         # after build: axe and reflow at 320 px, one page per template (--all: every page); runs in CI
pnpm cwv          # after build: LCP, TBT and CLS against the budget; runs in CI
```

Node 24 and pnpm 10 (`.nvmrc`, `packageManager`).

## Where things are

| Path | What |
| --- | --- |
| `src/pages/` | Routes. Russian pages mirror the English ones under `ru/` |
| `src/components/` | Page sections. `Landing.astro` is the home page, `AppDemo.astro` the product demo drawn in HTML |
| `src/i18n/` | Copy in English and Russian with identical keys |
| `src/lib/billing.ts` | Plans, limits, prices and add-ons. Every figure on the site comes from here |
| `content/` | Comparison and use-case pages as plain data, see `content/README.md` |
| `legal/` | Legal texts in Markdown with `{{placeholders}}` filled from the environment |
| `functions/`, `migrations/` | Waitlist and roadmap API for Cloudflare Pages Functions with D1 |
| `scripts/` | Security headers, Vercel output, accessibility and performance checks |

## Screens of the app

`public/app/<lang>/` holds real screenshots of the desktop app in every language of the site, taken from the current build with demo data in the dark theme at 2880×1800. `scripts/app-shots.py SOURCE_DIR` turns the raw PNGs into the WebP windows and crops; `src/lib/app-shots.ts` lists them and which feature page shows which. Demo data uses neutral names and documentation IP ranges only. Retake the screens when the app's UI changes.

## Rules for copy

- No claims of being impossible to detect, no promises about third-party platforms, no competitor logos. `test/compliance-copy.test.ts` holds the banned phrases.
- A competitor's price always carries its source and the date it was checked, and a test fails when the date is older than 35 days.
- Motion respects `prefers-reduced-motion`. The site is dark only.

## Build for publishing

Without configuration the build is a preview: legal pages show visible placeholders and `robots.txt` closes the whole site. A publishing build needs every value below and fails without them.

| Variable | What |
| --- | --- |
| `MIRAGE_SITE_PUBLISH=1` | Turns on strict checks and indexing |
| `MIRAGE_SITE_URL` | Site address, defaults to `PUBLIC_SITE_URL` in `src/lib/billing.ts` |
| `MIRAGE_OPERATOR_NAME`, `MIRAGE_OPERATOR_COUNTRY_EN`, `MIRAGE_OPERATOR_COUNTRY_RU` | Operator of the service |
| `MIRAGE_CONTACT_EMAIL`, `MIRAGE_PRIVACY_EMAIL`, `MIRAGE_ABUSE_EMAIL` | Mailboxes |
| `MIRAGE_TURNSTILE_SITE_KEY` | Public Cloudflare Turnstile key |
| `MIRAGE_UMAMI_SRC`, `MIRAGE_UMAMI_WEBSITE_ID` | Cookieless Umami analytics, optional |
| `MIRAGE_PADDLE_CLIENT_TOKEN` | Optional public Paddle.js token for `/pay/`. Publishing accepts `live_`, previews accept `test_`. |
| `MIRAGE_RELEASE_URL` | Public address of the update bucket, optional: the changelog compares the browser core there with stable Firefox (Mozilla's release data), and from the beta stage the download page lists the installers |
| `MIRAGE_HEADLINE_TEST=1` | Headline test on the home page, optional (see below) |
| `MIRAGE_DNS_CHECK_ZONE`, `MIRAGE_DNS_CHECK_API` | DNS leak check on `/check/`: the probe zone served by our name server and the Cloud API origin that lists the resolvers it saw; optional, the DNS card is hidden without the zone |

Set `/pay/` as the default payment link in Paddle. With no client token, the page shows instructions for returning to Mirage Browser. To test locally, set the sandbox client token with `MIRAGE_SITE_PUBLISH=0` and open a Paddle sandbox payment link on the development site. Keep the backend API key and webhook secret out of the website configuration.

### Headline test

With `MIRAGE_HEADLINE_TEST=1` the English and Russian home pages show one of three titles per page view: `a` is `hero.title`, `b` and `c` are in `src/i18n/headlines.ts`. Nothing is stored on the device. Umami gets a `headline-view` event with the variant only, and a waitlist sign-up keeps the variant it was shown: asking for a new link never changes it, and sign-ups from before the test have none. Confirmed sign-ups per variant:

```sh
pnpm exec wrangler d1 execute mirage-site --remote --command \
  "SELECT headline, COUNT(*) AS confirmed FROM waitlist WHERE confirmed_at IS NOT NULL AND headline IS NOT NULL GROUP BY headline"
```

Umami counts views only where it loads, but the variant is drawn the same way for every visitor, so the ratio of confirmations to views still compares the variants.

## Deploy

`.github/workflows/deploy.yml` builds the site on every push to `main` and every Monday, so the core figures on the changelog stay current, and uploads the prebuilt output to Vercel (`pnpm vercel:output` writes `.vercel/output` with the security headers and the CSP script hashes). It needs the secret `VERCEL_TOKEN` in the `production` environment of the repository; the variables from the table above are read from the same environment. Never commit a token or a key.

The waitlist and roadmap functions in `functions/` run on Cloudflare Pages with a D1 database (`.github/workflows/api-deploy.yml` applies `migrations/` and deploys them). Vercel forwards `/api/waitlist` and `/api/roadmap` to `MIRAGE_API_ORIGIN`; without it those routes answer 503 `not_configured` and the forms say that the list opens soon.

`.github/workflows/purge.yml` calls `/api/waitlist/purge` there every day, so an address nobody confirmed and a voting link nobody opened are deleted when the privacy policy says, even when nobody uses the forms.

The documentation under `/docs/` is a Starlight project in `docs-site/`; its pages are Markdown files in `content/docs/` (English at the top, Russian in `ru/`). `pnpm build` builds it first and the site serves the result. Keep the paths of these files stable: the application's help links and an outside check read them. Do not edit them here: the source is `docs/user/` in the app's repository, which changes together with the app. The app's `docs-publish` workflow builds a cleaned copy on every change there and opens or updates a pull request from the `docs-sync` branch; merge that pull request instead of copying by hand.

Every build writes its commit to `/version.json`. `.github/workflows/live-version.yml` compares it with `main` every morning and keeps one issue open while the site is behind, so a failed deploy does not go unnoticed.

`vercel.json` switches off Vercel's own builds from Git: only the Deploy workflow publishes, because only its output carries the security headers and the address function.

© Mirage Browser. All rights reserved. Firefox is a trademark of the Mozilla Foundation.
