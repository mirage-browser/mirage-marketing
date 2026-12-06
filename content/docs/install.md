---
title: Install Mirage Browser
description: System requirements, installation on Windows, macOS and Linux, and the security warnings of early builds.
---

## Requirements

- Windows 10 or 11, 64-bit.
- macOS on Apple silicon or Intel.
- Linux x64 with a desktop environment.
- About 1 GB of free disk space for the app and the browser core, plus space for your profiles.
- An internet connection on first launch: the app downloads the Firefox core once. The Chrome core, once it is offered for your computer, downloads with the first Chrome profile.

You do not need an account to use the app. Profiles stay on your computer until you turn on cloud sync.

## Windows

1. Download the installer (`.exe`) from the [download page](/download/).
2. Run it and choose the install folder if you want a different one.

### "Windows protected your PC"

Early builds are not yet signed with a code signing certificate, so Microsoft Defender SmartScreen may block the first launch. To continue, select **More info**, then **Run anyway**.

If your antivirus quarantines the app or the browser core, see [Antivirus removed or blocked a file](/docs/help/antivirus/).

## macOS

1. Download the disk image (`.dmg`) for your Mac from the [download page](/download/).
2. Open it and drag **Mirage Browser** to **Applications**.

### "Mirage Browser cannot be opened"

Until builds are notarized by Apple, macOS blocks the first launch.

1. Try to open Mirage Browser once and close the warning.
2. Open **System Settings → Privacy & Security**, scroll to the message about Mirage Browser and select **Open Anyway**.
3. Confirm with your password. You only need to do this once per version.

If macOS says the app "is damaged", the download is quarantined. Run this in Terminal and open the app again:

```sh
xattr -dr com.apple.quarantine "/Applications/Mirage Browser.app"
```

## Linux

Use the package for your distribution: it keeps the browser sandbox on, including on Ubuntu 24.04 and later.

**Ubuntu 22.04+, Debian 12+:**

```sh
sudo apt install ./mirage-browser_*_amd64.deb
```

**Fedora 40+, RHEL 9+:**

```sh
sudo dnf install ./mirage-browser-*.x86_64.rpm
```

**Other distributions:** the AppImage needs no installation. To update it, download the new AppImage from the site.

```sh
chmod +x "Mirage Browser-"*.AppImage
./"Mirage Browser-"*.AppImage
```

A `.tar.gz` archive is also available. It does not update itself; download a new archive for each version.

## Uninstall

- **Windows:** Settings → Apps → Mirage Browser → Uninstall.
- **macOS:** move Mirage Browser from Applications to the Trash.
- **Linux:** `sudo apt remove mirage-browser` or `sudo dnf remove mirage-browser`, or delete the AppImage.

Uninstalling keeps your profiles in the app's data folder so a reinstall finds them. Delete that folder to remove them too; profiles synced to the cloud stay in your account until you delete them there.
