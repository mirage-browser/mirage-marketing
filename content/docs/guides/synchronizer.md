---
title: Synchronizer
description: Repeat clicks, typing and scrolling from one profile window in many others at once.
---

The synchronizer repeats what you do in one window in the other windows: clicks, typing, scrolling, pages and tabs. It works inside the browser core, not by moving the mouse over the screen, so the windows can sit anywhere. Firefox and Chrome profiles can be mixed in one session. In Chrome profiles a click inside an embedded frame of another site (some payment and captcha widgets) is not repeated: do that step in each window yourself.

## Start

1. Launch two or more profiles.
2. Open **Synchronizer**. Under **Windows**, tick the profiles to include and choose the **Leading** window: the one you work in. Your plan sets how many windows can be synchronized at once.
3. Optionally arrange the windows under **Window layout**: **Grid** or **Cascade** on the monitor you pick, then **Arrange**. Windows of the same size repeat scrolling more precisely.
4. Under **Repeating**, set the pause range. Before each repeated action, every window waits a random pause in this range, so the windows do not act at the same moment. A click delay and a typing delay can be added on top: clicks and list choices then wait a little longer, and so do typing and keys.
5. Press **Start synchronizing** and work in the leading window.

What you type in the leading window is typed in the others, letter by letter. A long text you paste is pasted there too.

A small panel shows the leading window, the number of actions and the windows that wait. **Pause all windows**, **Show windows** and **Stop** are there too.

When you go back to an earlier tab in the leading window, each other window brings its own copy of that tab to the front at your next action there. A minimized Chrome window comes back for the action. When the leading window is Chrome, the keyboard comes back to its page after each repeated click, so you can keep typing there. It does not come back to the address bar: wait until the other windows have caught up before you type an address. When it is Firefox, the keyboard comes back to its window too. This needs the Firefox core 159.0-mirage.4 or newer and a single open window in the leading profile. With an older core or two windows, the keyboard stays in the Chrome window that repeated the click: lead with a Chrome profile, or type from the Synchronizer screen.

## When a window cannot follow

If a window cannot find the element the leading window used, it pauses instead of clicking at random. This cannot be turned off. The window shows why it waits: the element was not found or something covers it, a tab did not open, a dialog needs an answer, or the browser refused the action. For each waiting window you can **Retry**, **Skip step**, **Resume** or **Exclude** it.

## Text for the windows

To fill a form with different data in each profile, use **Text for the windows** on the Synchronizer screen while a session runs. First click a text field in the leading window: the text goes into that field in every window. Without a field in focus nothing is typed, in no window.

- **Same text in every window** types one text everywhere: enter it and press **Type in all**.
- **Text groups** give each window its own text. Choose the **Distribution** of a group:
  - **Set per window**: a text for each window. Paste several lines to fill the rows in order.
  - **In window order**: one text per line. The first line goes to the leading window, the next ones to the other windows in their order.
  - **Shuffled**: the same lines in a random order, drawn once. **Shuffle again** draws a new order.
  - **Random numbers**: a different whole number for every window, from **From** to **To**. If the range has fewer numbers than windows, nothing is typed. **Draw again** picks new numbers.

**Who types what** shows each window's text before anything is typed. That assignment stays with the profile: pausing, excluding or retrying a window never gives its text to another window, and a window without a text keeps what its field has. After a group is typed, the next group is ready for the next field; **Next group** moves on without typing.

Each window then shows the result of the last text: confirmed when its field holds exactly that text, not confirmed when the field holds something else (for example, the field limits the length), on hold while the window is paused, skipped or cancelled when the step was skipped or the window left the session. The texts are kept only while the session runs: they are not saved, not shown in the status or the logs, and a new session starts without them.

## Keyboard shortcuts

While a session runs, or two or more profiles are running, the synchronizer listens to keyboard shortcuts in any window, a profile's browser too. Each shortcut does what its button does on the Synchronizer screen, with the same checks: a start takes the windows, the leading window and the pauses chosen there; typing still needs a text field in focus in the leading window, and a group that was not typed stays current.

| Command                | Default shortcut |
| ---------------------- | ---------------- |
| Start synchronizing    | Alt+Shift+S      |
| Stop synchronizing     | Alt+Shift+X      |
| Restart synchronizing  | Alt+Shift+R      |
| Arrange windows        | Alt+Shift+L      |
| Type the same text     | Alt+Shift+F      |
| Type the current group | Alt+Shift+G      |
| Next group             | Alt+Shift+N      |

Restarting starts a new session with the same windows and pauses; texts and steps that waited in the old session are not carried over. When a shortcut does nothing, for example because no field is in focus, a system notification says why.

Under **Keyboard shortcuts** on the Synchronizer screen, press **Change** and then the new combination: Ctrl, Alt or Cmd with a letter, a digit or F1–F24. **Turn off** frees a shortcut, **Reset shortcuts** brings back the defaults. If another app already holds a combination, it is refused and the old shortcut stays; a shortcut another app took later is marked as taken and does nothing until you choose another one.

## What is not repeated

These limits were checked against the synchronizer itself; plan the work so the steps below are done in each window by hand.

