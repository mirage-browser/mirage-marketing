---
slug: "firefox-based-antidetect-browsers"
title: "Which antidetect browsers are based on Firefox?"
seoTitle: "Firefox-based antidetect browsers: versions, free plans, API"
description: "Five products that let you create Firefox profiles today, by Firefox version, free plan and API, and two that dropped Firefox. Checked in December 2026."
answer: "On 26 December 2026, AdsPower, AliasMode, BitBrowser, Kameleo and MoreLogin let you create Firefox-based profiles. AliasMode, BitBrowser, Kameleo and MoreLogin list both Firefox and an API on their free plan. Multilogin and Donut Browser no longer offer Firefox for new profiles. Mirage is built on Firefox but is not out yet."
updated: "2026-12-26"
published: "2026-12-26"
tags: ["choosing", "engine"]
author: "Mirage Browser"
---

## Which products let me create a Firefox profile today?

We make Mirage, so read this as a vendor's list and check the linked pages. Everything about the others comes from their own pages, read on 26 December 2026. We did not install them. The order is alphabetical, and ours stands last because it is not out yet.

| Browser | Firefox version it names | Firefox on the free plan | API on the free plan | Runs on |
|---|---|---|---|---|
| AdsPower | 159 on Windows and macOS | The pricing table is unclear | No | Windows, macOS, Linux |
| AliasMode | 159 | Yes, profiles without a limit | Yes | Windows, macOS, Linux |
| BitBrowser | Not stated | Yes, 10 | Yes | Windows, macOS |
| Kameleo | 162 | Yes, 2 browsers at once, 300 minutes a month | Yes | Windows, macOS, Docker |
| MoreLogin | Not stated | Yes, 2 profiles | Yes | Windows, macOS, Linux |
| Mirage | Not out yet | Planned | Planned | macOS and Linux first |

The list is not complete. Smaller products offer Firefox too, and some name it only on a paid plan.

## Which antidetect browsers have dropped Firefox?

Two changes from this year still catch people who follow older reviews:

- **Multilogin.** Since version 12.19 of 1 December 2026 you can no longer create or clone Stealthfox profiles, its Firefox-based kind. New profiles run on its Chromium-based browser.
- **Donut Browser.** Its changelog ends support for Camoufox, its Firefox engine, in version 0.28.0 of 8 July 2026. The project now names one engine, a Chromium fork.

GoLogin, Dolphin Anty, Octo Browser and Incogniton describe their browsers as Chromium-based. Nstbrowser's product page names Firefox, but its guide says that profiles run only on its Chrome kernel.

## Why would I want a Firefox core?

- **It is a different crowd.** Most antidetect products run on Chromium. A Firefox profile does not share its engine with them.
- **It has no Client Hints.** Firefox sends no `Sec-CH-UA` headers, so there is one set of values less to keep consistent. More in [User-Agent Client Hints](/blog/user-agent-vs-client-hints/).
- **The engine is open.** A vendor can change values in the browser's own code. Ask whether it does so there or with scripts on the page: the [difference matters](/blog/engine-level-fingerprint-spoofing/).
- **You test sites.** A check in Firefox finds problems that no Chromium browser shows.

Firefox is not a way to stay unnoticed. Fewer people use it than Chrome, so on some sites a Firefox visitor stands out more.

## When is Chromium the better choice?

When your work depends on Chrome extensions, on Puppeteer, or on a site that is tested mostly in Chrome. AdsPower, AliasMode, BitBrowser, Kameleo and MoreLogin offer both engines, so you can decide profile by profile. The full comparison is in [Firefox or Chromium core](/blog/firefox-vs-chromium-core/).

## How do I automate a Firefox profile?

Not with the Chrome DevTools Protocol, which most ready-made examples use. Each vendor documents its own way:

