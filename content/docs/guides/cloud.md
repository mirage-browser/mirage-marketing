---
title: Cloud sync
description: Sign in, turn on end-to-end encrypted cloud sync, approve new devices and keep profiles on several computers.
---

Without an account, Mirage keeps everything on this computer. With an account and cloud sync, you can open the same profiles on several computers. Their cookies, storage, fingerprint and settings go with them.

Everything is encrypted on your devices before it leaves them. The Mirage server stores only encrypted data and cannot read your profiles, cookies or proxies.

## Sign in

Open **Settings › Account** and choose **Continue with Google**, **Continue with Telegram**, or enter an e-mail address and **Send a link**. Sign-in finishes in your browser, and Mirage waits for it. A device stays signed in for a while; the account page shows until when.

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

A cloud profile can be open on one device at a time. If it is open elsewhere, the profile shows **Open on another device**, and a launch here asks you to close it there first. When you close a cloud profile, its browser data is saved to the cloud before another device can open it.

## Sync state

The account page shows when profiles last synced and whether changes are waiting for the network. **Sync now** starts a round at once. Without a connection, changes wait and go out later.

If a cloud profile was opened on another device while this computer was offline, the run here is not saved to the cloud. The account page says so, and the next launch brings the other device's data.

A profile last opened with a newer browser core asks you to update the core first, so its data is never opened by an older browser.
