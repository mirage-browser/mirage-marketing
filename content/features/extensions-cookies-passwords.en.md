---
slug: "extensions-cookies-passwords"
title: "How do I add extensions, cookies and saved passwords to many browser profiles?"
seoTitle: "Extensions, cookies and passwords for many profiles"
description: "Mirage keeps one extension library for all profiles, imports and exports cookies in JSON, Netscape and Base64, and imports saved passwords from a CSV of any password manager."
answer: "Add an extension to the Mirage library once and install it into all profiles, a folder, a tag or the profiles you pick. Import cookies into many profiles at once from JSON, Netscape cookies.txt or Base64, matched by file name. Import saved passwords from a CSV export of Chrome, Firefox, Bitwarden, 1Password or KeePass straight into a profile's browser."
updated: "2026-12-05"
order: 17
demo: "none"
---

## How does the extension library work?

1. Open **Extensions** and press **Add**: search Firefox Add-ons, paste a link, or choose an `.xpi` file.
2. In the extension's menu choose **Install into profiles…** and target all profiles, a folder, a tag or chosen profiles.
3. Running profiles get it at their next launch. **Remove from profiles…** takes it out again.

Extensions from Firefox Add-ons can update themselves with **Auto-update**. Templates can include extensions, so every new profile starts with the ones you need. Chrome profiles take Chrome extensions; see [browser cores](/features/browser-cores/).

## Is every extension a good idea?

No. Some sites can detect installed extensions, so install only what you use. An extension that tries to switch proxies does not work in Mirage: every request of a profile stays on the profile's own proxy.

## How do I import cookies into many profiles?

Select the profiles and choose **More › Import cookies…**. Paste cookies or choose files; the format is recognized by itself:

| Format | Typical source |
|---|---|
| JSON | Chrome, EditThisCookie, Playwright |
| Netscape `cookies.txt` | curl, wget, many exporters |
| Base64 | Other tools that pack cookies |

Several files go to the profiles whose names match the file names: `Client A.json` to the profile **Client A**. Choose **Add to existing** or **Replace all cookies**. Broken records are skipped and counted.

From a script:

```sh
mirage cookies import "Client A" cookies.json
mirage cookies export "Client A" --format netscape --domain example.com -o client-a.txt
```

## How do I bring saved passwords into a profile?

Start the profile, open its **Saved passwords** and choose **Import from CSV…**. Exports of Firefox, Chrome, Edge, Bitwarden, 1Password, KeePass and other password managers work. Logins go straight into the profile's browser; rows without an address or a password are skipped and counted.

## Are cookie files safe to pass around?

A cookie file opens the accounts of the profile, so treat it like a password. To move whole profiles with their fingerprint and data, use encrypted export or [cloud sync](/features/cloud-sync/) instead.

Full guide: [extensions and cookies](/docs/guides/extensions-cookies/).
