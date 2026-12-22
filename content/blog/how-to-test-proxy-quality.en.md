---
slug: "how-to-test-proxy-quality"
title: "How do I test a proxy before launching a browser profile?"
description: "How to test a proxy before launch: check latency, exit IP stability, ASN type, GeoIP location, DNS and WebRTC leaks, and Last exit IP changes."
answer: "Before opening a browser profile, test five things through the proxy itself: round-trip latency, exit IP stability across repeated requests, ASN network type, GeoIP country and city against your profile time zone, and DNS or WebRTC leaks. Mirage checks latency, location and type on import and flags exit IP changes before launch."
updated: "2026-12-08"
published: "2026-12-08"
tags: ["proxy", "how-to"]
author: "Mirage Browser"
---

## What five checks separate a healthy proxy from a risky one?

A proxy that simply responds to a TCP handshake can still break a session with slow round-trips, unexpected IP rotation, or mismatched geolocation. Running five checks before opening target websites catches most issues upfront:

| Check | What you measure | Warning sign |
|---|---|---|
| Latency | Round-trip response time through the proxy | Multi-second delays or timeouts |
| Exit IP stability | Whether repeated requests return the same IP | Address changes mid-check on a supposedly static endpoint |
| ASN and IP type | Who owns the IP block in routing registries | Hosting ASN sold as residential or mobile |
| GeoIP and clock match | Country and city vs profile time zone and language | Exit in a different country or wrong city offset |
| DNS and WebRTC leaks | Which DNS resolver and ICE candidates appear | Real home IP, ISP DNS, or unproxied IPv6 visible |

## How do you check ASN ownership and address classification?

Every public IP address belongs to an Autonomous System (AS) registered in regional internet registries (ARIN, RIPE, APNIC, LACNIC, AFRINIC). Websites query commercial IP intelligence databases to classify each ASN as hosting/datacenter, residential broadband ISP, or mobile carrier.

When testing a newly bought proxy, check the exit IP's ASN organization and usage type rather than trusting the provider's label alone. A proxy sold as "residential" that exits from a cloud hosting ASN behaves like a datacenter proxy on strict storefronts and ad platforms.

## Why should you test exit IP stability over multiple requests?

A single `curl` check only shows one snapshot. Run three to five consecutive requests spaced a few seconds apart through the proxy endpoint.

- If the exit IP changes on every request, you have a per-request rotating pool—unsuitable for signed-in sessions.
- If some requests succeed and others time out or return `502`/`407`, the upstream gateway is overloaded or your credentials/IP allowlist are misconfigured.

## How do you verify GeoIP accuracy and browser signal alignment?

Different GeoIP providers sometimes disagree on a newly reassigned subnet's city or region. Before starting work on a regional profile, confirm the exit country and city reported by your proxy checker, and verify that the profile's IANA time zone and `Accept-Language` match that region.

Once the profile launches, open [/check/](/check/) inside it. Confirm that the visible HTTP IP, WebRTC candidates, time zone, and language list all point to the proxy's country without exposing your local ISP.

## How does Mirage check proxies and warn about exit IP changes?

In the [Mirage proxy manager](/features/proxy-manager/), pasting a list and clicking **Check** talks to public IP services strictly through each proxy and resolves country, city, and network type (residential, mobile, or data center) against a local GeoIP database. Each proxy receives a clear state: **Working**, **Slow**, **Not working**, or **IP changed**, along with measured latency.

At profile launch, Mirage checks the assigned proxy automatically, retries once if it does not answer, and calls the change-IP link on mobile proxies if configured—stopping the launch instead of falling back to your real connection if the proxy stays dead. Turning on the **Last exit IP** column in your profile table also displays a warning icon whenever a proxy now exits from a different IP than on the profile's previous run.

## Where do these facts come from?

- [RFC 9110: HTTP Semantics](https://www.rfc-editor.org/rfc/rfc9110.html)
- [RFC 1928: SOCKS Protocol Version 5](https://www.rfc-editor.org/rfc/rfc1928.html)
- [Proxy server, MDN Web Docs glossary](https://developer.mozilla.org/en-US/docs/Glossary/Proxy_server)
