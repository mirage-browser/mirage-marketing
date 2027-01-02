---
title: Cloud sync
description: Sign in, turn on end-to-end encrypted cloud sync, approve and remove devices, see your sign-ins, download your data or delete the account.
---

Without an account, Mirage keeps everything on this computer. With an account and cloud sync, you can open the same profiles on several computers. Their cookies, storage, fingerprint and settings go with them.

Everything is encrypted on your devices before it leaves them. The Mirage server stores only encrypted data and cannot read your profiles, cookies or proxies.

## Sign in

Open **Settings › Account** and choose **Continue with Google**, **Continue with Telegram**, or enter an email address and **Send a link**. Sign-in finishes in your browser, and Mirage waits for it. If you read the letter on another device, such as a phone, type the 6-digit code from it into Mirage instead of opening the link. A device stays signed in for a while; the account page shows until when.

Profiles on this computer stay where they are when you sign out.

## Turn on cloud sync

In **Settings › Account**, **Turn on cloud sync** creates the keys for your cloud data on this device and shows your **recovery key**: 24 words.

- Only the recovery key can bring cloud profiles back if you lose all your devices. Mirage does not keep it and cannot reset it.
- Write the words down or **Save to file**, and keep them somewhere safe and private.
- Mirage asks you to type a few of the words to make sure the key is saved.

## Add another computer

Sign in with the same account on the new computer. Its account page says the device is not approved yet. There are two ways to approve it:

- **Approve from another device.** The new computer shows a number. On a computer where cloud sync is on, open **Settings › Account**: the request appears under **Devices waiting for approval**. Choose **It's me, approve** and type the number from the new computer. Approve only a device you are setting up yourself right now. **Not me** refuses the request.
- **Enter recovery key.** Type or paste the 24 words. For safety, this works within 15 minutes after signing in.

## Cloud and local profiles

New profiles are local: they live only on this computer. To move profiles to the cloud, select them on the **Profiles** page and choose **More › Make cloud**. **Make local** takes them back to this computer only. Cloud profiles carry a cloud badge. Your plan sets how many cloud profiles you can have; the rest stay local, and Mirage tells you which.

A cloud profile lies in the same folder on all your computers. A new name, color or place of the folder reaches them too, and the latest change wins. Folder names are encrypted like the profiles. A folder with local profiles only stays on its computer. Sync deletes no folders: when you delete one here, its cloud profiles move one level up on your other computers, and the empty folder stays there. The order of folders is each computer's own. Update Mirage on all your computers: an older version doesn't show these folders.

A cloud profile can be open on one device at a time. If it is open elsewhere, the profile shows **Open on another device**, and a launch here asks you to close it there first. When you close a cloud profile, its browser data is saved to the cloud before another device can open it.

To know when such a profile is free, press the bell next to its lock, **Tell me when it is free**. Mirage waits on this computer only while it runs and you stay signed in; nothing is stored. When the other device closes the profile and its changes are saved, **Notifications** says the profile is free. **Go to profile** checks again and opens the profile's card without launching it; if someone opened it meanwhile, choose **Wait again**. If the other device stopped without a clean close, the notification warns that its last changes may be missing. **Stop waiting** cancels a wait. You can wait for up to 100 profiles at once in each team or in your own profiles, on any plan. A wait does not reserve the profile: whoever launches it first gets it.

## Sync state

The account page shows when profiles last synced and whether changes are waiting for the network. **Sync now** starts a round at once. Without a connection, changes wait and go out later.

If a cloud profile was opened on another device while this computer was offline, the run here is not saved to the cloud. The account page says so, and the next launch brings the other device's data.

A profile last opened with a newer browser core asks you to update the core first, so its data is never opened by an older browser.

## Where you're signed in

**Where you're signed in** on the account page lists every sign-in to your account: this app, the app on other computers and browsers, with the time it was last active and its network. **End session** signs that place out. End any session you don't recognise, then change the password of the email or the Google or Telegram account you sign in with.

**Sign out** signs out only this computer. Profiles on this computer stay.

## Remove a device

**Devices** lists the computers that hold the keys to your cloud data. **Remove** a computer you lost or no longer use and confirm with **Remove device**: it signs out of the cloud and its keys stop working. Your other devices and the recovery key get new keys, so the removed computer cannot read anything new. Whatever it already downloaded stays on it.

## Download your data

Under **Your data**, **Download my data** saves what the Mirage server holds about your account: devices, sign-ins, plan, invoices and the activity journal. Profile contents are end-to-end encrypted and are not in this file. To take profiles with you, export them from the **Profiles** page (see [Profiles](/docs/guides/profiles/)).

## Delete your account

Under **Your data**, choose **Delete account**, type the word the dialog asks for and choose **Schedule deletion**. The account is deleted 7 days later, and you get an email with the date. Until then, **Keep my account** cancels the deletion.

- Cloud copies of profiles, the plan and team memberships are deleted with the account. Profiles on this computer stay.
- What is left of the Mirage balance is cancelled with its history. To get a top-up back, ask for the refund first (see the [Refund Policy](/legal/refunds/)).
- A running card subscription stops renewing. Payment records are kept as long as the law requires.
- If you own a team with other members, hand it over or remove the members first.
- For safety, deletion works within 15 minutes after signing in. If the app asks, sign out, sign in again and ask once more.
