---
slug: "ipv4-vs-ipv6-proxy-leaks"
title: "How does an IPv6 leak reveal your real IP through an IPv4 proxy?"
seoTitle: "IPv6 leaks through IPv4 proxies: causes and fixes"
description: "How dual-stack networks and Happy Eyeballs send IPv6 traffic outside an IPv4-only proxy, how to test for IPv6 leaks, and how a local relay closes them."
answer: "An IPv6 leak occurs when your network has both IPv4 and IPv6 connectivity, your proxy handles only IPv4, and the browser opens direct IPv6 connections outside the proxy. Because modern stacks race IPv6 ahead of IPv4 via Happy Eyeballs, a dual-stack website sees your real home IPv6 prefix instead of your proxy."
updated: "2026-12-08"
published: "2026-12-08"
tags: ["proxy", "debugging"]
author: "Mirage Browser"
---

## How does a dual-stack connection work?

Many home broadband providers and mobile carriers now give your router both an IPv4 address and a global IPv6 `/64` prefix—a setup known as dual-stack. Major websites, CDNs, and APIs also publish both IPv4 (`A`) and IPv6 (`AAAA`) records in DNS.

Meanwhile, a large share of commercial proxies—especially residential and mobile endpoints—only listen on IPv4 or only route IPv4 egress. When your computer has a live IPv6 route that your proxy setup fails to intercept, the browser can reach a dual-stack site over IPv6 while sending IPv4 requests through the proxy.

## Why does Happy Eyeballs prefer IPv6 over an IPv4 proxy?

Modern browsers and operating systems follow Happy Eyeballs (RFC 8305) and default address selection rules (RFC 6724) that prefer IPv6 whenever a server publishes an `AAAA` record. The client starts an IPv6 connection attempt first and only falls back to IPv4 if IPv6 fails or lags behind a short timer.

An IPv6 leak happens whenever any layer allows that IPv6 attempt to skip the IPv4 proxy:

- **Direct IPv6 fallback**: a proxy tool or OS rule intercepts only IPv4 sockets or `127.0.0.1` rules, leaving native IPv6 routes untouched.
- **Local DNS lookup**: if the browser resolves `AAAA` records locally and sees an IPv6 target that the proxy cannot dial, misconfigured clients fall back to a direct IPv6 socket.
- **WebRTC ICE candidates**: even when HTTP stays inside an IPv4 proxy, WebRTC can gather your local or public IPv6 interface address and send it over STUN unless constrained.

## How do proxy-side IPv4 and IPv6 configurations interact?

| Client network | Proxy setup | What a dual-stack website sees |
|---|---|---|
| IPv4 only | IPv4 proxy | Proxy IPv4 address only |
| Dual-stack (IPv4 + IPv6) | Browser dials IPv6 directly outside an IPv4-only proxy rule | Your real home IPv6 address (leak) |
| Dual-stack (IPv4 + IPv6) | All profile traffic and DNS forced through local relay to IPv4 proxy | Proxy IPv4 address only; IPv6 never dials directly |
| Dual-stack (IPv4 + IPv6) | Proxy natively supports IPv6 exit | Proxy's IPv6 or IPv4 exit address |

## How do you test whether your setup leaks IPv6?

A basic IPv4-only check page cannot catch an IPv6 leak because its domain publishes only an `A` record. To test properly:

1. Start your browser profile with the proxy enabled and open a dual-stack test page that queries separate IPv4-only, IPv6-only, and dual-stack hostnames.
2. Also open [/check/](/check/) to verify your visible IP and WebRTC candidates side by side—for WebRTC leak behavior, see [What is a WebRTC leak?](/blog/what-is-a-webrtc-leak/).
3. Confirm that the IPv6 probe either fails to reach an unproxied interface or resolves strictly through the proxy's own exit, never showing your ISP's IPv6 prefix.

## How do you stop an IPv6 leak in a browser profile?

Do not rely on partial system proxy rules that intercept only IPv4 traffic. Every socket—including hostname resolution and WebRTC—must go strictly through the proxy tunnel, with direct connections disabled for the profile.

In Mirage, each browser profile connects exclusively to an internal local relay inside the application rather than opening direct OS sockets. Because the browser never talks directly to your ISP's network interfaces, your machine's IPv6 connection cannot race past an IPv4 proxy, and WebRTC is either routed through the proxy or disabled for that profile. If your host OS still leaks IPv6 outside an external client, disabling unproxied IPv6 on that network adapter or switching to a relay-isolated browser closes the route.

## Where do these facts come from?

- [RFC 8305: Happy Eyeballs Version 2](https://www.rfc-editor.org/rfc/rfc8305.html)
- [RFC 6724: Default Address Selection for Internet Protocol Version 6 (IPv6)](https://www.rfc-editor.org/rfc/rfc6724.html)
- [RFC 8828: WebRTC IP Address Handling Requirements](https://www.rfc-editor.org/rfc/rfc8828.html)
