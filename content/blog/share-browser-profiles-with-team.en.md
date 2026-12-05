---
slug: "share-browser-profiles-with-team"
title: "How do I share browser profiles with a team safely?"
description: "Sending passwords and cookie files in chat is how agency accounts leak. How to share signed-in browser profiles with roles, verified invitations, one session at a time and a clean exit when someone leaves."
answer: "Share the profile, not the password: a team member opens a signed-in profile without ever seeing the login. Give each person a role and only the profiles they need, verify invitations out of band, let one device hold a profile at a time, and change the team key when someone leaves. Then change passwords of accounts that matter."
updated: "2026-12-05"
published: "2026-12-05"
tags: ["teams", "security", "how-to"]
author: "Mirage Browser"
---

## What goes wrong when teams share accounts?

Passwords travel through chats and spreadsheets, cookie files sit in shared folders, and two people sign in to the same account from different countries in the same hour. The first leaks credentials, the second looks like an account takeover to the site. When someone leaves, nobody knows what they still have.

## What should a shared profile give a colleague?

The working session, nothing more. A colleague opens the profile and is already signed in, with the same device, proxy and cookies as yesterday. They never see the password, and a role can also stop them from seeing saved passwords or letting scripts drive the profile.

| Role | Typical person | Profiles |
|---|---|---|
| Manager | Team lead | All, can manage |
| Member | Account manager | Only the ones given, can edit |
| Viewer | Client or auditor | Only the ones given, read only |

## How do I invite someone safely?

1. Create the invitation with a role.
2. Send the link through a channel you trust, not the one you would use for everything else.
3. For an e-mail invitation, ask the person to read the safety number shown in their app, and compare it with yours before granting access.

The number check is the same idea messengers with end-to-end encryption use: it confirms you are adding the person you think, not someone who intercepted the invitation.

## Why only one session at a time?

Two copies of one profile open at once write over each other's cookies and show the site one account active in two places. A hold solves it: the first device to open the profile holds it, others see that it is busy, and the data is saved before the next device can open it.

## What happens when someone leaves?

Remove them from the team. In Mirage that takes their access at once and rotates the team key, so nothing saved afterwards can be read with their copy. What they already had on their device cannot be taken back by any software, so change passwords of the accounts they worked with. That step is on you, and it is the one most often skipped.

## Can the provider read the team's profiles?

Not if the team data is end-to-end encrypted with keys on members' devices. Be clear about the limit: a member who can open a profile can also decrypt it, because the browser needs the cookies. Hiding proxies or fingerprints from a role is an interface rule, not encryption.

Setup: [team access](/features/team-access/), [cloud sync](/features/cloud-sync/) and [one browser for many client accounts](/use-cases/agencies/).

## Where do these facts come from?

- [What is a safety number?, Signal Support](https://support.signal.org/hc/en-us/articles/360007060632)
- [End-to-end encryption, Wikipedia](https://en.wikipedia.org/wiki/End-to-end_encryption)
