---
slug: "user-agent-vs-client-hints"
title: "What are User-Agent Client Hints, and which browsers send them?"
seoTitle: "User-Agent Client Hints in Chrome, Firefox and Safari"
description: "Which browsers send User-Agent Client Hints, every Sec-CH-UA header in one table, the JavaScript API with a fallback, and why mismatches stand out."
answer: "User-Agent Client Hints are Sec-CH-UA headers and the navigator.userAgentData object that tell a site the browser, version and platform. Chrome, Edge, Opera and Samsung Internet send them. Firefox and Safari do not. Three hints go with every request, the rest only when the site asks. The old User-Agent string remains, but Chromium browsers keep it reduced."
updated: "2026-12-26"
published: "2026-12-06"
tags: ["basics", "fingerprint"]
author: "Mirage Browser"
---

## Which browsers support Client Hints?

Only browsers built on Chromium. Checked on 26 December 2026 against the compatibility tables listed at the end:

| Browser | `Sec-CH-UA` headers and `navigator.userAgentData` | Since version |
|---|---|---|
| Chrome, desktop and Android | Yes | 90 |
| Edge | Yes | 90 |
| Opera | Yes | 76 |
| Samsung Internet | Yes | 15, as Can I use lists it |
| Firefox, desktop and Android | No | |
| Safari, macOS and iOS | No | |

So a site cannot rely on hints alone. A visitor with Firefox or Safari sends the `User-Agent` header and nothing else on this subject.

## What is the difference between User-Agent and Client Hints?

Both tell a server which browser and platform are visiting. They differ in how much they give away without being asked.

| | `User-Agent` | User-Agent Client Hints |
|---|---|---|
| In HTTP | One text header on every request | Separate headers that start with `Sec-CH-UA` |
| In JavaScript | `navigator.userAgent`, `navigator.platform` | `navigator.userAgentData` |
| Details such as the device model | Used to sit in the string, now removed in Chromium browsers | Sent only when the site asks |
| How to read it | Parse a string | Read a named field |
| Works in | Every browser | Chromium-based browsers over HTTPS |

## Which hints are sent by default?

Three. The specification calls them low entropy, because each says little about a single person. Everything else has to be requested.

| Header | What it tells | Sent |
|---|---|---|
| `Sec-CH-UA` | Browser brands with the major version | By default |
| `Sec-CH-UA-Mobile` | `?1` for a mobile device, `?0` otherwise | By default |
| `Sec-CH-UA-Platform` | Operating system, for example `"Windows"` | By default |
| `Sec-CH-UA-Platform-Version` | Version of the operating system | On request |
| `Sec-CH-UA-Full-Version-List` | Full version of each brand | On request |
| `Sec-CH-UA-Model` | Device model, mostly on phones | On request |
| `Sec-CH-UA-Arch`, `Sec-CH-UA-Bitness` | Processor architecture and 32 or 64 bits | On request |
| `Sec-CH-UA-WoW64` | A 32-bit browser on 64-bit Windows | On request |
| `Sec-CH-UA-Form-Factors` | Desktop, mobile, tablet and other kinds of device | On request |

`Sec-CH-UA-Full-Version` still exists, but the specification marks it as deprecated in favour of the list.

The brand list also has an odd entry, something like `"Not?A_Brand"`. It is there on purpose: made-up brands in a changing order stop sites from matching one fixed string. Look for the brand you need instead of comparing the whole value.

## How do I request more hints from a server?

Answer with an `Accept-CH` header that lists what you need:

```http
Accept-CH: Sec-CH-UA-Platform-Version, Sec-CH-UA-Full-Version-List
```

The browser adds these headers to its next requests to your site, not to the one it has already sent. Three things to know:

- If the very first response depends on a hint, repeat it in `Critical-CH`. The browser then retries at once, which costs one more round trip.
- Each `Accept-CH` replaces the previous list, so send the full set on every page.
- Other domains on your page get only the three default hints until you delegate the rest with `Permissions-Policy`.

## How does the Client Hints API work in JavaScript?

The basic fields are ready at once. Detailed ones come through a promise. Always keep a branch for browsers without the API. Run the example in a module or an async function:

```js
if (navigator.userAgentData) {
  const { brands, mobile, platform } = navigator.userAgentData;
  const details = await navigator.userAgentData.getHighEntropyValues([
    "platformVersion",
    "fullVersionList",
    "model",
  ]);
  console.log(platform, mobile, brands, details.platformVersion);
} else {
  // Firefox, Safari, or a page without HTTPS
  console.log(navigator.userAgent);
}
```

If you only want to know whether a feature works, test for the feature. Neither hints nor the old string answer that question well.

## Why do Chromium browsers reduce the User-Agent string?

For years the string carried the exact system version and the phone model in every request, which made passive tracking easy. Chromium browsers now send fixed values in those places:

| Part | What the reduced string shows |
|---|---|
| Browser version | Major version only, for example `Chrome/143.0.0.0` |
| Windows | `Windows NT 10.0; Win64; x64`, also on Windows 11 |
| macOS | `Intel Mac OS X 10_15_7`, whatever the real version |
| Android | `Android 10; K` instead of the version and the model |

To tell Windows 11 from Windows 10, a site has to ask for `Sec-CH-UA-Platform-Version`.

## Why do mismatches between the two stand out?

Because a site reads the same facts from several places and compares them. The first check is about the engine:

- A visitor that calls itself Chrome should have `navigator.userAgentData` and send `Sec-CH-UA` over HTTPS.
- A visitor that calls itself Firefox should have neither. There the object is `undefined`.

A Chrome string on a Firefox core, or the reverse, fails at once. How the two differ is in [Firefox or Chromium core](/blog/firefox-vs-chromium-core/).

Other mismatches come from changing one layer and forgetting the rest:

1. An extension or proxy rewrites the `User-Agent` header, while `navigator.userAgent` still names the real browser.
2. A script changes `navigator.userAgent`, but `Sec-CH-UA-Platform` and `navigator.userAgentData.platform` keep the old system.
3. The major version in the string differs from the one in `Sec-CH-UA`.
4. `navigator.platform` says `MacIntel` while the headers say Windows.

Headers, JavaScript values and the behaviour of the engine have to tell one story. That is why [consistent values beat random ones](/blog/fingerprint-consistency-vs-randomization/). The connection is part of that story too: the [TLS handshake](/blog/what-is-tls-and-ja4-fingerprinting/) and the [HTTP/2 settings](/blog/http2-and-http3-fingerprinting/) differ between engines, and no header changes them.

## How do I see which hints my browser sends?

Open our free [browser check](/check/) in the browser or profile you want to look at. It puts `User-Agent` next to the hints, the platform, the time zone and WebGL, and saves nothing. In Chrome you can also open the developer tools, go to the Network tab and look at the request headers of any page.

## Where do these facts come from?

- [User-Agent Client Hints, WICG specification](https://wicg.github.io/ua-client-hints/)
- [User-Agent Client Hints API, MDN Web Docs](https://developer.mozilla.org/en-US/docs/Web/API/User-Agent_Client_Hints_API)
- [User-Agent reduction, MDN Web Docs](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/User-agent_reduction)
- [User agent client hints, browser support, Can I use](https://caniuse.com/wf-ua-client-hints)
- [Migrate to User-Agent Client Hints, web.dev](https://web.dev/articles/migrate-to-ua-ch)
