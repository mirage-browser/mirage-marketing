---
title: Profiles
description: Create, launch and organize browser profiles, keep their fingerprints consistent, and move them between computers.
---

A profile is a separate browser with its own fingerprint, cookies, storage, extensions and proxy. Sites see each profile as a different computer. Open them all on the **Profiles** page.

## Create a profile

- **Quick profile** makes a profile in one click. It uses this computer's OS and no proxy.
- **Create profile** opens the form. In it you choose the name, browser, OS and proxy. The folder, tags and the rest are set afterwards, in the profile list and in the profile editor.
- **One-time profile** opens at once. When you close it, the profile and all its data are deleted. Use it for a quick look at a site.
- **Create several…** makes up to 1000 profiles at once. You can name them by pattern: `Shop-{n:3}` gives `Shop-001`, `Shop-002` and so on. You can also make one profile per row of a CSV, TXT or XLSX file, with columns for name, proxy, cookies, tags and notes.

### Firefox or Chrome

A profile runs on Firefox or on Chrome. The **Browser** field of the form, the template and **Create several…** picks one; without a choice the profile is Firefox, or follows its template. The browser cannot be changed after the profile is created. The field appears once the Chrome core is offered for this computer. The Chrome core downloads in the background with the first Chrome profile; the footer and **Settings › Updates and core** show the progress. AI agents, the synchronizer and scripts through the Local API (Puppeteer, Selenium, Playwright) work with both.

A profile with another OS than this computer's is easier for sites to notice. Fonts, emoji and graphics are still drawn by this computer. Pick the same OS unless you have a reason not to. The form warns before it makes such a profile.

Some system fonts of the other OS cannot be shown on this computer, and the self-check names them. On Linux, Mirage adds free look-alikes of the fonts every Windows has and of the macOS ones, including its system font. Only GB18030 Bitmap has none, and the self-check says so. On macOS and Windows, a profile of another OS shows none of that OS's own fonts.

### Android phone

Once the Chrome core is offered for this computer, **Android** is in the OS list of the form. It makes a Chrome profile that sites see as Chrome on an Android phone: picking Android picks Chrome, and a Firefox profile cannot be a phone. The device is a real phone model, a Google Pixel from 6 to 9 or a Samsung Galaxy S24 or Z Flip6, with its own screen, pixel ratio, processor and graphics. Its values fit together and are not edited one by one: the screen and CPU threads are always the phone's, and a few other values can be set under **Advanced**. Real microphones and cameras there are this computer's devices, not a phone's.

- Pages are laid out at the phone's width, and a page without a `<meta name="viewport">` tag at 980 pixels, as on a phone.
- Pages see a touch screen: your clicks arrive as taps, hover does not happen. Scripts through the Local API get taps too.
- In a window smaller than the phone the picture is scaled down so the whole page shows; the page keeps the phone's size.
- The phone stays upright: an Android profile does not turn.

Not reproduced yet: gestures beyond a tap, such as pinch and swipe, and on macOS and Windows Android's own fonts, which Linux has. The self-check names what is missing. WebGPU is off in a phone profile, so sites see a phone without it. The page is drawn by this computer, so a site that checks graphics closely can see a desktop behind the phone. Use an Android profile where a site expects a phone, and check important flows on a real phone.

## Templates

A template stores the browser, OS, proxy rule, settings, extensions, folder and tags for new profiles. Make one on the **Templates** page, or use **Save as template** on an existing profile. Cookies and history stay with that profile. **Create profiles…** in a template's menu makes profiles from it.

The proxy rule can be one proxy, no proxy, or **Proxies by tag**. With a tag, each new profile gets the least used proxy that has the tag. If the template's proxy was deleted, or no proxy has the tag, Mirage makes no profile and says so. Every profile made from a template gets its own device fingerprint.

### Bring profiles up to date with a template

A changed template does not change profiles made from it. **Compare with profiles…** in a template's menu shows the local profiles of this computer made from it and how their start pages and tags differ from the template now. Nothing is picked for you: tick, per profile, the box in **Start pages** (the template's pages replace the profile's, in the template's order) or in **Tags** (the template's missing tags are added, the profile's own stay). Try it on one profile first if you like.

The confirmation names how many profiles change and what. Device, proxy, cookies, session, extensions and notes stay; no browser starts, and new start pages open at the next launch. A running profile, one changed after the comparison, or one in a read-only cloud copy is skipped and named in the result. Up to 1000 profiles change in one round.

Undo is in the notice for 30 seconds and in **Action history** for 7 days, also after a restart. Undo skips a profile whose pages or tags were changed again since and says how many it kept as they are. Comparing and undo are free on every plan.

## Launch and stop

The ▶ button in the **Launch** column starts a profile. A profile that is still starting can be stopped too. If the launch fails, the reason appears next to the button.

If the browser core is missing or was damaged by antivirus software, a **Reinstall core** button appears there as well. See [Antivirus removed or blocked a file](/docs/help/antivirus/).

### How many more fit in memory

Before launching many profiles at once, select them and choose **More** › **Estimate memory…** (or search for it with Ctrl+K). Estimating launches nothing. The window shows how many profiles are selected, how many are already open and how many can be estimated, then the free memory, your threshold from **Settings** › **Profiles and launch** › **Launching profiles** and the room above it.

