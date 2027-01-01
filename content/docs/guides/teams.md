---
title: Teams
description: Create a team, invite colleagues by link or email, give them roles, share profiles with the team and remove members.
---

A team shares profiles, proxies and extensions between several people. Team data is end-to-end encrypted like your own cloud profiles: the keys live on the members' devices, and the Mirage server cannot read profiles, names or settings.

Teams need an account with cloud sync turned on (see [Cloud sync](/docs/guides/cloud/)) and the Team plan or higher (see [Plans and payment](/docs/guides/plans/)). Everything below happens on the **Team** page.

## Create a team

**New team** asks for a **Name**. The name is encrypted too: only members see it. You become the team's owner. If you are in several teams, pick one with the **Team** switch at the top of the page.

## Invite someone

On the **Invitations** tab, choose **Invite someone** and pick **How**:

- **By link.** **Create link**, then **Copy link** and send it through a channel you trust. Whoever opens the link first joins; your app checks their keys and gives access by itself within a minute.
- **By email.** Enter the **Email** and **Send invitation**. When the person accepts, choose **Compare number** next to the invitation and ask them to read the safety number in their app. Choose **The numbers match** and **Give access** only if it matches exactly. This step makes sure nobody in the middle got the team key.

**Open invitations** lists invitations that are not used yet. **Revoke** cancels one.

An invitation cannot give more rights than you have yourself; the owner is not limited. A link that gives more than your rights shows in the list without **Copy link**. When someone who managed invitations leaves the team, deletes their account, is turned away by the company sign-in or gets fewer rights, Mirage revokes the open links they could see and could not make any more: with one they could come back under another account. Make new links for the people you still expect. E-mail invitations stay.

## Join a team

Open the link you received, or choose **Join by link** on the **Team** page, paste the **Invitation link** and **Check**. Mirage shows who invites you (their name, if they set one) and with which role; **Join** accepts. The team appears once an admin's app gives you access. For an email invitation, Mirage then shows a safety number for each owner or admin who can let you in: read the one under the name of whoever calls you to compare.

If you remove one of your devices before you are let in, your keys change and the invitation has to be accepted once more. The **Team** page then shows **Accept the invitation again**: press **Accept again** for an email invitation, or open the link again. If the invitation no longer works, ask for a new one. The admin sees in **Open invitations** that you need to accept it again.

If you are not signed in or cloud sync is off, Mirage asks you to turn it on and then opens the join window by itself.

## Roles

Each member has a role. The **Roles** tab shows them:

- **Owner**: full rights in every section, billing included.
- **Admin**: manages profiles, proxies, extensions, automation, members and settings; sees billing and the journal.
- **Manager**: manages all profiles, proxies and extensions, edits automation, sees members, the journal and settings.
- **Member**: edits the profiles and folders given to them, edits automation, sees proxies, extensions and members.
- **Viewer**: sees the profiles and folders given to them, extensions and members; no automation.

On plans with roles of your own, **New role** sets the rights per section (profiles, proxies, extensions, automation, members, billing, journal, settings): **None**, **View**, **Edit** or **Manage**. The **Base role** decides which system role the member counts as, for example who may change the team's members. A role that someone still has, or that an open invitation gives, cannot be deleted or get another base role: give them another role or revoke the invitation first. A role with **Members** set to **Manage** and **Profiles** below **Manage** can open folders its holder does not see to someone else, by giving that person a role or a group that has them: Mirage warns about it when you set up such a role.

To change a member's role, pick it next to their name on the members tab.

## Share profiles with the team

On the **Profiles** page, select the profiles, then **More › Share with team** and the team. The team's members see them according to their roles. A profile that was in the cloud before cannot move to another team: save a copy and share the copy.

Depending on their role, a member may see a team profile without its saved passwords, or be allowed to launch it only by hand, not from scripts and agents. Mirage says so when such a limit applies. If the limit comes while a script or an agent is driving the profile on that member's computer, it is disconnected and the browser stays open.

A cloud profile is open on one device at a time, for team profiles too: if a colleague has it open, Mirage asks to close it there first.

To see what you may do with a profile and why, select it and choose **More › Why do I have this access?**. Mirage asks the team and shows your access (view, launch, edit or full control), when it checked, and where it comes from: your role managing every profile, or access given to you, your role or your group on the profile or on a folder above it. If several of these apply, taking one away leaves the others. Launch access does not promise a free window: the profile may be open on another device. If Mirage could not check, that does not mean you lost access; choose **Check again**. A profile kept only on your device is not shared with any team, so team access does not apply to it.

## Team rules and protection

The owner or an admin with the Settings right sets the team's rules on the **Policies** tab. They bind members who cannot change them; the owner and admins are not bound. Mirage keeps the last rules it received on each device, so they hold without the network, and checks them every time, from the app, the Local API, scripts and the assistant alike:

- **Block export**: no profile archive, cookie or password export, no recording saved with its cookies and tokens, no saved copy, and a team profile cannot leave the team. Scripts work in such a profile but do not get its cookies.
- **Hide proxies**: members do not see the address, login and password of the team's proxies; profiles still run through them.
- **Lock extensions**: no installing, removing or updating extensions in the team's profiles.
- **Block developer tools**: developer tools stay closed in the team's profiles; a core that cannot keep them closed does not start.
- **Block real camera and microphone**: the team's profiles never get this computer's camera and microphone.
- **Profiles running at once per member**: the next launch over the limit is refused.
- **Block site permissions**: marking a site as your own does not lift what the site rules forbid in the automation of the team's profiles.
- **Stop manual runs at robots.txt**: a scenario a person starts does not run on pages the site's robots.txt closes, as a scheduled one does not.
- **Minutes an agent's step waits for a person**: after this time, from 1 to 60 minutes, the step is declined. This one applies to everyone in the team, the owner too.
- **Session recording**: each member decides, or the team's profiles are always or never recorded.

