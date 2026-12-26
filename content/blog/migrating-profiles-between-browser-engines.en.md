---
slug: "migrating-profiles-between-browser-engines"
title: "What transfers and what changes when moving from Chromium to Firefox?"
seoTitle: "Moving browser profiles from Chromium to Firefox"
description: "What transfers cleanly when moving profiles from Chromium browsers to Firefox, what must change, and how to test scripts and extensions safely."
answer: "Names, folders, tags, notes, start pages, proxies and cookies transfer cleanly from Chromium browsers to a Firefox-based core. Device fingerprints, Chrome extensions and Puppeteer or Selenium scripts do not transfer as-is: each profile gets a new Firefox-consistent device, Firefox add-ons replace Chrome extensions, and automation connects through Playwright."
published: "2026-12-09"
updated: "2026-12-26"
tags: ["engine", "choosing"]
author: "Mirage Browser"
---

## What transfers cleanly between engines?

The operational wrapper around a browser profile is mostly engine-neutral. When you move profiles out of Chromium-based tools such as Dolphin Anty or AdsPower into Mirage, the metadata and network settings map directly without manual re-entry.

| Item | From Dolphin Anty | From AdsPower |
|---|---|---|
| Profile name and note | Transfers | Transfers |
| Organization | Tags and status | Group becomes a folder |
| Operating system | Transfers | Read from user agent |
| Start pages | Transfers | Transfers |
| Proxy, credentials, rotate URL | Transfers | Transfers |
| Cookies | Export separately and drop in | Transfers when ticked in export |

Before anything is created, an importer preview counts what moves and flags anything left behind, such as provider-managed rotating proxies, SSH tunnels, or AdsPower proxies referenced only by list number.

## Why cannot a Chromium fingerprint move to a Firefox core?

A browser fingerprint is tied to the internals of the engine that draws pages and answers JavaScript APIs. Copying a Chromium hardware and canvas signature onto a Firefox-based core produces an immediate contradiction—for example, reporting Chromium-only `navigator.deviceMemory` or Blink behavior from inside Gecko.

Instead, every moved profile receives a new, consistent device profile of the same desktop operating system built for Firefox. Because sites see a different browser engine, some services may ask you to sign in again or pass a routine login check. Profiles that originally simulated Android or iOS switch to a desktop Windows device when the target product supports desktop devices only. Fixed language and time zone overrides are replaced by values matching the proxy exit.

## What happens to Chrome extensions, passwords and 2FA keys?

Chrome Web Store extensions do not run in Firefox. You install the equivalent Firefox add-ons (`.xpi` packages or Mozilla Add-ons listings) inside the new environment. If your workflow relies on a custom internal Chrome extension with no Firefox build, keep that workflow on Chromium until a Firefox version exists or a Chromium core is available.

Site logins and passwords come across from AdsPower and Dolphin Anty, and so does the 2FA key from an AdsPower export when it is a base32 secret. Mirage keeps them encrypted on your computer. Keep any other 2FA key in your authenticator app.

## How do Puppeteer and Selenium scripts differ from Playwright?

Chromium-based antidetects expose the Chrome DevTools Protocol (CDP), which Puppeteer, Selenium and Playwright all speak. A Firefox-based core does not speak Chromium CDP, so automation connects through Playwright's Firefox protocol instead.

| Automation stack | Works on Firefox core? | What to change |
|---|---|---|
| Playwright (`firefox.connect`) | Yes | Point connection to the Mirage endpoint and token |
| Dolphin Anty local API callers | Mostly | Enable compatibility mode and swap the Playwright line |
| Puppeteer or CDP-only scripts | No | Rewrite for Playwright or wait for a Chromium core |
| Selenium | Not on Firefox core | Rewrite for Playwright or run against a Chromium core |

Details on endpoint compatibility and exact migration steps are covered in [Move from Dolphin Anty or AdsPower](/compare/move-from-dolphin-anty-or-adspower/) and [Import from other browsers](/features/import-from-other-browsers/).

## How should a team test a cross-engine migration?

1. **Pick five to ten non-critical profiles** that represent your typical proxies, cookie sizes and sites.
2. **Import that batch first** while leaving the originals untouched in Dolphin Anty or AdsPower so both tools can run side by side.
3. **Run a consistency check** in the new profile and open your target dashboards to see whether cookies survive or re-authentication is triggered.
4. **Verify Firefox add-ons and Playwright scripts** against that pilot group before moving hundreds of production profiles.
5. **Keep an undo path ready**: Mirage lets you revert an entire import batch with one button if something in the batch needs adjustment.

For a broader look at engine trade-offs before switching, see [Firefox or Chromium core in an antidetect browser](/blog/firefox-vs-chromium-core/).

## Where do these facts come from?

- [Gecko, MDN Web Docs glossary](https://developer.mozilla.org/en-US/docs/Glossary/Gecko)
- [Browser Extensions (WebExtensions), MDN Web Docs](https://developer.mozilla.org/en-US/docs/Mozilla/Add-ons/WebExtensions)
- [Browsers, Playwright documentation](https://playwright.dev/docs/browsers)
- [Camoucat project (formerly Camoufox)](https://camoubrowser.com/)
