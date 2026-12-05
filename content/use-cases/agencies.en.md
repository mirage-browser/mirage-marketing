---
slug: "agencies"
title: "A browser profile manager for agencies and client teams"
description: "How an agency keeps each client in a separate browser profile, shares access with the team without sharing passwords, and sees who did what."
answer: "An agency can keep every client in its own Mirage profile, with separate cookies, proxy and fingerprint, and share profiles with teammates through roles and folders instead of passwords. Cloud profiles are end-to-end encrypted, so Mirage cannot read client sessions. An activity journal shows who opened what. The free plan covers 10 profiles and 2 seats."
updated: "2026-12-05"
---

## What problem does an agency solve with separate profiles?

A manager who signs in to ten client accounts in one browser mixes their cookies, and a mistake in one tab lands in the wrong account. With a profile per client, each client has its own sessions, bookmarks, extensions and proxy, and the profile list shows who is who through folders, tags and statuses.

## How does a team share a client without sharing passwords?

Profiles live in a team workspace. A teammate opens a shared profile and is already signed in, because the session travels with the profile. Saved passwords are filled in by the browser and are not shown. When someone leaves the team, you remove their seat and the workspace key is replaced, so they cannot read anything written after that.

## Who can see what?

| Tool | What it gives you |
|---|---|
| Roles | Decide who can create, edit, launch and share profiles. Flexible roles start on the Team plan |
| Folders and tags | Group profiles by client or project and give access by folder |
| Activity journal | Shows who opened, changed or shared a profile, kept from 7 days on Free to a year on Agency |
| Blackbox recorder | An encrypted record of pages, clicks and network errors in a session, if you turn it on |

## Can Mirage read our clients' sessions?

No. Profiles are encrypted on your device before they are uploaded, and the servers store ciphertext without the keys. This also means that if every device and recovery key is lost, we cannot restore the data. Details are on the [security page](/security/).

## How do we repeat one task across many clients?

The synchronizer repeats the actions of one window in the others. Scenarios without code run a recorded task on a list of profiles, on a schedule if needed. For anything more specific there is a Local API with an SDK and a command line. See [automation](/docs/automation/).

## What does it cost for a team?

Free includes 2 seats and 10 profiles. Pro and Team include 3 seats, Agency includes 10. An extra seat is $6 a month on Team and $4 on Agency. Prices are preliminary until the public beta. See [pricing](/pricing/) and how this compares with other products on the [comparison page](/compare/).

## What should an agency check first?

Your clients' platforms have their own rules about who may access an account and how. Mirage separates and protects sessions. It does not change what those rules allow. Mirage is in closed alpha, so plan a pilot with a few profiles before you move the whole team.
