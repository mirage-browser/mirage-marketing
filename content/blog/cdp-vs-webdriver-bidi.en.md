---
slug: "cdp-vs-webdriver-bidi"
title: "CDP vs WebDriver BiDi: how do Firefox and Chromium automate?"
description: "How Chrome DevTools Protocol and W3C WebDriver BiDi differ, and why Playwright, Puppeteer and Selenium behave differently across Firefox and Chromium."
answer: "Chrome DevTools Protocol is Chromium's fast-moving debugging protocol, while W3C WebDriver BiDi is a cross-browser standard implemented by both Firefox and Chromium. Playwright supports Firefox through its own protocol and Chromium over both, whereas Puppeteer CDP and Selenium debuggerAddress target Chromium only. Persistent profiles need matching engine and automation protocols."
updated: "2026-12-08"
published: "2026-12-08"
tags: ["automation", "engine"]
author: "Mirage Browser"
---

## What is the difference between CDP and WebDriver BiDi?

Both protocols open a persistent WebSocket connection to a browser so scripts can drive pages and subscribe to live events such as network requests, console logs and DOM changes. The difference lies in ownership and browser coverage.

| | Chrome DevTools Protocol (CDP) | W3C WebDriver BiDi |
|---|---|---|
| Standard | Chromium project, versioned per milestone | W3C specification across browser vendors |
| Browser support | Chromium and Chromium-based browsers | Firefox (Gecko) and Chromium |
| Stability | Fast-moving domains, experimental methods change often | Versioned spec designed for cross-browser parity |
| Primary users | DevTools, Puppeteer, Playwright `connectOverCDP` | WebDriver clients, Selenium BiDi, modern Puppeteer |

CDP began as the internal wire protocol behind Chrome DevTools. Because it exposes raw Blink and V8 internals, new browser capabilities appear there first, though domains and parameters can shift between Chromium releases. WebDriver BiDi combines the classic W3C WebDriver model with bidirectional WebSocket events so teams can write one script that runs against both Firefox and Chromium without browser-specific workarounds.

## Why do Firefox and Chromium handle automation differently?

Chromium ships CDP natively inside the engine and also maintains a WebDriver BiDi implementation via ChromeDriver or direct browser flags. Firefox uses the Gecko engine, which does not implement CDP; instead, Mozilla builds native WebDriver classic and WebDriver BiDi support directly into Firefox.

In Mirage, that engine boundary determines how a script connects. Mirage's current core is Firefox-based and built on Camoucat (formerly Camoufox), while a Chrome-based core is in development. You can compare how each engine affects extensions and scripts on the [browser cores](/features/browser-cores/) page.

## Why does Playwright support Firefox while CDP tools target Chromium?

Playwright does not rely on raw CDP for cross-browser control. Instead, the Playwright team maintains patched builds of Firefox and WebKit alongside Chromium and communicates over Playwright's own RPC protocol through `browserType.connect()`. That is why Playwright works cleanly with both Firefox and Chromium profiles.

Playwright also exposes `chromium.connectOverCDP()`, which speaks CDP directly to a Chromium instance. That endpoint is Chromium-only and provides fewer Playwright guarantees than its native protocol.

Puppeteer originally spoke only CDP, which tied it to Chromium. Modern Puppeteer has added WebDriver BiDi support for Firefox and Chrome, yet existing scripts that attach via `browserWSEndpoint` in profile managers typically expect a CDP WebSocket address on Chromium. Selenium follows a similar split: its `debuggerAddress` option attaches ChromeDriver to a running Chromium instance over CDP, while cross-browser bidirectional events use WebDriver BiDi.

## How does the protocol choice affect persistent browser profiles?

Launching a blank browser from a test runner creates a fresh temporary directory with default device parameters. With persistent profiles, the browser manager starts the profile first with its stored cookies, proxy and device configuration, then returns a connection address to your script.

With the [automation SDK](/features/automation-sdk/), Mirage chooses the right Playwright client automatically for the profile's core:

```ts
import { Mirage } from "@mirage-browser/sdk";

const mirage = new Mirage();
const profile = await mirage.profiles.find("QA Germany");
const { browser, context } = await mirage.profiles.connect(profile!.id);
const page = context.pages()[0] ?? (await context.newPage());
await page.goto("https://example.com");
await browser.close(); // disconnects without closing the profile
```

On Chrome-based profiles, Mirage also returns a CDP endpoint for Puppeteer and a `debuggerAddress` for Selenium. Firefox-based profiles take Playwright only. For connection patterns and version matching, see [connecting Playwright to a browser profile](/blog/connect-playwright-to-browser-profile/).

## Which protocol commands break profile consistency?

Low-level protocols such as CDP allow a script to override the user agent, viewport metrics, geolocation, time zone or proxy routing mid-session. On a persistent profile, changing those values through the protocol creates a mismatch between what JavaScript reports, what HTTP headers carry and what the proxy exit shows on the network.

Mirage guards against that split on Chrome profiles by refusing protocol commands that alter identity or proxy settings while letting the rest of the automation script proceed normally.

## How do you decide which stack to standardize on?

1. Choose **Playwright (`connect`)** if you want one API that works across both Firefox and Chromium profiles with automatic waiting and built-in locators.
2. Keep **Puppeteer (`connect`)** or **Selenium (`debuggerAddress`)** only for Chromium workflows where migrating an existing codebase is impractical.
3. Track **W3C WebDriver BiDi** if your team relies on Selenium and wants event-driven logging or network interception without vendor-locked CDP calls.

## Where do these facts come from?

- [W3C WebDriver BiDi specification](https://w3c.github.io/webdriver-bidi/)
- [Chrome DevTools Protocol documentation](https://chromedevtools.github.io/devtools-protocol/)
- [BrowserType API, Playwright documentation](https://playwright.dev/docs/api/class-browsertype)
- [WebDriver BiDi support, Puppeteer documentation](https://pptr.dev/webdriver-bidi)
