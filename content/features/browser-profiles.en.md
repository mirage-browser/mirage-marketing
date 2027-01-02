---
slug: "browser-profiles"
title: "How do I keep many browser profiles apart?"
description: "Mirage browser profiles: each one has its own fingerprint, cookies, storage, extensions and proxy. Create one or a thousand, use templates, move them between computers."
answer: "In Mirage every profile is a separate browser with its own fingerprint, cookies, storage, extensions and proxy, so sites see each one as a different computer. Create a profile in one click, make hundreds from a template or a CSV file, sort them into folders and tags, and move them to another computer in an encrypted file."
updated: "2026-12-05"
order: 1
demo: "none"
---

## What does a profile keep apart?

| Part | Kept per profile |
|---|---|
| Cookies, local storage, cache, history | Yes |
| Device fingerprint: OS, screen, graphics, fonts, audio | Yes, one consistent real device |
| Proxy, time zone, language, coordinates | Yes, taken from the proxy exit |
| Extensions | Yes, from a shared library |
| Saved passwords, tasks, notes, start pages | Yes |

Nothing is shared between two profiles unless you copy it yourself.

## How do I create profiles?

- **Quick profile**: one click, this computer's OS, no proxy.
- **Create profile**: a form with name, browser, OS and proxy. Folder, tags and the rest are set afterwards.
- **One-time profile**: opens at once and is deleted with all its data when you close it. Good for a quick look at a site.
- **Create several…**: many profiles at once. Name them by pattern, `Shop-{n:3}` gives `Shop-001`, `Shop-002` and so on, or make one profile per row of a CSV, TXT or XLSX file with columns for name, proxy, cookies, tags and notes.

A file for **Create several…** can look like this:

```csv
name,proxy,tags,notes
Client A,socks5://user:pass@203.0.113.10:1080,client-a;eu,Main account
Client B,http://user:pass@203.0.113.11:8080,client-b;us,Ads preview
```

## What is a template?

A template stores the browser, OS, proxy rule, settings, extensions, folder and tags for new profiles. **Save as template** turns an existing profile into one, without its cookies or history. The proxy rule can be **Proxies by tag**: each new profile then gets the least used proxy with that tag. Every profile made from a template still gets its own device.

## How do I work with hundreds of profiles?

1. Filter by **Running**, **Favorites**, **Without proxy**, folder, tag or status.
2. Choose and order **Columns**, then **Save view**.
3. Select profiles and act on them together: launch, stop, open links, change folder, tags, status, color or proxy, give them new devices.
4. If a bulk change was a mistake, **Action history** keeps the last 7 days and **Undo** puts the old values back.

**Protect from deletion** keeps an important profile out of the trash, even when a script asks to delete it.

## How do I move profiles to another computer?

**Export to file…** writes the selected profiles into one encrypted file and generates its password. Mirage does not store the password, so copy it at once. **Import** on the other computer asks for the folder, tags and proxies, and warns if a profile with the same device already exists there, because two twins of one device are easy to link.

To keep profiles on several computers all the time, use [cloud sync](/features/cloud-sync/) instead of files.

## What happens after a crash?

If Mirage closes unexpectedly, the next start lists the profiles that were open. **Open again** reopens them with their tabs, four at a time so the computer does not choke.

## Can scripts create profiles?

Yes. The same actions are in the [SDK](/features/automation-sdk/) and the [command line](/features/command-line/):

```sh
mirage profiles create "Client C" --os windows --folder Clients --tag eu --proxy PROXY_ID
mirage profiles list --folder Clients --tag eu
```

Full steps are in the [profiles guide](/docs/guides/profiles/).
