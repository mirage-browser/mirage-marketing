---
title: The app or a profile does not start
description: Security warnings on first launch, the AppImage without FUSE, the browser sandbox on Ubuntu 24.04+, a missing browser core, and the system keychain message on Linux.
---

## Windows or macOS blocks the first launch

Early builds are not signed yet, so Windows SmartScreen and macOS Gatekeeper warn on the first launch. The steps to allow the app are in [Install Mirage Browser](/docs/install/).

## The AppImage stops with "Cannot mount AppImage"

The AppImage mounts itself with FUSE. Containers, WSL and some minimal systems have none, and the AppImage prints "Cannot mount AppImage, please check your FUSE setup" and exits. Any of these helps:

- Install the `.deb` or `.rpm` package instead: it needs no FUSE and updates itself. See [Install Mirage Browser](/docs/install/).
- Install FUSE: `sudo apt install fuse3` on Ubuntu and Debian, `sudo dnf install fuse3` on Fedora.
- Start the AppImage without mounting it. It unpacks to a temporary folder on each start, so it starts slower:

  ```sh
  ./"Mirage Browser-"*.AppImage --appimage-extract-and-run
  ```

## Ubuntu 24.04 or later: "Ubuntu does not let this copy of Mirage start the browser sandbox"

Ubuntu 24.04 and later let a program use the user namespaces a browser sandbox is built on only if an AppArmor profile allows it. The `.deb` package installs that profile, and the browser cores the app starts are covered by it. An AppImage or the `.tar.gz` archive has no profile: a Chrome profile does not open and shows this message, and a Firefox profile opens with a weaker sandbox.

Install the `.deb` package. Your profiles stay in the app's [data folder](/docs/help/data/) and are kept:

```sh
sudo apt install ./mirage-browser_*_amd64.deb
```

Do not start Mirage or a browser with `--no-sandbox`, and do not turn the restriction off for the whole system: both remove protection from every site you open.

## "No access to the system keychain"

Mirage Browser keeps a device key in your operating system's keychain. The key protects saved passwords and proxy credentials on this computer. Without it the app does not start its services, so nothing is stored unprotected.

- **macOS:** if a keychain prompt appeared, choose **Always Allow**. If you selected **Deny**, open the app again and allow access.
- **Windows:** the key is protected by your Windows account. This message usually means the app runs under a different user or a restricted account. Run it as your usual user.
- **Linux:** the app uses a Secret Service keyring (GNOME Keyring) or KWallet. If the system has none, Mirage asks once to protect the data on this computer with a passphrase instead, and asks for it at each start. Mirage cannot recover a forgotten passphrase: without it, proxy passwords, the sign-in and recordings on this computer are lost, and cloud profiles come back with your recovery key. To use a keyring instead, install one before you set the passphrase, while the first screen still asks for a new one:
  - Ubuntu, Debian: `sudo apt install gnome-keyring`, then sign out and back in.
  - Fedora: `sudo dnf install gnome-keyring`, then sign out and back in.
  - KDE: make sure KWallet is enabled in **System Settings → KWallet**.

Then restart Mirage Browser. A passphrase set once stays in use on this computer: a keyring installed later does not replace it. Only **Start over with a new key** on the unlock screen removes it, and what the old key protected is lost (proxy passwords, the sign-in, recordings).

## "Browser core is not installed"

On first launch the app downloads the Firefox core once; the Chrome core downloads with the first Chrome profile. If the download did not finish:

1. Check the internet connection, and that a firewall or proxy on your computer lets the app reach the internet.
2. Check that the disk with the app's [data folder](/docs/help/data/) has at least 1 GB free.
3. Restart the app; the download starts again.

If the core disappears after it was installed, your antivirus has most likely removed it. See [Antivirus removed or blocked a file](/docs/help/antivirus/).

## "Mirage services stopped"

The services that run your profiles stopped and could not restart on their own. Restart them from the message. If it happens again, [contact support](/docs/help/) with the code shown under the message.

## A profile window does not open

1. Check the profile's proxy in the proxy list. A proxy that does not answer can keep the profile from opening.
2. Try the profile without a proxy, or another profile. If others open, the problem is in that profile's settings.
3. If no profile opens, restart the app. If that does not help, [contact support](/docs/help/) and say which operating system you use.