- **Right click.** Only clicks with the main mouse button are repeated. A context menu opened in the leading window does not open in the other windows.
- **Drag and drop.** Dragging an element, a file or a slider handle is not repeated.
- **File upload.** The file you pick in the leading window is not passed to the other windows. Choose the file in each window yourself.
- **Frames from another site in Chrome profiles.** In Chrome profiles, clicks and typing inside a frame that comes from another site (an embedded payment form, sign-in or captcha) are not repeated.
- **Covered elements.** If a banner or panel covers the element in a window, that window pauses instead of clicking the banner. Close the banner in that window and press **Retry**.

## Type into one window as a person would

Sometimes one window needs a text typed by hand, at a human pace, without the synchronizer repeating it in the others. Right-click a running profile in the list and choose **Type into the window…**.

1. In the profile's window, click into the text field.
2. In the dialog, write or paste the text and press **Type**. Mirage presses the keys in that window at the profile's pace; the other windows of a synchronizer session do not repeat them.
3. Typing stops for good when the field loses focus, its tab hides or closes, or you press **Stop typing**. The dialog says how many characters went in; the rest is dropped and never typed later.

**From the profile's window itself.** Copy the text as usual, click into the field in the profile's window and press Ctrl+Shift+V (Cmd+Shift+V on a Mac), or right-click the field and choose **Type as a person**. Mirage types the system clipboard into that field at the profile's pace, in that window only. Press the shortcut again to stop. A text longer than 500 characters, or any text while Black Box records the profile, brings Mirage up with the question; **Yes, type** has the focus, so Enter answers. The text waits there for two minutes, in memory only. If the field is missing or typing stops on its own, a system notification says why, with counts only. Mirage reads the clipboard only when you press the shortcut or choose the menu item. Change the shortcut or turn it off under **Settings** → **Profiles and launch** → **Typing in profile windows**; the menu item stays. A shortcut the browser uses (such as Ctrl+T) or a synchronizer shortcut is refused and the previous one stays. While the shortcut is on, the browser in profile windows no longer pastes plain text with it. This needs Mirage's browser core 159.0-mirage.3 or later.

To move text inside one window, select it there and press **Copy selection from the window**, then click the target field and press **Type from the buffer**. The buffer belongs to that window only: it is kept in memory until the profile closes, never in the system clipboard, and **Clear the buffer** empties it at once. A password field's text is never copied.

Mirage asks before typing a text longer than 500 characters. If Black Box records the profile, it asks first. Mirage hides the typed text in the recording, in what the page sends and shows too, and takes no screenshots of the pages you type in, also after a reload or Back. A text shorter than 4 characters, such as a PIN, may stay in the recording. A site that changes the text before sending it, for example into a hash, may still leave it in the recording.

The pace is set under **Settings** → **Profiles and launch** → **Typing pace**: **Pace** and, optionally, **Characters per minute** from 60 to 900. A number outside that range stays in the field with its error and is not saved until you fix it. A profile can have its own pace in its editor; it is kept only on this device and is not part of the profile's identity.

**Where the text comes from.** The **Text** box of the dialog, the window's buffer (**Type from the buffer**), or the system clipboard when you press the shortcut or choose **Type as a person** in the profile's window. The dialog itself never reads the clipboard. The **Text** box is emptied when the dialog closes; the window's buffer lives until the profile stops, the synchronizer session ends, the window leaves the session or you clear it.

**Without a mouse.** In the profile list, move to the profile with the arrow keys and press Shift+F10 or the Menu key, then choose **Type into the window…** with the arrow keys and Enter. In the dialog, Tab moves between the text, the buffer buttons and **Type**. While Mirage types, the focus is on **Stop typing**, so Enter or Space stops it; when typing ends, the focus is back on the button you started with. When Mirage asks first, the focus is on **Yes, type**. The result is read out by a screen reader with counts only, never the text. The click into the field of the profile's window still needs the mouse, or the keyboard inside that window.

**What was checked.** The table lists what was actually run; anything not in it was not checked.

| What | Camoufox (Linux) | Chromium (Linux) | macOS, Windows |
| --- | --- | --- | --- |
| Typing into `input` and `textarea`, a field in a same-site frame | checked | checked | not checked |
| `contenteditable` (rich text editors) | checked | checked | not checked |
| English, Russian and Ukrainian letters, Shift, an emoji with a skin tone, a line break | checked | checked | not checked |
| Keyboard layouts other than US English on the computer | not checked | not checked | not checked |
| Stop when the page moves the focus, the window's buffer, a password field's text not copied | checked | checked | not checked |
| The whole dialog by keyboard, at 100 % and 200 % zoom, focus ring, WCAG 2.2 AA (axe) | checked | not run in the app | not checked |
| A screen reader speaking (Orca, NVDA, VoiceOver) | not checked: roles, names and live regions are checked instead | not checked | not checked |
| The shortcut and **Type as a person** in the field's menu inside the browser window, the question in Mirage, a second press stopping | checked (with a window manager) | not available | not checked |

What it does not do yet: it refuses a text with line breaks for a one-line field, a disabled or read-only field, and a window that a script or an agent drives. In a synchronizer session the leading window's typing is not repeated, and a following window stops repeating the leading window until the typing ends, then catches up in order. A window's buffer is emptied when the session ends or the window leaves it. English, Russian and Ukrainian letters go in as presses of their own keys; other letters, emoji and tabs go in the way an input method enters them. The page sees no paste.
