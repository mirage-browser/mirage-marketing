---
title: What the app sends
description: Crash reports, opt-in analytics and cloud data, and how to turn each of them off.
---

This page summarises what leaves your computer. The [privacy policy](/legal/privacy/) is the binding text.

## Never sent

- The sites you visit, page contents and what you do in profiles.
- Cookies, site storage, fingerprints, proxy settings and recordings, unless you turn on cloud sync; then they are encrypted on your device with keys we do not have.

## Crash reports: only if you agree

When the app crashes, it sends the error type, the stack trace of the app's own code, the app version, the operating system and an anonymous install ID. Before sending, the app removes site addresses, paths in your home folder, IP addresses, proxy logins and passwords, email addresses and long tokens. Memory dumps are never sent.

Crash reports are off until you tick "Send crash reports" on the first start or in the app settings. Untick it there at any time. A crash that happens before you agree is not sent later.

## Product analytics: only if you agree

The app asks once whether you want to share anonymous usage events, such as "profile created" or "update installed". Each event has a name, the app version, your plan and the anonymous install ID; the time is rounded down to the hour. The full list of events is public on the [telemetry page](/telemetry/).

Change your answer in the app settings at any time.

## Update checks

To find updates, the app requests the update feed with its version, operating system and architecture. These requests are logged for up to 14 days.

If you installed a scenario from Mirage's catalog, the app also asks Mirage's server which versions were withdrawn: when it starts and once a day. The request does not say which scenarios you have.

## Services a feature contacts

Some features talk to other services directly from your computer. Mirage receives nothing from these requests.

| Feature | Service | What it sees |
|---|---|---|
| Proxy check | api.ipify.org, icanhazip.com | A request through the proxy, so the proxy's IP |
| Extension library | Firefox Add-ons, Chrome Web Store | Searches and downloads, your IP |
| Country of an IP | db-ip.com (database download) | Your computer's IP |
| H.264 video calls in Firefox profiles | Cisco (ciscobinary.openh264.org, one codec download) | Your computer's IP |
| Protected video (DRM) in Firefox profiles | Mozilla and Google (Widevine download when a site first asks, then a weekly update check) | A request through the proxy, so the proxy's IP |
| Move from Dolphin Anty | Dolphin Anty API | The token you enter, your IP |
| Telegram bot, webhooks, services with your own API key | The bot, address or service you set | What you send them |

## Cloud and account

An account and cloud sync are optional. If you use them, see the [privacy policy](/legal/privacy/) for the data the account needs and how long it is kept.
