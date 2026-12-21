---
title: Extensions and cookies
description: Keep a library of browser extensions for your profiles, and import or export cookies in common formats.
---

## Extension library

Extensions live in one library on the **Extensions** page. Add each one once, then install it into any group of profiles in one step.

**Add** offers three ways in:

- **From Firefox Add-ons**: search the catalog by name.
- **By link**: a Firefox Add-ons page or a direct link to an `.xpi` file.
- **.xpi file**: a file from your computer.

Firefox profiles take extensions made for Firefox, Chrome profiles take extensions made for Chrome. The library has a tab for each: **Firefox** and **Chrome**. The **Chrome** tab appears once the Chrome core is offered for this computer, and adds extensions in two ways:

- **From Chrome Web Store**: a link to the extension's store page, or its 32-letter ID.
- **.crx or .zip file**: a file from your computer.

An extension goes only into profiles of its own browser.

Each extension shows what it can access. Some sites can detect installed extensions, so install only the ones you need. An extension that wants to control the proxy cannot do it in Mirage: every request of a profile stays on the profile's proxy, so the extension's proxy switching does not work.

### Install into profiles

In an extension's menu, **Install into profiles…** targets all profiles, a folder, a tag or profiles you pick. **Remove from profiles…** takes it out again. Running profiles get the change at their next launch. A single profile's extensions can also be changed in its editor, on the **Extensions** tab. Templates can include extensions too.

**Remove from library** deletes the extension and takes it out of every profile that has it.

### Updates

Extensions from Firefox Add-ons and Chrome Web Store can update themselves: turn on **Auto-update** for each one. **Check for updates** checks the whole library at once. Extensions added by file or by a direct link do not update themselves; add the new version the same way.

## Cookies

### Import

Select profiles on the **Profiles** page and choose **More › Import cookies…**. Paste cookies or choose files. These formats are recognized automatically:

- JSON from Chrome, EditThisCookie or Playwright
- Netscape `cookies.txt`
- Base64

Several files go to the profiles whose names match the file names. Choose whether to **Add to existing** cookies or **Replace all cookies**. Broken records are skipped and counted. A stopped profile gets the cookies at its next launch.

### Export

Select a profile and choose **More › Export cookies…** to save its cookies for all sites or the sites you pick, in JSON, Netscape cookies.txt or Base64. **Copy** puts them on the clipboard; **Save file** writes a file.

A cookie file opens the accounts of the profile. Keep it safe and do not send it to anyone. To move whole profiles with their fingerprint and data, use [encrypted export](/docs/guides/profiles/#move-profiles-to-another-computer) instead.
