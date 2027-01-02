---
slug: "camoufox-alternatives"
title: "Camoufox (now Camoucat) and its alternatives: library or profile manager?"
seoTitle: "Camoufox (now Camoucat) and its alternatives"
description: "Camoufox is now Camoucat. How it compares with Playwright, Patchright, nodriver and CloakBrowser, and how to run it with MCP and Docker."
answer: "Camoufox, renamed Camoucat in December 2026, is an open-source Firefox build you drive from Python or Node.js. Stay with it, or a Chromium library such as Patchright or nodriver, when one developer runs scripts. Choose a profile manager when people sign in by hand, share profiles, or need rules for what an AI agent may do."
updated: "2027-01-02"
published: "2026-12-24"
tags: ["automation", "playwright", "choosing"]
author: "Mirage Browser"
---

## Camoucat vs Camoufox: what is the difference?

Only the name. On 8 December 2026 the project announced that Mozilla had objected to the name and the fox logo, and that Camoufox would become **Camoucat**. The browser, its author and its licence are the same. In practice:

- `pip install camoufox` now installs `camoucat`, and `import camoufox` still works with a warning. New code should use `camoucat`.
- On npm, `camoufox` is marked as deprecated and points to `camoucat`.
- The documentation moved from camoufox.com to camoubrowser.com.
- The same team shows a second browser, Camouwolf, built on Chromium and still in preview.

A disclosure before the comparison: we make Mirage Browser, and its Firefox-based core is built on this project. We gain when Camoucat does well, and we sell a different kind of tool around it.

## What does Camoucat do?

It is a Firefox build for automation. Each launch draws a consistent set of device values, and the browser reports them from its own C++ code instead of from a script added to the page. We explain that difference in [scripts or engine patches](/blog/engine-level-fingerprint-spoofing/). You drive it with the Playwright API:

```sh
pip install -U "camoucat[geoip]"
camoucat fetch
```

```python
from camoucat.sync_api import Camoucat

with Camoucat(headless=True) as browser:
    page = browser.new_page()
    page.goto("https://example.com")
```

The project says plainly that the browser can still be detected. That is true of every tool on this page, ours included.

## Camoufox vs Playwright: which one do I need?

They are not rivals. Playwright is a library that drives a browser. Camoucat is a browser, and you drive it with Playwright. The real question is which browser your script should open. Versions below are as of 2 January 2027.

| | Playwright with its own browsers | Camoucat |
|---|---|---|
| What you get | A library and test runner | A Firefox build and a launcher that returns a Playwright browser |
| Engines | Chromium, Firefox, WebKit | Firefox |
| Device values a page reads | Those of your computer, plus what you emulate | A new consistent set at each launch |
| Languages | JavaScript, TypeScript, Python, Java, .NET | Python and Node.js |
| Version | 1.66 | The launcher asks for Playwright older than 1.63; the browser is based on Firefox 159, while Firefox itself is at 162 |

Take plain Playwright for tests of your own site: you get three engines and the newest version. Take Camoucat when the script has to see a page as a Firefox user on another device would see it. Moving over is small work, because pages, locators and clicks stay the same. Only the launch changes.

Playwright does not open the Firefox you have installed either. Its documentation says it needs its own patched build. For Chromium, the closest counterpart of Camoucat is in the table below.

## Which open-source alternatives are there?

All four below are libraries: you write code, and the code owns the browser. The facts are from each project's own page, read on 2 January 2027.

| Project | Engine | How you drive it | Licence | Worth knowing |
|---|---|---|---|---|
| Camoucat | Firefox | Playwright API, Python and Node.js | MPL-2.0 browser, MIT launcher | Changes values inside the engine |
| Patchright | Chromium only | Drop-in replacement for Playwright | Apache-2.0 | Patches the automation library; its authors advise real Chrome without a changed fingerprint |
| nodriver | Chromium | Its own asynchronous Python API | AGPL-3.0 | Successor of Undetected-Chromedriver, no WebDriver |
| CloakBrowser | Chromium | Playwright or Puppeteer | MIT wrapper | Every launch needs a licence key; a free one is sent by email |

The licence matters more than it looks. AGPL-3.0 has conditions for software offered over a network, so read it before nodriver goes into a hosted product.

## How do I choose between them?

Start from the engine and from the code you already have:

