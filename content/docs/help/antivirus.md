---
title: Antivirus removed or blocked a file
description: Why antivirus software sometimes flags Mirage Browser and how to restore the app and the browser core.
---

Some antivirus products flag Mirage Browser or its browser core by mistake. This is a false positive: the app is a browser that changes its fingerprint and can be controlled by scripts, and heuristics sometimes treat that as suspicious. Early builds are also not code-signed yet, which makes such flags more likely.

## Signs

- The app does not start after an update, or its icon disappeared.
- The app says "Browser core was removed or changed, probably by antivirus software" or "Browser core is not installed" although it was installed before.
- Your antivirus shows a notification about Mirage Browser, `camoufox` or a file in the app's [data folder](/docs/help/data/).

## Restore the app

1. Open your antivirus and find the quarantine or protection history.
2. Restore the Mirage Browser files from there.
3. Add exclusions for the app folder and the data folder:
   - **Windows:** the install folder (by default `%LOCALAPPDATA%\Programs\Mirage Browser`) and `%APPDATA%\Mirage Browser`.
   - **macOS:** `/Applications/Mirage Browser.app` and `~/Library/Application Support/Mirage Browser`.
   - **Linux:** the AppImage or `/opt/Mirage Browser`, and `~/.config/Mirage Browser`.
4. Start the app. If the browser core is still missing or damaged, click **Reinstall core**: the button appears next to the failed profile launch and in **Settings → Updates and core**. The app downloads the core again and checks it. Profiles keep their fingerprints.

In Microsoft Defender: **Windows Security → Virus & threat protection → Protection history** to restore, and **Manage settings → Exclusions** to add the folders.

## Help us fix it for everyone

Each false positive we report makes the next version less likely to be flagged. Send to [support](/docs/help/):

- the antivirus name and version,
- the detection name it showed (for example `Trojan:Win32/…`),
- the app version.

You can also report the file to the vendor yourself. Microsoft accepts reports at [Submit a file for malware analysis](https://www.microsoft.com/en-us/wdsi/filesubmission); other vendors have a similar form on their website.

## Check that your download is genuine

Download Mirage Browser only from our website. The [download page](/download/) lists checksums for every file. If a checksum does not match, delete the file and do not run it.