| Browser | Documented way for Firefox |
|---|---|
| AdsPower | Selenium through the Marionette port, Firefox 123 or newer |
| AliasMode | Playwright, `firefox.connect()` with the address from its Local API |
| BitBrowser | Scripts over the BiDi protocol, since version 7.2.1 |
| Kameleo | Playwright, launched through a helper in its SDK |
| MoreLogin | We found no Firefox example, so ask before you pay |

How the two protocols differ is in [CDP or WebDriver BiDi](/blog/cdp-vs-webdriver-bidi/).

## How do I choose between them?

1. **Compare the version with the current one.** Firefox itself is at 162. A core several versions behind can stand out, and it lacks recent security fixes. See [why the browser version matters](/blog/browser-version-in-antidetect/).
2. **Ask how often it is updated.** Look at the dates in the release notes, not at the promise on the home page.
3. **Run your own script** against a Firefox profile during the trial. "API included" may mean Chrome only.
4. **Ask who can read cloud profiles.** A profile holds signed-in sessions.
5. **Check the exit.** A fingerprint belongs to its engine, so a Firefox profile cannot become a Chromium one later. The Multilogin case shows that an engine can go away.

If one person writes code and nobody opens the profiles by hand, a library may be enough. We compare them in [Camoufox and its alternatives](/blog/camoufox-alternatives/).

## What will Mirage offer on Firefox?

Mirage runs every profile on a Firefox-based core built on the open Camoucat project, formerly Camoufox. Scripts connect with Playwright through the [SDK](/features/automation-sdk/), AI agents through the built-in [MCP server](/features/ai-agents-mcp/), and cloud profiles are [encrypted end to end](/features/cloud-sync/). The planned free plan has {free.profiles} with the API included.

The limits: Mirage is in development and cannot be downloaded, its closed alpha has not started, and a Chromium core is not ready. If you need Firefox profiles this week, take one from the table. If you can wait, join the waitlist on the [download page](/download/).

## Where do these facts come from?

- [Release notes, AdsPower](https://www.adspower.com/release/2026-11-week-4)
- [Pricing, AdsPower](https://www.adspower.com/pricing)
- [Local API, Selenium with Firefox, AdsPower](https://localapi-doc-en.adspower.com/docs/K4IsTq)
- [AliasMode Firefox](https://aliasmode.com/firefox/)
- [Local API, AliasMode](https://aliasmode.com/docs/local-api/)
- [Pricing, BitBrowser](https://www.bitbrowser.net/price)
- [Version 7.2.1, BitBrowser](https://www.bitbrowser.net/updatelog/bitbrowser-7.2.1-upgrade-log)
- [Browser kernel releases, Kameleo](https://kameleo.io/browser-kernel-releases)
- [Subscription plans, Kameleo help](https://help.kameleo.io/article/51-subscription-plans-overview)
- [Playwright, Kameleo developer docs](https://developer.kameleo.io/integrations/playwright/)
- [Pricing, MoreLogin](https://www.morelogin.com/pricing/)
- [Creating a profile, MoreLogin help](https://support.morelogin.com/en/articles/10198892-advanced-create)
- [Release notes, Multilogin](https://multilogin.com/release-notes/)
- [Changelog, Donut Browser](https://github.com/donutbrowser/donutbrowser/blob/main/CHANGELOG.md)
- [Orbita, GoLogin documentation](https://gologin.com/docs/orbita-browser)
- [Profile guide, Dolphin Anty](https://docs.dolphin-anty.com/en/getting-started/guidelines-for-setting-up-a-profile-dolphin-anty)
- [Chromium updates, Octo Browser blog](https://blog.octobrowser.net/chromium-updates-for-antidetect-multiaccounting-browsers)
- [Changelog, Incogniton](https://docs.incogniton.com/changelog)
- [Creating a profile, Nstbrowser](https://docs.nstbrowser.io/guide/fingerprint-browser/create.html)
- [Firefox release notes](https://www.firefox.com/en-US/firefox/notes/)
