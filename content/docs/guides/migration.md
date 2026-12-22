---
title: Move from another antidetect browser
description: Move profiles from Dolphin Anty, AdsPower, Multilogin, GoLogin or Octo Browser with proxies, cookies, folders and tags, and preview the import first.
---

Mirage reads the profiles of Dolphin Anty, AdsPower, Multilogin X, GoLogin and Octo Browser and creates them in one step. Before anything is created you see how many profiles come across, what changes and what stays behind. The whole move can be undone with one button.

Open it from **Profiles**: **Move from another antidetect browser…** on the empty list, or the command palette (`Ctrl+K`, type "move"). You can also drop an export file on the window.

## From AdsPower

1. In AdsPower select the profiles, then **Export**, **Excel**. Tick cookies and the proxy columns.
2. In Mirage open the move, choose **AdsPower** and pick the file. XLSX, CSV and AdsPower's TXT template are read.

What comes across: the name, the remark as a note, the group as a folder, start pages (`tab`), the OS from the user agent, the proxy with its login, password and change-IP link (`proxyurl`), and cookies. The account (`platform`, `username`, `password`, `fakey`) comes across too, see [Accounts](#accounts); the platform and login also go into the note.

## From Dolphin Anty

Dolphin keeps profile settings on its server and has no export button for them, so Mirage reads them through Dolphin's API.

1. In Dolphin Anty open your personal area, then **API**, and create a token.
2. In Mirage open the move, choose **Dolphin Anty**, paste the token and press **Load profiles**.

Mirage sends the token only to `dolphin-anty-api.com`, uses it once and does not keep it. It reads up to 1000 profiles in one go. Password-protected profiles are not read and are counted in the preview.

What comes across: the name, tags, the main website as a tag, the note, the status, the OS, start pages, the proxy with its login, password and change-IP link, and the account login and password (see [Accounts](#accounts)).

Cookies are not part of Dolphin's API. Export them in Dolphin (profile menu, **Export cookies**) and drop the files on the profiles in Mirage, see [Extensions and cookies](/docs/guides/extensions-cookies/).

You can also give Mirage JSON files saved from Dolphin's API (`GET /browser_profiles/{id}`), one profile or a list per file.

## From Multilogin, GoLogin or Octo Browser

These three keep profiles on their servers, so Mirage reads them through their APIs with a token you paste. Mirage sends the token only to that service's API host (`api.multilogin.com`, `api.gologin.com`, `app.octobrowser.net`), uses it once and does not keep it. Up to 1000 profiles are read in one go; profiles the token cannot open are counted in the preview.

- Multilogin X: click “Info” at the bottom left of Multilogin and copy the API token (it works for 30 minutes), or paste an automation token. Automation needs Multilogin's Pro 10 plan or higher. The profiles you see in Multilogin come across, with their folder names.
- GoLogin: open “API & MCP” in GoLogin's sidebar, then “API”, and create a token with “New Token”. GoLogin's API is on paid plans. Cookies come across with each profile.
- Octo Browser: in the master account settings open the “Additional” tab and copy the API token. Octo's API is on the Base plan and above. Mirage reads 100 profiles per request to stay within Octo's request limits.

What comes across: the name, notes, folder (GoLogin's other folders become tags), tags, the OS, start pages, the proxy with its login, password and change-IP link, the time zone, language and geolocation where you fixed them rather than taking them from the proxy, the WebRTC mode, and the GPU, screen, threads and memory as a hint for the new device. From GoLogin also the cookies and the Facebook account it parsed for the profile (see [Accounts](#accounts)). From Multilogin a fingerprint value counts only where its setting is “Custom”: otherwise Multilogin takes it from the proxy, and so does Mirage.

Multilogin and Octo do not hand out cookies through their APIs. Export them there and drop the files on the profiles in Mirage, see [Extensions and cookies](/docs/guides/extensions-cookies/).

## The report and a repeat move

After the move Mirage counts the profiles created in full, created without some data, moved before and not created, and lists every profile worth a look with what it is missing. If the move stops halfway (the connection drops or the plan runs out), the profiles already created stay; press **Continue** to send the rest.

Mirage remembers which profile of the old browser each new one came from. Moving the same account or file again creates only the profiles that are not in Mirage yet; a profile you moved to the trash can be moved again.

## Accounts

The site login of a moved profile, its password and its 2FA key are kept encrypted on this computer with the profile. In the profile editor, **Advanced → Accounts** shows the site and the login, copies the password and shows the current 2FA code. The HUD over the profile window shows the 2FA code too; a click copies it.

At the next launch the password goes into the browser's saved passwords, so the site's sign-in form fills itself. On the Chrome core this happens once the profile has been opened at least once (the browser makes its password store on the first start), and on Windows only with Mirage's build of the core; until then, copy the password from the editor. **Forget these accounts** removes them from Mirage; passwords the browser already saved stay there. A `.mirage` file carries them only when you include saved passwords.

In a cloud profile the accounts stay on this computer until you turn on **Keep in the cloud for this profile's editors** in the **Accounts** section. Then your other computers and teammates who can edit the profile get the logins, passwords and 2FA codes, encrypted end to end. Teammates who can only run or view the profile never receive them: the server refuses to send them. If someone's access drops to run or view, Mirage deletes the copy their computer got from the cloud. **Forget these accounts** with the switch on removes them for every editor. Turning the switch off removes the cloud copy; computers that already received the accounts keep them, so change the passwords if that matters.

## What changes

Mirage does not copy the fingerprint from the file. A profile moved into Firefox gets a new consistent device of the same OS. Once the Chrome core is offered for this computer, the preview can keep Chrome profiles in Chrome: each gets a recorded real device of the same OS, the nearest to the original. In both cases it is not a copy. Sites may notice the new browser and ask you to sign in again or confirm it is you. Move a few profiles first, run a self-check and check them in your accounts before you move the rest.

## What stays behind

The preview counts each of these:

- 2FA keys that are not a base32 secret: keep them in your authenticator app;
- provider-managed rotating proxies (GoLogin's own proxies, Tor);
- SOCKS4 proxies and VPN connections: Mirage runs HTTP, HTTPS and SOCKS5 proxies;
- GoLogin cookies the API did not hand out for a profile: export them in GoLogin;
- AdsPower proxies given only by their number in AdsPower's proxy list;
- cookies cut off by Excel's cell limit: export cookies separately;
- iOS devices: they become Windows. Android ones stay Android phones when you move into the Chrome core (see [Profiles](/docs/guides/profiles/#android-phone)), each with a phone model of its own; once this computer's free phone models run out, and with the Firefox core, they become Windows too, and the report names each of them;
- a fixed time zone or language: Mirage follows the proxy's exit; set them again in the profile editor if you need them;
- extensions: Mirage does not move them; install them again from **Extensions** (Chrome versions for Chrome profiles, Firefox versions for Firefox profiles).
