---
title: Recordings
description: Record what happens in a profile, mark moments with a hotkey, and play recordings back to find out what went wrong.
---

A recording shows what happened in a profile: the pages it opened, network requests, errors, dialogs and the screen. Use it to see what happened on a site before a problem, to check what a script or an AI agent did, or to show a problem to support.

Recordings stay on this computer. Passwords and card numbers are masked, and every recording is encrypted with this device's key. A recording opens only on the device that made it.

## Turn on recording

Open **Recordings** and use **Add a profile…** under **Record on launch**. Such a profile is recorded every time it runs, whether you open it from the app, through the API or an AI agent does. **Add a template…** records every profile made from that template.

While a profile is recorded, the list shows it as **Recording**. Remove a profile or template from the list to stop recording it.

## Mark a moment

Press **Ctrl+Shift+M** (**Cmd+Shift+M** on macOS) anywhere to put a mark in the running recordings, for example when something odd happens on a site. A screenshot of the page is saved with the mark. You can also add a mark with an optional note in the **Recordings** page.

## Checklist

A running recording can have a checklist: the events you want to mark on the site, such as signing in, searching or paying. Press **Start** when an event begins and **End** when it is over. Generic checklists in English and Russian are built in. Load your own for a particular site from a JSON file with **Load a checklist…**:

```json
{
  "programId": "my-site",
  "version": 1,
  "title": "My site",
  "steps": [
    { "stepId": "sign-in", "title": "Sign in", "description": "Sign in with your own account." },
    { "stepId": "send-message", "title": "Send a message" }
  ]
}
```

flow-blackbox checklists load as they are. When you change a checklist, raise its `version`. The marked spans show in the player on their lane and in the **Checklist** tab.

## Finished recordings

**Finished recordings** lists each recording with the profile, start time, duration, size, number of requests, screenshots and marks. A recording is **Complete**, **Interrupted** (the app closed before the recording ended, and it was recovered from what was on disk) or **Failed**.

**Record pages' DOM to play them back** (experimental, off by default) keeps the pages' markup and styles so **Page playback** can rebuild a page at any moment of the recording. Passwords, card numbers and one-time codes are hidden inside the browser; **Hide the values of all fields** hides the other fields too. The setting applies to recordings that start after it is turned on. Until its effect on detection has been measured, turn it on only where you need the playback.

**Keep finished recordings** sets how many days they stay, or **until deleted**. Older recordings are deleted automatically. **Delete** removes one recording from disk.

## Play a recording

Open a recording to see its timeline with play, pause and speed controls. Next to it:

- **Moments** are the likely turning points the player found, each with why it matters.
- **Requests** and **Connections** list network requests and WebSocket connections. You can filter them by address, method or status, or show errors only.
- **Page activity** shows console messages, errors and dialogs.
- **Screenshot** and **Page playback** show what was on screen. Playback shows the page rebuilt from its recorded DOM, when DOM recording was on. Nothing runs or loads in playback: scripts, handlers, frames and remote images are dropped, leaving the markup, text, field values and styles.
- **Agent** shows the steps of an AI agent, when one worked in the profile.
- **API** is the recording's API map. XHR, fetch, WebSocket calls and form posts are grouped into endpoints by method, host and path; numbers, uuids and tokens in a path become `{id}`, `{uuid}`, `{token}`. Each endpoint shows its calls, statuses, parameters, credentials (by name and kind only, never values) and the JSON fields of its requests and replies. **Compare with recording** shows which endpoints appeared or went away and what changed in the rest: statuses, parameters, fields and their types. **Save HAR** saves the recording as HAR 1.2 for DevTools and other tools; cookies, tokens and authorization headers are hidden unless **With cookies and tokens** is ticked. **Save Markdown** saves the map or the comparison as text, for example for an AI agent.
- **Archive** checks that every part of the recording file is intact.

## Turn a recording into a scenario

**Make a scenario** in the player turns the recording into a [no-code scenario](/docs/automation/scenarios/): the pages become `open` and `waitUrl` steps, clicks, ticks and choices become `click`, `check` and `select`, and each field you typed into becomes a `fill` step whose text is a variable. Check the steps, fix the JSON if needed, then **Save scenario**: it appears in **Automation → Scenarios**, ready to run in any profile. The **TypeScript** and **Python** tabs show the same steps as Playwright code to copy or save.

Actions are recorded by browser cores that support it. Typed text comes from the page's DOM recording, so turn on **Record pages' DOM to play them back** before recording; without it the fields become empty variables. Passwords and hidden values are never carried over. Mouse movement, scrolling and hovering are left out, and the dialog lists anything you should check: actions inside frames, picked files, switched tabs.
