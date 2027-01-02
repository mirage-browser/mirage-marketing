---
slug: "firefox-vs-chromium-core"
title: "Firefox vs Chromium: is Firefox based on Chromium?"
description: "No, Firefox is not based on Chromium: it runs on Gecko, not Blink. Which browsers are Chromium-based, how they differ and which core fits an antidetect browser."
answer: "No. Firefox is not based on Chromium. It runs on Gecko, an engine that Mozilla builds itself, while Chrome, Edge, Opera and Brave share Chromium and its Blink engine. In practice they differ in extensions, automation tools and which one sites are tested in. For an antidetect browser, choose the core by the tools you cannot work without."
updated: "2026-12-26"
published: "2026-12-05"
tags: ["basics", "engine"]
author: "Mirage Browser"
---

## What is Chromium?

Chromium is Google's open-source browser project and the base of Chrome. You can also run it as a browser of its own; Chrome adds media codecs, services tied to a Google account and automatic updates. Edge, Opera, Brave, Vivaldi and Samsung Internet are built on Chromium too.

## What does Firefox use instead of Chromium?

Firefox draws pages with Gecko and runs their scripts with SpiderMonkey. Mozilla develops both. Chromium draws pages with Blink and runs scripts with V8. Mozilla's own FAQ says that Firefox is not based on Chromium and is one of the last major browsers that isn't.

On iPhone and iPad none of this applies: Firefox, Chrome and the rest show pages there through WebKit, Apple's engine.

## Which browsers are based on Chromium and which are not?

| Browser | Rendering engine | Based on Chromium? |
|---|---|---|
| Chrome, Edge, Opera, Brave | Blink | Yes |
| Firefox, Tor Browser | Gecko | No |
| Safari | WebKit | No |

Blink itself began as a fork of a part of WebKit, so Chromium and Safari share an ancestor. Gecko does not come from that line.

## How do Firefox and Chromium differ in practice?

| | Chromium-based browsers | Firefox |
|---|---|---|
| JavaScript engine | V8 | SpiderMonkey |
| Share of usage on all devices, November 2026 | Chrome alone has about 70% | About 2.5% |
| Extensions | Chrome Web Store | Firefox Add-ons |
| Automation | Playwright, Puppeteer, Selenium | Selenium, Puppeteer over WebDriver BiDi, Playwright in its own build |
| New major version | Chrome: every two weeks since September 2026 | Every two weeks since September 2026 |

In everyday browsing you will hardly notice the engine. You notice it when an extension exists for one browser only, when a script expects the Chrome DevTools Protocol, or when a page was tested only in Chrome. More about the protocols: [CDP vs WebDriver BiDi](/blog/cdp-vs-webdriver-bidi/).

## Which is better, Firefox or Chromium?

Neither is better at everything:

- **Take a Chromium-based browser** if you need extensions from the Chrome Web Store, scripts that speak the Chrome DevTools Protocol, or the same engine as most visitors of your site.
- **Take Firefox** if you want a browser that does not depend on Google's engine.
- **Keep both** if you build or test websites: a page that works in Blink can still break in Gecko.

## Firefox or Chromium core in an antidetect browser: which to choose?

An antidetect browser ships a modified build of one of the engines, and that build decides which fingerprint a profile can honestly present. So choose by what your work depends on:

1. List the extensions and automation tools you cannot work without.
2. Check that the sites you work on behave well in the engine.
3. Decide whether you need new profiles on that engine for years, and check that the vendor still creates them.
4. Run a few profiles for a week before you move everything.

Why a product may need both: [Firefox and Chromium cores in Mirage](/blog/antidetect-browser-firefox-and-chromium/).

## Does the engine have to match the fingerprint?

Yes. A profile that claims to be Chrome while running on Firefox internals contradicts itself, and scripts can notice the difference in how the engine behaves. A Firefox-based core should present itself as Firefox, and a Chromium-based core as a Chromium browser.

## Is a rare browser a problem?

It can be. Fewer people use Firefox, so a Firefox profile stands in a smaller crowd. This is not a flaw as long as the profile looks like an ordinary Firefox user, with fonts, screen and graphics that fit its operating system. Some sites test mostly in Chrome, and now and then a page works worse in Firefox.

## Which engine do antidetect products use?

Most use a Chromium-based core. A few offer a Firefox-based one too. Multilogin stopped creating new Firefox-based profiles in version 12.19. The engine of each product, with sources, is in our [comparison](/compare/).

## What does Mirage use?

The first core of Mirage is Firefox-based and built on the open-source project [Camoucat, formerly Camoufox](/blog/camoufox-alternatives/). A Chromium-based core is in development and not yet offered: once it ships, you pick Firefox or Chrome when you create a profile. Regular Firefox also works with Selenium and Puppeteer, but the Firefox-based core of Mirage takes Playwright only. Until the Chromium core ships, a workflow that depends on Chrome extensions, Puppeteer or Selenium needs a Chromium-based product. See [browser cores](/features/browser-cores/).

## Where do these facts come from?

- [Firefox FAQ, Mozilla](https://www.firefox.com/en-US/more/faq/)
- [Gecko, MDN Web Docs glossary](https://developer.mozilla.org/en-US/docs/Glossary/Gecko)
- [Blink, MDN Web Docs glossary](https://developer.mozilla.org/en-US/docs/Glossary/Blink)
- [What are Chromium and Chrome, Chrome for Developers](https://developer.chrome.com/docs/web-platform/chrome-chromium)
- [Browser engines on iOS, Mozilla blog](https://blog.mozilla.org/en/mozilla/internet-policy/apple-ios-browser-engine-rules/)
- [About Tor Browser, Tor Project](https://support.torproject.org/tor-browser/getting-started/about-tor-browser/)
- [Browser market share worldwide, StatCounter](https://gs.statcounter.com/browser-market-share)
- [WebDriver BiDi support, Puppeteer docs](https://pptr.dev/webdriver-bidi)
- [Browsers, Playwright docs](https://playwright.dev/docs/browsers)
- [Firefox, Selenium docs](https://www.selenium.dev/documentation/webdriver/browsers/firefox/)
- [Firefox's new release cadence, Mozilla blog](https://blog.mozilla.org/sumo/2026/08/19/firefox-new-release-cadence-and-what-to-expect/)
- [Chrome's two-week release cycle, Chrome for Developers](https://developer.chrome.com/blog/chrome-two-week-start)
- [Camoucat project](https://camoubrowser.com/)
- [Multilogin release notes](https://multilogin.com/release-notes/)
