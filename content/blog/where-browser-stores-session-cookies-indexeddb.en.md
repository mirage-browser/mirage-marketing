---
slug: "where-browser-stores-session-cookies-indexeddb"
title: "Where does a browser store a session besides cookies?"
description: "Beyond HTTP cookies: localStorage, sessionStorage, IndexedDB, Service Workers, Cache API and OPFS—why JSON cookie exports miss modern SPA session state."
answer: "Modern web apps split session state across HTTP cookies (including HttpOnly), localStorage, sessionStorage, IndexedDB, Service Workers with the Cache API, and the Origin Private File System. Importing only a JSON cookie file skips those client-side stores, often dropping SPA tokens or MFA device state that full profile sync preserves."
published: "2026-12-08"
updated: "2026-12-08"
tags: ["cookies", "basics"]
author: "Mirage Browser"
---

## What stays in HTTP cookies and what lives elsewhere?

Traditional server-rendered sites kept your entire login inside one HTTP cookie set by a `Set-Cookie` header. If the cookie had `HttpOnly`, JavaScript on the page could not read it, and the browser sent it automatically on matching requests.

Modern single-page applications (SPAs) and web platforms split authentication and device state across several browser storage engines scoped to each origin:

| Storage mechanism | Typical session data stored | Included in JSON/Netscape cookie export? |
|---|---|---|
| HTTP Cookies (including `HttpOnly`) | Session IDs, CSRF tokens, server auth cookies | Yes |
| `localStorage` | JWT access/refresh tokens, user preferences, feature flags | No |
| `sessionStorage` | Per-tab OAuth PKCE verifiers, temporary wizard state | No |
| `IndexedDB` | Encrypted keys, Firebase/Cognito tokens, offline app state, MFA device records | No |
| Service Workers & Cache API | Offline shells, cached API responses, push subscription state | No |
| Origin Private File System (OPFS) | Large binary app state, SQLite-in-WASM databases | No |

## How do localStorage and sessionStorage hold tokens?

Both `localStorage` and `sessionStorage` belong to the Web Storage API and store string key-value pairs per origin (scheme + host + port):

- **`localStorage`** persists across browser restarts until the site or user clears site data. Many OAuth2 and SPA frameworks write access tokens, refresh tokens, tenant IDs and client-side "remember this device" flags here.
- **`sessionStorage`** lives only for the lifetime of a single tab or window. It commonly holds temporary login flows, OAuth `state` and PKCE parameters during redirects, or unsaved form drafts.

Because neither is sent automatically in HTTP headers, a cookie exporter reading `document.cookie` or the browser's cookie SQLite database never touches Web Storage.

## What do IndexedDB and OPFS store for web apps?

When a web app needs structured objects, binary blobs or client-side encryption keys—such as non-extractable `CryptoKey` objects from the Web Crypto API—it uses `IndexedDB` instead of `localStorage`. Several authentication SDKs (including Firebase Auth and browser-based passkey/device-trust helpers) persist refresh tokens and device identifiers inside IndexedDB object stores.

For heavier local state, newer apps also use the **Origin Private File System (OPFS)**, often paired with WebAssembly SQLite to cache entire local workspaces or message databases inside the profile directory. None of that data fits into a Netscape `cookies.txt` or JSON cookie array.

## How do Service Workers and the Cache API affect sessions?

A registered Service Worker runs in the background for an origin, intercepts network requests and manages assets in the **Cache API** along with Push API subscriptions. Some apps pair Service Worker state with cached auth headers or offline queues so the app knows a session was active on that browser instance. Moving cookies alone leaves the destination profile without the registered worker or its cache.

## Why does importing a cookie file sometimes lose an active login?

When you export cookies in JSON, Netscape `cookies.txt` or Base64—see [cookie file formats](/blog/cookie-file-formats/)—you only transfer the cookie jar:

1. You import `cookies.json` into a fresh profile and open the site.
2. The server receives the session cookie, **or** the SPA boots up and looks in `localStorage` / `IndexedDB` for its JWT or device token.
3. Because those stores are empty in the new profile, the frontend assumes the user is signed out, clears the cookie or triggers a fresh login and MFA prompt.

Cookie files are still useful for classic cookie-based sessions and quick transfers via **More › Import cookies…** or `mirage cookies import`—read more under [extensions, cookies and passwords](/features/extensions-cookies-passwords/). Just do not expect a cookie file alone to carry Web Storage or IndexedDB tokens.

## When should you sync or back up the full profile directory instead?

Whenever an account relies on an SPA token, IndexedDB device trust, saved passwords, extensions or long-lived MFA state, move the **entire profile** rather than exporting loose cookies:

- **Across machines in a team**: use Mirage's end-to-end encrypted cloud sync or an encrypted profile export so cookies, `localStorage`, `IndexedDB`, Service Workers, OPFS and the profile's device fingerprint travel together.
- **On a Linux server or Docker**: mount a persistent data volume (`mirage-data:/data`) and back up both the volume and its device key separately, as covered in [running browser profiles in Docker](/blog/browser-profiles-in-docker/).

## Where do these facts come from?

- [Web Storage API, MDN Web Docs](https://developer.mozilla.org/en-US/docs/Web/API/Web_Storage_API)
- [IndexedDB API, MDN Web Docs](https://developer.mozilla.org/en-US/docs/Web/API/IndexedDB_API)
- [Service Worker API, MDN Web Docs](https://developer.mozilla.org/en-US/docs/Web/API/Service_Worker_API)
- [Origin private file system, MDN Web Docs](https://developer.mozilla.org/en-US/docs/Web/API/File_System_API/Origin_private_file_system)
