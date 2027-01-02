---
title: Privacy Policy
version: 0.10.0
updated: 2026-12-24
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
- **Crash reports only if you turn them on.** They are scrubbed on the device of addresses, file paths, IPs and proxy data. You can turn them off again at any time.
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
| Email address, language, the system you want the build for, optional answer to "what will you use Mirage for", time of sign-up and confirmation | Send an invitation to the alpha or beta and launch news | Consent | Until you unsubscribe, or until 6 months after the 1.0 launch |
| While we compare home-page headlines: which headline you saw (a single letter) | Count confirmed sign-ups per headline | Legitimate interest (choosing the clearest description of the product) | Deleted with the address |

Sign-up is confirmed by email (double opt-in). Unconfirmed addresses are deleted after 30 days. You can unsubscribe with the link in any email or by writing to {{privacy_email}}.

### 3.3. The app without an account

The app works without an account. In this mode profiles, proxies, the activity log and recordings are stored only on your device. Our servers receive:

| Data | Purpose | Legal basis | Retention |
|---|---|---|---|
| Update checks for the app and the browser core: version, OS, architecture, channel (stable or beta) | Deliver updates | Performance of contract | Logs up to 14 days |
| Crash report: error type and message, stack trace of the app's code, version, OS and architecture, anonymous installation id; web addresses, paths in your home folder, IPs, proxy logins and passwords, email addresses and long tokens are replaced with `***` before sending; no memory dumps are sent; sent only if you turned crash reports on | Find and fix bugs | Consent (including for reading the installation id stored on your device); can be withdrawn in settings | Up to 90 days |
| Product events, if you turned analytics on: event name and its properties (values from fixed lists and rounded counts, never free text, addresses or profile data), the hour it happened, app version, OS, update channel, plan, anonymous installation id | Improve the product | Consent; can be withdrawn in settings | 13 months |

You do not have to give us any personal data: the app works without an account. An account needs an email address (or a Telegram sign-in) because sign-in, recovery and the cloud depend on it; without it only local features are available.

The anonymous installation id is a random number created at install time. It is not linked to your account, email or profile fingerprints, and you can reset it in settings.

### 3.4. Account and cloud

| Data | Purpose | Legal basis | Retention |
|---|---|---|---|
| Email, password hash or linked sign-in method, two-factor settings | Sign-in and account recovery | Performance of contract | While the account exists |
| Device list: device name, OS, last activity time, device public key | Approve new devices and protect the account | Performance of contract | Until the device is removed |
| Encrypted profile and workspace data | Sync between devices and with your team | Performance of contract | While you keep it; data above the plan limit is download-only for 60 days, then hidden and kept 30 more days so it can come back, then deleted |
| Unencrypted service metadata: identifiers, sizes, revision numbers, change times | Sync, quotas, conflict resolution | Performance of contract | Together with the data |
| Team activity log: event type, time, identifiers, IP truncated to /24 (IPv6 /48); event details are encrypted with the workspace key | Security and audit for team administrators | Performance of contract; legitimate interest | Log period of the plan (7 days to 1 year) |
| Sign-in sessions: IP address and browser (user agent) at sign-in | Show your active sessions and spot a stolen sign-in | Performance of contract; legitimate interest | Until the session ends or is signed out |
| Server logs: IP truncated to /24 (IPv6 /48), time, requested address, status code, no request bodies | Security and diagnostics | Legitimate interest | 14 days |
| Abuse signals: sign-ups per IP, chargebacks, complaints | Protection against fraud and spam | Legitimate interest | Up to 12 months after the case is closed |

Cloud data of inactive free accounts (no sign-in for 12 months) is removed after three email warnings sent 30, 7 and 1 days in advance. A removed cloud copy, whether above the plan limit or of an inactive account, is hidden from your devices and kept for 30 days so that it can come back; then it is deleted, unless the law requires us to keep it longer.

### 3.5. Payments

**Card payments (Paddle).** Card payment is not available yet. Once checkout offers it, Paddle sells you the subscription as the seller of record (Merchant of Record) and is an independent controller of what you enter on its checkout page: card details, name, email, country, postcode or billing address and your IP address. Paddle's own privacy notice applies to that data. We send Paddle the plan, seats and add-ons, a discount if one applies, our internal account and invoice identifiers so the payment reaches the right account, and your account email: Paddle keeps one customer record per email address, so we use it to find your record there or create one, and the checkout, receipts and Paddle's customer portal are tied to it. We receive from Paddle the transaction and subscription identifiers, the plan, amounts, currency, and the status of payments, refunds and chargebacks. Card numbers never reach us.

**Crypto payments (NOWPayments).** For a crypto payment or a balance top-up we create an invoice at NOWPayments with the amount in US dollars, our invoice number, a description (the plan and period, or "balance top-up") and the address to return to after payment. We send no name or email. You pay on the NOWPayments page; NOWPayments receives your wallet address, IP address and anything you enter there under its own privacy policy. We receive the payment identifier, its status and the amount received. If you ask for a refund in crypto, the address you confirm for it stays in our support mailbox. Blockchain transactions are public and cannot be deleted.

**Your country at checkout.** We check the country of your IP address, as reported by Cloudflare, only to refuse payments from the regions listed in the Terms of Service. We do not store it.

