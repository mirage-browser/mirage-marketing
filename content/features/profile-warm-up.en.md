---
slug: "profile-warm-up"
title: "How do I warm up a new browser profile?"
description: "Mirage warm-up opens a list of sites in a new profile and reads them like a person: scrolling, pauses, links and cookie banners, on many profiles and on a schedule."
answer: "A new profile has no history and no cookies, and sites treat it with more suspicion. Mirage warm-up opens a list of sites in the profile and reads each one like a person: it scrolls by varied amounts, pauses, moves the mouse, follows a few links and accepts cookie banners. Run it on many profiles and repeat it daily."
updated: "2026-12-05"
order: 7
demo: "scenario"
---

## What does a warm-up do in a profile?

On each site it:

- scrolls by varied amounts with pauses, sometimes back up;
- moves the mouse;
- follows a few links of the same site;
- accepts the cookie banner, if you allow it.

Links that sign out, unsubscribe, delete something, open a new tab or download a file are never followed. A site that fails to open is skipped and the run goes on.

## How do I set one up?

1. Open **Automation › Scenarios** and choose **Warm up**.
2. Pick a **Set of sites** by niche, such as news, shopping, tech, Europe or Ukraine, or type **My list**, one site per line.
3. Set how long to stay on a site (a random time between two numbers), **Links per site** and **Accept cookie banners**. The dialog shows how long one run takes.
4. Press **Create and choose profiles**, tick the profiles and how many run at a time.
5. Add a schedule if the warm-up should repeat, for example every day.

## What is inside the warm-up scenario?

An ordinary [scenario](/features/no-code-scenarios/) built on the `browse` step. You can open it and change it like any other:

```json
{
  "format": "mirage.scenario",
  "version": 1,
  "name": "Warm up: news",
  "steps": [
    { "type": "open", "url": "https://news.example" },
    { "type": "browse", "seconds": 40, "maxSeconds": 90, "links": 2, "acceptCookies": true },
    { "type": "open", "url": "https://weather.example" },
    { "type": "browse", "seconds": 30, "maxSeconds": 60, "links": 1, "acceptCookies": true }
  ]
}
```

`browse` works in any scenario, so a task of your own can include a few minutes of ordinary reading too.

## Does a warm-up make a profile trusted?

No, and nobody can promise that. It gives a new profile ordinary history and cookies, so it looks less like a browser that appeared a minute ago. Sites also weigh the device, the address, behaviour and the account itself. A consistent [fingerprint](/features/browser-fingerprints/) and a suitable [proxy](/features/proxy-manager/) matter at least as much. We look at this closely in [what profile warm-up really does](/blog/what-does-profile-warm-up-do/).

## Can I warm up profiles from a script?

Yes. Start the warm-up scenario from the app on a schedule, or write the same reading pattern with the [SDK](/features/automation-sdk/) and its human-like input:

```ts
const human = humanize(page);
await page.goto("https://news.example");
await human.scroll(900);
await human.scroll(-300);
```

## How do I know a warm-up run failed?

Every run has a log under **Recent runs**. A `scenario.failed` event can go to your [webhook](/features/webhooks/) or [Telegram](/features/telegram-bot/).
