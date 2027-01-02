---
slug: "residential-vs-datacenter-proxies"
title: "Residential, mobile or datacenter proxy: which one do I need?"
description: "Residential, mobile and datacenter proxies differ in who owns the exit address. What that changes for speed, price and how sites treat the visit, and how to choose."
answer: "The three types differ in who owns the exit address. A datacenter proxy exits from a hosting provider: fast and cheap, and easy for a site to recognize as hosting. A residential proxy exits from a home internet provider and looks like a household visitor. A mobile proxy exits from a carrier network, where many subscribers share one address."
updated: "2026-12-05"
published: "2026-12-05"
tags: ["basics", "proxy"]
author: "Mirage Browser"
---

## What exactly is different between them?

A site sees one thing: the exit IP address. Public registries say which network every address belongs to, so the site knows whether the visit comes from a hosting company, a home provider or a mobile carrier.

| | Datacenter | Residential | Mobile |
|---|---|---|---|
| Exit address belongs to | Hosting provider | Home internet provider | Mobile carrier |
| Speed and stability | Highest | Depends on the home line | Varies with the cell network |
| Price | Lowest | Higher, often per gigabyte | Highest |
| Address shared with others | Depends on the plan | Often rotates between users | Many subscribers behind one address |
| How a site reads it | A server, not a person at home | An ordinary household | An ordinary phone user |

Prices change often and differ between providers, so compare current offers yourself.

## Is HTTP or SOCKS5 a fourth type?

No. HTTP and SOCKS5 are protocols: the way your browser talks to the proxy. Any of the three address types can be offered over either protocol. SOCKS5 carries any TCP connection, has a mode for UDP and can resolve site names on the proxy side, which keeps DNS requests away from your own provider.

## When is a datacenter proxy enough?

When the address type does not matter to the site: checking how your own pages load from another region, reaching public pages that do not filter hosting addresses, internal tools, load that needs speed.

## When do I need a residential or mobile proxy?

When you need to see a site the way an ordinary visitor from that place sees it. Shops, ad platforms and streaming services often show hosting addresses a different page, a challenge or nothing. QA of regional prices and ad previews is the typical case, see [QA and geo testing](/use-cases/qa-geo-testing/).

A mobile address is shared by many subscribers at once, so sites are careful about restricting it. It is also the slowest and the most expensive of the three.

## What should I ask a proxy provider?

- Where do the addresses come from, and did the people whose connections are used agree to it? Residential networks built without consent are a legal and ethical problem for you too.
- Is the address [static, or does it rotate](/blog/static-vs-rotating-proxies/), and on what schedule?
- Is the address dedicated to you or shared?
- Which protocols and which authentication are supported?
- What do the terms forbid?

Then check the answers yourself. [Five tests of proxy quality](/blog/how-to-test-proxy-quality/) show the delay, the stability of the address and the type of network it really belongs to.

## Does the proxy alone decide how a site sees me?

No. The address is one signal. The browser adds others: time zone, languages, WebRTC addresses and the rest of the fingerprint. An address in one country with a time zone from another is a contradiction. After setting up a proxy, open [/check/](/check/) and compare the values. The steps are in [How to set up a proxy in a browser profile](/blog/proxy-in-browser-profile/).

## Does Mirage sell proxies?

No. You bring a proxy from any provider and assign it to a profile. Mirage checks that the proxy works, shows where it exits and fills the time zone and language of the profile from that location.

## Where do these facts come from?

- [RFC 1928: SOCKS Protocol Version 5](https://www.rfc-editor.org/rfc/rfc1928.html)
- [Proxy server, MDN Web Docs glossary](https://developer.mozilla.org/en-US/docs/Glossary/Proxy_server)
- [RFC 8828: WebRTC IP Address Handling Requirements](https://www.rfc-editor.org/rfc/rfc8828.html)
