---
title: "Local API reference"
description: "REST endpoints of the Mirage Browser desktop app for automation: profiles, start and stop."
---

<!-- Generated. Do not edit by hand: the private source is the truth. -->

REST API of the Mirage desktop app on 127.0.0.1. Authenticate with `Authorization: Bearer <key>`; the port is random unless fixed in settings and is published in `<dataDir>/automation/local-api.json`. Errors follow RFC 9457 with a machine `code`. When `features` of `GET /v1/` names `revisions`, what you read carries a `revision`: send it back as `expectedRevision`, and the change is made only if nobody changed the object since. Otherwise the answer is 409 with reason `revision_changed`. A Mirage without that feature ignores the parameter of `DELETE`, so look at `features` first.

- Version: `1`
- Base URL: `http://127.0.0.1:{port}`
- Or the app's Unix socket, when **Automation → API and keys → Connection** is *Unix socket* (macOS, Linux): `unix:<dataDir>/automation/local-api.sock`, owner-only, no TCP port; send `Host: localhost`. When that path is too long for a socket, the app opens one in the temp folder; `socketPath` in `<dataDir>/automation/local-api.json` always names the current one. The SDKs and the CLI take it as `unix:/path/to/local-api.sock`.
- Authentication: `Authorization: Bearer <key>` on every request.

## `GET /v1/`

API version and what the calling key may do

**Responses**

