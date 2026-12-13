---
title: Profiles
description: Create, launch and organize browser profiles, keep their fingerprints consistent, and move them between computers.
---

A profile is a separate browser with its own fingerprint, cookies, storage, extensions and proxy. Sites see each profile as a different computer. Open them all on the **Profiles** page.

## Create a profile

- **Quick profile** makes a profile in one click. It uses this computer's OS and no proxy.
- **New profile** opens the full form. In it you choose the name, OS, proxy, folder and tags.
- **One-time profile** opens at once. When you close it, the profile and all its data are deleted. Use it for a quick look at a site.
- **Create several…** makes up to 1000 profiles at once. You can name them by pattern: `Shop-{n:3}` gives `Shop-001`, `Shop-002` and so on. You can also make one profile per row of a CSV, TXT or XLSX file, with columns for name, proxy, cookies, tags and notes.

### Firefox or Chrome

A profile runs on Firefox or on Chrome. The **Browser** field of the form, the template and **Create several…** picks one; without a choice the profile is Firefox, or follows its template. The browser cannot be changed after the profile is created. The field appears once the Chrome core is offered for this computer. The Chrome core downloads in the background with the first Chrome profile; the footer and **Settings › Updates and core** show the progress. AI agents, the synchronizer and scripts through the Local API (Puppeteer, Selenium, Playwright) work with both.

A profile with another OS than this computer's is easier for sites to notice. Fonts, emoji and graphics are still drawn by this computer. Pick the same OS unless you have a reason not to. The form warns before it makes such a profile.

Some system fonts of the other OS cannot be shown on this computer, and the self-check names them. On Linux, Mirage adds free look-alikes of the common macOS and Windows fonts, but nothing stands in for Segoe UI and Consolas. On macOS and Windows, a profile of another OS shows none of that OS's own fonts.

## Templates

A template stores the browser, OS, proxy rule, settings, extensions, folder and tags for new profiles. Make one on the **Templates** page, or use **Save as template** on an existing profile. Cookies and history stay with that profile. **Create profiles…** in a template's menu makes profiles from it.

The proxy rule can be one proxy, no proxy, or **Proxies by tag**. With a tag, each new profile gets the least used proxy that has the tag. Every profile made from a template gets its own device fingerprint.

## Launch and stop

The ▶ button in the **Launch** column starts a profile. A profile that is still starting can be stopped too. If the launch fails, the reason appears next to the button.

If the browser core is missing or was damaged by antivirus software, a **Reinstall core** button appears there as well. See [Antivirus removed or blocked a file](../../help/antivirus/).

## Edit a profile

Click a profile's name to open the editor. Changes to the fingerprint, place and WebRTC reach a running profile at its next launch.

- **General**: name, folder, color, tags, notes and start pages (up to 20 addresses, opened at every launch).
- **Proxy**: the profile's proxy, and the IP, location, time zone and language the profile claims, taken from the last check of the proxy. See [Proxies](../proxies/).
- **Fingerprint**: the OS and the device. Devices are recorded from real computers, so their parameters fit together and are not edited one by one. **Generate new** picks another device. Sites then see a different computer, and logins tied to the old one may ask for verification again.
- **Advanced**: your own time zone, language and coordinates, which win over the proxy's. WebRTC is either **Through the proxy** (sites see the proxy's IP) or **Off**. Under **Manual device values** you can set the screen, CPU threads, media devices, canvas, WebGL, Do Not Track and Global Privacy Control. Each value is marked safe, with care or risky.
- **Extensions**: add-ons from the shared extension library.

The editor warns about values that contradict each other. Examples are a time zone of another country than the proxy's, coordinates far from the proxy's exit, or a portrait screen. **Fix: back to auto** resets such a value. **Next launch parameters** lists exactly what the browser core receives.

## Self-check

**Self-check** in a profile's menu shows what a site sees: IP and place, platform and screen, WebRTC. It also lists every inconsistency and explains why it matters. **Check inside the browser** starts the profile in the background. A local check page then confirms that the browser really applies the profile's values, that WebRTC does not leak this computer's IP, and that canvas, audio and WebGL draw the same way as last time. The check page runs on this computer and sends nothing out.

The **Consistency** column shows the score of the last self-check of each profile, 0–100: higher is better.

## Organize the list

- Filter by **Running**, **Favorites**, **Without proxy**, folders, tags and statuses.
- **Columns** chooses and orders the columns. **Save view** remembers the search, sort and columns.
- Select several profiles to act on them together. You can launch or stop them, open links in them, or change their folder, tags, status, color or proxy. You can also give them new devices or move them to the trash. Long actions show progress and the profiles that failed.
- **Action history** lists the bulk changes of the last 7 days. **Undo** puts the previous values back.

## Tasks

The **Tasks** tab in a profile's editor keeps notes of what to do in that profile. Type a **New task**, set **Remind at (optional)** if you want a reminder, and **Add**. A task with a time sends a notification when it is due, even while the profile is closed; **Remind tomorrow** moves it a day. A profile holds up to 200 tasks; **Show done tasks** brings back finished ones.

**Tasks** at the top of the **Profiles** page lists open tasks of every profile, grouped into **Overdue**, **Today**, **Later** and **No time**. The button shows how many are due today or overdue.

## Saved passwords

To bring logins from another browser or a password manager into a profile, start the profile, open its editor, and under **Advanced › Saved passwords** choose **Import from CSV…**. Mirage reads exports of Firefox, Chrome, Edge, Bitwarden, 1Password, KeePass and other managers, puts the logins straight into the profile's browser and keeps no copy of the file. The result says how many logins were added, updated or already there, and which rows were skipped. Files up to 20 MB are accepted.

## Trash

**Move to trash** keeps a profile for 30 days, then deletes it with its data. Running profiles are not moved: stop them first. In the **Trash** filter you can **Restore** a profile or **Delete forever**. **Empty trash** removes everything in it at once.

**Protect from deletion** in a profile's settings keeps it out of the trash: a bulk action, a script or the Local API skips it and says so, and a shield marks it in the list. Scripts can turn protection on (`deleteProtected: true`), but only Mirage turns it off.

## Move profiles to another computer

**Export to file…** saves the selected profiles in one encrypted file. Mirage generates a password for the file. Copy it at once and keep it apart from the file: Mirage does not store it and nobody can recover it. Proxy passwords and change-IP links go into the file only if you tick **Include proxy passwords and change-IP links**.

**Import** on the other computer opens the file. There you choose the folder, whether to keep tags, and whether to import proxies (the same proxy is not added twice). If a profile with the same fingerprint already exists there, Mirage warns you: two twins of one device are easy for sites to link.

To keep profiles in sync between computers and share them with a team, use the encrypted cloud instead of files.

## After a crash

If Mirage closes unexpectedly while profiles are open, the next start shows **Mirage was closed unexpectedly** with the list of those profiles. **Open again** reopens them with their tabs, in batches of 4 so the computer does not slow down. **Don't open** dismisses the list. One-time profiles that were open are deleted instead of offered. Nothing is offered after a normal quit.
