---
slug: "qa-geo-testing"
title: "How to test a website from different countries and devices"
description: "How QA teams check a site as visitors from other regions, languages and devices see it, using browser profiles with a proxy and a matching fingerprint."
answer: "To see your site as a visitor from another country, open it in a browser profile whose proxy exits in that country and whose language, time zone and screen match. In Mirage each profile keeps such a setup, so a tester opens the German or Brazilian visitor in one click, and Playwright can drive the profile in automated checks."
updated: "2026-12-05"
---

## Why is a VPN not enough for regional testing?

A site decides what to show from more than the IP address. It reads the browser language, the time zone, the screen size and the fonts. If the IP says Brazil while the browser says English and a European time zone, you may get a mixed page that no real visitor sees. A test profile should be consistent.

## What does a test profile contain?

| Setting | Where it comes from |
|---|---|
| Exit region | The proxy you assign to the profile. Mirage checks it and shows the country |
| Language and time zone | Follow the exit of the proxy, or set them by hand |
| Operating system and screen | Chosen when the profile is created |
| Cookies and storage | Kept between runs, or use a one-time profile that starts clean |

Mirage does not sell proxies. You connect the ones you have.

## What can a QA team check this way?

- Prices, currency and taxes shown to a region.
- Language selection and redirects.
- Consent banners that differ by law, such as in the EU.
- Region-specific content, delivery options and payment methods.
- How a returning visitor is treated compared with a new one.

## How do I automate the checks?

Start a profile from a script through the Local API and connect Playwright to it. The SDK for TypeScript and Python does this in a few lines, and the command line fits shell scripts and CI on a desktop runner. The same test then runs against the profile of each region. See [automation](/docs/automation/).

## How does a team share test setups?

Put the regional profiles in a team workspace. Every tester opens the same profile with the same settings, so a bug report says "profile DE desktop" instead of a list of settings. The Black Box recorder can keep an encrypted record of a session with pages, clicks and network errors to attach to a report.

## What are the limits?

Mirage has desktop profiles only, so mobile devices are not covered. Fonts and graphics are drawn by your computer, so a profile with another operating system is an approximation. Until the headless server build arrives with the public beta, automated runs need a desktop machine. Test your own sites or sites you have permission to test.

## How do I start?

The free plan has {free.profiles} with the API included. Mirage is still in development; its closed alpha has not started yet. See [pricing](/pricing/).
