---
title: Synchronizer
description: Repeat clicks, typing and scrolling from one profile window in many others at once.
---

The synchronizer repeats what you do in one window in the other windows: clicks, typing, scrolling, pages and tabs. It works inside the browser core, not by moving the mouse over the screen, so the windows can sit anywhere. Firefox and Chrome profiles can be mixed in one session. In Chrome profiles a click inside an embedded frame of another site (some payment and captcha widgets) is not repeated: do that step in each window yourself.

## Start

1. Launch two or more profiles.
2. Open **Synchronizer**. Under **Windows**, tick the profiles to include and choose the **Leading** window: the one you work in. Your plan sets how many windows can be synchronized at once.
3. Optionally arrange the windows under **Window layout**: **Grid** or **Cascade** on the monitor you pick, then **Arrange**. Windows of the same size repeat scrolling more precisely.
4. Under **Repeating**, set the pause range. Before each repeated action, every window waits a random pause in this range, so the windows do not act at the same moment.
5. Press **Start synchronizing** and work in the leading window.

A small panel shows the leading window, the number of actions and the windows that wait. **Pause all windows**, **Show windows** and **Stop** are there too.

## When a window cannot follow

If a window cannot find the element the leading window used, it pauses instead of clicking at random. This cannot be turned off. The window shows why it waits: the element was not found, a tab did not open, a dialog needs an answer, or the browser refused the action. For each waiting window you can **Retry**, **Skip step**, **Resume** or **Exclude** it.

## A different text in every window

To fill a form with different data in each profile, use **A different text in every window**. Click a text field in the leading window, fill in a text for each window and press **Type**. Paste several lines to fill the rows in order.
