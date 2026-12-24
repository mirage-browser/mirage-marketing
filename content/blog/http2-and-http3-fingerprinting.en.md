---
slug: "http2-and-http3-fingerprinting"
title: "What is HTTP/2 and HTTP/3 fingerprinting?"
description: "HTTP/2 and HTTP/3 fingerprinting reads SETTINGS frames, WINDOW_UPDATE, pseudo-header order and QUIC parameters. How servers spot mismatched engines."
answer: "HTTP/2 and HTTP/3 fingerprinting identifies a browser or script by how it opens a multiplexed connection. Servers inspect the HTTP/2 SETTINGS frame, WINDOW_UPDATE size and pseudo-header order, or QUIC transport parameters in HTTP/3, because each browser engine and HTTP library sends its own distinct defaults."
updated: "2026-12-06"
published: "2026-12-06"
tags: ["engine", "fingerprint"]
author: "Mirage Browser"
---

## Which HTTP/2 signals reveal the client?

Once TLS finishes and ALPN negotiates `h2`, the client immediately sends an HTTP/2 connection preface and control frames before the first request finishes. Passive HTTP/2 fingerprinting, first formalized in Akamai's 2017 Black Hat research, inspects four pieces of that opening exchange:

- **`SETTINGS` frame order and values**: parameters such as `HEADER_TABLE_SIZE`, `ENABLE_PUSH`, `MAX_CONCURRENT_STREAMS`, `INITIAL_WINDOW_SIZE`, `MAX_FRAME_SIZE` and `MAX_HEADER_LIST_SIZE` vary in both presence and numeric defaults across Chrome, Firefox, Safari and HTTP clients.
- **`WINDOW_UPDATE` increment**: the initial flow-control window bump sent right after `SETTINGS` (for example, `15663105` in desktop Chrome vs `12517377` in Firefox).
- **`PRIORITY` frames**: older or specific implementations send explicit stream dependency trees, while others skip them or use RFC 9218 extensible priorities.
- **Pseudo-header order**: the sequence of `:method`, `:authority`, `:scheme` and `:path` in `HEADERS` frames.

## Why does pseudo-header order matter?

In HTTP/2 and HTTP/3, request method, host, scheme and path are encoded as pseudo-headers rather than a plain text request line. Different browser engines emit them in fixed, hardcoded orders:

| Engine | Pseudo-header order |
|---|---|
| Chromium (Chrome, Edge) | `:method`, `:authority`, `:scheme`, `:path` |
| Gecko (Firefox) | `:method`, `:path`, `:authority`, `:scheme` |
| WebKit (Safari) | `:method`, `:scheme`, `:path`, `:authority` |

If a profile sends a Chrome `User-Agent` header while its underlying HTTP/2 frame carries Firefox's `:method, :path, :authority, :scheme` order and Firefox's `INITIAL_WINDOW_SIZE`, a server spots the mismatch on the very first request.

## How does HTTP/3 and QUIC fingerprinting work?

HTTP/3 replaces TCP and TLS-over-TCP with QUIC over UDP. Instead of waiting for a separate TCP handshake, the client's QUIC `Initial` packet carries encrypted TLS `ClientHello` alongside QUIC transport parameters defined in RFC 9000:

- Flow-control limits such as `initial_max_data`, `initial_max_stream_data_bidi_local` and `initial_max_streams_bidi`.
- `max_idle_timeout`, `max_udp_payload_size` and `ack_delay_exponent`.
- Optional QUIC extensions like `disable_active_migration` or grease bits, plus the HTTP/3 `SETTINGS` frame (`QPACK_MAX_TABLE_CAPACITY`, `MAX_FIELD_SECTION_SIZE`) sent on the control stream.

Like HTTP/2 frames, these numbers come directly from each browser engine's QUIC stack (for example `quiche` in Chromium or `neqo` in Firefox) and cannot be changed from page JavaScript.

## Can a script or header proxy imitate a browser's HTTP/2 or HTTP/3 stack?

Ordinary HTTP clients—Python `httpx`, Node `undici` or Go `net/http`—hardcode their own `SETTINGS` defaults, window sizes and header encoders. Editing request headers or injecting JavaScript does not alter frame framing or QUIC transport parameters. Even specialized HTTP impersonation libraries only mimic static snapshots and quickly drift when browsers ship a new release every few weeks.

## Why do real browser engines matter for network fingerprints?

Running a genuine browser engine aligns TLS, HTTP/2, HTTP/3 and JavaScript automatically because all four come from the same compiled codebase. On Mirage's [browser cores](/features/browser-cores/), Firefox profiles use a compiled Firefox engine (Camoucat, formerly Camoufox) rather than a wrapper claiming to be Chrome, and the Chromium core in development uses Chromium's native networking stack. Pairing the right TLS and HTTP layer with JavaScript is explained further in [What is TLS fingerprinting (JA3 and JA4)?](/blog/what-is-tls-and-ja4-fingerprinting/).

## Where do these facts come from?

- [RFC 9113: HTTP/2, IETF](https://datatracker.ietf.org/doc/html/rfc9113)
- [RFC 9114: HTTP/3, IETF](https://datatracker.ietf.org/doc/html/rfc9114)
- [RFC 9000: QUIC: A UDP-Based Multiplexed and Secure Transport, IETF](https://datatracker.ietf.org/doc/html/rfc9000)
- [Passive Fingerprinting of HTTP/2 Clients, Black Hat Europe 2017](https://www.blackhat.com/docs/eu-17/materials/eu-17-Shuster-Passive-Fingerprinting-Of-HTTP2-Clients-wp.pdf)
