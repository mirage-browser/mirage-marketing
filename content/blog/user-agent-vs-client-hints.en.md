---
slug: "user-agent-vs-client-hints"
title: "User-Agent vs Client Hints: why do mismatches stand out?"
description: "How legacy User-Agent strings compare to Client Hints and navigator.userAgentData, why Firefox omits them and why partial spoofing fails checks."
answer: "User-Agent is the legacy text string sent in HTTP headers and JavaScript, now frozen and reduced in modern browsers. Client Hints split those details into structured Sec-CH-UA headers and navigator.userAgentData in Chromium. Spoofing only one layer leaves a mismatch that websites catch immediately."
updated: "2026-12-06"
published: "2026-12-06"
tags: ["basics", "fingerprint"]
author: "Mirage Browser"
---

## What is the difference between User-Agent and Client Hints?

Both mechanisms tell a server or script which browser and platform are visiting, but they expose those facts differently.

| Aspect | Legacy `User-Agent` | User-Agent Client Hints |
|---|---|---|
| Delivery in HTTP | Single `User-Agent` header on every request | Structured headers such as `Sec-CH-UA`, `Sec-CH-UA-Mobile` and `Sec-CH-UA-Platform` |
| Delivery in JavaScript | `navigator.userAgent` and `navigator.platform` | `navigator.userAgentData` object |
| High-detail fields | Embedded passively in one string | Only sent when requested via `Accept-CH` or `getHighEntropyValues()` |
| Examples of extra fields | OS build and device model in older strings | `Sec-CH-UA-Model`, `Sec-CH-UA-Platform-Version`, `Sec-CH-UA-Arch` |

Because Client Hints separate basic brand info from high-entropy values like exact OS version or architecture, sites can inspect both HTTP requests and JavaScript objects at once.

## Why are browsers reducing the User-Agent string?

For decades, the `User-Agent` header packed the exact OS release, CPU bitness and device model into every request. That made passive tracking easy without running a single line of JavaScript.

Modern Chromium browsers freeze parts of `User-Agent` to a reduced format—for example keeping Windows at `Windows NT 10.0` or fixing minor version numbers—and move optional details behind explicit Client Hints requests.

## How do Chromium and Firefox differ on Client Hints?

Chromium-based browsers send `Sec-CH-UA` headers by default and expose `navigator.userAgentData`. Firefox intentionally does not implement either `navigator.userAgentData` or `Sec-CH-UA` request headers because Mozilla considers them an extra fingerprinting surface.

This creates a sharp engine check:

- If a profile claims to be Chrome in `User-Agent`, a site expects `navigator.userAgentData` and `Sec-CH-UA` headers to exist.
- If a profile claims to be Firefox, `navigator.userAgentData` must be `undefined` and `Sec-CH-UA` headers must be absent.

Putting a Chrome user agent on a Firefox core—or the reverse—breaks this engine check immediately. See [Firefox or Chromium core in an antidetect browser: which to choose?](/blog/firefox-vs-chromium-core/) for how the two cores differ.

## What mistakes happen when only one layer is spoofed?

Partial spoofing is one of the easiest signals for a site to detect:

1. Changing the HTTP `User-Agent` header via a proxy or extension while `navigator.userAgent` in JavaScript still reports the real browser.
2. Modifying `navigator.userAgent` in JavaScript without updating `Sec-CH-UA-Platform`, `Sec-CH-UA-Model` or `navigator.userAgentData.platform`.
3. Declaring an older or newer browser version in `User-Agent` than the major version inside `Sec-CH-UA` and `Sec-CH-UA-Full-Version-List`.
4. Leaving `navigator.platform` as `MacIntel` or `Linux x86_64` while headers declare Windows.

Every layer—HTTP headers, JavaScript properties and engine behavior—has to tell the same story.

## How do you check what headers and hints a site receives?

Open our free check at [/check/](/check/) in the browser or profile you want to verify. It compares the `User-Agent` and `Sec-CH-UA` values alongside your platform, time zone and WebGL details without saving any data.

## Where do these facts come from?

- [User-Agent Client Hints API, MDN Web Docs](https://developer.mozilla.org/en-US/docs/Web/API/User-Agent_Client_Hints_API)
- [Sec-CH-UA-Platform header, MDN Web Docs](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Sec-CH-UA-Platform)
- [User-Agent Client Hints, WICG Draft Community Group Report](https://wicg.github.io/ua-client-hints/)
