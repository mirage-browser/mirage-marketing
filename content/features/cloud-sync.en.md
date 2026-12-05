---
slug: "cloud-sync"
title: "How do I sync browser profiles between computers securely?"
description: "Mirage cloud sync keeps profiles on several computers with end-to-end encryption: keys stay on your devices, new devices are approved by you, and a 24-word recovery key brings everything back."
answer: "Turn on cloud sync in Mirage and mark profiles as cloud profiles. Their cookies, storage, fingerprint and settings then open on any computer you approve. Everything is encrypted on your devices before it leaves them, so the Mirage server stores data it cannot read. A 24-word recovery key, which only you keep, restores access if every device is lost."
updated: "2026-12-05"
order: 14
demo: "none"
---

## Do I need an account at all?

No. Without an account Mirage keeps everything on your computer and works offline. An account is only for cloud sync and teams.

## How do I turn on sync?

1. Open **Settings › Account** and sign in with Google, Telegram or an e-mail link.
2. Press **Turn on cloud sync**. Mirage creates your keys on this device and shows a recovery key of 24 words.
3. Write the words down or **Save to file**, and keep them private. Mirage asks you to type a few of them back.
4. On the Profiles page, select profiles and choose **More › Make cloud**.

## How do I add another computer?

Sign in with the same account. The new computer is not trusted until you approve it:

- **Approve from another device**: the new computer shows a number, you type it on a computer that already syncs and press **It's me, approve**.
- **Enter recovery key**: type the 24 words, within 15 minutes of signing in.

Approve only a device you are setting up yourself right now.

## What can the Mirage server see?

| Data | On the server |
|---|---|
| Cookies, storage, history of cloud profiles | Encrypted, unreadable |
| Profile names, notes, proxies, fingerprints | Encrypted, unreadable |
| That an account and devices exist, sizes, times | Visible |
| Your recovery key | Never sent |

The details are on the [security page](/security/).

## Can two people open the same profile at once?

No. A cloud profile is open on one device at a time. If it runs elsewhere, the profile shows **Open on another device**. When it closes, its data is saved to the cloud before another device can open it, so two copies never drift apart.

## What if I am offline?

Changes wait and go out when the connection is back. If someone opened the same cloud profile elsewhere meanwhile, the offline run is not saved over theirs, and the app tells you so.

## Can a server script reach cloud profiles?

Yes, with **Cloud access for scripts**. The script becomes a device with its own keys, approved with a six-digit code, and works with one workspace while every app is closed:

```sh
mirage cloud enroll mrge_... --url https://...
mirage cloud profiles list
mirage cloud profiles create "Client E" --os windows --tag us
```

**Revoke access** stops it at once and changes the workspace key, so its copy opens nothing new.

To share profiles with colleagues, see [team access](/features/team-access/). Full guide: [cloud sync](/docs/guides/cloud/) and [cloud access for scripts](/docs/automation/cloud/).
