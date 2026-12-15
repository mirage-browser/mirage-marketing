---
slug: "team-access"
title: "How do I share browser profiles with a team without sharing passwords?"
seoTitle: "Share browser profiles with a team, not passwords"
description: "Mirage teams share profiles end to end encrypted: invite by link or e-mail, check a safety number, give roles per section and limit what each member can do with a profile."
answer: "Create a team in Mirage and invite people by link or e-mail. Each member gets a role, such as manager, member or viewer, and access to the folders and profiles they need. Team data is end-to-end encrypted with keys on members' devices. Removing someone changes the team key at once, so they cannot read anything new."
updated: "2026-12-05"
order: 15
demo: "team"
---

## What do I need for a team?

Cloud sync turned on and the Team plan or higher; see [pricing](/pricing/). Eligible Free users can start the Team trial in the app after verifying their email.

## How do I invite someone?

1. Open **Team** and press **New team**. Its name is encrypted: only members see it.
2. Choose **Invite someone**, then **By link** or **By email**, and a role.
3. Send the link through a channel you trust. Whoever opens it first joins, and your app checks their keys automatically.
4. For an e-mail invitation, ask the person to read the safety number in their app and press **Give access** only if it matches exactly.

## Which roles are there?

| Role | Profiles | Proxies | Automation | Members | Billing |
|---|---|---|---|---|---|
| Owner | Manage | Manage | Manage | Manage | Manage |
| Admin | Manage | Manage | Manage | Manage | View |
| Manager | Manage | Manage | Edit | View | None |
| Member | Edit, where given access | View | Edit | View | None |
| Viewer | View, where given access | None | None | View | None |

On plans with roles of your own, a custom role sets View, Edit, Manage or None per section: profiles, proxies, extensions, automation, members, billing, journal and settings.

## How do I limit someone to some profiles?

Members and viewers work only with the profiles and folders given to them; owners, admins and managers see all of them. On top of that, a role can limit what a member does with a team profile:

- open it without its saved passwords;
- launch it only by hand, so scripts and AI agents cannot drive it.

Mirage tells the member when such a limit applies. To give the team a profile, select it on the Profiles page and choose **More › Share with team**.

## What does encryption mean for a team?

The server stores team data it cannot read. A member who can open a profile can also decrypt it, because the browser needs the cookies. Hiding proxies or fingerprints from a role is a rule of the interface, not encryption. We say this plainly on the [security page](/security/).

## What happens when someone leaves?

**Remove** takes their access at once and rotates the team key, so anything saved after that is closed to them. Data they already had on their device is not taken back by any software, so change passwords of accounts that matter.

## Can two members open one profile at the same time?

No. A profile is held by one device at a time and released when it closes, so sessions do not overwrite each other. Team webhooks report holds, joins and role changes; see [webhooks](/features/webhooks/).

Scenario for agencies: [one browser for many client accounts](/use-cases/agencies/). Full guide: [teams](/docs/guides/teams/).
