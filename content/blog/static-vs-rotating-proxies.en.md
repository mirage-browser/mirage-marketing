---
slug: "static-vs-rotating-proxies"
title: "Static vs rotating proxies: which fits a long browser session?"
seoTitle: "Static vs rotating proxies for long browser sessions"
description: "When to use a static sticky IP versus a rotating proxy pool, why mid-session IP changes break logins, and how mobile change-IP links work in profiles."
answer: "Use a static or sticky proxy for signed-in browser sessions so your IP address stays constant across logins and multi-step flows. Rotating proxies assign a new IP per request or on a short timer, which fits stateless public data collection but invalidates session tokens and triggers extra verification when used mid-session."
updated: "2026-12-08"
published: "2026-12-08"
tags: ["basics", "proxy"]
author: "Mirage Browser"
---

## What is the difference between static, sticky and rotating proxies?

Proxy providers sell three main IP-lifetime models, regardless of whether the address belongs to a datacenter, home ISP, or mobile carrier:

| Model | How long the IP stays the same | Typical use |
|---|---|---|
| Static | Days, weeks, or months on one dedicated address | Long-running signed-in browser profiles, admin panels, client accounts |
| Sticky | Minutes or hours (often 10–30 minutes) via a session parameter | Multi-page flows or brief tasks that still need one IP for a window |
| Rotating | Changes on every HTTP request or every few seconds | Stateless public page checks and high-volume retrieval without logins |

## Why do mid-session IP changes break signed-in browser sessions?

Web applications often bind active session tokens, CSRF checks, or risk scores to the network where a login began. When a rotating proxy switches your exit IP from one city or autonomous system (ASN) to another between two clicks on the same page:

- Checkout forms, ad dashboards, and banking or SaaS portals can invalidate the session cookie immediately and force a fresh sign-in.
- Sequential requests for HTML, API data, and images may arrive from different IP addresses within the same second, a pattern typical of proxy pools rather than a single desktop browser.
- Even if a site accepts the switch, repeated geographic jumps across launches accumulate risk signals on the account.

For persistent profiles that keep cookies across days or weeks, a single static IP—or at most rare, controlled IP changes—keeps the session coherent.

## When are rotating proxy pools the right choice?

Rotating proxies shine when there is no persistent account session to preserve. If you are checking how public product listings, search results, or open catalog pages load across regions with Playwright or an HTTP script, rotating between requests spreads load across addresses and keeps each request independent.

That pattern fits stateless public [data collection](/use-cases/data-collection/) jobs, provided you respect `robots.txt`, site terms, and reasonable request rates. As soon as a task requires logging in, saving a cart, or resuming yesterday's cookies, switch from a rotating pool to a static or long sticky proxy.

## How do sticky sessions and mobile change-IP links work?

Sticky proxies sit between static and rotating pools. Providers usually let you keep the same exit IP for a set window—say 10 to 60 minutes—by passing a session ID in the proxy username. Once that timer expires, or if the underlying home node goes offline, the gateway assigns a new IP automatically.

Mobile proxies work differently. Because real cellular carriers naturally reassign subscriber IPs when a modem reconnects, mobile providers often give you a dedicated port plus a **change-IP link** (an HTTP API URL). The IP stays fixed while you browse, and only rotates when you—or your automation—trigger that URL. For more on how address ownership affects trust and speed, see [Residential, mobile or datacenter proxy: which one do I need?](/blog/residential-vs-datacenter-proxies/).

## How does Mirage detect when a proxy changes IP between launches?

In Mirage, you can turn on the **Last exit IP** column in the profile list to compare the current exit IP of a proxy with the address the profile used on its previous run. If the IP has changed, a warning icon alerts you before you open a sensitive session.

Mobile proxies can include their change-IP link directly in square brackets at the end of the proxy line when you import them. If a mobile proxy stops responding when launching a profile, Mirage retries once, calls the change-IP link to obtain a fresh address, verifies the new exit, and cancels the launch rather than leaking your real connection if the proxy stays unreachable.

## Where do these facts come from?

- [RFC 9110: HTTP Semantics](https://www.rfc-editor.org/rfc/rfc9110.html)
- [RFC 6265: HTTP State Management Mechanism (Cookies)](https://www.rfc-editor.org/rfc/rfc6265.html)
- [Proxy server, MDN Web Docs glossary](https://developer.mozilla.org/en-US/docs/Glossary/Proxy_server)