- `200`: [`LocalApiInfo`](#localapiinfo)
- `401`: [`Problem`](#problem)

## `GET /v1/profiles`

List profiles, newest change first; `q` searches name and notes

| Parameter | In | Type | Required | Notes |
|---|---|---|---|---|
| `q` | query | `string` | no | Max length 200. |
| `sort` | query | `"name"`, `"updatedAt"`, `"createdAt"`, `"lastLaunchedAt"` | no | Default `"updatedAt"`. |
| `dir` | query | `"asc"`, `"desc"` | no | Default `"desc"`. |
| `limit` | query | `integer` | no | Default `100`. Min 1. Max 500. |
| `offset` | query | `integer` | no | Default `0`. Min 0. |
| `scope` | query | `"all"`, `"running"`, `"trash"` | no | Default `"all"`. |
| `folderId` | query | `string` | no | Min length 1. Max length 64. |
| `tagId` | query | `string` | no | Min length 1. Max length 64. |
| `status` | query | `string` | no | Min length 1. Max length 40. |

**Responses**

- `200`: [`ProfileList`](#profilelist)
- `400`: [`Problem`](#problem)
- `401`: [`Problem`](#problem)
- `403`: [`Problem`](#problem)
- `404`: [`Problem`](#problem)

## `POST /v1/profiles`

Create a local profile with its browser (`coreKind`), OS, proxy, folder, tags, notes or template; `temporary` makes a one-time profile, deleted when its session ends

**Request body**

| Field | Type | Required | Notes |
|---|---|---|---|
| `name` | `string` | yes | Min length 1. Max length 120. |
| `temporary` | `boolean` | no |  |
| `os` | `"windows"`, `"macos"`, `"linux"`, `"android"` | no |  |
| `coreKind` | `"camoufox"`, `"chromium"` | no |  |
| `notes` | `string` | no | Max length 10000. |
| `proxyId` | `string` or `null` | no |  |
| `folderId` | `string` or `null` | no |  |
| `tagIds` | array of `string` | no |  |
| `templateId` | `string` | no | Min length 1. Max length 64. |
| `settings` | `object` | no |  |
| `settings.webrtc` | `"proxy"`, `"disabled"`, `"real"` | no |  |
| `settings.timezone` | `string` or `null` | no |  |
| `settings.locale` | `string` or `null` | no |  |
| `settings.geolocation` | `object` or `null` | no |  |
| `settings.startUrls` | array of `string` (uri) | no |  |
| `settings.device` | `object` | no |  |
| `settings.device.screen` | `object` or `null` | no |  |
| `settings.device.cores` | `integer` or `null` | no |  |
| `settings.device.pinCores` | `boolean` | no |  |
| `settings.device.mediaDevices` | `"auto"`, `"none"`, `"real"` | no |  |
| `settings.device.canvas` | `"placeholder"`, `"real"` | no |  |
| `settings.device.webgl` | `"auto"`, `"off"` | no |  |
| `settings.device.doNotTrack` | `boolean` | no |  |
| `settings.device.globalPrivacyControl` | `boolean` | no |  |
| `settings.device.images` | `"auto"`, `"off"` | no |  |
| `settings.device.video` | `"auto"`, `"off"` | no |  |
| `settings.deleteProtected` | `boolean` | no |  |
| `settings.proxyPool` | `string` or `null` | no |  |
| `settings.iphonePreview` | `object` or `null` | no |  |

**Responses**

- `201`: [`Profile`](#profile)
- `400`: [`Problem`](#problem)
- `401`: [`Problem`](#problem)
- `403`: [`Problem`](#problem)
- `404`: [`Problem`](#problem)
- `503`: [`Problem`](#problem)

## `GET /v1/profiles/{id}`

Read it before the profile's settings or extensions when you mean to change them with `expectedRevision`: its `revision` covers them too.

| Parameter | In | Type | Required | Notes |
|---|---|---|---|---|
| `id` | path | `string` | yes | Min length 1. Max length 64. |

**Responses**

- `200`: [`ProfileWithRevision`](#profilewithrevision)
- `400`: [`Problem`](#problem)
- `401`: [`Problem`](#problem)
- `403`: [`Problem`](#problem)
- `404`: [`Problem`](#problem)

## `PATCH /v1/profiles/{id}`

Change name, notes, status, proxy, folder or tags; only the fields present change

With `expectedRevision` everything changes at once, or nothing does: 409 when the profile, its settings, tags or extensions changed since you read that revision.

| Parameter | In | Type | Required | Notes |
|---|---|---|---|---|
| `id` | path | `string` | yes | Min length 1. Max length 64. |

**Request body**

| Field | Type | Required | Notes |
|---|---|---|---|
| `expectedRevision` | `string` | no | Min length 1. Max length 100. |
| `name` | `string` | no | Min length 1. Max length 120. |
| `notes` | `string` | no | Max length 10000. |
| `status` | `string` or `null` | no |  |
| `proxyId` | `string` or `null` | no |  |
| `folderId` | `string` or `null` | no |  |
| `tagIds` | array of `string` | no |  |
| `deleteProtected` | `boolean` | no |  |
| `settings` | `object` | no |  |
| `settings.webrtc` | `"proxy"`, `"disabled"`, `"real"` | no |  |
| `settings.timezone` | `string` or `null` | no |  |
| `settings.locale` | `string` or `null` | no |  |
| `settings.geolocation` | `object` or `null` | no |  |
| `settings.startUrls` | array of `string` (uri) | no |  |
| `settings.device` | `object` | no |  |
| `settings.device.screen` | `object` or `null` | no |  |
| `settings.device.cores` | `integer` or `null` | no |  |
| `settings.device.pinCores` | `boolean` | no |  |
| `settings.device.mediaDevices` | `"auto"`, `"none"`, `"real"` | no |  |
| `settings.device.canvas` | `"placeholder"`, `"real"` | no |  |
| `settings.device.webgl` | `"auto"`, `"off"` | no |  |
| `settings.device.doNotTrack` | `boolean` | no |  |
| `settings.device.globalPrivacyControl` | `boolean` | no |  |
| `settings.device.images` | `"auto"`, `"off"` | no |  |
| `settings.device.video` | `"auto"`, `"off"` | no |  |
| `settings.deleteProtected` | `boolean` | no |  |
| `settings.proxyPool` | `string` or `null` | no |  |
| `settings.iphonePreview` | `object` or `null` | no |  |

**Responses**

- `200`: [`ProfileWithRevision`](#profilewithrevision)
- `400`: [`Problem`](#problem)
- `401`: [`Problem`](#problem)
- `403`: [`Problem`](#problem)
- `404`: [`Problem`](#problem)
- `409`: [`Problem`](#problem)
- `503`: [`Problem`](#problem)

## `DELETE /v1/profiles/{id}`

Move the profile to the trash; `restore` brings it back until the trash empties

A running profile is not deleted (409): stop it first. Profiles under an agent policy are deleted in the app.

| Parameter | In | Type | Required | Notes |
|---|---|---|---|---|
| `id` | path | `string` | yes | Min length 1. Max length 64. |

**Responses**

- `200`: [`ProfileDeleteResult`](#profiledeleteresult)
- `400`: [`Problem`](#problem)
- `401`: [`Problem`](#problem)
- `403`: [`Problem`](#problem)
- `404`: [`Problem`](#problem)
- `409`: [`Problem`](#problem)
- `503`: [`Problem`](#problem)

## `GET /v1/profiles/{id}/settings`

Launch settings the profile's next start uses: proxy pool, WebRTC, region, device values

| Parameter | In | Type | Required | Notes |
|---|---|---|---|---|
| `id` | path | `string` | yes | Min length 1. Max length 64. |

**Responses**

- `200`: [`ProfileSettings`](#profilesettings)
- `400`: [`Problem`](#problem)
- `401`: [`Problem`](#problem)
- `403`: [`Problem`](#problem)
- `404`: [`Problem`](#problem)

## `POST /v1/profiles/{id}/restore`

Bring a profile back from the trash

| Parameter | In | Type | Required | Notes |
|---|---|---|---|---|
| `id` | path | `string` | yes | Min length 1. Max length 64. |

**Responses**

- `200`: [`Profile`](#profile)
- `400`: [`Problem`](#problem)
- `401`: [`Problem`](#problem)
- `403`: [`Problem`](#problem)
- `404`: [`Problem`](#problem)
- `503`: [`Problem`](#problem)

## `PUT /v1/profiles/{id}/storage`

Make the profile cloud (personal or a team workspace) or local again

Cloud needs a runner signed in to an account whose vault is open (409 with reason `vault` otherwise). A team takes it only from a role that may add profiles there (403 with reason `team_permission`); a profile that was cloud in another workspace does not move (409 with reason `workspace_move`). One-time profiles stay local.

| Parameter | In | Type | Required | Notes |
|---|---|---|---|---|
| `id` | path | `string` | yes | Min length 1. Max length 64. |

**Request body**

| Field | Type | Required | Notes |
|---|---|---|---|
| `storage` | `"local"`, `"cloud"` | yes |  |
| `workspaceId` | `string` (uuid) | no |  |

**Responses**

- `200`: [`Profile`](#profile)
- `400`: [`Problem`](#problem)
- `401`: [`Problem`](#problem)
- `403`: [`Problem`](#problem)
- `404`: [`Problem`](#problem)
- `409`: [`Problem`](#problem)
- `503`: [`Problem`](#problem)

## `GET /v1/folders`

Folders of the profile list, with their parent and how many profiles each holds

**Responses**

- `200`: [`FolderList`](#folderlist)
- `400`: [`Problem`](#problem)
- `401`: [`Problem`](#problem)
- `403`: [`Problem`](#problem)
- `404`: [`Problem`](#problem)
- `503`: [`Problem`](#problem)

## `GET /v1/tags`

Tags with how many profiles carry each

**Responses**

- `200`: [`TagList`](#taglist)
- `400`: [`Problem`](#problem)
- `401`: [`Problem`](#problem)
- `403`: [`Problem`](#problem)
- `404`: [`Problem`](#problem)
- `503`: [`Problem`](#problem)

## `GET /v1/profiles/{id}/cookies`

Export the profile's cookies as JSON, Netscape or Base64

| Parameter | In | Type | Required | Notes |
|---|---|---|---|---|
| `format` | query | `"json"`, `"netscape"`, `"base64"` | no | Default `"json"`. |
| `domains` | query | `string` | no | Max length 20000. |
| `id` | path | `string` | yes | Min length 1. Max length 64. |

**Responses**

- `200`: [`CookieExport`](#cookieexport)
- `400`: [`Problem`](#problem)
- `401`: [`Problem`](#problem)
- `403`: [`Problem`](#problem)
- `404`: [`Problem`](#problem)
- `503`: [`Problem`](#problem)

## `POST /v1/profiles/{id}/cookies`

Import cookies (JSON, Netscape or Base64): into the running browser at once, otherwise at its next start

| Parameter | In | Type | Required | Notes |
|---|---|---|---|---|
| `id` | path | `string` | yes | Min length 1. Max length 64. |

**Request body**

| Field | Type | Required | Notes |
|---|---|---|---|
| `text` | `string` | yes | Min length 1. Max length 50000000. |
| `mode` | `"add"`, `"replace"` | no | Default `"add"`. |

**Responses**

- `200`: [`CookieImportResult`](#cookieimportresult)
- `400`: [`Problem`](#problem)
- `401`: [`Problem`](#problem)
- `403`: [`Problem`](#problem)
- `404`: [`Problem`](#problem)
- `503`: [`Problem`](#problem)

## `POST /v1/profiles/{id}/start`

Start the profile (or reuse it if it already runs) and return a Playwright endpoint; `firefox.connect(automation.wsEndpoint)` (`chromium.connect` for a Chromium profile) then sees the profile as `browser.contexts()[0]`; a Chromium profile also has `cdpEndpoint`, and `debuggerAddress` when started with `debugger: true`

| Parameter | In | Type | Required | Notes |
|---|---|---|---|---|
| `id` | path | `string` | yes | Min length 1. Max length 64. |

**Request body**

| Field | Type | Required | Notes |
|---|---|---|---|
| `headless` | `boolean` | no | Default `false`. |
| `automation` | `boolean` | no | Default `true`. |
| `debugger` | `boolean` | no | Default `false`. |
| `sendOnce` | `boolean` | no | Default `false`. |

**Responses**

- `200`: [`ProfileStartResult`](#profilestartresult)
- `400`: [`Problem`](#problem)
- `401`: [`Problem`](#problem)
- `403`: [`Problem`](#problem)
- `404`: [`Problem`](#problem)
- `409`: [`Problem`](#problem)
- `429`: [`Problem`](#problem)
- `503`: [`Problem`](#problem)

## `POST /v1/profiles/{id}/stop`

Close the browser gracefully; resolves when it has exited

| Parameter | In | Type | Required | Notes |
|---|---|---|---|---|
| `id` | path | `string` | yes | Min length 1. Max length 64. |

**Responses**

- `200`: [`Profile`](#profile)
- `400`: [`Problem`](#problem)
- `401`: [`Problem`](#problem)
- `403`: [`Problem`](#problem)
- `404`: [`Problem`](#problem)
- `409`: [`Problem`](#problem)
- `503`: [`Problem`](#problem)

## `POST /v1/profiles/{id}/open-urls`

Open links in new tabs of the running profile; its open tabs stay

The site rules come first, as for any run without a person: a robots.txt refusal, an owner's request or an unreachable robots.txt answers 403 `blocked_by_site_policy` with the findings, and no tab opens. A site a person marked in the app as theirs opens.

| Parameter | In | Type | Required | Notes |
|---|---|---|---|---|
| `id` | path | `string` | yes | Min length 1. Max length 64. |

**Request body**

| Field | Type | Required | Notes |
|---|---|---|---|
| `urls` | array of `string` | yes |  |

**Responses**

- `200`: [`OpenUrlsResult`](#openurlsresult)
- `400`: [`Problem`](#problem)
- `401`: [`Problem`](#problem)
- `403`: [`Problem`](#problem)
- `404`: [`Problem`](#problem)
- `409`: [`Problem`](#problem)
- `503`: [`Problem`](#problem)

## `POST /v1/profiles/{id}/markers`

Put a mark with an optional note in the profile's Black Box recording

The mark appears on the recording's timeline with a screenshot of the active page. 404 when the profile is not being recorded.

| Parameter | In | Type | Required | Notes |
|---|---|---|---|---|
| `id` | path | `string` | yes | Min length 1. Max length 64. |

**Request body**

| Field | Type | Required | Notes |
|---|---|---|---|
| `text` | `string` | no | Max length 1000. |

**Responses**

- `200`: [`MarkerResult`](#markerresult)
- `400`: [`Problem`](#problem)
- `401`: [`Problem`](#problem)
- `403`: [`Problem`](#problem)
- `404`: [`Problem`](#problem)
- `503`: [`Problem`](#problem)

## `GET /v1/profiles/{id}/cookies/count`

How many cookies the profile has, and nothing else about them

Takes the scope `cookies:count`; exporting cookies does not come with it. Nothing is started or changed. 0 means there are none: when they cannot be read the answer is 503 with reason `cookies_unreadable`, or `cookies_not_here` for a cloud profile whose data is not on this device, and 409 while the browser starts or closes. A running profile counts session cookies too. A cloud profile is counted as it was when last open here. `features` of `GET /v1/` names `cookie-count` where this works.

| Parameter | In | Type | Required | Notes |
|---|---|---|---|---|
| `id` | path | `string` | yes | Min length 1. Max length 64. |

**Responses**

- `200`: [`CookieCount`](#cookiecount)
- `400`: [`Problem`](#problem)
- `401`: [`Problem`](#problem)
- `403`: [`Problem`](#problem)
- `404`: [`Problem`](#problem)
- `409`: [`Problem`](#problem)
- `503`: [`Problem`](#problem)

## `GET /v1/profiles/{id}/recordings`

The profile's Black Box recordings: the running one first, then the newest

Takes the scope `recordings:read`. Addresses, texts, screenshots and requests stay in the app. `features` of `GET /v1/` names `recordings` where this works.

| Parameter | In | Type | Required | Notes |
|---|---|---|---|---|
| `limit` | query | `integer` | no | Default `100`. Min 1. Max 500. |
| `id` | path | `string` | yes | Min length 1. Max length 64. |

**Responses**

- `200`: [`RecordingList`](#recordinglist)
- `400`: [`Problem`](#problem)
- `401`: [`Problem`](#problem)
- `403`: [`Problem`](#problem)
- `404`: [`Problem`](#problem)
- `409`: [`Problem`](#problem)
- `503`: [`Problem`](#problem)

## `GET /v1/profiles/{id}/recordings/{recordingId}/events`

What happened in a recording, by kind and time only

Pages, errors, sign-ins, captchas, lost connections, marks and the like, in order. Takes the scope `recordings:read`. A running recording answers with what it has so far.

| Parameter | In | Type | Required | Notes |
|---|---|---|---|---|
| `id` | path | `string` | yes | Min length 1. Max length 64. |
| `recordingId` | path | `string` | yes | Min length 1. Max length 128. |

**Responses**

- `200`: [`RecordingEvents`](#recordingevents)
- `400`: [`Problem`](#problem)
- `401`: [`Problem`](#problem)
- `403`: [`Problem`](#problem)
- `404`: [`Problem`](#problem)
- `409`: [`Problem`](#problem)
- `503`: [`Problem`](#problem)

## `GET /v1/profiles/{id}/recording`

Whether the profile is recorded when it runs, and whether it is being recorded now

| Parameter | In | Type | Required | Notes |
|---|---|---|---|---|
| `id` | path | `string` | yes | Min length 1. Max length 64. |

**Responses**

- `200`: [`RecordingStatus`](#recordingstatus)
- `400`: [`Problem`](#problem)
- `401`: [`Problem`](#problem)
- `403`: [`Problem`](#problem)
- `404`: [`Problem`](#problem)
- `409`: [`Problem`](#problem)
- `503`: [`Problem`](#problem)

## `PUT /v1/profiles/{id}/recording`

Turn the profile's recording on or off; a running profile follows in a few seconds

Takes the scope `recordings:write`, which reads nothing. A team's rule comes first: 403 when it forbids recording, and `enabled` stays true when it or the profile's template asks for it. Recordings already made stay.

| Parameter | In | Type | Required | Notes |
|---|---|---|---|---|
| `id` | path | `string` | yes | Min length 1. Max length 64. |

**Request body**

| Field | Type | Required | Notes |
|---|---|---|---|
| `enabled` | `boolean` | yes |  |

**Responses**

- `200`: [`RecordingSwitch`](#recordingswitch)
- `400`: [`Problem`](#problem)
- `401`: [`Problem`](#problem)
- `403`: [`Problem`](#problem)
- `404`: [`Problem`](#problem)
- `409`: [`Problem`](#problem)
- `503`: [`Problem`](#problem)

## `GET /v1/proxies`

List proxies with their last check; passwords are never returned

| Parameter | In | Type | Required | Notes |
|---|---|---|---|---|
| `q` | query | `string` | no | Max length 200. |
| `status` | query | `"ok"`, `"slow"`, `"dead"`, `"unchecked"` | no |  |
| `tag` | query | `string` | no | Max length 40. |

**Responses**

- `200`: [`ProxyList`](#proxylist)
- `400`: [`Problem`](#problem)
- `401`: [`Problem`](#problem)
- `403`: [`Problem`](#problem)
- `404`: [`Problem`](#problem)
- `503`: [`Problem`](#problem)

## `POST /v1/proxies`

**Request body**

| Field | Type | Required | Notes |
|---|---|---|---|
| `name` | `string` | no | Max length 120. |
| `type` | `"http"`, `"https"`, `"socks5"`, `"ssh"`, `"tunnel"` | yes |  |
| `host` | `string` | yes | Min length 1. Max length 253. |
| `port` | `integer` | yes | Min 1. Max 65535. |
| `username` | `string` | no | Max length 255. |
| `password` | `string` | no | Max length 255. |
| `privateKey` | `string` | no | Max length 16384. |
| `passphrase` | `string` | no | Max length 1024. |
| `hostKey` | `string` | no |  |
| `tunnel` | `string` | no | Max length 65536. |
| `changeIpUrl` | `string` (uri) | no | Max length 2000. |
| `rotateOnLaunch` | `boolean` | no |  |
| `rotateEveryMin` | `integer` or `null` | no |  |
| `tags` | array of `string` | no |  |

**Responses**

- `201`: [`Proxy`](#proxy)
- `400`: [`Problem`](#problem)
- `401`: [`Problem`](#problem)
- `403`: [`Problem`](#problem)
- `404`: [`Problem`](#problem)
- `503`: [`Problem`](#problem)

## `POST /v1/proxies/import`

Add proxies from a pasted list (one per line, common formats); checks them by default

**Request body**

| Field | Type | Required | Notes |
|---|---|---|---|
| `text` | `string` | yes | Max length 1000000. |
| `defaultType` | `"http"`, `"https"`, `"socks5"`, `"ssh"` | no | Default `"http"`. |
| `tags` | array of `string` | no | Default `[]`. |
| `skipDuplicates` | `boolean` | no | Default `true`. |
| `check` | `boolean` | no | Default `true`. |

**Responses**

- `200`: [`ProxyImportResult`](#proxyimportresult)
- `400`: [`Problem`](#problem)
- `401`: [`Problem`](#problem)
- `403`: [`Problem`](#problem)
- `404`: [`Problem`](#problem)
- `503`: [`Problem`](#problem)

## `GET /v1/proxies/{id}`

| Parameter | In | Type | Required | Notes |
|---|---|---|---|---|
| `id` | path | `string` | yes | Min length 1. Max length 64. |

**Responses**

- `200`: [`Proxy`](#proxy)
- `400`: [`Problem`](#problem)
- `401`: [`Problem`](#problem)
- `403`: [`Problem`](#problem)
- `404`: [`Problem`](#problem)
- `503`: [`Problem`](#problem)

## `PATCH /v1/proxies/{id}`

Change a proxy; `null` clears the login, password or change-IP link

| Parameter | In | Type | Required | Notes |
|---|---|---|---|---|
| `id` | path | `string` | yes | Min length 1. Max length 64. |

**Request body**

| Field | Type | Required | Notes |
|---|---|---|---|
| `name` | `string` | no | Max length 120. |
| `type` | `"http"`, `"https"`, `"socks5"`, `"ssh"`, `"tunnel"` | no |  |
| `host` | `string` | no | Min length 1. Max length 253. |
| `port` | `integer` | no | Min 1. Max 65535. |
| `username` | `string` or `null` | no |  |
| `password` | `string` or `null` | no |  |
| `privateKey` | `string` or `null` | no |  |
| `passphrase` | `string` or `null` | no |  |
| `hostKey` | `string` or `null` | no |  |
| `tunnel` | `string` | no | Max length 65536. |
| `changeIpUrl` | `string` (uri) or `null` | no |  |
| `rotateOnLaunch` | `boolean` | no |  |
| `rotateEveryMin` | `integer` or `null` | no |  |
| `tags` | array of `string` | no |  |

**Responses**

- `200`: [`Proxy`](#proxy)
- `400`: [`Problem`](#problem)
- `401`: [`Problem`](#problem)
- `403`: [`Problem`](#problem)
- `404`: [`Problem`](#problem)
- `503`: [`Problem`](#problem)

## `DELETE /v1/proxies/{id}`

Delete a proxy; its profiles switch to `replaceWith` or run without a proxy

| Parameter | In | Type | Required | Notes |
|---|---|---|---|---|
| `replaceWith` | query | `string` | no | Min length 1. Max length 64. |
| `id` | path | `string` | yes | Min length 1. Max length 64. |

**Responses**

- `200`: [`ProxyDeleteResult`](#proxydeleteresult)
- `400`: [`Problem`](#problem)
- `401`: [`Problem`](#problem)
- `403`: [`Problem`](#problem)
- `404`: [`Problem`](#problem)
- `503`: [`Problem`](#problem)

## `POST /v1/proxies/{id}/check`

Check the proxy now: reachability, exit IP, GeoIP and IP class

| Parameter | In | Type | Required | Notes |
|---|---|---|---|---|
| `id` | path | `string` | yes | Min length 1. Max length 64. |

**Responses**

- `200`: [`ProxyCheck`](#proxycheck)
- `400`: [`Problem`](#problem)
- `401`: [`Problem`](#problem)
- `403`: [`Problem`](#problem)
- `404`: [`Problem`](#problem)
- `503`: [`Problem`](#problem)

## `POST /v1/proxies/{id}/change-ip`

Call the mobile proxy's change-IP link, then check it again

| Parameter | In | Type | Required | Notes |
|---|---|---|---|---|
| `id` | path | `string` | yes | Min length 1. Max length 64. |

**Responses**

- `200`: [`ProxyChangeIpResult`](#proxychangeipresult)
- `400`: [`Problem`](#problem)
- `401`: [`Problem`](#problem)
- `403`: [`Problem`](#problem)
- `404`: [`Problem`](#problem)
- `503`: [`Problem`](#problem)

## `GET /v1/extensions`

The extension library with access, versions and how many profiles use each

**Responses**

- `200`: [`ExtensionList`](#extensionlist)
- `400`: [`Problem`](#problem)
- `401`: [`Problem`](#problem)
- `403`: [`Problem`](#problem)
- `404`: [`Problem`](#problem)
- `503`: [`Problem`](#problem)

## `POST /v1/extensions`

Add an extension from Firefox Add-ons (page, slug, id or guid), Chrome Web Store (page or id) or a link to an .xpi or .crx; the same extension added again replaces its version, unless the new build may reach more: then it waits (`held`, `extension.pending`) until a person allows it in Mirage. Refusals say why in `reason`

**Request body**

| Field | Type | Required | Notes |
|---|---|---|---|
| `source` | `object` or `object` or `object` | yes |  |
| `format` | `"xpi"`, `"crx"` | no |  |

**Responses**

- `201`: [`ExtensionAddResult`](#extensionaddresult)
- `400`: [`Problem`](#problem)
- `401`: [`Problem`](#problem)
- `403`: [`Problem`](#problem)
- `404`: [`Problem`](#problem)
- `503`: [`Problem`](#problem)

## `GET /v1/extensions/search`

Search Firefox Add-ons (extensions for Firefox only)

| Parameter | In | Type | Required | Notes |
|---|---|---|---|---|
| `q` | query | `string` | yes | Min length 1. Max length 200. |
| `page` | query | `integer` | no | Default `1`. Min 1. Max 50. |

**Responses**

- `200`: [`ExtensionSearchResult`](#extensionsearchresult)
- `400`: [`Problem`](#problem)
- `401`: [`Problem`](#problem)
- `403`: [`Problem`](#problem)
- `404`: [`Problem`](#problem)
- `503`: [`Problem`](#problem)

## `GET /v1/extensions/{id}`

| Parameter | In | Type | Required | Notes |
|---|---|---|---|---|
| `id` | path | `string` | yes | Min length 1. Max length 64. |

**Responses**

- `200`: [`Extension`](#extension)
- `400`: [`Problem`](#problem)
- `401`: [`Problem`](#problem)
- `403`: [`Problem`](#problem)
- `404`: [`Problem`](#problem)
- `503`: [`Problem`](#problem)

## `PATCH /v1/extensions/{id}`

Turn auto-update on or off (extensions from Firefox Add-ons only)

| Parameter | In | Type | Required | Notes |
|---|---|---|---|---|
| `id` | path | `string` | yes | Min length 1. Max length 64. |

**Request body**

| Field | Type | Required | Notes |
|---|---|---|---|
| `autoUpdate` | `boolean` | yes |  |

**Responses**

- `200`: [`Extension`](#extension)
- `400`: [`Problem`](#problem)
- `401`: [`Problem`](#problem)
- `403`: [`Problem`](#problem)
- `404`: [`Problem`](#problem)
- `503`: [`Problem`](#problem)

## `DELETE /v1/extensions/{id}`

Remove an extension from the library and from every profile

| Parameter | In | Type | Required | Notes |
|---|---|---|---|---|
| `id` | path | `string` | yes | Min length 1. Max length 64. |

**Responses**

- `200`: [`ExtensionDeleteResult`](#extensiondeleteresult)
- `400`: [`Problem`](#problem)
- `401`: [`Problem`](#problem)
- `403`: [`Problem`](#problem)
- `404`: [`Problem`](#problem)
- `503`: [`Problem`](#problem)

## `POST /v1/extensions/{id}/update`

Install the newest store version now; profiles get it at their next launch. A version that may reach more waits for consent in Mirage (`updated: false`, `extension.pending`)

| Parameter | In | Type | Required | Notes |
|---|---|---|---|---|
| `id` | path | `string` | yes | Min length 1. Max length 64. |

**Responses**

- `200`: [`ExtensionUpdateResult`](#extensionupdateresult)
- `400`: [`Problem`](#problem)
- `401`: [`Problem`](#problem)
- `403`: [`Problem`](#problem)
- `404`: [`Problem`](#problem)
- `503`: [`Problem`](#problem)

## `POST /v1/extensions/{id}/install`

Install into profiles; running ones get it at their next launch (`pendingRestart`)

| Parameter | In | Type | Required | Notes |
|---|---|---|---|---|
| `id` | path | `string` | yes | Min length 1. Max length 64. |

**Request body**

| Field | Type | Required | Notes |
|---|---|---|---|
| `profileIds` | array of `string` | yes |  |
| `expectedRevisions` | `object` | no |  |

**Responses**

- `200`: [`ExtensionInstallResult`](#extensioninstallresult)
- `400`: [`Problem`](#problem)
- `401`: [`Problem`](#problem)
- `403`: [`Problem`](#problem)
- `404`: [`Problem`](#problem)
- `409`: [`Problem`](#problem)
- `503`: [`Problem`](#problem)

## `POST /v1/extensions/{id}/uninstall`

Take out of profiles; running ones lose it at their next launch (`pendingRestart`)

| Parameter | In | Type | Required | Notes |
|---|---|---|---|---|
| `id` | path | `string` | yes | Min length 1. Max length 64. |

**Request body**

| Field | Type | Required | Notes |
|---|---|---|---|
| `profileIds` | array of `string` | yes |  |
| `expectedRevisions` | `object` | no |  |

**Responses**

- `200`: [`ExtensionUninstallResult`](#extensionuninstallresult)
- `400`: [`Problem`](#problem)
- `401`: [`Problem`](#problem)
- `403`: [`Problem`](#problem)
- `404`: [`Problem`](#problem)
- `409`: [`Problem`](#problem)
- `503`: [`Problem`](#problem)

## `GET /v1/profiles/{id}/extensions`

Ids of the profile's extensions in the order the browser loads them

| Parameter | In | Type | Required | Notes |
|---|---|---|---|---|
| `id` | path | `string` | yes | Min length 1. Max length 64. |

**Responses**

- `200`: [`ProfileExtensions`](#profileextensions)
- `400`: [`Problem`](#problem)
- `401`: [`Problem`](#problem)
- `403`: [`Problem`](#problem)
- `404`: [`Problem`](#problem)
- `503`: [`Problem`](#problem)

## `GET /v1/scenario-library`

List the scenarios Mirage publishes; without a connection, the list from the last time

**Responses**

- `200`: [`ScenarioLibrary`](#scenariolibrary)
- `400`: [`Problem`](#problem)
- `401`: [`Problem`](#problem)
- `403`: [`Problem`](#problem)
- `404`: [`Problem`](#problem)
- `503`: [`Problem`](#problem)

## `GET /v1/scenario-library/installed`

List the scenarios installed from a library, with their version and trust

**Responses**

- `200`: [`InstalledScenarioList`](#installedscenariolist)
- `400`: [`Problem`](#problem)
- `401`: [`Problem`](#problem)
- `403`: [`Problem`](#problem)
- `404`: [`Problem`](#problem)
- `503`: [`Problem`](#problem)

## `POST /v1/scenario-library/install`

Install a version Mirage signed as a new scenario; nothing runs, and it never reaches the local network

**Request body**

| Field | Type | Required | Notes |
|---|---|---|---|
| `packId` | `string` | yes |  |
| `version` | `string` | yes |  |

**Responses**

- `201`: [`InstalledScenario`](#installedscenario)
- `400`: [`Problem`](#problem)
- `401`: [`Problem`](#problem)
- `403`: [`Problem`](#problem)
- `404`: [`Problem`](#problem)
- `409`: [`Problem`](#problem)
- `410`: [`Problem`](#problem)
- `503`: [`Problem`](#problem)

## `POST /v1/scenarios/{id}/update-preview`

Show what a newer version would change; nothing is changed

| Parameter | In | Type | Required | Notes |
|---|---|---|---|---|
| `id` | path | `string` | yes | Min length 1. Max length 64. |

**Request body**

| Field | Type | Required | Notes |
|---|---|---|---|
| `version` | `string` | no |  |

**Responses**

- `200`: [`ScenarioUpdatePreview`](#scenarioupdatepreview)
- `400`: [`Problem`](#problem)
- `401`: [`Problem`](#problem)
- `403`: [`Problem`](#problem)
- `404`: [`Problem`](#problem)
- `409`: [`Problem`](#problem)
- `410`: [`Problem`](#problem)
- `503`: [`Problem`](#problem)

## `POST /v1/scenarios/{id}/update`

Update an installed scenario exactly as a preview showed; its variables keep their values

Refused when the scenario or either version changed since the preview, which lasts ten minutes. Takes `scenarios:run` too while the scenario is in an enabled schedule or a running batch. A variable that stops being secret loses its value.

| Parameter | In | Type | Required | Notes |
|---|---|---|---|---|
| `id` | path | `string` | yes | Min length 1. Max length 64. |

**Request body**

| Field | Type | Required | Notes |
|---|---|---|---|
| `previewId` | `string` | yes | Min length 1. Max length 64. |
| `discardPrevious` | `boolean` | no | Default `false`. |
| `expectedRevision` | `string` | no | Min length 1. Max length 100. |

**Responses**

- `200`: [`InstalledScenario`](#installedscenario)
- `400`: [`Problem`](#problem)
- `401`: [`Problem`](#problem)
- `403`: [`Problem`](#problem)
- `404`: [`Problem`](#problem)
- `409`: [`Problem`](#problem)
- `410`: [`Problem`](#problem)
- `503`: [`Problem`](#problem)

## `POST /v1/scenarios/{id}/rollback`

Bring back the copy the last update replaced, with the edits made to it

Refused for a version Mirage withdrew. Takes `scenarios:run` too while the scenario is in an enabled schedule or a running batch.

| Parameter | In | Type | Required | Notes |
|---|---|---|---|---|
| `id` | path | `string` | yes | Min length 1. Max length 64. |

**Request body**

| Field | Type | Required | Notes |
|---|---|---|---|
| `from` | `string` | yes |  |
| `to` | `string` | yes |  |
| `discardEdits` | `boolean` | no | Default `false`. |
| `expectedRevision` | `string` | no | Min length 1. Max length 100. |

**Responses**

- `200`: [`InstalledScenario`](#installedscenario)
- `400`: [`Problem`](#problem)
- `401`: [`Problem`](#problem)
- `403`: [`Problem`](#problem)
- `404`: [`Problem`](#problem)
- `409`: [`Problem`](#problem)
- `410`: [`Problem`](#problem)
- `503`: [`Problem`](#problem)

## `GET /v1/scenarios`

List the saved scenarios

**Responses**

- `200`: [`ScenarioList`](#scenariolist)
- `400`: [`Problem`](#problem)
- `401`: [`Problem`](#problem)
- `403`: [`Problem`](#problem)
- `404`: [`Problem`](#problem)
- `503`: [`Problem`](#problem)

## `POST /v1/scenarios`

Save a new scenario; it never reaches the local network

**Request body**

| Field | Type | Required | Notes |
|---|---|---|---|
| `scenario` | [`ScenarioDefinitionInput`](#scenariodefinitioninput) | yes |  |

**Responses**

- `201`: [`Scenario`](#scenario)
- `400`: [`Problem`](#problem)
- `401`: [`Problem`](#problem)
- `403`: [`Problem`](#problem)
- `404`: [`Problem`](#problem)
- `409`: [`Problem`](#problem)
- `503`: [`Problem`](#problem)

## `GET /v1/scenarios/{id}`

Read a scenario; the values of its secret variables are never returned

| Parameter | In | Type | Required | Notes |
|---|---|---|---|---|
| `id` | path | `string` | yes | Min length 1. Max length 64. |

**Responses**

- `200`: [`Scenario`](#scenario)
- `400`: [`Problem`](#problem)
- `401`: [`Problem`](#problem)
- `403`: [`Problem`](#problem)
- `404`: [`Problem`](#problem)
- `503`: [`Problem`](#problem)

## `PUT /v1/scenarios/{id}`

Replace a scenario; a secret variable without a value keeps the one it had

Takes `scenarios:run` too while the scenario is in an enabled schedule or a running batch. A variable that is no longer in `secrets` loses its value unless the request gives one. 409 when the scenario changed since the `updatedAt` or the `expectedRevision` you send, or while the request was carried out: nothing was changed, read it again. With `expectedRevision` it is 409 too (`scenario_in_use`) while the scenario runs or an enabled schedule runs it.

| Parameter | In | Type | Required | Notes |
|---|---|---|---|---|
| `id` | path | `string` | yes | Min length 1. Max length 64. |

**Request body**

| Field | Type | Required | Notes |
|---|---|---|---|
| `scenario` | [`ScenarioDefinitionInput`](#scenariodefinitioninput) | yes |  |
| `updatedAt` | `string` (date-time) | no |  |
| `expectedRevision` | `string` | no | Min length 1. Max length 100. |

**Responses**

- `200`: [`Scenario`](#scenario)
- `400`: [`Problem`](#problem)
- `401`: [`Problem`](#problem)
- `403`: [`Problem`](#problem)
- `404`: [`Problem`](#problem)
- `409`: [`Problem`](#problem)
- `503`: [`Problem`](#problem)

## `DELETE /v1/scenarios/{id}`

Delete a scenario; its schedules turn off when they are due

With `expectedRevision` it is 409 when the scenario changed since, runs, or is in an enabled schedule.

| Parameter | In | Type | Required | Notes |
|---|---|---|---|---|
| `expectedRevision` | query | `string` | no | Min length 1. Max length 100. |
| `id` | path | `string` | yes | Min length 1. Max length 64. |

**Responses**

- `200`: [`ScenarioDeleted`](#scenariodeleted)
- `400`: [`Problem`](#problem)
- `401`: [`Problem`](#problem)
- `403`: [`Problem`](#problem)
- `404`: [`Problem`](#problem)
- `409`: [`Problem`](#problem)
- `503`: [`Problem`](#problem)

## `POST /v1/scenarios/{id}/run`

Run a scenario on a profile, starting the profile if it is stopped

Answers once the run has begun; follow it at `/v1/scenario-runs/{id}`. Nobody can be asked, so where the site rules would ask a person in the app, the run is refused.

| Parameter | In | Type | Required | Notes |
|---|---|---|---|---|
| `id` | path | `string` | yes | Min length 1. Max length 64. |

**Request body**

| Field | Type | Required | Notes |
|---|---|---|---|
| `profileId` | `string` | yes | Min length 1. Max length 64. |
| `variables` | `object` | no |  |
| `headless` | `boolean` | no | Default `false`. |
| `approved` | [`ScenarioApprovalInput`](#scenarioapprovalinput) | no |  |

**Responses**

- `202`: [`ScenarioRun`](#scenariorun)
- `400`: [`Problem`](#problem)
- `401`: [`Problem`](#problem)
- `403`: [`Problem`](#problem)
- `404`: [`Problem`](#problem)
- `409`: [`Problem`](#problem)
- `503`: [`Problem`](#problem)

## `POST /v1/scenarios/{id}/batches`

Run a scenario on many profiles, `concurrency` at a time

Answers at once; follow it at `/v1/scenario-batches/{id}`. If the key does not see one of the profiles, none starts.

| Parameter | In | Type | Required | Notes |
|---|---|---|---|---|
| `id` | path | `string` | yes | Min length 1. Max length 64. |

**Request body**

| Field | Type | Required | Notes |
|---|---|---|---|
| `profileIds` | array of `string` | yes |  |
| `concurrency` | `integer` | no | Default `3`. Min 1. Max 20. |
| `variables` | `object` | no |  |
| `headless` | `boolean` | no | Default `false`. |
| `approved` | [`ScenarioApprovalInput`](#scenarioapprovalinput) | no |  |

**Responses**

- `202`: [`ScenarioBatch`](#scenariobatch)
- `400`: [`Problem`](#problem)
- `401`: [`Problem`](#problem)
- `403`: [`Problem`](#problem)
- `404`: [`Problem`](#problem)
- `409`: [`Problem`](#problem)
- `503`: [`Problem`](#problem)

## `GET /v1/scenario-runs`

List runs, newest first, without their logs

| Parameter | In | Type | Required | Notes |
|---|---|---|---|---|
| `scenarioId` | query | `string` | no | Min length 1. Max length 64. |
| `profileId` | query | `string` | no | Min length 1. Max length 64. |
| `limit` | query | `integer` | no | Default `50`. Min 1. Max 200. |

**Responses**

- `200`: [`ScenarioRunList`](#scenariorunlist)
- `400`: [`Problem`](#problem)
- `401`: [`Problem`](#problem)
- `403`: [`Problem`](#problem)
- `404`: [`Problem`](#problem)
- `503`: [`Problem`](#problem)

## `GET /v1/scenario-runs/{id}`

Read a run with its log and the variables it ended with

| Parameter | In | Type | Required | Notes |
|---|---|---|---|---|
| `id` | path | `string` | yes | Min length 1. Max length 64. |

**Responses**

- `200`: [`ScenarioRun`](#scenariorun)
- `400`: [`Problem`](#problem)
- `401`: [`Problem`](#problem)
- `403`: [`Problem`](#problem)
- `404`: [`Problem`](#problem)
- `503`: [`Problem`](#problem)

## `POST /v1/scenario-runs/{id}/stop`

Stop a run after its current step; the profile keeps running

| Parameter | In | Type | Required | Notes |
|---|---|---|---|---|
| `id` | path | `string` | yes | Min length 1. Max length 64. |

**Responses**

- `200`: [`ScenarioRun`](#scenariorun)
- `400`: [`Problem`](#problem)
- `401`: [`Problem`](#problem)
- `403`: [`Problem`](#problem)
- `404`: [`Problem`](#problem)
- `503`: [`Problem`](#problem)

## `GET /v1/scenario-batches`

List batches since Mirage started, newest first, as counts and the first failures

**Responses**

- `200`: [`ScenarioBatchList`](#scenariobatchlist)
- `400`: [`Problem`](#problem)
- `401`: [`Problem`](#problem)
- `403`: [`Problem`](#problem)
- `404`: [`Problem`](#problem)
- `503`: [`Problem`](#problem)

## `GET /v1/scenario-batches/{id}`

Read a batch with the state of each profile

| Parameter | In | Type | Required | Notes |
|---|---|---|---|---|
| `id` | path | `string` | yes | Min length 1. Max length 64. |

**Responses**

- `200`: [`ScenarioBatch`](#scenariobatch)
- `400`: [`Problem`](#problem)
- `401`: [`Problem`](#problem)
- `403`: [`Problem`](#problem)
- `404`: [`Problem`](#problem)
- `503`: [`Problem`](#problem)

## `POST /v1/scenario-batches/{id}/stop`

Start no more profiles and stop the runs in progress

| Parameter | In | Type | Required | Notes |
|---|---|---|---|---|
| `id` | path | `string` | yes | Min length 1. Max length 64. |

**Responses**

- `200`: [`ScenarioBatch`](#scenariobatch)
- `400`: [`Problem`](#problem)
- `401`: [`Problem`](#problem)
- `403`: [`Problem`](#problem)
- `404`: [`Problem`](#problem)
- `503`: [`Problem`](#problem)

## `GET /v1/scenario-permit`

Whether the permit of this supervised key is open

For a supervised key alone. Its scenarios start and go on only while the permit is open. Closing it, letting it run out, revoking the key and restarting Mirage or its Local API all end it: a run stops after its current step, queues go no further, also when a permit is opened again, and schedules skip their times.

**Responses**

- `200`: [`ScenarioPermit`](#scenariopermit)
- `400`: [`Problem`](#problem)
- `401`: [`Problem`](#problem)
- `403`: [`Problem`](#problem)
- `404`: [`Problem`](#problem)
- `503`: [`Problem`](#problem)

## `PUT /v1/scenario-permit`

Open the permit of this supervised key, or extend it

For a supervised key alone. Its scenarios start and go on only while the permit is open. Closing it, letting it run out, revoking the key and restarting Mirage or its Local API all end it: a run stops after its current step, queues go no further, also when a permit is opened again, and schedules skip their times.

**Request body**

| Field | Type | Required | Notes |
|---|---|---|---|
| `seconds` | `integer` | yes | Min 30. Max 900. |

**Responses**

- `200`: [`ScenarioPermit`](#scenariopermit)
- `400`: [`Problem`](#problem)
- `401`: [`Problem`](#problem)
- `403`: [`Problem`](#problem)
- `404`: [`Problem`](#problem)
- `503`: [`Problem`](#problem)

## `DELETE /v1/scenario-permit`

Close the permit of this supervised key now

For a supervised key alone. Its scenarios start and go on only while the permit is open. Closing it, letting it run out, revoking the key and restarting Mirage or its Local API all end it: a run stops after its current step, queues go no further, also when a permit is opened again, and schedules skip their times.

**Responses**

- `200`: [`ScenarioPermit`](#scenariopermit)
- `400`: [`Problem`](#problem)
- `401`: [`Problem`](#problem)
- `403`: [`Problem`](#problem)
- `404`: [`Problem`](#problem)
- `503`: [`Problem`](#problem)

## `GET /v1/scenario-schedules`

List the schedules

**Responses**

- `200`: [`ScenarioScheduleList`](#scenarioschedulelist)
- `400`: [`Problem`](#problem)
- `401`: [`Problem`](#problem)
- `403`: [`Problem`](#problem)
- `404`: [`Problem`](#problem)
- `503`: [`Problem`](#problem)

## `POST /v1/scenario-schedules`

Run a scenario on many profiles on a schedule, in the device's local time

Takes `scenarios:write` and `scenarios:run`. The schedule stays when the key is revoked: delete it. One of a supervised key starts only the versions in `approved`, under an open permit; `hold` says why it did not.

**Request body**

| Field | Type | Required | Notes |
|---|---|---|---|
| `scenarioId` | `string` | yes | Min length 1. Max length 64. |
| `profileIds` | array of `string` | yes |  |
| `when` | `object` or `object` | yes |  |
| `concurrency` | `integer` | no | Default `3`. Min 1. Max 20. |
| `headless` | `boolean` | no | Default `true`. |
| `variables` | `object` | no | Default `{}`. |
| `enabled` | `boolean` | no | Default `true`. |
| `approved` | [`ScenarioApprovalInput`](#scenarioapprovalinput) | no |  |

**Responses**

- `201`: [`ScenarioSchedule`](#scenarioschedule)
- `400`: [`Problem`](#problem)
- `401`: [`Problem`](#problem)
- `403`: [`Problem`](#problem)
- `404`: [`Problem`](#problem)
- `409`: [`Problem`](#problem)
- `503`: [`Problem`](#problem)

## `PUT /v1/scenario-schedules/{id}`

Replace a schedule; `enabled: false` pauses it

| Parameter | In | Type | Required | Notes |
|---|---|---|---|---|
| `id` | path | `string` | yes | Min length 1. Max length 64. |

**Request body**

| Field | Type | Required | Notes |
|---|---|---|---|
| `scenarioId` | `string` | yes | Min length 1. Max length 64. |
| `profileIds` | array of `string` | yes |  |
| `when` | `object` or `object` | yes |  |
| `concurrency` | `integer` | no | Default `3`. Min 1. Max 20. |
| `headless` | `boolean` | no | Default `true`. |
| `variables` | `object` | no | Default `{}`. |
| `enabled` | `boolean` | no | Default `true`. |
| `approved` | [`ScenarioApprovalInput`](#scenarioapprovalinput) | no |  |
| `expectedRevision` | `string` | no | Min length 1. Max length 100. |

**Responses**

- `200`: [`ScenarioSchedule`](#scenarioschedule)
- `400`: [`Problem`](#problem)
- `401`: [`Problem`](#problem)
- `403`: [`Problem`](#problem)
- `404`: [`Problem`](#problem)
- `409`: [`Problem`](#problem)
- `503`: [`Problem`](#problem)

## `DELETE /v1/scenario-schedules/{id}`

Delete a schedule; a batch it started goes on

| Parameter | In | Type | Required | Notes |
|---|---|---|---|---|
| `expectedRevision` | query | `string` | no | Min length 1. Max length 100. |
| `id` | path | `string` | yes | Min length 1. Max length 64. |

**Responses**

- `200`: [`ScenarioDeleted`](#scenariodeleted)
- `400`: [`Problem`](#problem)
- `401`: [`Problem`](#problem)
- `403`: [`Problem`](#problem)
- `404`: [`Problem`](#problem)
- `409`: [`Problem`](#problem)
- `503`: [`Problem`](#problem)

## `GET /v1/profile-templates`

List the profile templates

**Responses**

- `200`: [`ProfileTemplateList`](#profiletemplatelist)
- `400`: [`Problem`](#problem)
- `401`: [`Problem`](#problem)
- `403`: [`Problem`](#problem)
- `404`: [`Problem`](#problem)
- `503`: [`Problem`](#problem)

## `POST /v1/profile-templates`

Save a new template; `templateId` in `POST /v1/profiles` makes profiles from it

**Request body**

| Field | Type | Required | Notes |
|---|---|---|---|
| `name` | `string` | yes | Min length 1. Max length 120. |
| `config` | [`ProfileTemplateConfigInput`](#profiletemplateconfiginput) | no |  |

**Responses**

- `201`: [`ProfileTemplate`](#profiletemplate)
- `400`: [`Problem`](#problem)
- `401`: [`Problem`](#problem)
- `403`: [`Problem`](#problem)
- `404`: [`Problem`](#problem)
- `503`: [`Problem`](#problem)

## `GET /v1/profile-templates/{id}`

| Parameter | In | Type | Required | Notes |
|---|---|---|---|---|
| `id` | path | `string` | yes | Min length 1. Max length 64. |

**Responses**

- `200`: [`ProfileTemplate`](#profiletemplate)
- `400`: [`Problem`](#problem)
- `401`: [`Problem`](#problem)
- `403`: [`Problem`](#problem)
- `404`: [`Problem`](#problem)
- `503`: [`Problem`](#problem)

## `PUT /v1/profile-templates/{id}`

Replace a template; profiles already made from it stay as they are

| Parameter | In | Type | Required | Notes |
|---|---|---|---|---|
| `id` | path | `string` | yes | Min length 1. Max length 64. |

**Request body**

| Field | Type | Required | Notes |
|---|---|---|---|
| `name` | `string` | yes | Min length 1. Max length 120. |
| `config` | [`ProfileTemplateConfigInput`](#profiletemplateconfiginput) | no |  |
| `expectedRevision` | `string` | no | Min length 1. Max length 100. |

**Responses**

- `200`: [`ProfileTemplate`](#profiletemplate)
- `400`: [`Problem`](#problem)
- `401`: [`Problem`](#problem)
- `403`: [`Problem`](#problem)
- `404`: [`Problem`](#problem)
- `409`: [`Problem`](#problem)
- `503`: [`Problem`](#problem)

## `DELETE /v1/profile-templates/{id}`

Delete a template; profiles made from it stay as they are

| Parameter | In | Type | Required | Notes |
|---|---|---|---|---|
| `expectedRevision` | query | `string` | no | Min length 1. Max length 100. |
| `id` | path | `string` | yes | Min length 1. Max length 64. |

**Responses**

- `200`: [`ProfileTemplateDeleted`](#profiletemplatedeleted)
- `400`: [`Problem`](#problem)
- `401`: [`Problem`](#problem)
- `403`: [`Problem`](#problem)
- `404`: [`Problem`](#problem)
- `409`: [`Problem`](#problem)
- `503`: [`Problem`](#problem)

## Schemas

### AutomationEndpoint

| Field | Type | Required | Notes |
|---|---|---|---|
| `wsEndpoint` | `string` | yes |  |
| `playwrightVersion` | `string` | yes |  |
| `browser` | `"firefox"`, `"chromium"` | yes |  |
| `cdpEndpoint` | `string` | no | Chromium profiles: DevTools WebSocket for Puppeteer and connectOverCDP; single-use, like wsEndpoint |
| `debuggerAddress` | `string` | no | Chromium profiles started with debugger: true: host:port for Selenium's debuggerAddress, a secret to pass on unchanged; open while the session lives |
| `expiresAt` | `string` (date-time) | yes |  |

### CookieCount

| Field | Type | Required | Notes |
|---|---|---|---|
| `count` | `integer` | yes | Min 0. |

### CookieExport

| Field | Type | Required | Notes |
|---|---|---|---|
| `format` | `"json"`, `"netscape"`, `"base64"` | yes |  |
| `count` | `integer` | yes | Min 0. |
| `text` | `string` | yes |  |

### CookieImportResult

| Field | Type | Required | Notes |
|---|---|---|---|
| `imported` | `integer` | yes | Min 0. |
| `skipped` | `integer` | yes | Min 0. |
| `applied` | `"now"`, `"next_launch"`, `"none"` | yes |  |

### Extension

| Field | Type | Required | Notes |
|---|---|---|---|
| `id` | `string` | yes |  |
| `addonId` | `string` | yes |  |
| `format` | `"xpi"`, `"crx"` | yes |  |
| `name` | `string` | yes |  |
| `version` | `string` | yes |  |
| `description` | `string` | yes |  |
| `source` | `"amo"`, `"cws"`, `"url"`, `"file"` | yes |  |
| `sourceRef` | `string` | yes |  |
| `autoUpdate` | `boolean` | yes |  |
| `updateVersion` | `string` or `null` | yes |  |
| `access` | array of `"all_sites"`, `"some_sites"`, `"tabs"`, `"cookies"`, `"history"`, `"downloads"`, `"proxy"` | yes |  |
| `icon` | `string` or `null` | yes |  |
| `sha256` | `string` | yes |  |
| `size` | `integer` | yes | Min 0. |
| `profiles` | `integer` | yes | Min 0. |
| `pending` | `object` or `null` | yes |  |
| `createdAt` | `string` (date-time) | yes |  |
| `updatedAt` | `string` (date-time) | yes |  |

### ExtensionAddResult

| Field | Type | Required | Notes |
|---|---|---|---|
| `extension` | [`Extension`](#extension) | yes |  |
| `replaced` | `boolean` | yes |  |
| `held` | `boolean` | yes |  |

### ExtensionDeleteResult

| Field | Type | Required | Notes |
|---|---|---|---|
| `removed` | `integer` | yes | Min 0. |

### ExtensionInstallResult

| Field | Type | Required | Notes |
|---|---|---|---|
| `added` | `integer` | yes | Min 0. |
| `skipped` | `integer` | yes | Min 0. |
| `pendingRestart` | array of `string` | yes |  |

### ExtensionList

| Field | Type | Required | Notes |
|---|---|---|---|
| `extensions` | array of [`Extension`](#extension) | yes |  |

### ExtensionSearchResult

| Field | Type | Required | Notes |
|---|---|---|---|
| `results` | array of [`FirefoxAddon`](#firefoxaddon) | yes |  |
| `total` | `integer` | yes | Min 0. |

### ExtensionUninstallResult

| Field | Type | Required | Notes |
|---|---|---|---|
| `removed` | `integer` | yes | Min 0. |
| `pendingRestart` | array of `string` | yes |  |

### ExtensionUpdateResult

| Field | Type | Required | Notes |
|---|---|---|---|
| `updated` | `boolean` | yes |  |
| `previousVersion` | `string` or `null` | yes |  |
| `extension` | [`Extension`](#extension) | yes |  |

### FirefoxAddon

| Field | Type | Required | Notes |
|---|---|---|---|
| `amoId` | `integer` | yes |  |
| `guid` | `string` | yes |  |
| `slug` | `string` | yes |  |
| `name` | `string` | yes |  |
| `summary` | `string` | yes |  |
| `iconUrl` | `string` or `null` | yes |  |
| `version` | `string` | yes |  |
| `users` | `integer` | yes | Min 0. |
| `rating` | `number` or `null` | yes |  |
| `url` | `string` | yes |  |

### FolderList

| Field | Type | Required | Notes |
|---|---|---|---|
| `folders` | array of `object` | yes |  |

### InstalledScenario

| Field | Type | Required | Notes |
|---|---|---|---|
| `scenarioId` | `string` | yes |  |
| `packId` | `string` | yes | Max length 64. |
| `title` | `string` | yes | Max length 120. |
| `version` | `string` | yes | Max length 20. |
| `trust` | `"verified"`, `"modified"`, `"unverified"`, `"revoked"` | yes | `verified`: as Mirage signed it; `modified`: changed here, a filled-in variable included; `unverified`: from a file nobody vouches for; `revoked`: Mirage withdrew it, so it does not run |
| `previousVersion` | `string` or `null` | yes | The version a rollback brings back; null when there is none, and for a key bound to profiles |

### InstalledScenarioList

| Field | Type | Required | Notes |
|---|---|---|---|
| `installed` | array of [`InstalledScenario`](#installedscenario) | yes |  |

### LocalApiInfo

| Field | Type | Required | Notes |
|---|---|---|---|
| `name` | `string` | yes |  |
| `apiVersion` | `number` | yes |  |
| `appVersion` | `string` | yes |  |
| `playwrightVersion` | `string` or `null` | yes |  |
| `key` | `object` | yes |  |
| `key.id` | `string` | yes |  |
| `key.name` | `string` | yes |  |
| `key.actor` | `"script"`, `"mcp"`, `"automation-device"` | yes |  |
| `key.scopes` | array of `"profiles:read"`, `"profiles:write"`, `"profiles:launch"`, `"proxies:read"`, `"proxies:write"`, `"scenarios:read"`, `"scenarios:write"`, `"scenarios:run"`, `"templates:read"`, `"templates:write"`, `"cookies:count"`, `"recordings:read"`, `"recordings:write"`, `"mcp"` | yes |  |
| `key.profileIds` | array of `string` or `null` | yes |  |
| `features` | array of `string` | yes | What this version can do beyond the first `/v1`. `revisions`: answers carry `revision`, and changes take `expectedRevision`. `cookie-count`: a profile's cookies can be counted without exporting them. `recordings`: recordings can be listed and switched. An older Mirage has no such list |

### MarkerResult

| Field | Type | Required | Notes |
|---|---|---|---|
| `recordingId` | `string` | yes |  |
| `markerId` | `string` | yes |  |
| `at` | `number` | yes |  |
| `screenshot` | `boolean` | yes |  |

### OpenUrlsResult

| Field | Type | Required | Notes |
|---|---|---|---|
| `opened` | `integer` | yes | Min 0. |

### Problem

| Field | Type | Required | Notes |
|---|---|---|---|
| `type` | `string` | yes | Default `"about:blank"`. |
| `title` | `string` | yes |  |
| `status` | `integer` | yes | Min 400. Max 599. |
| `detail` | `string` | no |  |
| `instance` | `string` | no |  |
| `code` | `"validation_failed"`, `"unauthorized"`, `"forbidden"`, `"not_found"`, `"conflict"`, `"core_capability_missing"`, `"lease_held"`, `"upgrade_required"`, `"rate_limited"`, `"internal"`, `"invalid_credentials"`, `"email_not_verified"`, `"account_restricted"`, `"account_banned"`, `"device_not_trusted"`, `"fresh_session_required"`, `"plan_limit"`, `"gone"`, `"stale_epoch"`, `"rev_conflict"`, `"generation_changed"`, `"signature_invalid"`, `"payment_provider_error"`, `"unavailable"`, `"misdirected_request"`, `"playwright_version_mismatch"`, `"automation_limit_reached"` | yes |  |
| `errors` | array of `object` | no |  |
| `requestId` | `string` | no |  |
| `reason` | `string` | no |  |
| `data` | `object` | no |  |

### Profile

| Field | Type | Required | Notes |
|---|---|---|---|
| `id` | `string` | yes |  |
| `name` | `string` | yes |  |
| `notes` | `string` | yes |  |
| `color` | `"gray"`, `"red"`, `"orange"`, `"yellow"`, `"green"`, `"teal"`, `"blue"`, `"purple"`, `"pink"`, `"rose"` or `null` | yes |  |
| `status` | `string` or `null` | yes |  |
| `favorite` | `boolean` | yes |  |
| `storage` | `"local"`, `"cloud"` | yes |  |
| `folderId` | `string` or `null` | yes |  |
| `tagIds` | array of `string` | yes |  |
| `proxyId` | `string` or `null` | yes |  |
| `coreKind` | `string` | yes |  |
| `os` | `"windows"`, `"macos"`, `"linux"`, `"android"` or `null` | yes |  |
| `createdAt` | `string` (date-time) | yes |  |
| `updatedAt` | `string` (date-time) | yes |  |
| `lastLaunchedAt` | `string` (date-time) or `null` | yes |  |
| `trashedAt` | `string` (date-time) or `null` | yes |  |
| `temporary` | `boolean` | yes |  |
| `run` | `object` | yes |  |
| `run.state` | `"stopped"`, `"starting"`, `"running"`, `"stopping"`, `"crashed"` | yes |  |
| `run.pid` | `integer` | no |  |
| `run.since` | `string` (date-time) | no |  |
| `run.reason` | `"requested"`, `"window_closed"`, `"crashed"`, `"launch_failed"`, `"host_lost"`, `"taken_over"` | no |  |
| `run.needsRestart` | `boolean` | no |  |
| `risk` | `object` or `null` | yes |  |
| `lastExit` | `object` or `null` | yes |  |
| `deleteProtected` | `boolean` | yes |  |

### ProfileDeleteResult

| Field | Type | Required | Notes |
|---|---|---|---|
| `trashed` | `boolean` | yes |  |
| `purgeAfterDays` | `integer` | yes |  |

### ProfileExtensions

| Field | Type | Required | Notes |
|---|---|---|---|
| `extensionIds` | array of `string` | yes |  |
| `revision` | `string` | yes | The profile's `revision`, the same as `GET /v1/profiles/{id}` gives |

### ProfileList

| Field | Type | Required | Notes |
|---|---|---|---|
| `profiles` | array of [`Profile`](#profile) | yes |  |
| `total` | `integer` | yes | Min 0. |

### ProfileSettings

| Field | Type | Required | Notes |
|---|---|---|---|
| `webrtc` | `"proxy"`, `"disabled"`, `"real"` | yes | Default `"proxy"`. |
| `timezone` | `string` or `null` | yes | Default `null`. |
| `locale` | `string` or `null` | yes | Default `null`. |
| `geolocation` | `object` or `null` | yes | Default `null`. |
| `startUrls` | array of `string` (uri) | yes | Default `[]`. |
| `device` | `object` | yes |  |
| `device.screen` | `object` or `null` | yes | Default `null`. |
| `device.cores` | `integer` or `null` | yes | Default `null`. |
| `device.pinCores` | `boolean` | yes | Default `false`. |
| `device.mediaDevices` | `"auto"`, `"none"`, `"real"` | yes | Default `"auto"`. |
| `device.canvas` | `"placeholder"`, `"real"` | yes | Default `"placeholder"`. |
| `device.webgl` | `"auto"`, `"off"` | yes | Default `"auto"`. |
| `device.doNotTrack` | `boolean` | yes | Default `false`. |
| `device.globalPrivacyControl` | `boolean` | yes | Default `false`. |
| `device.images` | `"auto"`, `"off"` | yes | Default `"auto"`. |
| `device.video` | `"auto"`, `"off"` | yes | Default `"auto"`. |
| `deleteProtected` | `boolean` | yes | Default `false`. |
| `proxyPool` | `string` or `null` | yes | Default `null`. |
| `origin` | `string` or `null` | yes | Default `null`. |
| `iphonePreview` | `object` or `null` | yes | Default `null`. |

### ProfileStartResult

| Field | Type | Required | Notes |
|---|---|---|---|
| `profile` | [`Profile`](#profile) | yes |  |
| `automation` | [`AutomationEndpoint`](#automationendpoint) or `null` | yes |  |

### ProfileTemplate

| Field | Type | Required | Notes |
|---|---|---|---|
| `id` | `string` | yes |  |
| `name` | `string` | yes |  |
| `config` | [`ProfileTemplateConfig`](#profiletemplateconfig) | yes |  |
| `profiles` | `integer` | yes | Min 0. |
| `createdAt` | `string` (date-time) | yes |  |
| `updatedAt` | `string` (date-time) | yes |  |
| `revision` | `string` | yes | Changes whenever the object does; an opaque text to send back as `expectedRevision`. Compare it only for equality |

### ProfileTemplateConfig

| Field | Type | Required | Notes |
|---|---|---|---|
| `os` | `"windows"`, `"macos"`, `"linux"` or `null` | yes | Default `null`. |
| `coreKind` | `"camoufox"`, `"chromium"` | yes | Default `"camoufox"`. |
| `proxy` | `object` or `object` or `object` | yes | Default `{"kind":"none"}`. |
| `settings` | `object` | yes |  |
| `settings.webrtc` | `"proxy"`, `"disabled"`, `"real"` | yes | Default `"proxy"`. |
| `settings.timezone` | `string` or `null` | yes | Default `null`. |
| `settings.locale` | `string` or `null` | yes | Default `null`. |
| `settings.geolocation` | `object` or `null` | yes | Default `null`. |
| `settings.startUrls` | array of `string` (uri) | yes | Default `[]`. |
| `settings.device` | `object` | yes |  |
| `settings.device.screen` | `object` or `null` | yes | Default `null`. |
| `settings.device.cores` | `integer` or `null` | yes | Default `null`. |
| `settings.device.pinCores` | `boolean` | yes | Default `false`. |
| `settings.device.mediaDevices` | `"auto"`, `"none"`, `"real"` | yes | Default `"auto"`. |
| `settings.device.canvas` | `"placeholder"`, `"real"` | yes | Default `"placeholder"`. |
| `settings.device.webgl` | `"auto"`, `"off"` | yes | Default `"auto"`. |
| `settings.device.doNotTrack` | `boolean` | yes | Default `false`. |
| `settings.device.globalPrivacyControl` | `boolean` | yes | Default `false`. |
| `settings.device.images` | `"auto"`, `"off"` | yes | Default `"auto"`. |
| `settings.device.video` | `"auto"`, `"off"` | yes | Default `"auto"`. |
| `settings.deleteProtected` | `boolean` | yes | Default `false`. |
| `settings.proxyPool` | `string` or `null` | yes | Default `null`. |
| `settings.iphonePreview` | `object` or `null` | yes | Default `null`. |
| `extensionIds` | array of `string` | yes | Default `[]`. |
| `folderId` | `string` or `null` | yes | Default `null`. |
| `tagIds` | array of `string` | yes | Default `[]`. |
| `notes` | `string` | yes | Default `""`. Max length 10000. |

### ProfileTemplateConfigInput

| Field | Type | Required | Notes |
|---|---|---|---|
| `os` | `"windows"`, `"macos"`, `"linux"` or `null` | no | Default `null`. |
| `coreKind` | `"camoufox"`, `"chromium"` | no | Default `"camoufox"`. |
| `proxy` | `object` or `object` or `object` | no | Default `{"kind":"none"}`. |
| `settings` | `object` | no | Default `{}`. |
| `settings.webrtc` | `"proxy"`, `"disabled"`, `"real"` | no | Default `"proxy"`. |
| `settings.timezone` | `string` or `null` | no | Default `null`. |
| `settings.locale` | `string` or `null` | no | Default `null`. |
| `settings.geolocation` | `object` or `null` | no | Default `null`. |
| `settings.startUrls` | array of `string` (uri) | no | Default `[]`. |
| `settings.device` | `object` | no | Default `{}`. |
| `settings.device.screen` | `object` or `null` | no | Default `null`. |
| `settings.device.cores` | `integer` or `null` | no | Default `null`. |
| `settings.device.pinCores` | `boolean` | no | Default `false`. |
| `settings.device.mediaDevices` | `"auto"`, `"none"`, `"real"` | no | Default `"auto"`. |
| `settings.device.canvas` | `"placeholder"`, `"real"` | no | Default `"placeholder"`. |
| `settings.device.webgl` | `"auto"`, `"off"` | no | Default `"auto"`. |
| `settings.device.doNotTrack` | `boolean` | no | Default `false`. |
| `settings.device.globalPrivacyControl` | `boolean` | no | Default `false`. |
| `settings.device.images` | `"auto"`, `"off"` | no | Default `"auto"`. |
| `settings.device.video` | `"auto"`, `"off"` | no | Default `"auto"`. |
| `settings.deleteProtected` | `boolean` | no | Default `false`. |
| `settings.proxyPool` | `string` or `null` | no | Default `null`. |
| `settings.iphonePreview` | `object` or `null` | no | Default `null`. |
| `extensionIds` | array of `string` | no | Default `[]`. |
| `folderId` | `string` or `null` | no | Default `null`. |
| `tagIds` | array of `string` | no | Default `[]`. |
| `notes` | `string` | no | Default `""`. Max length 10000. |

### ProfileTemplateDeleted

| Field | Type | Required | Notes |
|---|---|---|---|
| `deleted` | `boolean` | yes |  |

### ProfileTemplateList

| Field | Type | Required | Notes |
|---|---|---|---|
| `templates` | array of [`ProfileTemplate`](#profiletemplate) | yes |  |

### ProfileWithRevision

| Field | Type | Required | Notes |
|---|---|---|---|
| `id` | `string` | yes |  |
| `name` | `string` | yes |  |
| `notes` | `string` | yes |  |
| `color` | `"gray"`, `"red"`, `"orange"`, `"yellow"`, `"green"`, `"teal"`, `"blue"`, `"purple"`, `"pink"`, `"rose"` or `null` | yes |  |
| `status` | `string` or `null` | yes |  |
| `favorite` | `boolean` | yes |  |
| `storage` | `"local"`, `"cloud"` | yes |  |
| `folderId` | `string` or `null` | yes |  |
| `tagIds` | array of `string` | yes |  |
| `proxyId` | `string` or `null` | yes |  |
| `coreKind` | `string` | yes |  |
| `os` | `"windows"`, `"macos"`, `"linux"`, `"android"` or `null` | yes |  |
| `createdAt` | `string` (date-time) | yes |  |
| `updatedAt` | `string` (date-time) | yes |  |
| `lastLaunchedAt` | `string` (date-time) or `null` | yes |  |
| `trashedAt` | `string` (date-time) or `null` | yes |  |
| `temporary` | `boolean` | yes |  |
| `run` | `object` | yes |  |
| `run.state` | `"stopped"`, `"starting"`, `"running"`, `"stopping"`, `"crashed"` | yes |  |
| `run.pid` | `integer` | no |  |
| `run.since` | `string` (date-time) | no |  |
| `run.reason` | `"requested"`, `"window_closed"`, `"crashed"`, `"launch_failed"`, `"host_lost"`, `"taken_over"` | no |  |
| `run.needsRestart` | `boolean` | no |  |
| `risk` | `object` or `null` | yes |  |
| `lastExit` | `object` or `null` | yes |  |
| `deleteProtected` | `boolean` | yes |  |
| `revision` | `string` | yes | Changes whenever the object does; an opaque text to send back as `expectedRevision`. Compare it only for equality |

### Proxy

| Field | Type | Required | Notes |
|---|---|---|---|
| `id` | `string` | yes |  |
| `name` | `string` | yes |  |
| `type` | `"http"`, `"https"`, `"socks5"`, `"ssh"`, `"tunnel"` | yes |  |
| `host` | `string` | yes |  |
| `port` | `integer` | yes |  |
| `username` | `string` or `null` | yes |  |
| `hasPassword` | `boolean` | yes |  |
| `ssh` | `object` | no |  |
| `ssh.auth` | `"password"`, `"key"`, `"none"` | yes |  |
| `ssh.hasPassphrase` | `boolean` | yes |  |
| `ssh.hostKey` | `string` or `null` | yes |  |
| `ssh.seenHostKey` | `object` or `null` | yes |  |
| `tunnel` | `object` | no |  |
| `tunnel.format` | `"wireguard"`, `"vless"`, `"vmess"`, `"trojan"`, `"shadowsocks"` | yes |  |
| `tunnel.recommended` | `boolean` | yes |  |
| `hasChangeIpUrl` | `boolean` | yes |  |
| `rotateOnLaunch` | `boolean` | yes |  |
| `rotateEveryMin` | `integer` or `null` | yes |  |
| `tags` | array of `string` | yes |  |
| `lastCheck` | [`ProxyCheck`](#proxycheck) or `null` | yes |  |
| `profiles` | `integer` | yes | Min 0. |
| `createdAt` | `string` (date-time) | yes |  |
| `updatedAt` | `string` (date-time) | yes |  |

### ProxyChangeIpResult

| Field | Type | Required | Notes |
|---|---|---|---|
| `linkStatus` | `integer` | yes |  |
| `check` | [`ProxyCheck`](#proxycheck) | yes |  |

### ProxyCheck

| Field | Type | Required | Notes |
|---|---|---|---|
| `status` | `"ok"`, `"slow"`, `"dead"` | yes |  |
| `checkedAt` | `string` (date-time) | yes |  |
| `latencyMs` | `integer` | no | Min 0. |
| `ip` | `string` | no |  |
| `previousIp` | `string` | no |  |
| `error` | `"timeout"`, `"auth_failed"`, `"refused"`, `"dns"`, `"unreachable"`, `"protocol"`, `"tls"`, `"bad_response"`, `"ssh_host_key_unconfirmed"`, `"ssh_host_key_changed"`, `"tunnel_unavailable"` | no |  |
| `detail` | `string` | no | Max length 300. |
| `geo` | `object` | no |  |
| `geo.country` | `string` | no | Min length 2. Max length 2. |
| `geo.region` | `string` | no |  |
| `geo.city` | `string` | no |  |
| `geo.timezone` | `string` | no |  |
| `geo.asn` | `integer` | no |  |
| `geo.org` | `string` | no |  |
| `geo.ipType` | `"residential"`, `"mobile"`, `"datacenter"`, `"unknown"` | yes |  |

### ProxyDeleteResult

| Field | Type | Required | Notes |
|---|---|---|---|
| `deleted` | `integer` | yes | Min 0. |
| `profilesUpdated` | `integer` | yes | Min 0. |

### ProxyImportResult

| Field | Type | Required | Notes |
|---|---|---|---|
| `created` | array of `string` | yes |  |
| `duplicates` | `integer` | yes | Min 0. |
| `invalid` | `integer` | yes | Min 0. |

### ProxyList

| Field | Type | Required | Notes |
|---|---|---|---|
| `proxies` | array of [`Proxy`](#proxy) | yes |  |

### Recording

| Field | Type | Required | Notes |
|---|---|---|---|
| `id` | `string` | yes | Min length 1. Max length 128. |
| `state` | `"recording"`, `"complete"`, `"interrupted"`, `"failed"` | yes |  |
| `startedAt` | `number` | yes |  |
| `endedAt` | `number` or `null` | yes |  |
| `endReason` | `"stopped"`, `"profile-closed"`, `"app-closed"`, `"error"` or `null` | yes |  |
| `bytes` | `integer` | yes | Min 0. |
| `events` | `integer` | yes | Min 0. |

### RecordingEvent

| Field | Type | Required | Notes |
|---|---|---|---|
| `at` | `number` | yes |  |
| `kind` | `"page"`, `"error"`, `"sign-in"`, `"sign-out"`, `"payment"`, `"captcha"`, `"ban"`, `"crash"`, `"connection"`, `"media"`, `"marker"`, `"agent"` | yes | `sign-in`, `payment`, `captcha`, `ban` and the like are Mirage's guess from the traffic |
| `count` | `integer` | yes |  |

### RecordingEvents

| Field | Type | Required | Notes |
|---|---|---|---|
| `events` | array of [`RecordingEvent`](#recordingevent) | yes |  |

### RecordingList

| Field | Type | Required | Notes |
|---|---|---|---|
| `recordings` | array of [`Recording`](#recording) | yes |  |

### RecordingStatus

| Field | Type | Required | Notes |
|---|---|---|---|
| `enabled` | `boolean` | yes | Whether the profile is recorded when it runs: a team's rule or the profile's template may say so whatever you set |
| `recording` | `boolean` | yes | A recording is being made right now |

### RecordingSwitch

| Field | Type | Required | Notes |
|---|---|---|---|
| `enabled` | `boolean` | yes | Whether the profile is recorded when it runs: a team's rule or the profile's template may say so whatever you set |

### Scenario

| Field | Type | Required | Notes |
|---|---|---|---|
| `id` | `string` | yes |  |
| `name` | `string` | yes |  |
| `variables` | array of `string` | yes | Names of the variables a run may set |
| `createdAt` | `string` (date-time) | yes |  |
| `updatedAt` | `string` (date-time) | yes |  |
| `revision` | `string` | yes | Changes whenever the object does; an opaque text to send back as `expectedRevision`. Compare it only for equality |
| `scenario` | [`ScenarioDefinition`](#scenariodefinition) or `null` | yes | The scenario without the values of its secret variables; null for a key bound to profiles |
| `secretsSet` | array of `string` | yes | Secret variables that have a value; the value is never returned |

### ScenarioApprovalInput

| Field | Type | Required | Notes |
|---|---|---|---|
| `scenarioRevision` | `string` | yes | The `revision` of the scenario that was approved Min length 1. Max length 64. |
| `profileRevisions` | `object` | yes | The approved `revision` of each profile by its id; every profile of the request is named |

### ScenarioBatch

| Field | Type | Required | Notes |
|---|---|---|---|
| `id` | `string` | yes |  |
| `scenarioId` | `string` | yes |  |
| `name` | `string` | yes |  |
| `scheduleId` | `string` or `null` | yes |  |
| `state` | `"running"`, `"done"`, `"stopped"` | yes |  |
| `concurrency` | `integer` | yes |  |
| `headless` | `boolean` | yes |  |
| `startedAt` | `string` (date-time) | yes |  |
| `endedAt` | `string` (date-time) or `null` | yes |  |
| `items` | array of `object` | yes |  |

### ScenarioBatchList

| Field | Type | Required | Notes |
|---|---|---|---|
| `batches` | array of [`ScenarioBatchSummary`](#scenariobatchsummary) | yes |  |

### ScenarioBatchSummary

| Field | Type | Required | Notes |
|---|---|---|---|
| `id` | `string` | yes |  |
| `scenarioId` | `string` | yes |  |
| `name` | `string` | yes |  |
| `scheduleId` | `string` or `null` | yes |  |
| `state` | `"running"`, `"done"`, `"stopped"` | yes |  |
| `concurrency` | `integer` | yes |  |
| `headless` | `boolean` | yes |  |
| `startedAt` | `string` (date-time) | yes |  |
| `endedAt` | `string` (date-time) or `null` | yes |  |
| `total` | `integer` | yes |  |
| `counts` | `object` | yes |  |
| `failures` | array of `object` | yes |  |

### ScenarioCondition

`object` or `object` or `object` or `object` or `object` or `object` or `object` or `object`

### ScenarioConditionInput

`object` or `object` or `object` or `object` or `object` or `object` or `object` or `object`

### ScenarioDefinition

| Field | Type | Required | Notes |
|---|---|---|---|
| `format` | `string` | yes |  |
| `version` | `number` | yes |  |
| `name` | `string` | yes | Min length 1. Max length 120. |
| `description` | `string` | no | Max length 4000. |
| `variables` | `object` | no |  |
| `secrets` | array of `string` | no |  |
| `data` | `object` | no |  |
| `data.columns` | array of `string` | yes |  |
| `data.rows` | array of array of `string` | yes |  |
| `humanize` | `boolean` | yes | Default `true`. |
| `legacyFirstMatch` | `boolean` | no |  |
| `steps` | array of [`ScenarioStep`](#scenariostep) | yes |  |

### ScenarioDefinitionInput

| Field | Type | Required | Notes |
|---|---|---|---|
| `format` | `string` | yes |  |
| `version` | `number` | yes |  |
| `name` | `string` | yes | Min length 1. Max length 120. |
| `description` | `string` | no | Max length 4000. |
| `variables` | `object` | no |  |
| `secrets` | array of `string` | no |  |
| `data` | `object` | no |  |
| `data.columns` | array of `string` | yes |  |
| `data.rows` | array of array of `string` | yes |  |
| `humanize` | `boolean` | no | Default `true`. |
| `legacyFirstMatch` | `boolean` | no |  |
| `steps` | array of [`ScenarioStepInput`](#scenariostepinput) | yes |  |

### ScenarioDeleted

| Field | Type | Required | Notes |
|---|---|---|---|
| `deleted` | `boolean` | yes |  |

### ScenarioLibrary

| Field | Type | Required | Notes |
|---|---|---|---|
| `items` | array of [`ScenarioLibraryItem`](#scenariolibraryitem) | yes |  |
| `fetchedAt` | `string` (date-time) or `null` | yes | When this list came from Mirage; null before the first |
| `offline` | `boolean` | yes | Mirage did not answer, and this is the list from the last time |

### ScenarioLibraryItem

| Field | Type | Required | Notes |
|---|---|---|---|
| `packId` | `string` | yes | Max length 64. |
| `version` | `string` | yes | Max length 20. |
| `title` | `string` | yes | Max length 120. |
| `summary` | `string` | yes | Max length 1000. |
| `niche` | `string` or `null` | yes |  |
| `platforms` | array of `string` | yes |  |
| `publisher` | `object` | yes |  |
| `publisher.id` | `string` | yes |  |
| `publisher.name` | `string` | yes | Min length 1. Max length 100. |
| `publisher.kind` | `"mirage"`, `"community"`, `"local"` | yes |  |
| `permissions` | `object` | yes |  |
| `permissions.navigate` | array of `string` | yes |  |
| `permissions.http` | array of `string` | yes |  |
| `permissions.input` | `boolean` | yes |  |
| `permissions.click` | `boolean` | yes |  |
| `permissions.extract` | `boolean` | yes |  |
| `variables` | array of `object` | yes |  |
| `typicalSeconds` | `integer` or `null` | yes |  |
| `changelog` | `string` or `null` | yes |  |
| `publishedAt` | `string` (date-time) | yes |  |
| `status` | `"published"`, `"taken_down"` | yes |  |
| `takedownReason` | `string` or `null` | yes |  |
| `revoked` | `boolean` | yes | Mirage withdrew this version: it neither installs nor runs |

### ScenarioList

| Field | Type | Required | Notes |
|---|---|---|---|
| `scenarios` | array of [`ScenarioSummary`](#scenariosummary) | yes |  |

### ScenarioPermit

| Field | Type | Required | Notes |
|---|---|---|---|
| `open` | `boolean` | yes |  |
| `until` | `string` (date-time) or `null` | yes | When it ends by itself; null while it is closed |

### ScenarioRun

| Field | Type | Required | Notes |
|---|---|---|---|
| `id` | `string` | yes |  |
| `scenarioId` | `string` or `null` | yes |  |
| `name` | `string` | yes |  |
| `profileId` | `string` | yes |  |
| `state` | `"running"`, `"succeeded"`, `"failed"`, `"stopped"` | yes |  |
| `startedAt` | `string` (date-time) | yes |  |
| `endedAt` | `string` (date-time) or `null` | yes |  |
| `steps` | `integer` | yes | Min 0. |
| `error` | `string` or `null` | yes |  |
| `batchId` | `string` | no |  |
| `aiRestricted` | array of `string` | no | Sites whose rules keep the extracted content from AI; missing for a key bound to profiles |
| `startedBy` | `object` or `null` | yes | Who started it: `api` with the key's id, `schedule` with the schedule's, `person` or `agent` |
| `log` | array of `object` | yes | The last lines; empty for a key bound to profiles |
| `variables` | `object` | yes | Variables at the end; a key bound to profiles gets only those that `extract` steps filled |

### ScenarioRunList

| Field | Type | Required | Notes |
|---|---|---|---|
| `runs` | array of [`ScenarioRunSummary`](#scenariorunsummary) | yes |  |

### ScenarioRunSummary

| Field | Type | Required | Notes |
|---|---|---|---|
| `id` | `string` | yes |  |
| `scenarioId` | `string` or `null` | yes |  |
| `name` | `string` | yes |  |
| `profileId` | `string` | yes |  |
| `state` | `"running"`, `"succeeded"`, `"failed"`, `"stopped"` | yes |  |
| `startedAt` | `string` (date-time) | yes |  |
| `endedAt` | `string` (date-time) or `null` | yes |  |
| `steps` | `integer` | yes | Min 0. |
| `error` | `string` or `null` | yes |  |
| `batchId` | `string` | no |  |
| `aiRestricted` | array of `string` | no | Sites whose rules keep the extracted content from AI; missing for a key bound to profiles |
| `startedBy` | `object` or `null` | yes | Who started it: `api` with the key's id, `schedule` with the schedule's, `person` or `agent` |

### ScenarioSchedule

| Field | Type | Required | Notes |
|---|---|---|---|
| `id` | `string` | yes |  |
| `scenarioId` | `string` | yes | Min length 1. Max length 64. |
| `profileIds` | array of `string` | yes |  |
| `when` | `object` or `object` | yes |  |
| `concurrency` | `integer` | yes | Default `3`. Min 1. Max 20. |
| `headless` | `boolean` | yes | Default `true`. |
| `variables` | `object` | yes | Default `{}`. |
| `enabled` | `boolean` | yes | Default `true`. |
| `createdAt` | `string` (date-time) | yes |  |
| `lastRunAt` | `string` (date-time) or `null` | yes |  |
| `nextRunAt` | `string` (date-time) or `null` | yes |  |
| `lastBatchId` | `string` or `null` | yes |  |
| `apiKeyId` | `string` or `null` | yes | The key that saved it; null when a person did in the app |
| `revision` | `string` | yes | Changes whenever the object does; an opaque text to send back as `expectedRevision`. Compare it only for equality |
| `hold` | [`ScheduleHold`](#schedulehold) or `null` | yes | Why a supervised key's schedule did not start at its last time: `permit_closed` and `unavailable` skip the time and wait, any other reason turned the schedule off until it is saved with a new approval |
| `secretsSet` | array of `string` | yes | Variables it keeps that the scenario marks secret by now; the value is never returned |

### ScenarioScheduleList

| Field | Type | Required | Notes |
|---|---|---|---|
| `schedules` | array of [`ScenarioSchedule`](#scenarioschedule) | yes |  |

### ScenarioStep

`object` or `object` or `object` or `object` or `object` or `object` or `object` or `object` or `object` or `object` or `object` or `object` or `object` or `object` or `object` or `object` or `object` or `object` or `object` or `object` or `object` or `object` or `object` or `object` or `object`

### ScenarioStepInput

`object` or `object` or `object` or `object` or `object` or `object` or `object` or `object` or `object` or `object` or `object` or `object` or `object` or `object` or `object` or `object` or `object` or `object` or `object` or `object` or `object` or `object` or `object` or `object` or `object`

### ScenarioSummary

| Field | Type | Required | Notes |
|---|---|---|---|
| `id` | `string` | yes |  |
| `name` | `string` | yes |  |
| `variables` | array of `string` | yes | Names of the variables a run may set |
| `createdAt` | `string` (date-time) | yes |  |
| `updatedAt` | `string` (date-time) | yes |  |
| `revision` | `string` | yes | Changes whenever the object does; an opaque text to send back as `expectedRevision`. Compare it only for equality |

### ScenarioUpdatePreview

| Field | Type | Required | Notes |
|---|---|---|---|
| `packId` | `string` | yes |  |
| `edited` | `boolean` | yes | The copy was changed here beyond its values: the update replaces that, a rollback brings it back |
| `discardsPrevious` | `object` or `null` | yes | The copy kept for a rollback, which this update drops; with `edited` the update takes `discardPrevious` |
| `steps` | `object` | yes |  |
| `steps.added` | `object` | yes |  |
| `steps.added.items` | array of `object` | yes |  |
| `steps.added.total` | `integer` | yes | Min 0. |
| `steps.removed` | `object` | yes |  |
| `steps.removed.items` | array of `object` | yes |  |
| `steps.removed.total` | `integer` | yes | Min 0. |
| `steps.moved` | `object` | yes |  |
| `steps.moved.items` | array of `object` | yes |  |
| `steps.moved.total` | `integer` | yes | Min 0. |
| `navigate` | `object` | yes |  |
| `navigate.added` | `object` | yes |  |
| `navigate.added.items` | array of `string` | yes |  |
| `navigate.added.total` | `integer` | yes | Min 0. |
| `navigate.removed` | `object` | yes |  |
| `navigate.removed.items` | array of `string` | yes |  |
| `navigate.removed.total` | `integer` | yes | Min 0. |
| `http` | `object` | yes |  |
| `http.added` | `object` | yes |  |
| `http.added.items` | array of `string` | yes |  |
| `http.added.total` | `integer` | yes | Min 0. |
| `http.removed` | `object` | yes |  |
| `http.removed.items` | array of `string` | yes |  |
| `http.removed.total` | `integer` | yes | Min 0. |
| `actions` | `object` | yes |  |
| `actions.added` | `object` | yes |  |
| `actions.added.items` | array of `"input"`, `"click"`, `"extract"` | yes |  |
| `actions.added.total` | `integer` | yes | Min 0. |
| `actions.removed` | `object` | yes |  |
| `actions.removed.items` | array of `"input"`, `"click"`, `"extract"` | yes |  |
| `actions.removed.total` | `integer` | yes | Min 0. |
| `variables` | `object` | yes |  |
| `variables.added` | `object` | yes |  |
| `variables.added.items` | array of `string` | yes |  |
| `variables.added.total` | `integer` | yes | Min 0. |
| `variables.removed` | `object` | yes |  |
| `variables.removed.items` | array of `string` | yes |  |
| `variables.removed.total` | `integer` | yes | Min 0. |
| `variables.sensitive` | `object` | yes |  |
| `variables.sensitive.added` | `object` | yes |  |
| `variables.sensitive.added.items` | array of `string` | yes |  |
| `variables.sensitive.added.total` | `integer` | yes | Min 0. |
| `variables.sensitive.removed` | `object` | yes |  |
| `variables.sensitive.removed.items` | array of `string` | yes |  |
| `variables.sensitive.removed.total` | `integer` | yes | Min 0. |
| `variables.required` | `object` | yes |  |
| `variables.required.added` | `object` | yes |  |
| `variables.required.added.items` | array of `string` | yes |  |
| `variables.required.added.total` | `integer` | yes | Min 0. |
| `variables.required.removed` | `object` | yes |  |
| `variables.required.removed.items` | array of `string` | yes |  |
| `variables.required.removed.total` | `integer` | yes | Min 0. |
| `previewId` | `string` | yes |  |
| `expiresAt` | `string` (date-time) | yes |  |
| `from` | `object` | yes |  |
| `from.version` | `string` | yes |  |
| `to` | `object` | yes |  |
| `to.version` | `string` | yes |  |
| `to.title` | `string` | yes |  |
| `to.changelog` | `string` or `null` | yes |  |

### ScheduleHold

| Field | Type | Required | Notes |
|---|---|---|---|
| `reason` | `"permit_closed"`, `"unavailable"`, `"key_revoked"`, `"scenario_changed"`, `"profile_changed"`, `"step_not_allowed"` | yes |  |
| `at` | `string` (date-time) | yes |  |

### TagList

| Field | Type | Required | Notes |
|---|---|---|---|
| `tags` | array of `object` | yes |  |
