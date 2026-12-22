---
slug: "geo-qa-testing-with-browser-profiles"
title: "How do QA teams test localized sites across regions with profiles?"
seoTitle: "How QA teams test localized sites across regions?"
description: "How QA teams verify regional pricing, VAT, consent banners, CDN routing and search results using browser profiles with matching proxy exit and locale."
answer: "To test regional pricing, VAT, consent banners and search results accurately, combine a country-matched proxy exit with matching time zone, Accept-Language and saved session state in an isolated browser profile. QA teams keep one profile per region for manual checks and drive the same profiles with Playwright for repeatable regression runs."
updated: "2026-12-08"
published: "2026-12-08"
tags: ["automation", "qa"]
author: "Mirage Browser"
---

## Why is changing a VPN or Accept-Language header not enough?

Modern websites and edge CDNs combine network signals with browser signals before choosing a currency, language or compliance notice. A geo-IP lookup decides country routing at the CDN edge, while JavaScript inspects `Intl.DateTimeFormat().resolvedOptions().timeZone`, `navigator.languages` and stored consent cookies.

When a tester turns on a German VPN exit while leaving their browser set to `en-US` and an American time zone, the site receives mixed signals. Checkout may display euros with an English date format, or redirect back to the US storefront on reload. A regional test profile keeps the proxy exit, time zone and language aligned so the page behaves the way a local visitor actually sees it.

## What should each regional QA profile include?

| Setting | Role in regional QA | How Mirage handles it |
|---|---|---|
| Proxy exit | Triggers CDN geo-routing, local currency and search locale | Assign your own HTTP or SOCKS5 proxy; Mirage checks exit country |
| Time zone | Matches local delivery cutoffs, schedules and `Intl` formatting | Derived automatically from proxy exit or set explicitly |
| `Accept-Language` and locale | Controls server redirects, UI copy and number formats | Matched to region so HTTP headers and `navigator.languages` agree |
| Cookies and storage | Tests returning visitors, saved carts and dismissed banners | Kept in persistent profiles, or cleared with `--temporary` runs |

Mirage does not sell proxies; QA teams connect their own corporate or test proxy endpoints. Before starting a test pass, you can open the [browser check](/check/) inside a profile to confirm that IP region, time zone and language headers agree.

## Which localization bugs do isolated regional profiles catch?

- **Currency and VAT / tax rules**: Verifying tax-inclusive pricing in the EU versus tax-exclusive checkout in US states, plus shipping methods gated by postal code.
- **Consent and cookie banners**: Testing GDPR opt-in banners in Europe against opt-out notices in California without stale cookies from another region leaking across tabs.
- **CDN routing and geo-redirects**: Confirming that edge workers route visitors to the nearest regional origin and respect manual country-switcher overrides stored in cookies.
- **Regional search results and SERP snippets**: Checking localized title tags, hreflang targets and regional search rankings from the target country's exit IP.

## How do teams run automated checks across multiple countries?

Manual testers can open a shared team profile such as `QA - DE` or `QA - JP` in one click. For CI and nightly regressions, QA engineers start each regional profile over the Local API and attach Playwright to run the same verification suite against every country setup:

```ts
import { Mirage } from "@mirage-browser/sdk";

const mirage = new Mirage();
for (const name of ["QA - DE", "QA - UK", "QA - BR"]) {
  const profile = await mirage.profiles.find(name);
  const { browser, context } = await mirage.profiles.connect(profile!.id);
  const page = context.pages()[0] ?? (await context.newPage());
  await page.goto("https://example.com/pricing/");
  // assert currency symbol, VAT note and consent banner state
  await browser.close();
  await mirage.profiles.stop(profile!.id);
}
```

When you need a clean first-time visitor test with zero prior cookies, the [command line](/features/command-line/) supports `--temporary` profiles that delete their local state automatically when the browser closes.

## How do QA teams share bug evidence and test setups?

Storing regional profiles in a shared Mirage workspace means every engineer reproduces issues under the exact same settings instead of copying long lists of Chrome flags into bug tickets. When a layout or checkout bug appears, Mirage's Black Box session recording captures pages, clicks and network errors in an encrypted record you can attach to the issue.

## What are the practical limits of profile-based geo QA?

Mirage provides desktop profiles only, so mobile-specific viewports and native app WebViews still require mobile devices or dedicated emulators. Graphics and font rendering also rely on your host OS, meaning a profile configured for another desktop OS remains an approximation. Test only your own sites or targets where you hold explicit permission; see [QA and geo testing](/use-cases/qa-geo-testing/) for full workflow details.

## Where do these facts come from?

- [Accept-Language HTTP header, MDN Web Docs](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Accept-Language)
- [Intl.DateTimeFormat, MDN Web Docs](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/DateTimeFormat)
- [Emulation and locale testing, Playwright docs](https://playwright.dev/docs/emulation)
