---
title: Privacy Policy
version: 0.2.0
updated: 2026-12-04
status: draft
---

# Mirage Browser Privacy Policy

This policy explains what data Mirage Browser receives, why, how long we keep it and how you control it. It covers the website {{site_url}}, the waitlist, the Mirage Browser app and its cloud features.

This English version is the authoritative one. Translations are provided for convenience.

## 1. Who is responsible

The service operator and data controller is {{operator_name}}, an individual based in {{operator_country}} ("we"). Questions about your data and requests to export or delete it: {{privacy_email}}.

We are established outside the European Union. The GDPR applies to us because we offer the Service to people in the EU, and we apply the same rules to every user. Our representative in the EU under Article 27 GDPR: {{eu_representative}}. The Law of Ukraine "On Personal Data Protection" also applies.

## 2. The short version

- **Profile contents are encrypted on your device.** Cookies, site storage, fingerprints, proxy settings, names and notes of cloud profiles and Blackbox recordings leave your device only encrypted with keys we do not have. We cannot read them, and we cannot recover them if you lose your recovery key.
- **We do not see what you do in the browser.** Visited addresses, page contents and actions in profiles are not sent to our servers. Website traffic goes directly or through your proxy, never through us.
- **Crash reports are on by default and scrubbed on the device** of addresses, file paths, IPs and proxy data. You can turn them off.
- **Product analytics only with your consent.** The list of events is public.
- **The website sets no analytics cookies.**
- **We do not sell data** or share it with advertising networks.
- **No identity documents.** An account needs only a verified email address.

## 3. What data and why

### 3.1. Website

| Data | Purpose | Legal basis (GDPR Art. 6) | Retention |
|---|---|---|---|
| Anonymous visit statistics (page, referrer, country, device type) without cookies or a persistent identifier | Learn which pages are useful | Legitimate interest | 24 months, aggregated |
| CDN technical logs (IP, time, requested address) | Protection against attacks and abuse | Legitimate interest | up to 14 days |

Website analytics run on Umami on our own server. It uses no cookies and does not recognise you on a return visit, so the website needs no cookie consent banner.

**Roadmap votes.** To vote on the public roadmap you confirm your email with a link. We do not store the address: we keep a one-way code of it (HMAC-SHA256 with a server secret) so the same email counts once, the items you voted for, and one-way codes of your sign-in links. The link's code is kept in your browser's local storage on that device; the website sets no cookies for it.

| Data | Purpose | Legal basis | Retention |
|---|---|---|---|
| One-way code of the email, items voted for, time of votes and of sign-in links | Count one vote per person and item | Consent | Until you press "Forget me" on the roadmap page or write to {{privacy_email}}; links never opened are deleted after 7 days |

The email address itself passes through our email provider only to deliver the link.

### 3.2. Waitlist

| Data | Purpose | Legal basis | Retention |
|---|---|---|---|
| Email address, language, optional answer to "what will you use Mirage for", time of sign-up and confirmation | Send an invitation to the alpha or beta and launch news | Consent | Until you unsubscribe, or until 6 months after the 1.0 launch |

Sign-up is confirmed by email (double opt-in). Unconfirmed addresses are deleted after 30 days. You can unsubscribe with the link in any email or by writing to {{privacy_email}}.

### 3.3. The app without an account

The app works without an account. In this mode profiles, proxies, the activity log and recordings are stored only on your device. Our servers receive:

| Data | Purpose | Legal basis | Retention |
|---|---|---|---|
| Update checks for the app and the browser core: version, OS, architecture, channel (stable or beta) | Deliver updates | Performance of contract | Logs up to 14 days |
| Crash report: error type, stack trace of the app's code, version, OS and architecture, anonymous installation id; web addresses, paths in your home folder, IPs, proxy logins and passwords, email addresses and long tokens are replaced with `***` before sending; no memory dumps are sent | Find and fix bugs | Legitimate interest; can be turned off in settings | 90 days |
| Product events, if you turned analytics on: event name, version, plan, anonymous installation id | Improve the product | Consent; can be withdrawn in settings | 13 months |

The anonymous installation id is a random number created at install time. It is not linked to your account, email or profile fingerprints, and you can reset it in settings.

### 3.4. Account and cloud

