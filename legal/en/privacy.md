---
title: Privacy Policy
version: 0.5.0
updated: 2026-12-09
status: draft
---

# Mirage Browser Privacy Policy

This policy explains what data Mirage Browser receives, why, how long we keep it and how you control it. It covers the website {{site_url}}, the waitlist, the Mirage Browser app and its cloud features.

This policy is published in English only.

## 1. Who is responsible

The service operator and data controller ("we") is {{operator}}. Questions about your data and requests to export or delete it: {{privacy_email}}.

We are established outside the European Union. The GDPR applies to us because we offer the Service to people in the EU, and we apply the same rules to every user. Our representative in the EU under Article 27 GDPR: {{eu_representative}}. The Law of Ukraine "On Personal Data Protection" also applies.

## 2. The short version

- **Profile contents are encrypted on your device.** Cookies, site storage, fingerprints, proxy settings, names and notes of cloud profiles and Blackbox recordings leave your device only encrypted with keys we do not have. We cannot read them, and we cannot recover them if you lose your recovery key.
- **We do not see what you do in the browser.** Visited addresses, page contents and actions in profiles are not sent to our servers. Website traffic goes directly or through your proxy, never through us.
- **Crash reports are on by default and scrubbed on the device** of addresses, file paths, IPs and proxy data. You can turn them off.
- **Product analytics only with your consent.** The list of events is public.
- **The website counts visits without cookies.** Google Analytics, which uses cookies, runs only if you allow it in the website's banner.
- **We do not sell data** or share it with advertising networks.
- **Only an email address.** An account needs only an email address. Cloud features need it verified; you can sign in with Telegram and add the email later.

## 3. What data and why

### 3.1. Website

| Data | Purpose | Legal basis (GDPR Art. 6) | Retention |
|---|---|---|---|
| Visit statistics (page, referrer, country, device type, browser) without cookies | Learn which pages are useful | Legitimate interest | 24 months |
| Google Analytics, only if you allow it: pages viewed, scrolling, clicks on links and downloads, approximate location, device and browser, and a random identifier stored in cookies | Understand how visitors use the website over time | Consent | Cookies up to 2 years unless you withdraw consent; Google keeps the data for up to 14 months |
| Hosting technical logs (IP, time, requested address) | Deliver the website, protection against attacks and abuse | Legitimate interest | up to 14 days |

**Statistics without cookies.** We count visits with Umami on our own server. It stores nothing in your browser. To tell visits apart it computes a one-way code from your IP address, browser type and a secret that changes every month, and keeps the code instead of the IP address. A return visit in the same month counts as the same visitor; the code cannot be turned back into your IP address. The website does not send these statistics when your browser asks sites not to track you (Do Not Track).

**Google Analytics only with consent.** The website asks once whether you allow Google Analytics. Until you press "Allow", the Google tag is not loaded and nothing is sent to Google. If you allow it, Google Analytics sets cookies (`_ga` and `_ga_…`) to recognise your browser on later visits; Google does not store IP addresses of visitors from the EU, the UK and Switzerland. We do not use Google advertising features, remarketing or Google Signals, and we do not connect these statistics to your Mirage account. You can change your choice at any time with "Cookie settings" at the bottom of every page; withdrawing consent deletes these cookies. If your browser sends the Global Privacy Control signal, we treat it as a refusal and do not ask.

**Browser storage on the website.** Apart from Google Analytics cookies after your consent, the website stores only what a feature you use needs: your answer to the analytics question, and on the roadmap page the code of your sign-in link. Both are kept in your browser's local storage on that device and never sent to Google.

The waitlist and roadmap forms are protected by Cloudflare Turnstile, which checks that a person sends the form using your IP address and browser signals. The waitlist and the roadmap votes are stored in a Cloudflare database.

**Roadmap votes.** To vote on the public roadmap you confirm your email with a link. We do not store the address: we keep a one-way code of it (HMAC-SHA256 with a server secret) so the same email counts once, the items you voted for, and one-way codes of your sign-in links. The link's code is kept in your browser's local storage on that device.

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
| Team activity log: event type, time, identifiers, IP truncated to /24 (IPv6 /48); event details are encrypted with the workspace key | Security and audit for team administrators | Performance of contract; legitimate interest | Log period of the plan (7 days to 2 years) |
| Sign-in sessions: IP address and browser (user agent) at sign-in | Show your active sessions and spot a stolen sign-in | Performance of contract; legitimate interest | Until the session ends or is signed out |
| Server logs: IP, time, requested address, status code, no request bodies | Security and diagnostics | Legitimate interest | 14 days |
| Abuse signals: sign-ups per IP, chargebacks, complaints | Protection against fraud and spam | Legitimate interest | Up to 12 months after the case is closed |

Cloud data of inactive free accounts (no sign-in for 12 months) is deleted after three email warnings sent 30, 7 and 1 days in advance.

### 3.5. Payments

