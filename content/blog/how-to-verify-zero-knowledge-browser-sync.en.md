---
slug: "how-to-verify-zero-knowledge-browser-sync"
title: "How does zero-knowledge browser profile sync work?"
description: "How Mirage encrypts browser profiles on your device with wrapped keys, separates login from decryption, verifies devices, and exposes sync metadata."
answer: "Zero-knowledge browser sync encrypts each profile on your device with its own key, wrapped by a workspace key wrapped per member. Login is separated from key derivation so the server never holds decryption keys. Approve new devices via verification code or 24-word recovery phrase, while the server sees sync metadata."
published: "2026-12-09"
updated: "2026-12-09"
tags: ["security", "sync"]
author: "Mirage Browser"
---

## Why must login and key derivation stay separate?

In standard cloud apps, signing in with a password or single sign-on token lets the server unlock your data. If an attacker compromises the backend or subpoenas the provider, your session cookies and saved logins are exposed.

Zero-knowledge browser sync separates authentication from cryptography:

- Signing in with email, Google, or Telegram only proves to the server which account is connecting.
- Your login password is never used to derive an encryption key, so the server cannot derive one either.
- Cryptographic keys are generated on your first device and leave it only in wrapped, unreadable form.

## How does the three-layer key hierarchy work?

To support both multi-device sync and team permissions without sharing raw secrets, Mirage uses a three-layer key hierarchy:

1. **Per-profile key**: every cloud profile has its own data encryption key created on your device. It encrypts cookies, site storage, history, profile names, tags, notes, proxy settings, and fingerprints before upload.
2. **Workspace key**: each profile key is wrapped (encrypted) with the workspace key. When someone leaves a team or a device is removed, the workspace key is rotated so future snapshots stay unreadable to the removed key copy.
3. **Per-member key**: the workspace key is wrapped separately for each approved device or team member, so the server stores only wrapped keys and ciphertext chunks.

## How do device verification codes and the 24-word recovery phrase work?

Because the server cannot hand out decryption keys when you log in on a second computer, a new device starts untrusted until you authorize it one of two ways:

- **Device verification code**: the new computer displays a verification code that you compare and confirm on an already trusted computer under **Settings › Account** (**Devices waiting for approval**). Comparing codes confirms you are approving the machine in front of you rather than an attacker's session.
- **24-word recovery phrase**: generated once on your device when you turn cloud sync on and never sent to Mirage. Entering the 24 words within 15 minutes of signing in restores your keys if every trusted device is lost.

If you lose both every trusted device and the 24-word recovery phrase, nobody—including Mirage—can decrypt your cloud profiles. Local-only profiles on your computer are unaffected.

## What can the sync server still see in plaintext?

End-to-end encryption hides profile contents, not the fact that sync traffic exists. The server still needs routing and billing metadata to deliver chunks and enforce quotas:

| Data | Encrypted on device | Visible to Mirage server |
|---|---|---|
| Cookies, site storage, history | Yes | No |
| Profile names, tags, notes, proxies, fingerprints | Yes | No |
| Black Box recordings (stay on your device, never synced) | Yes | No |
| Sites you visit and page contents | Never sent to Mirage | No |
| Account email and sign-in methods | No | Yes |
| Profile count, chunk sizes, revision times, IDs | No | Yes |

For the full breakdown, see the [security page](/security/) and [what end-to-end encrypted sync means](/blog/end-to-end-encrypted-sync/).

## How can you inspect and verify what leaves your computer?

You can check the security boundary in practice rather than taking it on faith:

- **Check app telemetry**: Mirage separates sync payloads from diagnostics and lists every validated event in [what the app reports](/telemetry/). Crash reports scrub URLs, home paths, IP addresses, proxy credentials, emails, and tokens on your device before sending.
- **Audit outbound traffic**: monitor Mirage's network connections to verify that browsing traffic goes directly or through your configured proxy, while sync endpoints receive only opaque ciphertext blobs and metadata headers.
- **Remember the endpoint limit**: zero-knowledge sync protects data in transit and at rest on servers. Any already trusted device—or any team member with permission to launch a profile—must decrypt its cookies locally to run the browser.

## Where do these facts come from?

- [SubtleCrypto, MDN Web Docs](https://developer.mozilla.org/en-US/docs/Web/API/SubtleCrypto)
- [Cryptographic Storage Cheat Sheet, OWASP](https://cheatsheetseries.owasp.org/cheatsheets/Cryptographic_Storage_Cheat_Sheet.html)
- [Recommendation for Key Management (NIST SP 800-57 Part 1 Rev. 5), NIST](https://csrc.nist.gov/pubs/sp/800/57/pt1/r5/final)