The number of profiles that fit is a range. It comes from the recent launches of each browser core on this computer that had the computer to themselves. A core needs three such launches before Mirage gives a number. Until then the window offers to launch one named profile, which adds a measurement. With the free memory check turned off, or when memory cannot be read, there is no estimate, and launching works as usual.

Under **First group** you can untick profiles; you cannot add one. **Launch ticked** starts only the ticked ones, after Mirage checks memory and access again. An estimate can be confirmed once, within 30 seconds. If it has expired, the profiles changed or free memory dropped, nothing starts and a new estimate appears to confirm. One group takes at most 1 000 profiles.

The started profiles leave the selection, and the rest stay selected for the next estimate. If a profile of the group fails to open, or you cancel the launch, the ones that did not open come back into the selection. If you selected something else in the meantime, they do not. Cancelling closes no browser that has already opened.

## Edit a profile

Click a profile's name to open the editor. Changes to the fingerprint, place and WebRTC reach a running profile at its next launch.

- **General**: name, folder, color, tags, notes and start pages (up to 20 addresses, opened at every launch).
- **Proxy**: the profile's proxy, and the IP, location, time zone and language the profile claims, taken from the last check of the proxy. See [Proxies](/docs/guides/proxies/).
- **Fingerprint**: the OS and the device. Devices are recorded from real computers, so their parameters fit together and are not edited one by one. **Generate new** picks another device. Sites then see a different computer, and logins tied to the old one may ask for verification again.
- **Advanced**: your own time zone, language and coordinates, which win over the proxy's. WebRTC is either **Through the proxy** (sites see the proxy's IP) or **Off**. Under **Manual device values** you can set the screen, CPU threads, media devices, canvas, WebGL, Do Not Track and Global Privacy Control. Each value is marked safe, with care or risky.
- **Extensions**: add-ons from the shared extension library.

The editor warns about values that contradict each other. Examples are a time zone of another country than the proxy's, coordinates far from the proxy's exit, or a portrait screen. **Fix: back to auto** resets such a value. **Next launch parameters** lists exactly what the browser core receives.

### Protected video (DRM)

Netflix, Spotify and other services play only in a browser with DRM. A Firefox profile uses Google's Widevine for it, as an ordinary Firefox does. Mirage does not ship the module: the browser downloads it from Google when a site first asks for it, about 22 MB through the profile's proxy, and keeps it in the profile. When that profile is closed, Mirage makes a copy for the other profiles on this computer, so they do not download it again for 30 days.

- When the profile's OS is this computer's, on macOS and Windows, DRM works at once.
- When it is another OS, and in every Linux profile, DRM is off at first, as in Firefox on Linux. The site gets an ordinary refusal, and the browser shows a bar with an "Enable DRM" button.
- To turn it on or off by hand, open the browser's settings in the profile's window and find "Play DRM-controlled content" under "General". The choice stays with the profile on this computer. A new device with another OS resets it.

With DRM on, any site can learn the real OS of this computer from the module, without asking you. In a profile of another OS this gives the profile away. Turn DRM on there only if you accept that.

Whether a service plays, and in what quality, is up to the service. Mirage has no agreement with them.

### Preview at iPhone sizes

On the **Fingerprint** tab of a Chrome profile, **iPhone size** lays pages out at an iPhone's size and pixel ratio, with touch instead of the mouse. Use it to see whether a form or a menu of your site fits a phone. The editor shows the **Page size** in CSS pixels, the **Pixel ratio** and the **Engine** that draws the page.

- **Portrait** and **Landscape** turn the phone. A running profile turns at once: its tabs are not reloaded, so typed text stays. A new size applies at the next launch.
- A page without a `<meta name="viewport">` tag is laid out 980 pixels wide and scaled down, as on an iPhone.
- The User-Agent and the OS of the profile stay as they are: this is a layout preview, not an iPhone identity.
- In a window smaller than the phone the picture is scaled down so the whole page shows; the page keeps the iPhone's size. The scale follows a resized window within a second.
- A Firefox profile cannot have it: Firefox cannot emulate a touch screen in its tabs. The editor says so before anything starts.
- **Off: an ordinary window** turns it off.

The preview runs Chrome's engine, not Safari. WebKit rendering, the on-screen keyboard covering a bottom button, safe areas around the notch and system gestures are not reproduced. Check those in Safari on an iPhone before a release.

## Self-check

**Self-check** in a profile's menu shows what a site sees: IP and place, platform and screen, WebRTC. It also lists every inconsistency and explains why it matters. **Check inside the browser** starts the profile in the background. A local check page then confirms that the browser really applies the profile's values, that WebRTC does not leak this computer's IP, and that canvas, audio and WebGL draw the same way as last time. The check page runs on this computer and sends nothing out. Audio is usually the same in all your Firefox profiles. That does not link them: every Firefox on the same kind of processor gives that value.

The **Consistency** column shows the score of the last self-check of each profile, 0–100: higher is better. To repeat the check on a page of your own and read its levels, see [Check a profile on your own page](/docs/guides/check-page/).

