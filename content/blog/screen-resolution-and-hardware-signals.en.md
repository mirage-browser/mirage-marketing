---
slug: "screen-resolution-and-hardware-signals"
title: "Which screen, CPU and memory signals does a website read?"
description: "Websites read screen size, pixel ratio, CPU cores and device memory via JavaScript. What each property reveals, why rare setups stand out and how to check."
answer: "Any script on a web page can read your screen dimensions, usable workspace, pixel density and logical CPU core count without permission. Chromium browsers also expose an approximate RAM bucket through navigator.deviceMemory. Alone these values are broad, but rare resolutions or impossible hardware pairs sharply narrow down a browser profile."
updated: "2026-12-06"
published: "2026-12-06"
tags: ["basics", "fingerprint"]
author: "Mirage Browser"
---

## What screen properties can JavaScript read?

Every browser exposes display geometry through the `screen` and `window` objects with no user prompt.

| Property | What it returns | What a site infers |
|---|---|---|
| `screen.width`, `screen.height` | Total monitor size in CSS pixels | Physical display class and aspect ratio |
| `screen.availWidth`, `screen.availHeight` | Space left after OS panels | Presence and size of taskbar or dock |
| `window.devicePixelRatio` | Physical pixels per CSS pixel | Retina or HiDPI scaling (`1`, `1.25`, `1.5`, `2`) |
| `screen.colorDepth`, `screen.pixelDepth` | Bits per pixel (usually `24` or `30`) | Standard panel vs wide-gamut display |

Because `availHeight` is smaller than `height` whenever a Windows taskbar or macOS dock sits on the edge of the screen, comparing the two tells a script roughly how the desktop is arranged. On a MacBook with a `2` pixel ratio, `screen.width` and `screen.height` are reported in CSS pixels such as `1512` by `982`, not raw panel pixels.

## How does a website read CPU cores and memory?

Two properties on `navigator` report compute capacity directly to page scripts:

- **`navigator.hardwareConcurrency`** returns the number of logical CPU threads available to the browser, such as `4`, `8`, `12` or `16`. It is supported in Chromium, Firefox and Safari.
- **`navigator.deviceMemory`** returns an approximate RAM size in gigabytes, rounded to a coarse bucket (`0.25`, `0.5`, `1`, `2`, `4` or `8`) to limit precision.

`navigator.deviceMemory` is implemented in Chromium-based browsers only. Firefox and Safari leave it `undefined`. When a browser claims to be Firefox or Safari in its user agent yet returns a number for `navigator.deviceMemory`, a script immediately detects a contradiction.

## Why do rare screen resolutions stand out?

Most real visitors use a small set of standard laptop and desktop screens: `1920x1080`, `1366x768`, `1440x900`, `2560x1440`, or Apple Retina sizes paired with `devicePixelRatio: 2`.

Uncommon numbers shrink the crowd a browser blends into:

- **Arbitrary VM or resized display sizes** such as `1371x819` or `1840x970`, which no real monitor ships with.
- **Zero OS chrome** on desktop, where `availHeight` equals `height` and `availWidth` equals `width` even though a standard Windows desktop reserves pixels for the taskbar.
- **Portrait orientation on a desktop OS**, such as `1080x1920` combined with a Windows or macOS desktop user agent, which is rare outside secondary coding monitors.

## What happens when hardware signals contradict each other?

Sites do not evaluate screen or hardware fields in isolation; they compare them against the user agent, WebGL GPU string and platform.

- A Windows user agent paired with `devicePixelRatio: 2` and `1512x982` looks like a MacBook screen inside a Windows label.
- Reporting `16` CPU cores alongside `deviceMemory: 2` describes a workstation CPU with budget-phone memory.
- Claiming `hardwareConcurrency: 1` or `2` while WebGL reports a high-end desktop GPU contradicts real hardware tiers.

Realistic profiles keep display resolution, scaling factor, logical cores, memory bucket and GPU aligned with a single real machine.

## How can I see what my browser reports?

Open our free [/check/](/check/) page to inspect your reported `screen` dimensions, pixel ratio, CPU thread count and memory alongside your user agent, WebGL card and time zone. Nothing is stored, and you can compare the values directly for consistency.

## Where do these facts come from?

- [Screen interface, MDN Web Docs](https://developer.mozilla.org/en-US/docs/Web/API/Screen)
- [Window: devicePixelRatio property, MDN Web Docs](https://developer.mozilla.org/en-US/docs/Web/API/Window/devicePixelRatio)
- [Navigator: hardwareConcurrency property, MDN Web Docs](https://developer.mozilla.org/en-US/docs/Web/API/Navigator/hardwareConcurrency)
- [Navigator: deviceMemory property, MDN Web Docs](https://developer.mozilla.org/en-US/docs/Web/API/Navigator/deviceMemory)
