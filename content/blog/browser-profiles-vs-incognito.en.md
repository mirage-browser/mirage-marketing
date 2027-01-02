---
slug: "browser-profiles-vs-incognito"
title: "Browser profiles or incognito mode: what is the difference?"
description: "Incognito mode forgets a session when you close it. A browser profile keeps a separate session for as long as you need. What each one hides, and what neither does."
answer: "Incognito mode opens a temporary session that is deleted when you close the window. A browser profile is a permanent separate session with its own cookies, history and extensions. Both keep logins apart from your main window. Neither changes your IP address or your browser fingerprint, so a site can still tell that the visits come from the same device."
updated: "2026-12-05"
published: "2026-12-05"
tags: ["basics", "profiles"]
author: "Mirage Browser"
---

## What does incognito mode do?

It keeps the session off your device. When the last private window closes, the browser deletes the cookies, the history and the form data of that session. Downloads and bookmarks stay.

It does not hide you from the network. Browser vendors say so themselves: the sites you visit, your employer or school and your internet provider can still see the activity. All private windows opened at the same time usually share one session, so two private windows are not two separate identities.

## What does a browser profile do?

A profile is a separate copy of the browser's data: cookies, history, bookmarks, saved passwords, extensions and settings. It stays until you delete it. You can be signed in to the same site with different accounts in two profiles at once. Sign-ins live in more places than cookies, for example in IndexedDB: [where a browser stores a session](/blog/where-browser-stores-session-cookies-indexeddb/) lists them.

## How do they compare?

| | Incognito mode | Browser profile | Antidetect browser profile |
|---|---|---|---|
| Cookies kept apart from the main window | Yes | Yes | Yes |
| Session survives closing the window | No | Yes | Yes |
| Several separate sessions at once | No, private windows share one | Yes | Yes |
| IP address | Same | Same | Its own proxy per profile |
| Fingerprint | Same | Same | Its own consistent set per profile |
| Sharing with a team | No | No | Roles and shared access |

## When is incognito mode enough?

When you want a session to leave no trace on the device: signing in on a shared computer, checking how a page looks to a signed-out visitor, or opening a link without your account attached.

## When do I need separate profiles?

When the sessions must last. Work and personal accounts, two accounts in the same service, a clean environment for testing. Ordinary profiles of Chrome or Firefox do this well, and they are free.

## When are ordinary profiles not enough?

When the device and the address must differ too, or when several people work with the same sessions:

- an agency keeps the sessions of each client apart and hands a profile from one manager to another;
- a QA team checks a site as a visitor from another country, with a matching time zone and language;
- a seller runs several stores, each with its own admin session and its own address.

This is what an antidetect browser adds: a proxy and a consistent fingerprint for each profile, and team access. See [What is an antidetect browser?](/blog/what-is-an-antidetect-browser/) and the scenario for [agencies](/use-cases/agencies/). It does not change the rules of the sites you use.

## How do I check what a site sees?

Open [/check/](/check/) in a normal window, in a private window and in another profile. The IP address and most fingerprint values will be the same in all three. That is the part neither incognito mode nor an ordinary profile changes.

## Where do these facts come from?

- [Browse in Incognito mode, Google Chrome Help](https://support.google.com/chrome/answer/95464)
- [Private Browsing: use Firefox without saving history, Mozilla Support](https://support.mozilla.org/en-US/kb/private-browsing-use-firefox-without-history)
- [Common myths about private browsing, Mozilla Support](https://support.mozilla.org/en-US/kb/common-myths-about-private-browsing)
- [Profiles: where Firefox stores your user data, Mozilla Support](https://support.mozilla.org/en-US/kb/profiles-where-firefox-stores-user-data)
