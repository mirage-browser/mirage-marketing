---
slug: "rbac-and-audit-logs-for-agency-browsers"
title: "How do agency teams separate client profiles with RBAC and audit logs?"
seoTitle: "RBAC and audit logs for agency browser profiles"
description: "Separate agency client profiles with folders, built-in and custom RBAC roles, single-session holds, audit retention, webhooks, and clear security limits."
answer: "Agency teams isolate clients in folders and assign roles from Owner to Viewer or custom per-section permissions. Single-session holds stop two people from overwriting cookies, while journals and webhooks track events. Hiding proxies or fingerprints from a role is a UI rule, because anyone launching a profile can decrypt it."
published: "2026-12-09"
updated: "2026-12-09"
tags: ["teams", "security"]
author: "Mirage Browser"
---

## Why do agencies isolate clients by folder and role?

When an agency runs accounts for dozens of clients inside one workspace, flat profile lists invite two mistakes: an operator opening the wrong client's ad or store account, and broad permissions giving every contractor access to every brand.

Folder isolation combined with role-based access control (RBAC) limits each person's blast radius:

- **Client folders**: organize profiles by client, region, or retainer so Members and Viewers see only the folders assigned to them.
- **Least-privilege scoping**: an account manager working on Client A never sees Client B's cookies, notes, or launch button.
- **Verified onboarding**: invitations by trusted link or email with safety-number comparison verify each member's device keys before granting workspace access.

## Which built-in and custom RBAC roles are available?

Mirage includes five built-in roles for team workspaces, plus custom roles on plans that support flexible permissions:

| Role | Profiles | Proxies | Automation | Members | Billing |
|---|---|---|---|---|---|
| Owner | Manage | Manage | Manage | Manage | Manage |
| Admin | Manage | Manage | Manage | Manage | View |
| Manager | Manage | Manage | Edit | View | None |
| Member | Edit assigned | View | Edit | View | None |
| Viewer | View assigned | None | None | View | None |

With custom roles, admins set **None**, **View**, **Edit**, or **Manage** independently across eight sections: profiles, proxies, extensions, automation, members, billing, journal, and settings. Roles can also restrict a member to launching a profile only manually—blocking scripts and AI agents—or opening it without saved passwords.

## How do profile holds prevent cookie collisions?

Giving two teammates access to the same client profile creates a classic race condition: if both launch it concurrently, the second session overwrites the first session's cookies and triggers suspicious dual-location logins on the target platform.

Mirage enforces single-session profile holds (leases) across synced and team profiles:

1. The first device that launches a profile acquires the hold; colleagues see **Open on another device**.
2. While the profile is running, other devices cannot launch a competing copy.
3. When the operator closes the browser, Mirage uploads the updated encrypted snapshot before releasing the hold for the next teammate.

If a teammate runs a profile offline while someone else already opened it online, the stale offline run does not overwrite the newer cloud state.

## What is the real security boundary between UI rules and encryption?

Access control in an end-to-end encrypted browser has one hard technical boundary you should never misunderstand:

- **Server boundary**: Mirage servers store only ciphertext and wrapped keys, so Mirage cannot read client profiles, proxies, or cookies.
- **Role boundary inside the app**: any team member who is permitted to open and run a profile can decrypt its state on their machine, because the browser core needs the actual cookies, proxy settings, and fingerprint values to operate.

Hiding proxy credentials, fingerprints, or saved passwords from a Member or Viewer role is therefore a **user-interface rule, not cryptographic isolation**. Treat launch permission for a profile as full read access to that session's live cookies, and grant launch rights accordingly.

## How do audit logs and team webhooks track workspace activity?

To review who accessed which client profile and when workspace permissions changed, agencies pair the in-app activity journal with server-side team webhooks:

- **Activity journal**: tracks profile, member, and workspace actions with retention windows scaled by plan (from 7 days on Free up to 365 days on Agency).
- **Team webhooks**: sent directly by the Mirage server even when every desktop app is closed, signed with `mirage-signature` (HMAC-SHA256) and retried for up to 24 hours. Events cover `profile.created`, `profile.deleted`, `profile.started`, `profile.stopped`, `folder.*`, `member.invited`, `member.joined`, `member.removed`, `member.role_changed`, `lease.acquired`, `lease.released`, `lease.expired`, and `lease.broken`.
- **Zero-knowledge event payloads**: because the Mirage server cannot read encrypted profile or folder names, team webhooks send IDs (`profileId`, `folderId`, `userId`, `deviceId`) that your own automation can resolve locally through the SDK.

Explore the full setup on [team access](/features/team-access/), [webhooks](/features/webhooks/), and [agencies](/use-cases/agencies/).

## Where do these facts come from?

- [Authorization Cheat Sheet, OWASP](https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html)
- [Guide to Computer Security Log Management, NIST SP 800-92](https://csrc.nist.gov/pubs/sp/800/92/final)
- [Access Control, NIST CSRC Glossary](https://csrc.nist.gov/glossary/term/access_control)