Card payments are handled by a payment provider. Where the provider sells the subscription to you as the seller of record (Merchant of Record), it is an independent controller of your payment data; otherwise it processes the payment for us. Crypto payments go through the NOWPayments gateway: we create an invoice there with the amount and our order number. Card numbers and payment details never reach us. Blockchain transactions are public and cannot be deleted. We store the customer and subscription identifiers at the provider, the plan, amounts, payment statuses and the country for tax purposes, for as long as tax law requires (usually up to 7 years); everything else while the account exists.

### 3.6. Support

Support emails are kept for 24 months after the last reply. Do not send passwords, cookies or proxy credentials: support never asks for them.

### 3.7. AI agents and services you turn on

If you connect an AI agent to a profile through MCP or the API, the page data the agent receives goes from your device directly to the model provider you chose. We do not proxy or store it; that provider's policy applies to it.

Some features make the app contact other services from your device; we receive nothing from these requests:

- checking a proxy asks an IP-echo service (api.ipify.org, icanhazip.com) through that proxy;
- the extension library searches and downloads from Firefox Add-ons and the Chrome Web Store;
- the app downloads the DB-IP country database from db-ip.com, which sees your device's IP address;
- moving profiles from Dolphin Anty calls its API with the token you enter;
- your own Telegram bot, webhook addresses and other services you connect with your own API key receive what you send them.

The services' own policies apply to these requests.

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
| Vercel Inc. | Website hosting | IPs and requests to the website | USA and global network; EU-US Data Privacy Framework and EU Standard Contractual Clauses |
| Cloudflare, Inc. | DNS; network protection in front of the API, error reports, statistics and update downloads; Turnstile check on website forms; storage of the waitlist and roadmap votes; storage of encrypted profile data, encrypted database backups and app updates | IPs and requests; waitlist and roadmap data (section 3.1, 3.2); encrypted copies | Backups stored in the EU; other data in the USA and global network; EU-US Data Privacy Framework and EU Standard Contractual Clauses |
| netcup GmbH | Our server: the API, the database, crash reports (GlitchTip) and website statistics (Umami) run on it under our control | Account data, encrypted profile data, logs, crash reports, website statistics | Germany |
| Second backup storage | A second copy of encrypted profile data | Encrypted copies | named here before it is used |
| Resend (Plus Five Five, Inc.) | Sends confirmation and notification emails | Email address, message text, delivery status | USA; EU-US Data Privacy Framework and EU Standard Contractual Clauses |
| Zoho Corporation B.V. | Mailboxes of our support, privacy and abuse addresses | Your emails to us | EU |
| Google (Google Ireland Limited, Google LLC) | Google Analytics on the website, only with your consent | See section 3.1 | EU and USA; EU-US Data Privacy Framework |
| Card payment provider | Card payments, taxes, refunds | Payment data, email, country, IP | named when connected |
| NOWPayments | Crypto payment gateway | Invoice amount and order number; payment status, amount received, transaction id | named before crypto payments open |

If you sign in with Google or Telegram, that service confirms who you are. Google sends us your email, name, profile picture and account id; Telegram sends your Telegram id, name, username and profile picture, and no email. Google and Telegram act as independent controllers under their own privacy policies; we receive nothing else from them and send them nothing about your use of Mirage.

This list is kept in this section and updated before any data is passed to a new processor. We disclose data to public authorities only under a legal demand that binds us, and only to the minimum extent. We cannot disclose encrypted profile contents: we do not have the keys.

## 6. Transfers outside the EEA

We are located in Ukraine, outside the European Economic Area, and Ukraine has no adequacy decision of the European Commission. Data you give us goes to us directly, and we protect it under the GDPR as described in this policy. Some processors are also located outside the EEA. Transfers to US processors rely on the EU-US Data Privacy Framework where the processor is certified under it, and on the European Commission's Standard Contractual Clauses in the processor's data processing agreement; the table in section 5 names the mechanism for each. Profile contents are transferred only in encrypted form.

## 7. Security

Profile contents are encrypted on the device (end-to-end), connections use TLS. Only the operator has server access; backups are encrypted. If a breach affects your rights, we inform you and the supervisory authority within the time the law requires (72 hours to the authority under the GDPR).

## 8. Your rights

You can: get a copy of your data, correct it, delete your account and data, restrict processing, object to processing based on legitimate interest, receive your data in a machine-readable format, withdraw consent (this does not affect processing before withdrawal), and complain to the supervisory authority of your country (in Ukraine, the Ukrainian Parliament Commissioner for Human Rights).

Most of this is available in the app: export and delete profiles, delete the account, turn off crash reports and analytics. For anything else write to {{privacy_email}}; we reply within 30 days. Deletion is carried out 7 days after you ask, so you can cancel it. Then account data is removed from the live database, and from backups when they expire (30 days). Payment records, pseudonymous team log entries and public keys that your teammates' workspaces refer to stay as long as the law or those workspaces need them.

## 9. Age

Mirage Browser is intended for people aged 18 and over. We do not knowingly collect children's data.

## 10. Changes

We announce material changes by email and in the app at least 14 days before they take effect. The version and date are at the top of this document.

## 11. Contact

Operator: {{operator_name}}, {{operator_country}}. Data questions: {{privacy_email}}. General questions: {{contact_email}}.