## Profile history

**History** in a profile's menu, or the **History** button in its editor, shows what happened to the profile, newest first. It gathers four sources in one list:

- **This device**: launches, automation, exports and changes made here. They stay on this computer; a row marked **Not sent to the team yet** reaches the team journal at the next sync.
- **Team journal**: what every member did with a team profile, as the server keeps it. Roles with the right to view the journal see these rows, by default the owner, admins and managers; a role without the right to view the journal sees a note that says so instead. How long the journal keeps rows depends on the team's plan.
- **Version history** and **Settings versions**: saved versions of the profile's files and of its settings. **Details** shows what a settings version changed.
- **Black Box**: recordings of the profile's sessions. A recording stays on the device that made it.

Filter by **Type**, **Source**, **Member** (team profiles) and period. A row links to what proves it: **Open recording** jumps to that moment, **Open in agent journal** to the agent's line, **Open in version history** to the version. A link marked **by time** was matched by time within the same run of the profile, because the event did not name the recording. When the recording or the agent line is on another device or was deleted, the row says so instead of a link. Details sealed with a team key version this device does not have are marked as sealed; that is not the same as lacking the right to see them.

## Organize the list

- Filter by **Running**, **Favorites**, **Without proxy**, folders, tags and statuses.
- **Columns** chooses and orders the columns. **Save view** remembers the search, sort and columns.
- Select several profiles to act on them together. You can launch or stop them, open links in them, or change their folder, tags, status, color or proxy. You can also give them new devices or move them to the trash. Long actions show progress and the profiles that failed.
- **Action history** lists the bulk changes of the last 7 days. **Undo** puts the previous values back and leaves alone what you changed again since. Undoing a bulk creation moves cloud profiles and those you have already opened to the trash and deletes the rest.

## Tasks

The **Tasks** tab in a profile's editor keeps notes of what to do in that profile. Type a **New task**, set **Remind at (optional)** if you want a reminder, and **Add**. A task with a time sends a notification when it is due, even while the profile is closed; **Remind tomorrow** moves it a day. A profile holds up to 200 tasks; **Show done tasks** brings back finished ones.

**Tasks** at the top of the **Profiles** page lists open tasks of every profile, grouped into **Overdue**, **Today**, **Later** and **No time**. The button shows how many are due today or overdue.

## Saved passwords

To bring logins from another browser or a password manager into a profile, start the profile, open its editor, and under **Advanced › Saved passwords** choose **Import from CSV…**. Mirage reads exports of Firefox, Chrome, Edge, Bitwarden, 1Password, KeePass and other managers, puts the logins straight into the profile's browser and keeps no copy of the file. The result says how many logins were added, updated or already there, and which rows were skipped. Files up to 20 MB are accepted.

## Trash

**Move to trash** keeps a profile for 30 days, then deletes it with its data. Running profiles are not moved: stop them first. In the **Trash** filter you can **Restore** a profile or **Delete forever**. **Empty trash** removes everything in it at once.

**Protect from deletion** in a profile's settings keeps it out of the trash: a bulk action, a script or the Local API skips it and says so, and a shield marks it in the list. Scripts can turn protection on (`deleteProtected: true`), but only Mirage turns it off.

### Check before a large cleanup

Select profiles, then **More** › **Disk space** (or search for it with Ctrl+K). The window shows how much room each local profile and its Black Box recordings take on this computer; measuring changes nothing, and moving profiles to the trash frees no space until they are deleted for good.

Under **Change these profiles**, **Add to favorites** and **Move to the trash** first check the whole selection, rows off screen included. You see how many profiles change, which ones stay and why (already a favorite, open, or protected from deletion), and for the trash how many days profiles stay there. Nothing changes until you confirm, and a check holds for five minutes. One action changes at most 1 000 profiles: select fewer if Mirage asks you to.

After the change, **Undo** puts it back within 30 seconds, and the history keeps it longer. Undoing a move to the trash leaves a profile you restored and trashed again since. **Select the ones left** makes the open or protected profiles the selection, so you can check them again; nothing is repeated on its own. A profile that is no longer in the list is not selected, and a notice says how many there are: if your search or filter hides them, clear it.

## Move profiles to another computer

**Export to file…** saves the selected profiles in one encrypted file. Mirage generates a password for the file. Copy it at once and keep it apart from the file: Mirage does not store it and nobody can recover it. Proxy passwords and change-IP links go into the file only if you tick **Include proxy passwords and change-IP links**.

**Import** on the other computer opens the file. There you choose the folder, whether to keep tags, and whether to import proxies (the same proxy is not added twice). If a profile with the same fingerprint already exists there, Mirage warns you: two twins of one device are easy for sites to link.

To keep profiles in sync between computers and share them with a team, use the encrypted cloud instead of files.

## After a crash

If Mirage closes unexpectedly while profiles are open, the next start shows **Mirage was closed unexpectedly** with the list of those profiles. **Open again** reopens them with their tabs, in batches of 4 so the computer does not slow down. **Don't open** dismisses the list. One-time profiles that were open are deleted instead of offered. Nothing is offered after a normal quit.
