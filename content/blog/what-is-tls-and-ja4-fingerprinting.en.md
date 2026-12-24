---
slug: "what-is-tls-and-ja4-fingerprinting"
title: "What is TLS fingerprinting (JA3 and JA4)?"
description: "TLS fingerprinting reads a client's ClientHello handshake before HTTP starts. How JA3 and JA4 work and why changing a JS User-Agent is not enough."
answer: "TLS fingerprinting identifies the software making an HTTPS connection from its first ClientHello message, before any page or JavaScript runs. By reading the TLS version, cipher suites, extensions, elliptic curves and ALPN values, servers calculate a JA3 or JA4 hash that reveals the real network stack behind a request."
updated: "2026-12-06"
published: "2026-12-06"
tags: ["engine", "fingerprint"]
author: "Mirage Browser"
---

## What happens during a TLS ClientHello handshake?

When a browser or script opens an HTTPS connection, it sends a plain-text `ClientHello` message before encryption begins. That single packet lists everything the client's TLS library supports:

- The TLS protocol versions it offers.
- Cipher suites in order of preference.
- TLS extensions, such as Server Name Indication (SNI) and session tickets.
- Supported elliptic curves (named groups) and signature algorithms.
- Application-Layer Protocol Negotiation (ALPN) tokens, such as `h2` or `http/1.1`.

Different TLS libraries—BoringSSL in Chromium, NSS in Firefox, SecureTransport on Apple devices, or OpenSSL in Python and `curl`—build this `ClientHello` differently. A server or CDN can inspect it before a single HTTP header is decrypted.

## How does JA3 build a fingerprint?

JA3, published by Salesforce in 2017, turns the `ClientHello` into an MD5 hash from five comma-separated fields:

1. TLS version
2. Accepted cipher suites
3. List of TLS extensions
4. Elliptic curves
5. Elliptic curve point formats

While JA3 made TLS detection widespread, it preserves the exact order of extensions. When Chromium began randomizing the order of TLS extensions in recent releases, the same browser started producing different JA3 hashes on every connection, reducing JA3's stability.

## How is JA4 different from JA3?

JA4, developed by FoxIO, updates the method for modern TLS 1.3 and QUIC traffic and keeps the output partially human-readable (`a_b_c`).

| Feature | JA3 | JA4 |
|---|---|---|
| Format | 32-character MD5 hash | Readable prefix + two 12-char SHA-256 hashes |
| Extension order | Kept as sent (breaks on extension permutation) | Sorted alphabetically before hashing |
| Transport | TCP TLS only | Distinguishes TCP (`t`), QUIC (`q`) and DTLS (`d`) |
| Extra signals | Ignores ALPN and SNI presence | Encodes TLS version, SNI presence, counts and ALPN |

Because JA4 sorts ciphers and extensions while still counting them and capturing ALPN values such as `h2`, it groups real Chrome builds reliably even when Chromium shuffles extensions.

## Why does spoofing the JavaScript User-Agent fail against TLS checks?

Rewriting `navigator.userAgent` or the HTTP `User-Agent` header happens at the application layer. It does not touch the TLS library underneath.

If a script built with Python `requests`, Go `net/http` or `curl` sends a Chrome `User-Agent` header, the server still sees OpenSSL's or Go's JA3/JA4 signature in the `ClientHello`. The same mismatch happens when a Firefox-based browser claims to be Chrome in JavaScript: NSS produces a Firefox `ClientHello`, while BoringSSL produces a Chromium one. To a TLS check, that combination is an immediate contradiction.

## How do real browser engines handle TLS fingerprints?

A real browser engine compiles its own TLS stack into the binary, so the `ClientHello` matches the declared engine naturally without fragile network-layer emulation.

On Mirage's [browser cores](/features/browser-cores/), a Firefox profile runs on a compiled Firefox-based core (Camoucat, formerly Camoufox) with NSS, and the upcoming Chromium core runs with Chromium's own network stack. How engine patches keep JavaScript and lower-level signals aligned is covered in [How does an antidetect browser change its fingerprint: scripts or engine patches?](/blog/engine-level-fingerprint-spoofing/).

## Where do these facts come from?

- [RFC 8446: The Transport Layer Security (TLS) Protocol Version 1.3, IETF](https://datatracker.ietf.org/doc/html/rfc8446)
- [JA4+ Network Fingerprinting, FoxIO](https://github.com/FoxIO-LLC/ja4)
- [JA3 TLS Fingerprinting, Salesforce](https://github.com/salesforce/ja3)
