---
title: Data Processing Addendum
version: 0.3.0
updated: 2026-12-24
status: draft
---

# Mirage Browser Data Processing Addendum

This addendum applies when an organisation (the "customer") uses a Mirage workspace for its team and the workspace contains personal data of the customer's people. For that data the customer is the controller and we, {{operator}}, are the processor under Article 28 of the GDPR. It forms part of the [Terms of Service](terms.md) and applies automatically to every team workspace; no signature is needed. A countersigned copy is available on request at {{privacy_email}}.

This addendum is published in English only. For our own processing as a controller (accounts, billing, crash reports, the website) the [Privacy Policy](privacy.md) applies.

## 1. Processing

| | |
|---|---|
| Subject matter and duration | Hosting and sync of the customer's workspace for as long as the workspace exists, plus the deletion periods in section 7 |
| Nature and purpose | Storing, syncing and backing up workspace data; managing members and devices; keeping the workspace activity log; sending service emails to members |
| Categories of data subjects | Members invited to the workspace by the customer; people whose data the customer keeps inside encrypted profiles |
| Types of personal data | Member email addresses, device names and public keys, roles; activity log entries (event type, time, identifiers, IP address truncated to /24 or /48); encrypted profile data (cookies, site storage, notes, proxy settings) that we cannot read |
| Special categories | None are intended. Encrypted profile contents are unknown to us; the customer decides what it stores in them |

## 2. Our obligations

We:

1. process the data only on the customer's documented instructions, which are these terms, the Terms of Service and the customer's use of the workspace settings, including for transfers to third countries, unless EU or Member State law requires otherwise; we inform the customer if an instruction infringes data protection law;
2. ensure that everyone authorised to process the data is bound by confidentiality;
3. take the security measures in Annex 2;
4. engage sub-processors only under section 4;
5. help the customer, by the workspace tools and on request, to answer requests from data subjects (export, correction, deletion of members and their data);
6. help the customer meet its obligations on security, breach notification, impact assessments and prior consultation, taking into account the nature of processing and the information available to us;
7. delete or return the data at the end of the service under section 7;
8. make available all information needed to show compliance with Article 28 of the GDPR and allow for and contribute to audits under section 6.

## 3. Personal data breaches

We notify the customer's workspace owner by email without undue delay, and where possible within 48 hours, after becoming aware of a personal data breach affecting workspace data. The notice describes what we know: the nature of the breach, the categories and approximate number of people and records, likely consequences and the measures taken or proposed. We add details as they become known.

## 4. Sub-processors

The customer gives general authorisation to the sub-processors in Annex 3. We announce a new or replaced sub-processor by email to workspace owners at least 14 days before it receives workspace data. The customer may object on reasonable data protection grounds within that period; if we cannot resolve the objection, the customer may end the affected plan and receive a refund for the unused period. Every sub-processor is bound by data protection obligations no less protective than these, and we remain responsible for its performance.

## 5. Transfers outside the EEA

We are established in Ukraine, which has no adequacy decision of the European Commission. Transfers of workspace data from a customer in the EEA to us are governed by the Standard Contractual Clauses approved by Commission Implementing Decision (EU) 2021/914, **Module Two** (controller to processor), which are incorporated into this addendum by reference, with these choices:

- Clause 7 (docking clause) applies;
- Clause 9(a): Option 2, general written authorisation, with the notice period in section 4;
- Clause 11(a): the optional language does not apply;
- Clause 13: the supervisory authority competent for the customer;
- Clause 17: Option 2, the law of the EU Member State in which the customer is established; where that law does not allow third-party beneficiary rights, the law of Ireland;
- Clause 18(b): the courts of the EU Member State in which the customer is established;
- Annex I: section 1 of this addendum, the customer as data exporter and us as data importer; Annex II: Annex 2 below; Annex III: Annex 3 below.

For customers in the United Kingdom the UK International Data Transfer Addendum to these clauses applies; for customers in Switzerland, references to the GDPR include the Swiss Federal Act on Data Protection. If these clauses conflict with this addendum, the clauses prevail. Onward transfers to sub-processors outside the EEA rely on the mechanisms named in Annex 3.

## 6. Audits

We answer the customer's reasonable questions about our processing within 30 days and provide this addendum, the Privacy Policy and a description of our security measures. If that is not enough, the customer may audit our processing once a year, or after a breach, at its own cost, with 30 days' notice, by itself or through an independent auditor bound by confidentiality. Audits must not give access to other customers' data. Profile contents are end-to-end encrypted and cannot be inspected by us or an auditor.

## 7. End of service

When a workspace is deleted, its owner can restore it for 7 days; after that its data is deleted from our live systems. When its plan ends, the rules of the Terms of Service apply: data above the free limit stays available for download for 60 days, then it is hidden and kept for 30 more days so that it can come back, then it is deleted from our live systems. In both cases the data is deleted from encrypted backups when they expire within 35 days. The customer can export or delete the data at any time before. We keep only what the law requires us to keep, and only for that purpose.

## 8. Liability and order of precedence

The liability provisions of the Terms of Service apply, except where the Standard Contractual Clauses or the GDPR provide otherwise. If this addendum conflicts with the Terms of Service, this addendum prevails for workspace data.

## Annex 2. Security measures

- **End-to-end encryption.** Profile contents, cookies, proxies, notes and recordings are encrypted on members' devices with workspace keys we do not have. We cannot read or restore them.
- **Encryption in transit and at rest.** All connections use TLS. Database backups are encrypted before they leave our server and are stored in an EU storage location with deletion lock.
- **Access control.** Only the operator has administrative access to the servers, with key-based sign-in. Members' devices are approved by public keys; two-factor sign-in is available to every account.
- **Minimisation.** IP addresses in the activity log and in server logs are truncated to /24 (IPv6 /48); server logs are kept for 14 days and contain no request bodies.
- **Resilience.** Continuous database archiving, daily backups, regular restore tests and monitoring of the service from outside the server.
- **Organisational measures.** Changes go through review and automated tests; failures of the service, backups and restore tests raise alerts to the operator.

## Annex 3. Sub-processors

| Sub-processor | Purpose | Location | Transfer mechanism |
|---|---|---|---|
| netcup GmbH | Server for the API, database, logs and error reports | Germany | — (EEA) |
| Cloudflare, Inc. | Network protection, storage of encrypted profile data and encrypted backups | Backups in the EU; other data USA and global network | EU-US Data Privacy Framework and Standard Contractual Clauses |
| Resend (Plus Five Five, Inc.) | Service emails to members | USA | EU-US Data Privacy Framework and Standard Contractual Clauses |
| Zoho Corporation B.V. | Support mailbox | EU | — (EEA) |

The current list is also in section 5 of the [Privacy Policy](privacy.md).
