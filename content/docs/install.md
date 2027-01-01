---
title: Install Mirage Browser
description: System requirements, installation on macOS and Linux, and what to do when the system warns about the app.
---

## Requirements

- macOS on Apple silicon or Intel.
- Linux x64 with a desktop environment.
- Windows 10 or 11, 64-bit, once its installer is out.
- About 1 GB of free disk space for the app and the browser core, plus space for your profiles.
- An internet connection on first launch: the app downloads the Firefox core once. The Chrome core, once it is offered for your computer, downloads with the first Chrome profile.

You do not need an account to use the app. Profiles stay on your computer until you turn on cloud sync.

## Windows

The public beta starts on macOS and Linux. The Windows installer follows right after it. Once it is out:

1. Download the installer (`.exe`) from the [download page](/download/).
2. Run it and choose the install folder if you want a different one.

### "Windows protected your PC"

Early builds are not yet signed with a code signing certificate, so Microsoft Defender SmartScreen may block the first launch. To continue, select **More info**, then **Run anyway**.

If your antivirus quarantines the app or the browser core, see [Antivirus removed or blocked a file](/docs/help/antivirus/).

## macOS

1. Download the disk image (`.dmg`) for your Mac from the [download page](/download/).
2. Open it and drag **Mirage Browser** to **Applications**.

### macOS does not open the app

Mirage Browser is signed with Developer ID and notarized by Apple, so it opens like any other app. If macOS says it cannot check the app, or that the app is damaged, the download is damaged or is not the file we released. Do not open it and do not turn the check off: delete the file, download it again from the [download page](/download/) and compare its SHA-256 checksum with the one listed there. If the warning comes back, write to support.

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

**Other distributions:** the AppImage needs no installation. To update it, download the new AppImage from the site. The system does not open invitation links in it: copy the link and choose **Join by link** on the **Team** page.

```sh
chmod +x "Mirage Browser-"*.AppImage
./"Mirage Browser-"*.AppImage
```

A `.tar.gz` archive is also available. It does not update itself; download a new archive for each version.

**Video in Firefox profiles.** It needs the system's FFmpeg library, `libavcodec`. The packages above bring it along. With the AppImage or the archive, install it yourself (`libavcodec60` on Ubuntu 24.04, `libavcodec-free` on Fedora): without it many videos do not play, and sites see a browser without H.264.

## Uninstall

- **Windows:** Settings → Apps → Mirage Browser → Uninstall.
- **macOS:** move Mirage Browser from Applications to the Trash.
- **Linux:** `sudo apt remove mirage-browser` or `sudo dnf remove mirage-browser`, or delete the AppImage.

Uninstalling keeps your profiles in the app's data folder so a reinstall finds them. Delete that folder to remove them too; profiles synced to the cloud stay in your account until you delete them there.
