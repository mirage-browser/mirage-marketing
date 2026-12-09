---
slug: "how-browser-window-synchronizer-works"
title: "How does a browser window synchronizer work: OS clicks or browser core?"
seoTitle: "Browser window synchronizer: OS clicks or browser core?"
description: "Compare OS coordinate mouse cloning with browser-core event synchronization: layout shifts, random pauses, per-window text input and error pauses."
answer: "OS-level synchronizers clone raw mouse coordinates and keystrokes, which break when windows overlap, scroll differently or shift layout. Browser-core synchronizers replay actions inside the engine against the DOM regardless of window position, add random pauses, type different text per window and pause a window when an element is missing."
published: "2026-12-09"
updated: "2026-12-09"
tags: ["engine", "choosing"]
author: "Mirage Browser"
---

## What is the difference between OS click cloning and browser-core sync?

Every window synchronizer lets you work in one leading browser window while several follower windows repeat your actions. The split is in how those actions travel:

| Approach | How actions are replayed | Depends on window position? |
|---|---|---|
| OS-level coordinate cloning | Hooks mouse `(x, y)` coordinates and global keyboard events across windows | Yes, requires visible, aligned windows |
| Browser-core synchronization | Sends DOM and page actions inside the browser engine itself | No, windows can overlap or sit on any monitor |

Because OS click cloning knows nothing about web elements, it treats every browser window as a dumb rectangle of pixels. Browser-core synchronization understands clicks, typing, scrolling, opened pages and tabs inside each profile.

## Why do OS-level coordinate synchronizers break on live pages?

Coordinate cloning assumes every window renders the exact same pixel at the exact same offset at the exact same millisecond. On real websites, small differences accumulate fast:

- **Overlapping or minimized windows** stop OS mouse events from reaching the target window or send clicks to whatever sits on top.
- **Different monitor resolutions or DPI scaling** shift coordinates by tens of pixels between screens.
- **Responsive layout shifts and slow ads** push buttons down in one profile while the leading window has already finished loading.
- **Scroll drift** leaves follower windows slightly above or below a button, causing clicks to land on empty margins or neighboring links.

When an OS synchronizer misses a button, it has no way to notice—it keeps clicking the wrong spot for the rest of the workflow.

## How does browser-core synchronization target elements instead of pixels?

Inside the browser core, each action in the leading window maps to an element in the Document Object Model (DOM), a scroll action, typing into a focused field or a tab event. Follower windows resolve the matching target inside their own page rather than relying on screen coordinates.

In Mirage, you pick one **Leading** window and tick the **Windows** to follow. You can still arrange windows in a **Grid** or **Cascade** so identical viewport widths keep scrolling consistent, or leave them stacked anywhere on screen. Firefox-based and Chrome-based profiles can even join the same session.

## Why do random pauses and automatic error pauses matter?

Two safeguards keep synchronized sessions from looking robotic or corrupting pages:

1. **Random pause range.** Before repeating each action, every follower window waits a random delay within the range you set, so ten profiles do not click the same button at the identical millisecond.
2. **Pause instead of guessing.** If a follower window cannot find the element, a tab fails to open, a dialog awaits an answer or the browser refuses the action, that window pauses and shows why. You can then choose **Retry**, **Skip step**, **Resume** or **Exclude** without interrupting the rest of the batch.

In Mirage, pausing a follower window when it cannot follow cannot be turned off—no window is allowed to click blindly.

## How do you enter different text in each window?

OS keystroke cloning types the exact same characters into every window. Browser-core synchronization can break out of identical typing when a form needs unique data per profile—such as different names, addresses or search queries.

With **A different text in every window**, you click a field in the leading window, paste a list of lines (one per follower window) and press **Type**. Each window receives its own string inside the targeted input.

## When should you use a synchronizer instead of no-code blocks or code?

A synchronizer is built for interactive manual work you are doing right now across a handful of open profiles. Once a routine repeats on a daily schedule, depends on conditional branches or runs on a headless server, move to blocks or Playwright code—see [Mirage synchronizer](/features/synchronizer/) and [Recorder, blocks, code or an AI agent](/blog/browser-automation-without-code/).

## Where do these facts come from?

- [Document Object Model (DOM), MDN Web Docs](https://developer.mozilla.org/en-US/docs/Web/API/Document_Object_Model)
- [Element: click event, MDN Web Docs](https://developer.mozilla.org/en-US/docs/Web/API/Element/click_event)
- [Actionability checks, Playwright documentation](https://playwright.dev/docs/actionability)
- [WebDriver specification, W3C](https://www.w3.org/TR/webdriver2/)
