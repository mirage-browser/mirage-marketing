---
slug: "proxy-in-browser-profile"
title: "How to set up a proxy in a browser profile"
description: "How to give each browser profile its own proxy: proxy types, the formats to paste, how to check the exit location and how to avoid WebRTC and DNS leaks."
answer: "To set up a proxy in a browser profile, add the proxy to the proxy manager, check that it works and where it exits, and assign it to the profile. The profile then sends all traffic through that proxy, and its time zone and language follow the exit location. In Mirage the proxy password never reaches the browser."
updated: "2026-12-05"
published: "2026-12-05"
tags: ["how-to", "proxy"]
author: "Mirage Browser"
---

## Which proxy type do I need?

| Type | What it is | Typical use |
|---|---|---|
| HTTP or HTTPS | Proxies web traffic | General browsing |
| SOCKS5 | Proxies any TCP traffic, can carry DNS | When you want DNS to go through the proxy too |
| Residential | Exit address of a home internet provider | Looking like an ordinary home visitor |
| Mobile | Exit address of a mobile carrier, often with a change-IP link | Looking like a phone network visitor |
| Data center | Exit address of a hosting provider | Speed and price, where the address type does not matter |

The first two are protocols, the last three describe where the exit address belongs. Mirage does not sell proxies. You bring your own from any provider.

## How do I add a proxy?

1. Open Proxies and choose Paste a list. One proxy per line, in any of these forms: `host:port`, `host:port:user:pass`, `user:pass@host:port` or with a scheme, such as `socks5://user:pass@host:port`.
2. Press Check. Mirage measures latency and shows the exit IP, country, city and type.
3. Open the profile and choose the proxy. One proxy can serve several profiles, but a separate proxy per profile keeps them unlinked.

A change-IP link of a mobile proxy goes in square brackets at the end of the line.

## How do I know the proxy really works?

Look at the state after the check: Working, Slow, Dead or IP changed. Then start the profile and open a page that shows your IP, for example our free check at [/check/](/check/). The address and country must be those of the proxy, not yours. A working proxy can still be a poor one: [how to test proxy quality](/blog/how-to-test-proxy-quality/) covers speed, a changing address and the network type.

## What are WebRTC and DNS leaks?

WebRTC is the browser technology for calls. To connect two peers it can reveal local and public addresses outside the proxy. A DNS leak happens when the browser resolves site names through your own provider instead of the proxy, so the provider sees which sites you open.

In Mirage every profile talks to a local relay inside the app, and the relay connects to your proxy. WebRTC is either sent through the proxy or turned off for the profile.

## Why should time zone and language match the proxy?

A site compares what the network says with what the browser says. An IP in Brazil with a European time zone is a contradiction that anti-fraud systems notice. Mirage fills the time zone, language and coordinates of a profile from the exit of its proxy. You can set them by hand if you have a reason.

## What if the proxy dies?

A profile with a dead proxy should not start through your real connection. Mirage checks the proxy at launch, retries once and, for a mobile proxy with a change-IP link, calls the link and checks the new exit. If the proxy stays dead, the launch stops and tells you why.

## Where do these facts come from?

- [WebRTC API, MDN Web Docs](https://developer.mozilla.org/en-US/docs/Web/API/WebRTC_API)
- [Proxy server, MDN Web Docs glossary](https://developer.mozilla.org/en-US/docs/Glossary/Proxy_server)
