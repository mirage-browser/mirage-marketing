---
slug: "local-first-vs-cloud-browser-profiles"
title: "Local-first vs cloud browser profiles: which should I choose?"
seoTitle: "Local-first vs cloud browser profiles: how to choose"
description: "Compare offline local-first browser profiles with E2EE cloud sync: metadata exposure, multi-device handoffs, encrypted trash, quotas, and hybrid setups."
answer: "Choose local-first profiles when you work on one computer, want zero account or server metadata, and manage backups yourself. Choose end-to-end encrypted cloud profiles for multi-device handoffs, team sharing, and encrypted trash recovery within storage and upload limits. Most teams use a hybrid setup."
published: "2026-12-09"
updated: "2026-12-09"
tags: ["security", "sync", "choosing"]
author: "Mirage Browser"
---

## How do local-first profiles work offline?

Mirage works completely offline from the first launch without an account. Every newly created profile starts as a local profile stored on your computer's disk:

- **Zero server metadata**: nothing about local profiles—not even profile counts, upload timestamps, or account email—leaves your machine.
- **Fast local disk I/O**: launching and closing profiles touches local storage only, with no network sync round-trips or cloud upload quotas.
- **Manual backups**: if you want to move or back up local profiles, you use **Export to file…** to create an encrypted archive with a generated password that you store separately.

If you sign out of a Mirage account, local profiles stay on your computer untouched.

## What do end-to-end encrypted cloud profiles add?

When you enable cloud sync and convert selected profiles via **More › Make cloud**, Mirage encrypts cookies, storage, history, names, tags, notes, proxies, and fingerprints on your device before upload:

- **Multi-device handoffs**: open the same profile across approved computers with single-device holds so two copies do not overwrite each other's cookies.
- **Team collaboration**: share folders with teammates using roles and safety-number verified invitations instead of exporting files or sending passwords.
- **Encrypted trash recovery**: deleted cloud profiles remain recoverable in trash for a plan-defined retention window before permanent deletion.

## How do storage, profile size, and upload limits compare?

Local-first and cloud profiles trade off infrastructure independence against convenience and quotas:

| Dimension | Local-first profiles | E2EE cloud profiles |
|---|---|---|
| Account required | No | Yes |
| Server metadata | None | Account email, profile counts, sizes, timestamps |
| Multi-device sync | Manual encrypted export/import | Automatic encrypted sync with single-session holds |
| Team sharing | Not built in | Roles, folders, and team key rotation |
| Deleted-profile recovery | Your own backups | Encrypted trash retention window |
| Size and bandwidth limits | Local disk capacity | Per-profile size cap, cloud storage, monthly upload quota |

Heavy caches inside long-lived profiles can push toward per-profile size limits or monthly upload quotas in cloud mode, whereas local profiles are bounded only by your own drive.

## When does a hybrid workflow make the most sense?

You do not have to put every profile into the cloud. Because Mirage lets local and cloud profiles coexist in the same workspace—and converts between them with **Make cloud** and **Make local**—a hybrid setup fits most workflows best:

- **Keep local-only**: high-sensitivity solo profiles (root billing, personal banking, primary email), one-time profiles, and large temporary scraping/QA sessions that never need another device.
- **Keep in E2EE cloud**: active client profiles shared with a team, profiles you hand off between a laptop and a desktop, and critical accounts where encrypted trash recovery helps.

## What happens if you lose a machine in each mode?

Recovery depends on where your keys and copies live:

- **Local-only loss**: if a drive fails without an encrypted export or OS backup, local profiles are gone permanently.
- **Cloud loss**: if a computer is lost or stolen, remove it under **Settings › Account** (**Devices**) to revoke its access and rotate keys, then restore on a new machine using another trusted device or your 24-word recovery key. Remember that losing every trusted device and the 24-word recovery key makes cloud data unrecoverable too.

Compare details on [cloud sync](/features/cloud-sync/) and the [security page](/security/).

## Where do these facts come from?

- [Local-first software, Ink & Switch](https://www.inkandswitch.com/local-first/)
- [Guide to Storage Encryption Technologies for End User Devices (NIST SP 800-111), NIST](https://csrc.nist.gov/pubs/sp/800/111/final)
- [End-to-end encryption, Wikipedia](https://en.wikipedia.org/wiki/End-to-end_encryption)
