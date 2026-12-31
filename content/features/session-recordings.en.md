---
slug: "session-recordings"
title: "How do I find out what happened in a browser profile?"
description: "Mirage records a profile's pages, network requests, errors and screen, marks moments with a hotkey, maps the site's API and turns a recording into a scenario. Recordings stay encrypted on your computer."
answer: "Turn on recording for a profile in Mirage. It then keeps the pages the profile opened, network requests, errors, dialogs and screenshots, whether a person, a script or an AI agent worked in it. Mark odd moments with a hotkey, replay the timeline, export HAR, or turn the recording into a scenario. Recordings are encrypted and never leave your computer."
updated: "2026-12-05"
order: 16
demo: "recording"
---

## When is a recording useful?

- An account was restricted and you want to see what happened before.
- A script or an AI agent did something unexpected.
- You need to show a problem to a developer or to support.
- You want to know which requests a site's page sends.

## How do I turn it on?

1. Open **Recordings** and use **Add a profile…** under **Record on launch**. **Add a template…** records every profile made from a template.
2. Work as usual. The profile shows **Recording**.
3. Press **Ctrl+Shift+M** (**Cmd+Shift+M** on macOS) to mark a moment. A screenshot is saved with the mark.

Passwords and card numbers are masked, and every recording is encrypted with this device's key: it opens only on the computer that made it.

## What is in the player?

| Tab | Shows |
|---|---|
| Moments | Likely turning points, each with why it matters |
| Requests, Connections | Network requests and WebSockets, filtered by address, method or status |
| Page activity | Console messages, errors and dialogs |
| Screenshot, Page playback | What was on screen; the replay rebuilds a page from its recorded markup |
| Agent | The steps of an AI agent, when one worked in the profile |
| API | Endpoints the page called, grouped and compared between recordings |

## What is the API map?

Requests are grouped into endpoints by method, host and path, with ids replaced by `{id}`, `{uuid}` and `{token}`. Each endpoint lists its calls, statuses, parameters and JSON fields. Credentials appear by name and kind, never by value. **Compare with recording** shows which endpoints appeared, disappeared or changed. **Save HAR** writes [HAR 1.2](/blog/what-is-a-har-file/) for DevTools, with cookies and tokens hidden unless you tick them in. **Save Markdown** writes the map as text, for example for an AI agent.

## Can I follow a checklist during a recording?

Yes. Load the events you want to mark on a site from a JSON file, then press **Start** and **End** as each one happens:

```json
{
  "programId": "my-shop",
  "version": 1,
  "title": "Checkout",
  "steps": [
    { "stepId": "sign-in", "title": "Sign in" },
    { "stepId": "add-to-cart", "title": "Add to cart" },
    { "stepId": "pay", "title": "Pay" }
  ]
}
```

## Can a recording become automation?

**Make a scenario** turns pages into `open` and `waitUrl` steps, clicks into `click`, and typed text into `fill` steps with variables. Passwords are never carried over. The **TypeScript** and **Python** tabs show the same steps as Playwright code. See [scenarios without code](/features/no-code-scenarios/).

## How long are recordings kept?

As many days as you set, or until you delete them. Full guide: [recordings](/docs/guides/recordings/).