An action a rule closes says **Team rule** in the menu and the command palette before you choose it. Choosing it explains which rule closed it and who can change it, instead of starting the action. Until a device has received the team's rules at least once, export of the team's profiles stays closed, and the menu says it waits for them: connect to the internet. A rule does not take back copies made before it: what was already exported stays where it is.

On the **Security** tab the owner can **Require a second factor from every member** (TOTP or a passkey) and list the **Addresses members may connect from**. A member without a second factor keeps access for a week, then loses access to the team until they add one; a member outside the list cannot open the team from there. Both limit the team only: signing in and your own profiles keep working. Only the owner changes these settings, right after signing in again.

### Company sign-in

No plan from Free to Agency includes company sign-in: [write to us](/support/) and we turn it on for your team. People then sign in with their work account at the company's identity provider (OpenID Connect: Okta, Microsoft Entra ID, Google Workspace, Keycloak and others). On the **Security** tab, under **Company sign-in**, the owner or an admin with the Settings right enters the provider's address, client ID and secret and the role new people get, then sends people the link shown there (**Copy link**). The owner can also turn on **Only company sign-in**: members then reach the team only after signing in through the company, while the owner keeps their own way in.

A person opens the link, or chooses **Sign in through your company** on the sign-in screen and pastes it, and signs in at the company's page in the browser. Their first sign-in asks to join the team: once cloud sync is on, the Team screen shows a safety number to read out to an admin, who compares it under **Invitations** and lets the person in, as with an e-mail invitation. The team sees the address the company's provider gave, marked **Company**: the company chose it, Mirage did not confirm it.

If you **Revoke** such a request, that person stays out: signing in through the company again does not ask anew. They are listed under **Invitations**, in **Refused company sign-ins**, with the name and address the provider gave. **Lift refusal** lets their next company sign-in ask to join again; the team log records it.

Someone who already has a Mirage account can keep it: signed in their own way, they paste the link in **Settings › Account › Ways to sign in** under **Link a company sign-in** and confirm in the browser. From then on the company sign-in opens that account. A session opened that way cannot manage the account itself: add or remove ways to sign in, turn on two-step verification, sign out other devices, export or delete the account, or pay. Sign in your own way for that. A company sign-in that already opens another Mirage account cannot be linked. Unlinking ends the sessions opened through the company and closes its team for the account until you link it again.

Every hour Mirage asks the company's provider whether it still knows each person who came in through it. When the company turns someone off, or the provider has not confirmed them for a day, that person loses access to the team at once, even in an app that is already open, and the member list marks them "Company sign-in ended". They get back in by signing in through the company again; the team log records both. If the provider is down, the owner still signs in their own way and can turn the rule or the connection off.

## Check a member's access

If you manage members, or administer a group, choose the shield button next to a member in the team’s member list. Mirage lists the team's profiles on this device and chooses all that one check can take (300 on Team, 1,000 on Agency; Free and Pro have no member check). **Check** shows, for each profile, what the member can do now and what stays if only their personal access on that profile is taken away. Under **Change** you can pick another forecast: without their personal access to the folders above, without what their role or their group gives, or after a move to another group. A check changes nothing. To change access, use the key button on a row: it opens **Team access…**, and when you close it Mirage checks again and says whether the result **Matches the forecast**.

To deal with many profiles at once, mark the rows with personal access. **Take away…** removes only that personal access; what the role, the group or a folder gives stays. **Hand over…** gives the same access to another member, for all the marked profiles or for none, and the first member keeps theirs until you take it away. One step covers up to 500 profiles, and the rest stay marked. Mirage then says what became of every profile it could not change and checks again. It cannot take back copies made earlier.

## Remove a member

Choose **Remove** next to the member. They lose access at once, and the team key changes, so they cannot read anything new. Whatever they already exported stays on their devices, and the team's profiles go to the trash there. Links they made to give a team profile to another account stop working too.

If you manage profiles, **Hand their access to** gives another member every profile and folder the person had access of their own to. After **Remove** Mirage shows what each step did: how many access entries were handed on (or that there was nothing to hand), and whether the person is still in this team, read afresh from the team's signed member list with the time of the check. If an answer was lost on the way, Mirage says it does not know and sends nothing again: **Check again** only reads. A suspended member is still a member. The report is about this team only; it cannot vouch for copies made earlier, the person's own devices or their sign-ins to other services. If you may read the team's activity log, **Open the activity log** leads there.

## Leave or delete a team

A member leaves with **Leave team** at the bottom of the team page. The owner sees **Delete team** there instead: the team goes away for every member at once. Members' copies of its profiles move to the trash on their computers.

If the team blocks export, a profile taken off a member stays closed in their trash: it cannot be restored, opened or exported. This happens when the member leaves or is removed, loses access to the profile, or the profile is deleted from the team. Once the team gives the access back, the profile works again; otherwise the trash deletes it at the usual time. The owner and admins are not bound by this, and in a team without this rule a member can restore the profile from the trash as their own.

For 7 days the owner can bring the team back: **Deleted teams** on the same page lists it with **Restore**. Members, profiles and their cloud data return as they were, and profiles still in a member's trash come back from it. The owner and the team's admins also get an e-mail with the date until which the team can be restored. After 7 days the team's cloud data is deleted for good.

## Events for your own systems

The Mirage server can send the team's events (profiles added and deleted, members, who holds a profile) to your address. See [Webhooks](/docs/automation/webhooks/).
