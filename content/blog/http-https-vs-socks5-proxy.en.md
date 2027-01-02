---
slug: "http-https-vs-socks5-proxy"
title: "HTTP, HTTPS or SOCKS5: which proxy protocol should I choose?"
description: "How HTTP, HTTPS and SOCKS5 proxies differ in CONNECT tunneling, TLS encryption, authentication and DNS routing, and which fits a browser profile."
answer: "Choose SOCKS5 when you need remote DNS resolution or non-HTTP traffic, HTTPS when you want TLS encryption between your device and the proxy, and plain HTTP only on trusted local links. All three carry web browsing through CONNECT or TCP tunneling, and Mirage routes profile traffic through a local relay so credentials stay hidden."
updated: "2026-12-08"
published: "2026-12-08"
tags: ["basics", "proxy"]
author: "Mirage Browser"
---

## How does an HTTP proxy tunnel HTTPS traffic?

An HTTP proxy was originally built to forward plain HTTP requests (`GET`, `POST`) to a destination server and return the response. Because modern websites use HTTPS, the proxy cannot read encrypted TLS traffic inside the connection. Instead, the browser sends an HTTP `CONNECT` request asking the proxy to open a raw TCP tunnel to the destination host and port.

Once the proxy replies with `200 Connection Established`, it stops parsing HTTP and forwards bytes blindly in both directions. Your browser then runs the [TLS handshake](/blog/what-is-tls-and-ja4-fingerprinting/) directly with the target website through that tunnel. Plain HTTP requests without `CONNECT` still expose headers and URLs to the proxy, while `CONNECT` reveals only the target hostname and port.

## What changes when the proxy itself uses HTTPS?

With a plain HTTP proxy, the hop between your device and the proxy server is unencrypted. Anyone on your local Wi-Fi or ISP path can read the `CONNECT` hostname and, if you use Basic authentication, even the base64-encoded proxy username and password.

An HTTPS proxy wraps that first hop in TLS. Your browser opens a TLS connection to the proxy server first, sends credentials and `CONNECT` inside that encrypted channel, and then tunnels the website's own TLS session inside it. That protects your proxy login and target hostnames from local network observers, at the cost of a slightly heavier initial handshake.

## What does SOCKS5 do that HTTP and HTTPS proxies cannot?

SOCKS5 operates below HTTP as a general session-layer relay defined in RFC 1928. Because it does not expect HTTP headers, it handles any TCP stream and supports UDP relaying through `UDP ASSOCIATE`, which matters for protocols such as WebRTC or custom tools.

SOCKS5 also separates address types explicitly in its handshake:

- **IPv4 or IPv6 address**: your browser resolves the domain locally first and sends the raw IP to the proxy.
- **Domain name (`ATYP 0x03`)**: your browser sends the hostname to the proxy so the proxy resolves DNS on its own network, preventing your local ISP from seeing which domains you open.

## How do the three protocols compare side by side?

| Feature | HTTP | HTTPS | SOCKS5 |
|---|---|---|---|
| Transport scope | HTTP and `CONNECT` TCP tunnels | TLS-wrapped HTTP and `CONNECT` tunnels | Any TCP stream plus optional UDP |
| Hop to proxy encrypted | No | Yes, via TLS | No native encryption in RFC 1928 |
| Remote DNS resolution | Yes, via hostname in `CONNECT` | Yes, via hostname in `CONNECT` | Yes, when configured to pass hostnames (`socks5h`) |
| Typical authentication | `Proxy-Authorization` header or IP allowlist | `Proxy-Authorization` over TLS or IP allowlist | Username/password (RFC 1929) or IP allowlist |
| Main limitation | Plaintext hop to proxy, no UDP | No UDP | Plaintext hop to proxy unless wrapped in SSH/TLS |

## How does authentication work across HTTP and SOCKS5?

HTTP and HTTPS proxies carry credentials in the `Proxy-Authorization` header, while SOCKS5 uses a dedicated username/password sub-negotiation (RFC 1929) during the greeting. Many providers also support IP allowlisting so no credentials travel per connection.

In standard browsers, storing proxy credentials inside browser settings or extensions risks exposing them to scripts or extensions. In Mirage, every profile talks only to a local relay running inside the application, and that relay authenticates with your upstream HTTP, HTTPS, or SOCKS5 server. Pages and extensions inside the browser never see the proxy username or password.

## Which protocol should you assign to a browser profile?

For everyday browser profiles, either HTTPS or SOCKS5 works well: pick HTTPS when your local network is untrusted and you want the link to the proxy encrypted, or pick SOCKS5 when your provider supports UDP or you rely on SOCKS5 remote DNS forwarding. Save plain HTTP proxies for trusted networks or providers that only offer HTTP endpoints.

You can paste proxies in any format—with or without a protocol scheme—into the [Mirage proxy manager](/features/proxy-manager/) and verify their exit before launching. Step-by-step configuration is covered in [How to set up a proxy in a browser profile](/blog/proxy-in-browser-profile/).

## Where do these facts come from?

- [RFC 9110: HTTP Semantics (CONNECT method)](https://www.rfc-editor.org/rfc/rfc9110.html)
- [RFC 1928: SOCKS Protocol Version 5](https://www.rfc-editor.org/rfc/rfc1928.html)
- [RFC 1929: Username/Password Authentication for SOCKS V5](https://www.rfc-editor.org/rfc/rfc1929.html)
- [Proxy server, MDN Web Docs glossary](https://developer.mozilla.org/en-US/docs/Glossary/Proxy_server)
