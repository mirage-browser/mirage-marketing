---
title: Where your data is stored
description: The Mirage Browser data folder on each system, what to back up, and why a copy cannot be opened on another computer.
---

Without cloud sync, everything stays on your computer in the app's data folder:

| System | Data folder |
|---|---|
| Windows | `%APPDATA%\Mirage Browser` |
| macOS | `~/Library/Application Support/Mirage Browser` |
| Linux | `~/.config/Mirage Browser` |

Inside it, `runtime` holds the app's database, the browser profiles (`runtime/profiles`) and the downloaded browser core (`runtime/cores`). Uninstalling the app keeps this folder; delete it yourself to remove your local data.

## The device key

Saved passwords and proxy credentials in the database are encrypted with a device key. The key is stored in your system keychain (Keychain on macOS, your Windows account, GNOME Keyring or KWallet on Linux), not in the data folder.

This means:

- A copy of the data folder opens on the same computer and user account.
- **A copy does not open on another computer or under another user.** The encrypted secrets cannot be read there.
- If you reinstall the operating system or reset the keychain, the old key is gone with it.

To move profiles to another computer, export them to an encrypted file (see [Profiles](/docs/guides/profiles/)) or use cloud sync (see [Cloud sync](/docs/guides/cloud/)).

## Backups

1. Quit Mirage Browser so that open profiles write their data to disk.
2. Copy the whole data folder to a backup disk.

To restore, quit the app and put the folder back in the same place on the same computer and user account.

## What leaves your computer

Update checks and crash reports without personal data (you can turn crash reports off), plus what you turn on yourself: cloud sync of encrypted profiles and anonymous product statistics. See [Privacy and data](/docs/privacy/) for the details.
