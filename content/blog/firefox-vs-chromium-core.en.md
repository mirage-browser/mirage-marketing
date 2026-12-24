---
slug: "firefox-vs-chromium-core"
title: "Firefox or Chromium core in an antidetect browser: which to choose?"
seoTitle: "Firefox or Chromium core in an antidetect browser?"
description: "How a Firefox-based and a Chromium-based core differ in an antidetect browser: fingerprint, extensions, automation tools and what sites expect to see."
answer: "Choose by what your work needs. A Chromium-based core matches the browser most visitors use, runs Chrome extensions and works with Puppeteer and Selenium. A Firefox-based core is easier to modify deeply, works with Playwright and suits people who want a different engine than everyone else in their niche. Neither engine is safer by itself: consistency of the profile decides."
updated: "2026-12-05"
published: "2026-12-05"
tags: ["basics", "engine"]
author: "Mirage Browser"
---

## What is a browser core?

The core, or engine, is the part of the browser that loads and draws pages and runs their scripts. Chrome, Edge, Brave and Opera share the Chromium engine. Firefox has its own engine, Gecko. An antidetect browser ships a modified build of one of them, and that build decides which fingerprint the profile can honestly present.

## How do the two differ in practice?

| | Chromium-based | Firefox-based |
|---|---|---|
| Share of real visitors | The large majority | A small share |
| Extensions | Chrome Web Store | Firefox add-ons |
| Automation | Playwright, Puppeteer, Selenium | Playwright |
| Source of changes | Chromium is open, most product patches are closed | Open projects such as Camoucat (formerly Camoufox) publish their patches |
| Update pace | A new major version every two weeks | A new major version every two weeks |

## Does the engine have to match the fingerprint?

Yes. A profile that claims to be Chrome while running on Firefox internals contradicts itself, and scripts can notice the difference in how the engine behaves. A Firefox-based core should present itself as Firefox, and a Chromium-based core as a Chromium browser.

## Is a rare browser a problem?

It can be. Fewer people use Firefox, so a Firefox profile stands in a smaller crowd. This is not a flaw as long as the profile looks like an ordinary Firefox user, with fonts, screen and graphics that fit its operating system. Some sites test mostly in Chrome, and now and then a page works worse in Firefox.

## Which engine do antidetect products use?

Most use a Chromium-based core. A few offer a Firefox-based one too. Multilogin stopped creating new Firefox-based profiles in version 12.19. The engine of each product, with sources, is in our [comparison](/compare/).

## What does Mirage use?

The first core of Mirage is Firefox-based and built on the open-source Camoucat project. A Chromium-based core is in development and not yet offered: once it ships, you pick Firefox or Chrome when you create a profile. Until then, a workflow that depends on Chrome extensions or Puppeteer needs a Chromium-based product. See [browser cores](/features/browser-cores/).

## How do I decide?

1. List the extensions and automation tools you cannot work without.
2. Check that the sites you work on behave well in the engine.
3. Decide whether you need new profiles on that engine for years, and check that the vendor still creates them.
4. Run a few profiles for a week before you move everything.

## Where do these facts come from?

- [Camoucat project](https://camoubrowser.com/)
- [Multilogin release notes](https://multilogin.com/release-notes/)
- [Gecko, MDN Web Docs glossary](https://developer.mozilla.org/en-US/docs/Glossary/Gecko)
