---
slug: "data-collection"
title: "A browser with profiles for collecting public web data"
description: "How to collect public web data with real browser profiles driven by Playwright, and the rules to follow: robots.txt, terms of service, rate limits and personal data."
answer: "For public data that needs a real browser, Mirage runs profiles you drive with Playwright through a Local API, each with its own cookies, proxy and consistent fingerprint. Collect only what is public and permitted: respect robots.txt and site terms, keep request rates low and avoid personal data. A headless build for servers comes with the public beta."
updated: "2026-12-05"
---

## When does data collection need a real browser?

Many pages are built by JavaScript, load data as you scroll or need a session. A plain HTTP client gets an empty shell. A browser profile renders the page as a visitor sees it and keeps cookies between runs, so a collector for price monitoring, availability checks or research can read the same page a person would.

## How do I drive a profile from code?

Start the profile through the Local API and connect Playwright. The SDK does it in a few lines:

| Step | With the SDK |
|---|---|
| Find or create a profile | List profiles by tag or create one with a proxy |
| Start it | The call returns a Playwright connection |
| Work | Use your normal Playwright code |
| Stop it | Cookies and storage are saved in the profile |

There are SDKs for TypeScript and Python, a command line and an HTTP reference. See [automation](/docs/automation/).

## What rules should a collector follow?

- Read `robots.txt` and stay out of the paths it closes.
- Read the terms of the site. If they forbid automated access, ask for permission or use the official API.
- Keep the rate low enough that you do not load the site, and run at quiet hours.
- Do not collect personal data unless you have a lawful basis for it. Privacy laws such as the GDPR apply to scraped data too.
- Do not sign in to collect data that is only shown to logged-in users unless the terms allow it.
- Identify yourself and give a contact when the site owner asks.

Our acceptable use policy forbids using Mirage to break the law or the rights of others.

## Why use profiles instead of one browser?

Separate profiles keep separate jobs apart: each has its own cookies, proxy region and storage, so a regional price check for Germany does not share state with one for Brazil. API keys can be limited to chosen profiles and permissions, so a collector script cannot touch the profiles your team works in by hand.

## What are the limits?

Today Mirage is a desktop app. A headless runner and a Docker image for Linux servers are coming with the public beta; until then, large fleets are better served by tools built for that. The free plan allows {free.apiBrowsers} through the API at once, Pro {pro.apiBrowsers#} and Team {team.apiBrowsers#}. The first core is Firefox-based and is driven through Playwright.

## How do I start?

The free plan includes the API. Mirage is still in development; its closed alpha has not started yet. See [pricing](/pricing/).
