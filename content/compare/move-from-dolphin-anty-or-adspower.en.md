---
slug: "move-from-dolphin-anty-or-adspower"
title: "How to move from Dolphin Anty or AdsPower to Mirage"
description: "What the Mirage importer carries over from Dolphin Anty and AdsPower, what changes for your profiles and what you set up again."
answer: "Mirage imports profiles from Dolphin Anty through the Dolphin API and from AdsPower through an Excel export. Names, notes, folders or tags, start pages and proxies come across, and you see a preview before anything is created. Each profile gets a new device fingerprint, because Mirage runs a Firefox-based core. Site logins and passwords move too."
updated: "2026-12-26"
---

## What comes across?

| Data | From Dolphin Anty | From AdsPower |
|---|---|---|
| Profile name and note | Yes | Yes |
| Tags, folders, statuses | Tags and status | Group becomes a folder |
| Operating system | Yes | Yes, read from the user agent |
| Start pages | Yes | Yes |
| Proxy with login, password and change-IP link | Yes | Yes |
| Cookies | Exported in Dolphin Anty and imported separately | Yes, if you tick cookies in the export |
| Site login and password | Yes | Yes |
| 2FA key | No | Yes, a base32 secret |
| Device fingerprint | No, a new one is generated | No, a new one is generated |

## What changes for a moved profile?

Dolphin Anty profiles and most AdsPower profiles use a Chromium-based core. Mirage runs a Firefox-based core, and a copied Chromium fingerprint would contradict it. Every moved profile gets a new consistent device of the same operating system.

Sites may notice the new browser and ask you to sign in again or confirm it is you. Move a few profiles first, run the self-check in Mirage and open them in your accounts before you move the rest.

## What stays behind?

The preview counts each of these before you import:

- 2FA keys that are not a base32 secret, which you keep in your authenticator app;
- rotating proxies managed by a provider and SSH tunnels;
- AdsPower proxies that are given only by their number in the AdsPower proxy list;
- cookies cut off by the Excel cell limit, which you export separately;
- Android and iOS devices, which become Windows because Mirage has desktop devices only;
- a fixed time zone or language, because Mirage follows the exit of the proxy;
- Chrome extensions, which you replace with their Firefox versions.

## How do I move from Dolphin Anty?

1. In Dolphin Anty open your personal area, then API, and create a token.
2. In Mirage open **Profiles**, choose **Move from another antidetect browser…**, pick Dolphin Anty and paste the token.
3. Check the preview and import.

Mirage sends the token only to the Dolphin API, uses it once and does not keep it. It reads up to 1,000 profiles in one go. Password-protected profiles are not read and are counted in the preview.

## How do I move from AdsPower?

1. In AdsPower select the profiles, then Export, Excel. Tick cookies and the proxy columns.
2. In Mirage open the move, choose AdsPower and pick the file. XLSX, CSV and the AdsPower TXT template are read.
3. Check the preview and import.

## Can I undo the move?

Yes. The whole import can be undone with one button, and nothing changes in Dolphin Anty or AdsPower. Your old profiles stay where they were, so you can run both products side by side while you test.

## Will my automation scripts keep working?

Scripts written for the Dolphin Anty local API can run against Mirage: you change the address, the token and one line that connects Playwright. The Firefox-based core is driven through Playwright. Scripts that use Puppeteer or Selenium will need the Chrome-based core, which is being rolled out computer by computer, or a rewrite for Playwright. See [Move a script from Dolphin Anty](/docs/automation/dolphin/).

## What about GoLogin, Multilogin and Octo Browser?

Mirage reads their profiles too, with an API token you paste. It sends the token only to that service, uses it once and does not keep it. GoLogin gives API access on paid plans, and Octo Browser from the Base plan. Cookies come across from GoLogin. From Multilogin and Octo Browser you export them and drop the files on the profiles.

The full steps are in the guide [Move from Dolphin Anty or AdsPower](/docs/guides/migration/). Compare the products first: [Mirage vs Dolphin Anty](/compare/mirage-vs-dolphin-anty/), [Mirage vs AdsPower](/compare/mirage-vs-adspower/).
