---
title: Updates and channels
description: How Mirage Browser updates itself, the stable and beta channels, and going back to stable.
---

Mirage Browser checks for updates 30 seconds after start and then every 4 hours. A new version downloads in the background. When it is ready, a notification appears; the update is installed when you restart the app or quit it.

Before installing, the app checks the downloaded file against the SHA-512 hash published in the update feed.

## Channels

| Channel | What you get |
|---|---|
| Stable | Tested releases. The default. |
| Beta | Preview versions a few days to weeks ahead of stable. They may contain bugs. |

Choose the channel in the app settings. Builds with `-beta` in the version start on the beta channel.

## Going back to stable

If a beta version breaks something you need, switch the channel back to **Stable**. The app then installs the latest stable version, even though its version number is lower than the beta you have. Your profiles are kept.

## Where automatic updates are off

- Linux `.deb` and `.rpm` packages: they will update through `apt` and `dnf` once our package repositories are online. Until then, install the new package over the old one; your profiles are kept.
- The Linux AppImage and `.tar.gz` archive. Download the new file from the site; your profiles are kept. The app does not replace an AppImage by itself, because only the signed `.deb` and `.rpm` repositories let it check who published an update.
- Builds you compile yourself.

On Linux the app still checks for a new version every few hours and says when one is out, in a notification and in **Settings → Updates and core**, with how to install it for your package and a link to the download page. For a `.deb` or `.rpm` it also shows the command that installs the downloaded file over the old one, for example `sudo apt install ./mirage-browser_1.5.0_amd64.deb`. It never downloads or installs anything by itself there. If your version was withdrawn, the notice across the app opens the same section with the download link.

The browser core inside profiles is updated separately from the app, so a fix for fingerprint detection can reach you without a full app update.
