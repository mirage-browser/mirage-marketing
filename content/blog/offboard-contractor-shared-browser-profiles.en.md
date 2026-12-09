---
slug: "offboard-contractor-shared-browser-profiles"
title: "How do I offboard a contractor from shared browser profiles safely?"
seoTitle: "Offboard a contractor from shared browser profiles"
description: "Safely remove a contractor from shared profiles: instant key rotation, why local copies stay, rotating passwords, OAuth tokens, proxies, and audit logs."
answer: "Remove the contractor from the workspace to revoke access immediately and rotate the team key so future snapshots stay unreadable. Because no software can erase data already decrypted on a departing device, rotate critical account passwords, revoke OAuth and session tokens, change exposed proxy credentials, and check audit logs."
published: "2026-12-09"
updated: "2026-12-09"
tags: ["teams", "security", "how-to"]
author: "Mirage Browser"
---

## What happens cryptographically when you remove a member?

Offboarding starts inside the workspace, not in a chat message. When an Owner or Admin clicks **Remove** next to a contractor on the **Team** page in Mirage:

1. Their workspace membership and server access end immediately.
2. Mirage rotates the team workspace key and re-wraps it only for the remaining members.
3. Any profile edits, new cookies, or snapshots uploaded after removal are encrypted with the new key, so the departing contractor's device keys cannot decrypt anything saved afterward.

You should also revoke any unused pending invitations on the **Invitations** tab so no old link remains valid.

## Why can no software delete already decrypted data on a departing device?

End-to-end key rotation protects the future, not the past. While the contractor held access to a shared profile, their browser needed the decrypted cookies, local storage, and proxy configuration in order to load sites.

No software—whether a browser manager, password vault, or cloud drive—can reach onto an unmanaged personal computer and erase files or session cookies that were already decrypted there. Even if the app removes local workspace state on sign-out, a departing contractor could have copied cookies, exported tokens, or kept a snapshot beforehand.

That is why workspace removal is Step 1 of offboarding, never the final step.

## Which credentials and tokens must you rotate immediately?

For every client account or platform connected to profiles the contractor could launch, complete this credential rotation checklist:

| Asset | Action to take | Why it matters |
|---|---|---|
| Account passwords | Change passwords on critical accounts | Prevents fresh logins if passwords were viewed or saved |
| Active web sessions | Trigger "Sign out of all devices" on target platforms | Invalidates session cookies that may have been copied locally |
| OAuth and API tokens | Revoke third-party app grants and personal access tokens | Stops background access that outlives password changes |
| Proxy credentials | Rotate proxy usernames, passwords, or allowlisted IPs | Prevents reuse of residential or dedicated endpoints |
| Script cloud keys | Revoke any `mirage cloud enroll` device keys if used | Cuts off headless or CLI access tied to the contractor |

Notice that changing an account password alone often leaves existing OAuth tokens and persistent session cookies active until you explicitly revoke sessions on the target site.

## How do audit logs and team webhooks help verify the exit?

Before and after removing the contractor, use your workspace trail to narrow down which accounts actually need emergency rotation:

1. **Check the activity journal** to see which profiles and folders the contractor opened during their engagement and right before offboarding.
2. **Verify team webhook deliveries** for `member.removed` (confirming the removal event), `lease.acquired` / `lease.released` (confirming no active hold remained), and recent `profile.started` events.
3. **Confirm no unexpected device approvals** or new members appeared in the workspace prior to removal.

Focusing first on the profiles the contractor actually launched prevents missing high-value sessions while avoiding unnecessary resets on untouched folders.

## How can you reduce contractor exposure before the next project?

Good offboarding starts with tight onboarding before a contractor touches a single profile:

- Assign **Member** or **Viewer** roles scoped strictly to the specific client folders they need.
- Enable role restrictions that hide saved passwords and block automated/MCP launches where only manual browser work is required.
- Separate sensitive billing, root admin, and agency-owner profiles into a dedicated folder—or keep them as local-only profiles outside shared team workspaces.

Read more in [team access](/features/team-access/) and [how to share browser profiles with a team](/blog/share-browser-profiles-with-team/).

## Where do these facts come from?

- [Session Management Cheat Sheet, OWASP](https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html)
- [Digital Identity Guidelines: Authentication and Lifecycle Management (NIST SP 800-63B), NIST](https://pages.nist.gov/800-63-3/sp800-63b.html)
- [Least privilege, NIST CSRC Glossary](https://csrc.nist.gov/glossary/term/least_privilege)
