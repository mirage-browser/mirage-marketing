---
slug: "what-is-font-fingerprinting"
title: "How do websites detect your OS from installed fonts?"
description: "Websites probe installed fonts by measuring text boxes, revealing your operating system and software. How font fingerprinting works and why it matters."
answer: "Websites detect installed fonts by asking the browser to lay out a test string in each candidate font and measuring its bounding box. Because Windows, macOS and Linux ship different default font families, the exact dimensions of rendered text reveal the real operating system even when headers claim another one."
updated: "2026-12-06"
published: "2026-12-06"
tags: ["basics", "fingerprint"]
author: "Mirage Browser"
---

## How does font fingerprinting measure installed fonts?

Browsers do not provide a simple API that returns a full list of every font on the computer. Instead, fingerprinting scripts detect fonts indirectly by measuring text fallback.

1. A script picks a baseline generic family such as `monospace`, `sans-serif` or `serif` and records the width and height of a test string like `mmmmmmmmmmlli`.
2. It then applies a candidate font name ahead of the generic fallback, for example `'Segoe UI', sans-serif`.
3. It measures the box again using DOM properties like `offsetWidth` and `offsetHeight`, or in memory with `CanvasRenderingContext2D.measureText()`.
4. If the dimensions differ from the baseline fallback, the candidate font is installed on the system.

By repeating this check across a list of dozens or hundreds of font names, a script builds a bitmask of installed fonts in a few milliseconds.

## Which default fonts give away your operating system?

Every desktop operating system ships a distinct set of system and UI fonts. Checking a handful of them immediately separates the major platforms.

| Operating system | Characteristic preinstalled fonts |
|---|---|
| Windows | `Segoe UI`, `Calibri`, `Cambria`, `Consolas`, `Tahoma`, `Microsoft YaHei` |
| macOS | `Helvetica Neue`, `Menlo`, `Lucida Grande`, `Apple Color Emoji`, `San Francisco` (`-apple-system`) |
| Linux | `DejaVu Sans`, `Liberation Sans`, `Ubuntu`, `Noto Sans`, `FreeSans` |

Font metrics also depend on the platform's text rasterizer—DirectWrite on Windows, Core Text on macOS and FreeType on Linux—so even shared fonts like Arial or Times New Roman often measure differently across systems.

## Why do fonts have to match the User-Agent?

Anti-fraud systems compare the detected font list against the operating system named in the `User-Agent` and `Sec-CH-UA-Platform` headers.

If a browser claims to run on Windows 11 while `Segoe UI` and `Calibri` fail to match and `Helvetica Neue` or `DejaVu Sans` resolves cleanly, the script sees a contradiction right away. Changing text headers without aligning the font list is one of the fastest ways to reveal that the declared OS is not the real host system.

## Can extra user-installed fonts make a browser unique?

Yes. Beyond the base operating system, installed applications add their own fonts: Microsoft Office, Adobe Creative Cloud, design tools, developer suites or regional language packs. A rare combination of third-party fonts narrows a browser down to a much smaller crowd, especially when combined with screen size and graphics signals.

## How do browsers and profiles handle font lists?

Browsers with built-in tracking protection often restrict font enumeration to standard system fonts, hiding user-installed families so visitors look more alike. For separate browser profiles, the font set still has to fit the operating system assigned to the profile: a Windows profile should expose Windows system fonts, and a macOS profile should expose macOS system fonts, rather than leaking the host machine's fonts or exposing an empty list.

## How can I see which fonts my browser exposes?

Open our free browser check at [/check/](/check/) to inspect the font list your browser reveals alongside your user agent, WebGL renderer and canvas hash. Everything runs inside your browser and nothing is saved.

## Where do these facts come from?

- [CanvasRenderingContext2D: measureText() method, MDN Web Docs](https://developer.mozilla.org/en-US/docs/Web/API/CanvasRenderingContext2D/measureText)
- [HTMLElement: offsetWidth property, MDN Web Docs](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/offsetWidth)
- [Mitigating Browser Fingerprinting in Web Specifications, W3C](https://www.w3.org/TR/fingerprinting-guidance/)
