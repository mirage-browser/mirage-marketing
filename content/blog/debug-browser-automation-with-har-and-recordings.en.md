---
slug: "debug-browser-automation-with-har-and-recordings"
title: "How do you debug flaky browser automation with HAR and recordings?"
seoTitle: "Debug flaky browser automation with HAR and recordings"
description: "Console logs miss 429 rate limits, auth redirects and dropped proxies. Pair HAR 1.2 traces with encrypted Black Box session recordings and sanitize secrets."
answer: "Console logs rarely show failed auth redirects, HTTP 429 rate limits, dropped proxy tunnels or silent DOM drift. Pair a HAR 1.2 network log with an encrypted Black Box session recording that aligns clicks, screenshots, console errors and status codes on one timeline, and strip cookies and tokens before sharing HAR files."
published: "2026-12-08"
updated: "2026-12-26"
tags: ["automation", "debugging", "recordings"]
author: "Mirage Browser"
---

## Why do console logs miss most automation failures?

When a Playwright script or no-code scenario flakes in production, standard output usually ends with a generic timeout such as `TimeoutError: locator.click: Timeout 30000ms exceeded`. That line tells you which selector timed out, not why the element never appeared.

Console logs alone miss the four most common root causes in browser automation:

- **Failed auth redirects**: an OAuth callback or login POST returned `302` back to `/login` instead of `/dashboard`, and the script kept waiting on the target selector.
- **Rate limits and blocks**: an API call returned HTTP `429 Too Many Requests` or `403 Forbidden`, leaving the page spinner spinning forever with no uncaught JS exception.
- **Expired or dropped proxies**: the proxy tunnel reset mid-session (`ERR_PROXY_CONNECTION_FAILED` or a DNS timeout) while the DOM stayed blank.
- **Changed selectors**: the site shipped a markup update, moved a button into a shadow root or added an interstitial banner over the target element.

Without seeing both what the network returned and what was rendered on screen at that second, you end up guessing and adding blind `waitForTimeout` sleeps.

## What does a HAR trace reveal about failed runs?

A HAR (HTTP Archive) 1.2 file records every HTTP request and response in JSON: URL, method, headers, status code, timings and response body. Reading a [HAR file](/blog/what-is-a-har-file/) turns vague timeouts into concrete network facts:

| Failure symptom | What to check in the HAR |
|---|---|
| Script hangs on loading spinner | `response.status` for `429`, `403` or `502` on background `fetch`/XHR calls |
| Profile opens signed-out page | Redirect chain (`302`/`307`) and `Set-Cookie` headers during sign-in |
| Page stops loading mid-run | Entries with `time: 0`, missing response status or proxy connect stalls in `timings` |
| Wrong data extracted | Actual JSON payload in `response.content.text` vs what the selector expected |

Comparing two HAR traces—one from yesterday's green run and one from today's failure—immediately highlights new API parameters, changed paths or missing headers.

## How do encrypted Black Box recordings complete the picture?

Network logs show the packets, not what the user or script clicked or what obscured the screen. If a cookie banner, modal dialog or changed CSS class blocked a click, the HAR looks completely healthy (`200 OK` everywhere).

In Mirage, turning on [session recordings](/features/session-recordings/) captures encrypted Black Box telemetry locally on your machine and aligns every layer on one timeline:

- **Moments**: automatically flagged turning points plus manual hotkey marks (`Ctrl+Shift+M` / `Cmd+Shift+M`) with a screenshot attached.
- **Requests and Connections**: full HTTP requests and WebSocket traffic filterable by host, method or error status.
- **Page activity**: console warnings, runtime exceptions and browser dialogs (`alert`, `confirm`).
- **Screenshot and Page playback**: visual screen capture alongside a static DOM rebuild from recorded markup so you can inspect the exact selectors that existed at the moment of failure.
- **API tab**: groups requests into normalized endpoints (replacing IDs with `{id}`, `{uuid}`, `{token}`) and lets you run **Compare with recording** to see which endpoints appeared, vanished or changed status.

Because every recording is encrypted with your device's key, it never leaves your computer and opens only on the machine that captured it.

## What is a step-by-step triage checklist for a broken run?

1. **Check the run log first** to get the exact timestamp and failing step or selector.
2. **Open the Black Box recording** around that timestamp and inspect **Moments** and **Screenshot** to see whether a modal, CAPTCHA, redirect or blank screen was visible.
3. **Inspect Page playback** if the page loaded but the click missed—verify whether the element's role, label or CSS class changed.
4. **Filter Requests by `4xx`/`5xx`** or check **Connections** for dropped WebSockets and stalled proxy handshakes.
5. **Run Compare with recording** on the **API** tab against a prior healthy run to spot changed endpoints or HTTP status regressions.

## How do you sanitize HAR secrets before sharing with a team?

A full HAR export includes `Cookie`, `Set-Cookie` and `Authorization` headers, plus session tokens inside query strings and JSON bodies. Chrome and Edge leave out these three headers by default, but tokens elsewhere in the file can remain. Sharing a raw HAR in an issue tracker or team chat hands over live account sessions.

Before sending a HAR file to another developer:

- Strip `Cookie`, `Set-Cookie`, `Authorization`, `X-Api-Key` and `Proxy-Authorization` headers.
- Scrub bearer tokens, passwords or personal fields from request URLs and POST payloads.
- Trim the file down to the failing time window instead of exporting an entire workday.

In Mirage's recording player, **Save HAR** omits cookies and tokens by default unless you explicitly tick them in, and the **API** tab lists credentials by name and kind rather than value—or you can click **Save Markdown** to share a clean endpoint map without any payload secrets.

## Where do these facts come from?

- [HTTP Archive (HAR) format, W3C draft](https://w3c.github.io/web-performance/specs/HAR/Overview.html)
- [429 Too Many Requests, MDN Web Docs](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status/429)
- [Trace Viewer, Playwright docs](https://playwright.dev/docs/trace-viewer)
- [Network features reference, Chrome DevTools](https://developer.chrome.com/docs/devtools/network/reference)
