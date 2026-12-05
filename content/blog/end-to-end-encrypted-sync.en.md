---
slug: "end-to-end-encrypted-sync"
title: "What does end-to-end encrypted sync mean for browser profiles?"
description: "Cloud sync of browser profiles moves cookies that open accounts. What end-to-end encryption protects, what the server still sees, why new devices need approval and what a recovery key is for."
answer: "End-to-end encrypted sync means profiles are encrypted on your devices before upload, with keys the server never receives. The server stores data it cannot read. It still sees that an account and devices exist, data sizes and times. A new device gets the keys only when an existing device approves it or you enter the recovery key."
updated: "2026-12-05"
published: "2026-12-05"
tags: ["security", "sync", "basics"]
author: "Mirage Browser"
---

## Why does it matter for browser profiles?

A synced profile carries cookies and storage, and a session cookie works like a password. With ordinary cloud sync the provider can decrypt that data: its staff, an attacker inside its network or anyone with legal access to its servers could sign in to your accounts. End-to-end encryption removes that option, because the provider never holds the keys.

## What is encrypted and what is not?

| Data | Visible to the server |
|---|---|
| Cookies, storage, history | No |
| Profile names, notes, proxies, fingerprints | No |
| That an account and its devices exist | Yes |
| Sizes and times of uploads | Yes |

Metadata is the honest limit of any end-to-end system: the server has to know where to deliver data and when.

## How does a new device get the keys?

The keys are created on the first device and never leave your devices in readable form. A second device therefore has to be let in by someone who already has them:

1. Sign in on the new computer. It is not trusted yet.
2. On a computer that already syncs, find the waiting request and confirm it with the number the new computer shows.
3. Or type your recovery key on the new computer.

Comparing a number on two screens is the same idea as verifying a safety number in an encrypted messenger: it proves that the device you approve is the one in front of you, not one an attacker added to your account.

## What is a recovery key for?

For the day every device is lost. It is the only other way to the keys, so the provider cannot reset it. In Mirage it is 24 words shown once when you turn sync on. Write it down or save it to a file kept offline. If it is lost together with all devices, cloud profiles cannot be opened by anyone, including Mirage.

## Does end-to-end encryption make sync risk-free?

No. It protects data on the server and on the way. It does not protect a device that is already compromised, a recovery key left in a shared folder, or a team member who could open a profile before leaving. On a team, removing someone should rotate the key so they cannot read anything saved afterwards, and passwords of important accounts should change too.

## How do I turn it on in Mirage?

Open **Settings › Account**, sign in, press **Turn on cloud sync**, save the 24 words, then select profiles and choose **More › Make cloud**. Details: [cloud sync](/features/cloud-sync/) and [team access](/features/team-access/).

## Where do these facts come from?

- [End-to-end encryption, Wikipedia](https://en.wikipedia.org/wiki/End-to-end_encryption)
- [What is a safety number?, Signal Support](https://support.signal.org/hc/en-us/articles/360007060632)