**What we keep.** For each invoice: plan, period, add-ons, amounts, discounts and balance used, status, the payment provider and its identifiers, dates, and the versions of the Terms of Service and Refund Policy you accepted at checkout. We keep payment records for as long as tax and accounting law requires (usually up to 7 years), also after the account is deleted; the balance history is kept while the account exists.

### 3.6. Support

Support emails are kept for 24 months after the last reply. Do not send passwords, cookies or proxy credentials: support never asks for them.

### 3.7. AI agents and services you turn on

If you connect an AI agent to a profile through MCP or the API, the page data the agent receives goes from your device directly to the model provider you chose. We do not proxy or store it; that provider's policy applies to it.

Some features make the app contact other services from your device; we receive nothing from these requests:

- checking a proxy asks an IP-echo service (api.ipify.org, icanhazip.com) through that proxy;
- the extension library searches and downloads from Firefox Add-ons and the Chrome Web Store;
- the app downloads the DB-IP country database from db-ip.com, which sees your device's IP address;
- the app downloads the OpenH264 video codec from Cisco (ciscobinary.openh264.org), which sees your device's IP address;
- if a site asks for protected video (DRM), a Firefox profile downloads Google's Widevine module from Mozilla and Google and later checks for updates of it; they see the IP address of the profile's proxy, or your device's IP address if the profile has no proxy;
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
| NOWPayments (FD Transfers LLC) | Crypto payment gateway for plans and balance top-ups | Invoice amount, our invoice number, description; payment status and amount received | Saint Vincent and the Grenadines; transfer necessary to perform the payment you request (GDPR Art. 49(1)(b)) |

**Paddle** is not our processor: when you pay by card it is the seller and an independent controller (section 3.5). Buyers in the EU buy from Paddle.com Market Limited in the United Kingdom, which has an adequacy decision of the European Commission; buyers in the USA and Canada buy from Paddle.com Inc. and Paddle.com (Canada) Ltd.

If you sign in with Google or Telegram, that service confirms who you are. Google sends us your email, name, profile picture and account id; Telegram sends your Telegram id, name, username and profile picture, and no email. Google and Telegram act as independent controllers under their own privacy policies; we receive nothing else from them and send them nothing about your use of Mirage.

This list is kept in this section and updated before any data is passed to a new processor. We disclose data to public authorities only under a legal demand that binds us, and only to the minimum extent. We cannot disclose encrypted profile contents: we do not have the keys.

## 6. Transfers outside the EEA

We are located in Ukraine, outside the European Economic Area, and Ukraine has no adequacy decision of the European Commission. Data you give us goes to us directly, and we protect it under the GDPR as described in this policy. Some processors are also located outside the EEA. Transfers to US processors rely on the EU-US Data Privacy Framework where the processor is certified under it, and on the European Commission's Standard Contractual Clauses in the processor's data processing agreement; the table in section 5 names the mechanism for each. You can get a copy of these safeguards by writing to {{privacy_email}}. Profile contents are transferred only in encrypted form.

## 7. Security

Profile contents are encrypted on the device (end-to-end), connections use TLS. Only the operator has server access; backups are encrypted. If a breach affects your rights, we inform you and the supervisory authority within the time the law requires (72 hours to the authority under the GDPR).

## 8. Your rights

You can: get a copy of your data, correct it, delete your account and data, restrict processing, object to processing based on legitimate interest, receive your data in a machine-readable format, withdraw consent (this does not affect processing before withdrawal), and complain to the supervisory authority of your country (in Ukraine, the Ukrainian Parliament Commissioner for Human Rights).

**Right to object.** You may object at any time, on grounds relating to your situation, to processing based on legitimate interest, such as website statistics. We then stop unless we have compelling legitimate grounds or need the data to establish or defend legal claims. Crash reports and product analytics are sent only with your consent: turning them off in the app withdraws it at once.

Most of this is available in the app: export and delete profiles, delete the account, turn off crash reports and analytics. For anything else write to {{privacy_email}}; we reply within one month. If a request is complex we may take two more months and tell you why within the first month. Deletion is carried out 7 days after you ask, so you can cancel it. Then account data is removed from the live database, and from backups when they expire within 35 days. Payment records, pseudonymous team log entries and public keys that your teammates' workspaces refer to stay as long as the law or those workspaces need them.

## 9. Age

Mirage Browser is intended for people aged 18 and over and is not directed to children. We do not knowingly collect data of children (under 13 in the USA, under 16 in the EU). If we learn that we have, we delete it; you can tell us at {{privacy_email}}.

## 10. If you live in the USA

US state privacy laws (such as California's CCPA) give their residents rights similar to section 8. Categories of personal information we collect: identifiers (email, account and installation ids, IP address), commercial information (plan and payment records), internet activity limited to the website statistics and crash reports described in section 3, and the content of your emails to us. Sources: you, your devices, and the services you sign in or pay with. We use them only for the purposes in section 3.

We do not sell personal information and do not share it for cross-context behavioural advertising, and we have not done so in the past 12 months. We do not use sensitive personal information to infer characteristics about you. On the website a Global Privacy Control signal is treated as a refusal of Google Analytics. To know, correct or delete your data, write to {{privacy_email}} or use the app; we verify a request by the email of the account, and an authorised agent may act for you with your signed permission. We do not treat you differently for exercising these rights.

## 11. Changes

We announce material changes by email and in the app at least 14 days before they take effect. The version and date are at the top of this document.

## 12. Contact

Operator: {{operator_name}}, {{operator_country}}. Data questions: {{privacy_email}}. General questions: {{contact_email}}.
