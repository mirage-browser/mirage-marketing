---
slug: "how-to-read-browser-fingerprint-check"
title: "How do I read a browser fingerprint check?"
description: "How to interpret /check/ results: why consistency mismatches matter more than a unique Canvas hash, what a WebRTC leak looks like and what to fix first."
answer: "Read a fingerprint check by looking for contradictions first, not by chasing a non-unique Canvas hash. Most real computers already produce a distinctive hash. The signals that actually flag a browser are a time zone or language that disagrees with the IP, a WebRTC leak, or an OS mismatch."
updated: "2026-12-06"
published: "2026-12-06"
tags: ["fingerprint", "how-to"]
author: "Mirage Browser"
---

## Why is a unique Canvas or WebGL hash normal on a real computer?

Many users open a fingerprint checker, see a warning that their Canvas or full fingerprint is unique, and try to force every hash to look generic. In practice, EFF's Cover Your Tracks data shows that most ordinary desktop browsers already have a unique combination of fonts, screen metrics, GPU driver and browser version.

Uniqueness by itself does not trigger alarms; sites expect millions of slightly different real devices. What stands out is a broken or contradictory setup that no ordinary device produces.

## Which mismatches matter most on a check page?

When you open [/check/](/check/), compare groups of related signals against one another rather than reading each row in isolation:

| Pair to compare | What a healthy check shows | What flags a mismatch |
|---|---|---|
| IP location vs Time zone | Same country and UTC offset | IP in Germany, clock in UTC+3 |
| IP country vs Languages | Local language or English fits region | Japanese IP with only `ru-RU` |
| Public IP vs WebRTC | Same proxy IP or WebRTC disabled | Real home IP or raw LAN leak visible |
| User agent vs WebGL and Fonts | Same OS family across all three | Windows UA with Apple GPU or macOS fonts |

## How do you spot a WebRTC or network leak?

Look at the **IP address** section next to **WebRTC addresses**. Your HTTP IP shows the exit address of the connection or proxy. If WebRTC lists a second public address that differs from the HTTP IP, websites can see the address behind your proxy directly in JavaScript. If local LAN addresses such as `192.168.x.x` appear unexpectedly, check whether WebRTC routing is set to follow the proxy or turned off.

## What does a User-Agent vs OS or WebGL mismatch look like?

Sites cross-check what the browser claims in `navigator.userAgent` and Client Hints against what the rendering stack actually executes:

- **OS vs GPU**: claiming Windows while WebGL reports an Apple Silicon renderer or SwiftShader software rendering.
- **OS vs Fonts**: claiming macOS when standard Apple system fonts are missing and Windows fonts are installed.
- **Engine vs JS APIs**: claiming Firefox while exposing Chromium-only properties such as `navigator.deviceMemory` or `navigator.userAgentData`.

If any of those disagree, tweaking a single property rarely helps; the whole device profile needs to belong to one OS and engine.

## In what order should you fix issues found on /check/?

1. **Stop WebRTC leaks first**: route WebRTC through the proxy or turn it off so your real public IP never appears alongside a proxy IP.
2. **Align time zone and language with the proxy**: match the system clock offset and `Accept-Language` list to the country of your exit IP.
3. **Fix OS, GPU, font and screen conflicts**: replace individual manual edits with a consistent real-device profile for your target OS.
4. **Re-open [/check/](/check/) and verify**: confirm every row agrees before using the profile on target sites. Background on each signal is in [What is browser fingerprinting?](/blog/what-is-browser-fingerprinting/).

## How does Mirage check a profile before you open a site?

In Mirage, each profile receives a recorded real-device profile, and the editor highlights contradictions such as a proxy-timezone mismatch before launch. You can run **Self-check** and **Check inside the browser** from the profile menu to confirm the compiled engine applies every value cleanly, then compare against [/check/](/check/). See [browser fingerprints](/features/browser-fingerprints/) for details.

## Where do these facts come from?

- [Cover Your Tracks, Electronic Frontier Foundation](https://coveryourtracks.eff.org/)
- [Mitigating Browser Fingerprinting in Web Specifications, W3C](https://www.w3.org/TR/fingerprinting-guidance/)
- [Fingerprinting, MDN Web Docs glossary](https://developer.mozilla.org/en-US/docs/Glossary/Fingerprinting)