- **Playwright scripts, any engine will do.** Camoucat for Firefox, Patchright for Chromium. Both keep the Playwright API.
- **You need Chrome extensions or CDP.** Rule out Camoucat: it is Firefox. More in [Firefox or Chromium core](/blog/firefox-vs-chromium-core/).
- **You test your own site.** Ordinary [Playwright](/blog/playwright-vs-puppeteer-vs-selenium-profiles/) is enough. None of these tools adds anything there.

Benchmarks of such tools age within weeks, because both sides change. Run your own task on two of them before you commit.

## Can Claude use Camoufox through MCP?

Yes. Since the end of December 2026 the npm package `camoucat` has a server of its own, and there are two from the community:

| Server | How it works | Last release we saw |
|---|---|---|
| `camoucat mcp` | The project's own. Starts the browser itself, a new identity for each session, and can hand the window over to you | 30 December 2026 |
| `camoufox-mcp-server` | Starts the browser itself, short isolated sessions | 19 December 2026 |
| `camofox-mcp` | Talks to a separate `camofox-browser` server, keeps saved profiles | 6 November 2026 |

It needs Node.js 20 or newer. Download the browser once, then add the server to Claude Code:

```sh
npx -y camoucat fetch
claude mcp add camoucat -- npx -y camoucat mcp
```

The other two are written by third parties, so read the code or pin a version before you let one near an account you care about. If a server listens on a network port, set its API key and keep the port on localhost.

## How do I run Camoufox in Docker?

The rules are the same as for [any browser in a container](/blog/browser-profiles-in-docker/), with three points specific to this one:

1. **Download the browser while building the image.** Run `camoucat fetch` in the Dockerfile. Otherwise the first launch downloads it.
2. **Prefer a virtual display.** The project's documentation warns that headless mode may be detectable and recommends Xvfb. With `xvfb` installed, pass `headless="virtual"`.
3. **Keep profiles in a volume.** Use `persistent_context=True` with a `user_data_dir` inside the volume. The remote server mode cannot serve such a context, so the script has to run next to the browser.

## When is a library enough?

- One person writes and runs the code.
- Sessions are short, or a script can sign in again.
- Nobody needs to open the same session by hand.
- You are ready to handle proxies, storage, updates and backups yourself.

In that case a library costs nothing and gives you full control. You do not need a product like ours.

## When does a profile manager fit better?

When the profile, not the script, is the thing you look after:

| Need | Library | Profile manager |
|---|---|---|
| Open a profile by hand and by script | You build it | Built in |
| One proxy and one fingerprint per profile, for months | You store and match them | Kept with the profile |
| Hand a signed-in profile to a colleague | Copy a folder | Shared access with roles |
| Limit what an AI agent may do | Up to the MCP client | Policy per profile, depending on the product |
| See what happened last week | Your own logs | Journal or recordings, depending on the product |

Mirage is one of these. It runs profiles on the Firefox-based core, gives scripts a Playwright connection through its [SDK](/features/automation-sdk/) and gives agents access through its own [MCP server](/features/ai-agents-mcp/). It is still in development and cannot be downloaded yet, so for something you must ship this week, take a library or an [established product](/compare/). What is already built is in the [December 2026 summary](/changelog/2026-12/).

## Where do these facts come from?

- [Camoufox is becoming Camoucat, CamouBrowser blog](https://camoubrowser.com/blog/2026-12-08-camoufox-is-becoming-camoucat/)
- [Camoucat repository and licences](https://github.com/daijro/camoucat)
- [Virtual display, Camoucat documentation](https://camoubrowser.com/python/virtual-display/)
- [Patchright for Python, PyPI](https://pypi.org/project/patchright/)
- [nodriver, PyPI](https://pypi.org/project/nodriver/)
- [CloakBrowser, PyPI](https://pypi.org/project/cloakbrowser/)
- [camoufox-mcp-server, npm](https://www.npmjs.com/package/camoufox-mcp-server)
- [camofox-mcp, npm](https://www.npmjs.com/package/camofox-mcp)
- [MCP server, Camoucat launcher documentation](https://github.com/CamouBrowser/camoucore/blob/main/typescript/core/docs/mcp.md)
- [Browsers, Playwright documentation](https://playwright.dev/docs/browsers)
- [Camoucore, launcher requirements, PyPI](https://pypi.org/project/camoucore/)
- [Firefox release notes](https://www.firefox.com/en-US/firefox/notes/)
