---
slug: "what-is-a-dns-leak-in-proxy"
title: "What is a DNS leak in a proxy and how do I route DNS through it?"
seoTitle: "What is a DNS leak in a proxy and how to route DNS?"
description: "Why browser DNS lookups can leak your ISP and country even behind a proxy, how socks5h differs from socks5, DoH caveats, and how to test for DNS leaks."
answer: "A DNS leak happens when your browser or operating system asks your own internet provider to resolve domain names instead of sending those lookups through your proxy. Even though page content loads over the proxy IP, your ISP and local network see every hostname you visit and your DNS resolver country can mismatch."
updated: "2026-12-08"
published: "2026-12-08"
tags: ["basics", "proxy"]
author: "Mirage Browser"
---

## How does a DNS leak happen when HTTP traffic uses a proxy?

Before your browser can fetch a webpage, it needs the server's IP address for a domain such as `example.com`. If the proxy setup only forwards connections by IP address, the browser asks the operating system's stub resolver to look up the domain first. That DNS query goes out in UDP port 53 directly to your local ISP or router—completely outside the proxy.

Even if the website later receives your HTTP request from the proxy's exit IP, two problems remain:

- Your local ISP and network administrator still see every domain name your profile opens.
- Diagnostic pages and anti-fraud scripts that trigger unique subdomains can log the IP address and country of the DNS resolver that fetched the record, exposing a mismatch with your proxy location.

## What is the difference between socks5 and socks5h?

In command-line tools, libraries, and proxy clients, you often see two similar schemes: `socks5://` and `socks5h://`. Both speak the RFC 1928 SOCKS5 protocol, but they differ in where DNS resolution happens:

| Setting | Who resolves the domain | What leaves your computer |
|---|---|---|
| `socks5://` | Local OS or browser DNS resolver | UDP/TCP DNS query to your local resolver, then numeric IPv4/IPv6 (`ATYP 0x01` or `0x04`) to the proxy |
| `socks5h://` | The SOCKS5 proxy server | Hostname string (`ATYP 0x03`) sent inside the proxy connection; proxy resolves DNS remotely |

HTTP and HTTPS proxies using `CONNECT` work like `socks5h` by default because the `CONNECT host:port` request passes the hostname to the proxy rather than requiring a local lookup first. Still, a browser must be explicitly configured not to pre-resolve hostnames locally (for example, for prefetching or WebRTC) before handing them to the proxy.

## Why does DNS-over-HTTPS sometimes confuse proxy setups?

DNS-over-HTTPS (DoH, RFC 8484) wraps DNS queries in HTTPS calls to a resolver such as Cloudflare, Google, or a browser vendor's default endpoint. While DoH hides domain lookups from your local ISP, it can still create inconsistencies with a proxy:

- If the browser sends DoH directly outside the proxy, the DoH provider sees your real IP address and resolves CDN records for your physical location instead of your proxy's region.
- If DoH goes through the proxy to a fixed global resolver, latency increases and the resolver IP belongs to that third-party DoH provider rather than your proxy's local ISP.

For profile isolation, letting the proxy resolve hostnames remotely—or ensuring every browser DNS call goes strictly through the proxy tunnel—keeps network geography consistent.

## How do DNS leaks compare with WebRTC leaks?

Both leaks reveal information outside your proxy IP, but they happen in different layers of the browser. You should test and close both together; see [What is a WebRTC leak?](/blog/what-is-a-webrtc-leak/) for the WebRTC side.

| Signal | What leaks | How websites detect it |
|---|---|---|
| DNS leak | Your local DNS resolver's IP, ASN, and country, plus visited hostnames to your ISP | Unique subdomain probes that log which recursive resolver queried the authoritative nameserver |
| WebRTC leak | Your public IP address and local LAN interface addresses | JavaScript `RTCPeerConnection` ICE candidate gathering against a STUN server |

## How do you check whether DNS goes through the proxy?

Opening a basic "what is my IP" page is not enough, because that only checks the TCP connection used for HTTP. To verify DNS routing:

1. Open a browser leak test that includes an extended DNS test (it loads randomly generated subdomains and shows which resolver IPs answered them).
2. Confirm that every listed DNS resolver IP belongs to the same country or upstream provider as your proxy—never your home ISP or local router country.
3. Re-test whenever you switch proxy protocols or toggle browser DoH settings.

## How does a browser profile keep DNS inside the proxy?

In Mirage, each browser profile connects through a local relay built into the application rather than dialing the network directly. The relay sends domain names to your proxy so DNS resolution happens remotely on the proxy side, and WebRTC is routed through the proxy or turned off for the profile. You can manage proxies and verify exit details in the [Mirage proxy manager](/features/proxy-manager/).

## Where do these facts come from?

- [RFC 1928: SOCKS Protocol Version 5](https://www.rfc-editor.org/rfc/rfc1928.html)
- [RFC 8484: DNS Queries over HTTPS (DoH)](https://www.rfc-editor.org/rfc/rfc8484.html)
- [RFC 9110: HTTP Semantics (CONNECT method)](https://www.rfc-editor.org/rfc/rfc9110.html)
- [Proxy server, MDN Web Docs glossary](https://developer.mozilla.org/en-US/docs/Glossary/Proxy_server)