| Data | Purpose | Legal basis | Retention |
|---|---|---|---|
| Email, password hash or linked sign-in method, two-factor settings | Sign-in and account recovery | Performance of contract | While the account exists |
| Device list: device name, OS, last activity time, device public key | Approve new devices and protect the account | Performance of contract | Until the device is removed |
| Encrypted profile and workspace data | Sync between devices and with your team | Performance of contract | While you keep it; data above the plan limit is download-only for 60 days, then deleted |
| Unencrypted service metadata: identifiers, sizes, revision numbers, change times | Sync, quotas, conflict resolution | Performance of contract | Together with the data |
| Team activity log: event type, time, identifiers, IP truncated to /24 (IPv6 /48); event details are encrypted with the workspace key | Security and audit for team administrators | Performance of contract; legitimate interest | Log period of the plan (7 days to 1 year) |
| Server logs: IP, time, requested address, status code, no request bodies | Security and diagnostics | Legitimate interest | 14 days |
| Abuse signals: sign-ups per IP, chargebacks, complaints | Protection against fraud and spam | Legitimate interest | Up to 12 months after the case is closed |

Cloud data of inactive free accounts (no sign-in for 12 months) is deleted after three email warnings sent 30, 7 and 1 days in advance.

### 3.5. Payments

Card payments are handled by a payment reseller (Merchant of Record), crypto payments by a payment gateway. Card numbers and payment details never reach us. We store the customer and subscription identifiers at the provider, the plan, amounts, payment statuses and the country for tax purposes, for as long as tax law requires (usually up to 7 years); everything else while the account exists.

### 3.6. Support

Support emails and messages in our chat are kept for 24 months after the last reply. Do not send passwords, cookies or proxy credentials: support never asks for them.

### 3.7. AI agents

If you connect an AI agent to a profile through MCP or the API, the page data the agent receives goes from your device directly to the model provider you chose. We do not proxy or store it; that provider's policy applies to it.

## 4. What we do not do

- We do not read profile contents, cookies, site storage, proxies or recordings: we do not have the keys.
- We do not collect browsing history or watch what you do in profiles.
- We do not sell or rent data, and we use no advertising trackers in the app or on the website.
- We do not require identity documents.
- We do not make decisions about you with legal effect based solely on automated processing. Automated abuse signals only lead to a temporary restriction pending human review.

## 5. Who receives data

We use processors that handle data on our behalf:

| Processor | What it does | Data | Where |
|---|---|---|---|
| Cloudflare | DNS, CDN, attack protection, website hosting, R2 storage | IPs and requests; encrypted profile chunks; update files | USA and global network; EU Standard Contractual Clauses |
| Hetzner Online | Servers for the API, database, error reports and website analytics | Account data, logs, crash reports | Germany, Finland |
| Backup storage (Hetzner Storage Box or Backblaze B2) | Encrypted database backups | Encrypted copies | EU |
| Email service | Confirmation and notification emails | Email address, message text | named when connected |
| Payment reseller and crypto gateway | Payments, taxes, refunds | Payment data, email, country | named when connected |

If you sign in with Google or Telegram, that service confirms who you are and sends us your email, name and account id. Google and Telegram act as independent controllers under their own privacy policies; we receive nothing else from them and send them nothing about your use of Mirage.

This list is kept in this section and updated before any data is passed to a new processor. We disclose data to public authorities only under a legal demand that binds us, and only to the minimum extent. We cannot disclose encrypted profile contents: we do not have the keys.

## 6. Transfers outside the EEA

We are located in Ukraine, outside the European Economic Area, and Ukraine has no adequacy decision of the European Commission. Data you give us goes to us directly, and we protect it under the GDPR as described in this policy. Some processors are also located outside the EEA; transfers to them rely on the European Commission's Standard Contractual Clauses or an adequacy decision. Profile contents are transferred only in encrypted form.

## 7. Security

Profile contents are encrypted on the device (end-to-end), connections use TLS. Only the operator has server access; backups are encrypted. If a breach affects your rights, we inform you and the supervisory authority within the time the law requires (72 hours to the authority under the GDPR).

## 8. Your rights

You can: get a copy of your data, correct it, delete your account and data, restrict processing, object to processing based on legitimate interest, receive your data in a machine-readable format, withdraw consent (this does not affect processing before withdrawal), and complain to the supervisory authority of your country (in Ukraine, the Ukrainian Parliament Commissioner for Human Rights).

Most of this is available in the app: export and delete profiles, delete the account, turn off crash reports and analytics. For anything else write to {{privacy_email}}; we reply within 30 days. After account deletion data is removed from the live database at once and from backups when they expire (30 days).

## 9. Age

Mirage Browser is intended for people aged 18 and over. We do not knowingly collect children's data.

## 10. Changes

We announce material changes by email and in the app at least 14 days before they take effect. The version and date are at the top of this document; the change history is public.

## 11. Contact

Operator: {{operator_name}}, {{operator_country}}. Data questions: {{privacy_email}}. General questions: {{contact_email}}.
