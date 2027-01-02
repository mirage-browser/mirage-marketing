---
slug: "browser-cores"
title: "Firefox or Chrome profiles in Mirage: which core to pick?"
description: "Mirage profiles run on a Firefox-based core built on Camoucat, and a Chrome-based core is in development. What each core supports and how to choose."
answer: "Mirage profiles run on a Firefox-based core built on the open Camoucat (formerly Camoufox) project. A Chrome-based core is in development and not yet offered: once it ships, the Browser field lets you pick it for new profiles. Choose Chrome for Chrome extensions, Puppeteer or Selenium; choose Firefox for a different engine than most of your niche."
updated: "2026-12-05"
order: 4
demo: "none"
---

## Which cores does Mirage have?

| | Firefox-based core | Chrome-based core |
|---|---|---|
| Status | Default for every profile | In development, appears in the Browser field once released |
| Built on | Camoucat, an open-source project | Chromium |
| Extensions | Firefox add-ons | Chrome extensions |
| Playwright | Yes | Yes |
| Puppeteer, Selenium, raw CDP | No | Yes |
| AI agents, synchronizer, scenarios | Yes | Yes |

## How do I pick a core for a profile?

1. Open **New profile**, a template or **Create several…**.
2. Choose Firefox or Chrome in the **Browser** field. Without a choice the profile is Firefox, or follows its template.
3. The first Chrome profile downloads the Chrome core in the background. The footer and **Settings › Updates and core** show the progress.

The core cannot be changed after the profile is created. A fingerprint belongs to an engine: a profile that claims to be Chrome while running on Firefox internals contradicts itself.

## When is Firefox the better choice?

- Your scripts use Playwright and nothing else.
- You want an engine that differs from what most people in your niche run.
- You need deep changes to the browser that are published openly: Camoucat publishes its patches.

## When is Chrome the better choice?

- Your workflow depends on Chrome extensions.
- You have Puppeteer or Selenium scripts and do not want to rewrite them.
- A site you work with is tested mostly in Chrome.

## How do scripts connect to each core?

The [SDK](/features/automation-sdk/) picks the right Playwright client by itself:

```ts
const { browser, context } = await mirage.profiles.connect(profile.id); // Firefox or Chromium
```

A Chrome profile also returns a CDP address for Puppeteer and a debugger address for Selenium:

```ts
const { automation } = await mirage.profiles.start(profile.id, { automation: true });
const browser = await puppeteer.connect({ browserWSEndpoint: automation.cdpEndpoint, defaultViewport: null });
```

Commands that would change the profile's fingerprint or proxy, such as overriding the user agent or setting a proxy over CDP, are refused with a message. The rest of the script goes on.

## How are cores updated?

The core updates separately from the app, in the background. A profile last opened with a newer core asks you to update before it opens, so its data is never read by an older browser. System requirements and what the first launch downloads are in the [installation guide](/docs/install/).

More background: [Firefox or Chromium core in an antidetect browser](/blog/firefox-vs-chromium-core/).
