---
slug: "antidetect-browser-firefox-and-chromium"
title: "Why does an antidetect browser need both a Firefox and a Chromium core?"
seoTitle: "Why an antidetect browser needs Firefox and Chromium"
description: "Why Mirage is built around two browser engines, what stays the same for a profile on either of them, what differs, and where the Chromium core stands today."
answer: "Because work differs. Chrome extensions, Puppeteer, Selenium and sites tested mostly in Chrome need a Chromium-based engine. Playwright users and people who want an engine unlike their niche's are served by Firefox. Mirage runs profiles on a Firefox-based core today and is building a Chromium core on the same principles; it is not yet offered in the app."
updated: "2026-12-05"
published: "2026-12-05"
tags: ["engine", "choosing"]
author: "Mirage Browser"
---

## Why not just one engine?

Each engine closes some doors. A Chromium-based browser runs Chrome extensions and speaks the Chrome DevTools Protocol, so Puppeteer, Selenium and most existing scripts work with it. A Firefox-based browser can be changed deeply from open source and stands apart from the crowd of Chromium browsers. A product with one engine asks its users to give up one of these. A side-by-side table is in [Firefox or Chromium core in an antidetect browser](/blog/firefox-vs-chromium-core/). Which products offer Firefox today is in [Firefox-based antidetect browsers](/blog/firefox-based-antidetect-browsers/).

## What is the same on both cores in Mirage?

The profile model does not depend on the engine:

- **Changes inside the engine.** Fingerprint values are changed in the browser's C++ code and handed over when the browser starts, not overwritten by scripts on the page. Why it matters is in [How does an antidetect browser change its fingerprint?](/blog/engine-level-fingerprint-spoofing/).
- **A whole device, not random values.** A profile gets a device recorded from a real computer, and no two of your profiles get the same device with the same fonts and voices.
- **Your computer's OS by default.** Fonts, emoji and graphics are drawn by your computer, so a profile of another OS is possible, but the editor warns about it.
- **The network decides the place.** Time zone, language and coordinates follow the proxy's exit, and WebRTC goes through the proxy or is off.
- **The same tools.** Proxies, cookies, the SDK, AI agents, the synchronizer and scenarios work with a profile on either core.

## What differs between them?

| | Firefox-based core | Chromium-based core |
|---|---|---|
| Presents itself as | Firefox | A Chromium browser |
| Extensions | Firefox add-ons | Chrome extensions |
| Automation | Playwright | Playwright, Puppeteer, Selenium, CDP |
| Status in Mirage | Built, default for every profile | In development, not yet offered |

The engine is chosen when a profile is created and cannot be changed later. A fingerprint belongs to its engine: a profile that claims to be Chrome while running on Firefox internals contradicts itself.

## Where does the Chromium core stand today?

Honestly: it is not released. The app is ready for it: profiles, launching, proxies, recordings, the agent and Puppeteer connections are built for both engines. The core itself has to be built from source with our changes and pass testing on Linux, Windows and macOS. Until that happens, every Mirage profile runs on Firefox, and a workflow that cannot live without Chrome extensions or Puppeteer needs a Chromium-based product for now. What is already built is in the [December 2026 summary](/changelog/2026-12/).

When the core ships, the **Browser** field in **New profile** offers Chrome, and the first Chrome profile downloads the core in the background.

## Which core should I pick when both are there?

1. List the extensions and automation tools you cannot work without. Chrome extensions or Puppeteer mean Chromium.
2. Check how the sites you work with behave in each engine.
3. Prefer the engine most of your target audience uses, unless you have a reason to stand apart.
4. Start a few profiles on the new engine and run them for a week before moving everything.

## Can I move a profile from one core to the other?

No. Moving it would change the whole fingerprint at once, and sites would see a different browser on the same account. Create a new profile on the other engine and sign in there. What carries over when a profile changes engine, and what does not, is in [migrating profiles between browser engines](/blog/migrating-profiles-between-browser-engines/).

## Where do these facts come from?

- [Camoucat project (formerly Camoufox)](https://camoubrowser.com/)
- [The Chromium Projects](https://www.chromium.org/Home/)
- [Chrome DevTools Protocol](https://chromedevtools.github.io/devtools-protocol/)
- [Gecko, MDN Web Docs glossary](https://developer.mozilla.org/en-US/docs/Glossary/Gecko)
