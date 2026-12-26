---
slug: "import-from-other-browsers"
title: "How do I move profiles and scripts from Dolphin Anty or AdsPower?"
description: "Mirage imports profiles from Dolphin Anty and AdsPower with proxies, cookies, folders, tags and notes, shows what changes before anything is created, and runs Dolphin Anty scripts almost unchanged."
answer: "Open the move in Mirage, choose Dolphin Anty or AdsPower, and give it the AdsPower export file or a Dolphin API token. Before anything is created you see how many profiles come across, what changes and what stays behind. Proxies, cookies, folders, tags and notes move, every profile gets a new consistent device, and one button undoes the move."
updated: "2026-12-26"
order: 18
demo: "import"
---

## How do I move from AdsPower?

1. In AdsPower select the profiles, choose **Export**, **Excel**, and tick cookies and the proxy columns.
2. In Mirage open **Profiles › Move from another antidetect browser…**, choose **AdsPower** and pick the file. XLSX, CSV and AdsPower's TXT template are read.

## How do I move from Dolphin Anty?

1. In Dolphin Anty open your personal area, then **API**, and create a token.
2. In Mirage choose **Dolphin Anty**, paste the token and press **Load profiles**.

Mirage sends the token only to Dolphin's API, uses it once and does not keep it. Cookies are not part of that API: export them in Dolphin and drop the files on the profiles in Mirage.

Multilogin, GoLogin and Octo Browser work the same way, with a token of theirs: see the [migration guide](/docs/guides/migration/).

## What comes across and what does not?

| Comes across | Stays behind |
|---|---|
| Name, notes, folder or group, tags, status, site login with its password | 2FA keys that are not a base32 secret |
| Start pages | Provider-managed rotating proxies, SSH tunnels |
| Proxy with login, password and change-IP link | Android and iOS devices, which become desktop devices |
| Cookies (AdsPower file, or Dolphin cookie files) | A fixed time zone or language, which now follow the proxy |
| OS of the profile | Chrome extensions, when the profile runs on Firefox |

The preview counts each item that stays behind, so nothing disappears silently.

## Why does every profile get a new device?

A fingerprint copied from another engine would contradict the Mirage core it runs on. So each moved profile gets a new consistent device of the same OS. Sites may notice a new browser and ask you to sign in again. Move a few profiles first, run a [self-check](/features/browser-fingerprints/), check them in your accounts, then move the rest.

## Will my Dolphin Anty scripts still work?

Mostly. Turn on **Dolphin Anty compatibility** in **Automation**: Mirage answers the endpoints scripts use to list, create, start, stop and delete profiles, on Dolphin's own port. You change the token and, for Firefox profiles, the line that connects Playwright:

```js
const base = "http://localhost:3001";
await fetch(`${base}/v1.0/auth/login-with-token`, {
  method: "POST",
  headers: { "content-type": "application/json" },
  body: JSON.stringify({ token: process.env.MIRAGE_API_KEY }),
});
const { data } = await (await fetch(`${base}/browser_profiles?query=Client`)).json();
const { automation } = await (await fetch(`${base}/v1.0/browser_profiles/${data[0].id}/start?automation=1`)).json();
const browser = await firefox.connect(`ws://127.0.0.1:${automation.port}${automation.wsEndpoint}`);
```

Chrome profiles keep `chromium.connectOverCDP` and Puppeteer as they were. Other Dolphin endpoints answer `501` with a pointer to the Mirage [SDK](/features/automation-sdk/).

## Can I undo the move?

Yes. One button removes everything the move created.

How the two products compare, with dated prices: [Mirage vs Dolphin Anty](/compare/mirage-vs-dolphin-anty/), [Mirage vs AdsPower](/compare/mirage-vs-adspower/) and the step-by-step [move guide](/compare/move-from-dolphin-anty-or-adspower/). Full docs: [migration](/docs/guides/migration/) and [scripts from Dolphin Anty](/docs/automation/dolphin/).
