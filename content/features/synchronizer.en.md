---
slug: "synchronizer"
title: "How do I repeat the same actions in many browser windows at once?"
description: "The Mirage synchronizer repeats clicks, typing, scrolling, pages and tabs from one profile window in many others, with random pauses and a stop when a window cannot follow."
answer: "Use the Mirage synchronizer. Launch several profiles, pick one leading window and work in it: clicks, typing, scrolling, pages and tabs repeat in the other windows. It works inside the browser core, not by moving the mouse, so windows can sit anywhere. Each window waits a random pause, and a window that cannot find an element stops instead of guessing."
updated: "2026-12-22"
order: 5
demo: "sync"
---

## What does the synchronizer repeat?

Clicks, typing, scrolling, opened pages and tabs. Firefox and Chrome profiles can be mixed in one session. Because the repeat happens inside the browser core, the windows do not have to be on top or in the same place on the screen.

## How do I start a session?

1. Launch two or more profiles.
2. Open **Synchronizer**, tick the profiles under **Windows** and choose the **Leading** window.
3. Optionally arrange the windows: **Grid** or **Cascade** on the monitor you pick, then **Arrange**. Windows of the same size repeat scrolling more precisely.
4. Under **Repeating**, set the pause range. Every window waits a random pause in this range before each action, so they do not act at the same moment.
5. Press **Start synchronizing** and work in the leading window.

A small panel shows the leading window, the number of actions and the windows that wait, with **Pause all windows**, **Show windows** and **Stop**.

## What if a window cannot follow?

It pauses instead of clicking at random. This cannot be turned off. The window says why it waits: the element was not found, a tab did not open, a dialog needs an answer, or the browser refused the action. For each waiting window you choose **Retry**, **Skip step**, **Resume** or **Exclude**.

## How precise is it when the windows differ?

We measured it on our own test page with 12 buttons: six clicks in each of seven situations, in a pair of Firefox profiles and in a pair of Chrome profiles. For comparison, we checked what sits at the same coordinates in the other window at the moment of the click.

| The other window | Mirage | Same coordinates |
|---|---|---|
| Shows the same page | correct button, 12 of 12 | correct button, 10 of 12 |
| Has a narrower page | correct button, 12 of 12 | correct button, 2 of 12 |
| Is scrolled to another place | correct button, 12 of 12 | empty space, 12 of 12 |
| Draws the buttons late | correct button, 12 of 12 | empty space, 12 of 12 |
| Has another tab in front | correct button, 12 of 12 | empty space, 12 of 12 |
| Has a banner over the buttons | paused, 12 of 12 | the banner, 12 of 12 |
| Does not have this tab | paused, 12 of 12 | wrong place, 10 of 12 |

Mirage made no wrong clicks. This is a small test of clicks only: December 22, 2026, Linux, Firefox 159 and Chrome 158 profiles, a page we wrote ourselves. We did not measure other products, and we have not run it on Windows or macOS yet.

## What does it not repeat?

- Right clicks: a context menu opens only in the leading window.
- Drag and drop.
- File upload: choose the file in each window yourself.
- In Chrome profiles, clicks and typing inside a frame from another site, such as an embedded payment form or a captcha.

If Firefox leads and a Chrome window follows, a repeated click moves the keyboard to the Chrome window. In a mixed session, lead with a Chrome profile.

## How do I type different text in each window?

Use **Text for the windows**:

1. Click a text field in the leading window.
2. Fill in a text for each window under **Set per window**, or give a list with one text per line and choose **In window order** or **Shuffled**. **Random numbers** makes a number for every window.
3. Press **Type group 1**. **Text groups** keeps the texts for the next field ready, and **Type in all** sends one text to every window.

This is how you fill one form with different names, addresses or search terms in every profile.

## When is the synchronizer the right tool?

| Task | Better tool |
|---|---|
| The same manual check in ten client profiles, today | Synchronizer |
| The same steps every day on a schedule | [Scenarios without code](/features/no-code-scenarios/) |
| Logic, data from your systems, hundreds of profiles | [SDK](/features/automation-sdk/) |
| A task described in words | [AI agent](/features/ai-agents-mcp/) |

## How many windows can I synchronize?

Your plan sets how many windows can be synchronized at once; the current limits are on the [pricing page](/pricing/). Step-by-step details are in the [synchronizer guide](/docs/guides/synchronizer/).
