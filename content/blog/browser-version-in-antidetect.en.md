---
slug: "browser-version-in-antidetect"
title: "Why does the browser version matter in an antidetect browser?"
description: "Chrome and Firefox now ship a new major version every two weeks. Why an old engine version is a signal, why the version a profile reports must match its engine, and how Mirage handles both."
answer: "Because most real visitors update automatically, and Chrome and Firefox now release a new major version every two weeks. A profile on an engine several releases old belongs to a shrinking group, and a profile that reports a newer version than its engine really is contradicts itself. Mirage reports the true engine version and shows when the core falls behind."
updated: "2026-12-05"
published: "2026-12-05"
tags: ["engine", "updates"]
author: "Mirage Browser"
---

## How often do browsers release now?

Every two weeks. Chrome moved to a two-week cycle with version 153 in September 2026, and Firefox followed the same autumn. Most people get each release automatically within days, so the share of visitors on any older version drops quickly.

## Why is an old version a signal?

A site sees the version in the user agent and, in Chromium browsers, in Client Hints. A visitor several releases behind is not suspicious by itself, since some people postpone updates. But the group is small and shrinks every two weeks, and an old version combined with other unusual values narrows things down further. For a profile, it is one more reason to look less ordinary.

## Can an antidetect browser just report a newer version?

It can, and that is worse. Every release changes what the engine can do: new web APIs, changed CSS, different behaviour of existing functions. A page can test those features directly. A browser that reports version N but lacks the features of version N shows a contradiction, and contradictions weigh more than an old version does. The reported version has to be the real version of the engine.

## What makes keeping up hard?

An antidetect engine is a patched browser. Each new upstream release means carrying every change to the new code, rebuilding the browser for every operating system, testing it and shipping it. With a two-week cadence, this never stops, and every antidetect vendor lags the stable release by some margin. The honest question to ask a vendor is how far behind they are and whether they tell you.

## How does Mirage handle it?

- **Firefox core.** It reports its real Firefox version. The core updates separately from the app, in the background, so a new core does not wait for an app release.
- **It tells you about the lag.** The profile's **Self-check** compares the core with the current stable Firefox and warns when the core is behind. The core can trail stable Firefox by a few releases between updates, and the self-check shows when it does.
- **Pinning when a site breaks.** A profile can stay on a specific core version if a site stops working on the new one. A pinned version gets no security fixes, so this is an exception, not a way to avoid updates.
- **Chromium core.** It is in development and not yet offered. It is built on the same principle: the version it reports is the version of its engine.

## How can I check my profile's version?

1. Open the profile and visit our [browser check](/check/). It shows the user agent and the version the browser reports.
2. In Mirage, run **Self-check** from the profile menu and read the core line.
3. Compare the version with the current stable release of Chrome or Firefox on the vendor's release page.

## Where do these facts come from?

- [Fresher features, faster fixes: the two-week release cycle is here, Chrome for Developers](https://developer.chrome.com/blog/chrome-two-week-start)
- [Firefox's new release cadence and what to expect, Mozilla blog](https://blog.mozilla.org/sumo/2026/08/19/firefox-new-release-cadence-and-what-to-expect/)
- [User-Agent Client Hints, MDN Web Docs](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Client_hints)
