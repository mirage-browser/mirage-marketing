---
slug: "playwright-vs-puppeteer-vs-selenium-profiles"
title: "Playwright, Puppeteer or Selenium for persistent browser profiles?"
seoTitle: "Playwright, Puppeteer or Selenium for browser profiles?"
description: "Compare Playwright, Puppeteer and Selenium when attaching to persistent browser profiles via Local API instead of launching blank temporary directories."
answer: "Pick Playwright for TypeScript or Python, auto-waiting and both Firefox and Chromium profiles. Pick Puppeteer for existing CDP workflows on Chromium, or Selenium when your team maintains WebDriver suites using debuggerAddress. Start the profile via Local API first, then attach to its existing context instead of launching blank temporary directories."
updated: "2026-12-08"
published: "2026-12-08"
tags: ["automation", "playwright"]
author: "Mirage Browser"
---

## Why attach to a running profile instead of launching a fresh browser?

Calling `launch()` in Playwright, Puppeteer or Selenium starts a clean browser from a temporary directory. Every run starts without cookies, local storage, extensions or a saved proxy unless your script builds that state from scratch.

For isolated unit tests on a staging site, a blank browser is ideal. For long-lived sessions—such as checking returning-user flows, localized storefronts or authenticated dashboards—rebuilding state on every run is slow and brittle. Reversing the order solves this: the profile manager starts the browser with its proxy, time zone and storage already loaded, and the automation client attaches to it over an endpoint returned by the Local API.

## How do Playwright, Puppeteer and Selenium compare on profiles?

| | Playwright | Puppeteer | Selenium |
|---|---|---|---|
| Languages | TypeScript, JavaScript, Python, Java, .NET | TypeScript, JavaScript | Python, Java, JS, C#, Ruby |
| Mirage Firefox core | Yes (`connect`) | No | No |
| Mirage Chrome core (in development) | Yes (`connect` or `connectOverCDP`) | Yes (`connect` via CDP) | Yes (`debuggerAddress`) |
| Auto-waiting locators | Built in (`getByRole`, `locator`) | Manual waits or locator API | Explicit `WebDriverWait` |
| Attach preserves cookies | Yes, via `browser.contexts()[0]` | Yes, via existing pages/context | Yes, attaches to active session |

Playwright is the primary choice when you want one script API across both Firefox and Chromium profiles. Puppeteer fits JavaScript teams maintaining older CDP scripts on Chromium, while Selenium makes sense for organizations with large Java, Python or C# WebDriver test suites.

## How does attaching look in each framework?

With the [Mirage automation SDK](/features/automation-sdk/), Playwright connects in one call because the SDK starts the profile, checks the matching Playwright minor version and binds to the profile's existing context:

```ts
import { Mirage } from "@mirage-browser/sdk";

const mirage = new Mirage();
const profile = await mirage.profiles.find("Staging EU");
const { browser, context } = await mirage.profiles.connect(profile!.id);
const page = context.pages()[0] ?? (await context.newPage());
await page.goto("https://example.com");
await browser.close(); // disconnects client, leaves the profile running
```

For Chrome-based profiles, `mirage.profiles.start(id, { automation: true, debugger: true })` returns endpoints that work with Puppeteer and Selenium directly:

```ts
import puppeteer from "puppeteer-core";

const { automation } = await mirage.profiles.start(profile!.id, { automation: true });
const browser = await puppeteer.connect({
  browserWSEndpoint: automation.cdpEndpoint,
  defaultViewport: null,
});
```

With Selenium in Python:

```python
from selenium import webdriver

endpoint = mirage.profiles.start(profile["id"], automation=True, debugger=True)["automation"]
options = webdriver.ChromeOptions()
options.debugger_address = endpoint["debuggerAddress"]
driver = webdriver.Chrome(options=options)
driver.get("https://example.com")
```

Notice `defaultViewport: null` in Puppeteer. Without it, Puppeteer forces an 800×600 viewport override over CDP, which clashes with the profile's own window dimensions.

## What mistakes break persistent profiles when attaching?

- **Calling `browser.newContext()` in Playwright**: Creates a fresh, empty incognito-like context without the profile's saved cookies or IndexedDB. Always reuse the existing context returned by the SDK or `browser.contexts()[0]`.
- **Mismatched Playwright minor versions**: Playwright's wire protocol changes between minor releases. Mirage displays the exact version the core expects, and `mirage playwright install` installs the matching package.
- **Confusing disconnect with stop**: In Playwright, `browser.close()` on a connected session closes the WebSocket connection while the browser profile keeps running; stop the profile explicitly via `mirage.profiles.stop()` when finished.
- **Overriding identity over CDP**: Commands that rewrite `User-Agent`, geolocation, time zone or proxy settings inside the script conflict with the profile's network exit. Mirage blocks those overrides on Chrome profiles.

For a deeper walkthrough of `connect` vs `connectOverCDP`, see [connecting Playwright to a browser profile](/blog/connect-playwright-to-browser-profile/).

## When should you choose Playwright over Puppeteer or Selenium?

1. **You use Firefox profiles or want engine flexibility**: Only Playwright runs on both Mirage's Firefox core (Camoucat, formerly Camoufox) and the upcoming Chrome core. If you only need that browser in a script, compare [Camoufox and plain Playwright](/blog/camoufox-alternatives/).
2. **You want fewer flaky waits**: Playwright's actionability checks wait for elements to become visible, stable and enabled before clicking.
3. **You need built-in tracing and codegen**: Playwright's inspector and trace viewer cut debugging time on complex multi-step flows.

Choose Puppeteer or Selenium primarily when you already have working Chromium automation code and want to move it onto managed, proxy-isolated profiles without rewriting every selector.

## Where do these facts come from?

- [BrowserType: connect and connectOverCDP, Playwright docs](https://playwright.dev/docs/api/class-browsertype)
- [Puppeteer connect API documentation](https://pptr.dev/api/puppeteer.puppeteernode.connect)
- [Selenium WebDriver documentation](https://www.selenium.dev/documentation/webdriver/)
- [Chrome DevTools Protocol documentation](https://chromedevtools.github.io/devtools-protocol/)
