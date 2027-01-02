---
slug: "what-is-browser-fingerprinting"
title: "What is browser fingerprinting?"
description: "Browser fingerprinting identifies a browser by its technical parameters instead of cookies. What goes into a fingerprint, who uses it and what you can do about it."
answer: "Browser fingerprinting is a way to recognize a browser without cookies. A site reads technical details the browser reveals, such as screen size, fonts, graphics hardware, language and time zone, and combines them into an identifier. The combination is often unique enough to recognize the same browser on a later visit, even after cookies are cleared."
updated: "2026-12-05"
published: "2026-12-05"
tags: ["basics", "fingerprint"]
author: "Mirage Browser"
---

## What goes into a fingerprint?

| Signal | What the site learns |
|---|---|
| User agent and client hints | Browser, version, operating system |
| Screen | Resolution, colour depth, pixel ratio |
| Language and time zone | Where the user probably is |
| Fonts | Which fonts are installed |
| Canvas and WebGL | How this graphics stack draws a test image, and the GPU model |
| Audio | How the audio stack processes a test signal |
| Hardware | Number of CPU cores, amount of memory |
| Network | IP address, and local addresses if WebRTC reveals them |

None of these identifies a browser alone. Together they often do, because few people share exactly the same set. The connection adds traces of its own before any script runs: how the browser opens [TLS](/blog/what-is-tls-and-ja4-fingerprinting/) and which [HTTP/2 and HTTP/3 settings](/blog/http2-and-http3-fingerprinting/) it sends.

## Who uses fingerprinting?

Banks and shops use it against fraud: a login from a browser never seen before is checked more carefully. Bot protection uses it to separate people from scripts. Advertising networks use it to recognize visitors when cookies are blocked, which privacy regulators and browser vendors push back on.

## Is fingerprinting the same as tracking with cookies?

No. A cookie is stored on your device, and you can see and delete it. A fingerprint is computed from what your browser reveals, nothing is stored on your side, and clearing cookies does not change it.

## How can I see my own fingerprint?

Open a test page that shows what your browser reveals. Cover Your Tracks by the Electronic Frontier Foundation is a well-known one. Our own free check at [/check/](/check/) shows the same signals with an explanation of each, and it does not store the result. To tell a real contradiction from a harmless rarity, see [how to read a fingerprint check](/blog/how-to-read-browser-fingerprint-check/).

## How do browsers defend against it?

Firefox and Safari limit some signals, and Tor Browser makes all its users look alike. These defences reduce uniqueness. They do not give you several separate identities.

## How does an antidetect browser deal with it?

It gives each profile its own consistent set of signals, so two profiles on one computer look like two ordinary browsers. The hard part is consistency: the reported GPU, fonts, screen and time zone must fit each other and the proxy. A mismatch is itself a signal. More in [What is an antidetect browser?](/blog/what-is-an-antidetect-browser/).

## Where do these facts come from?

- [Fingerprinting, MDN Web Docs glossary](https://developer.mozilla.org/en-US/docs/Glossary/Fingerprinting)
- [Mitigating Browser Fingerprinting in Web Specifications, W3C](https://www.w3.org/TR/fingerprinting-guidance/)
- [Cover Your Tracks, Electronic Frontier Foundation](https://coveryourtracks.eff.org/)
