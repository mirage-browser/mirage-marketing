---
title: SDK for TypeScript and Python
description: Find the running app, start a profile and connect Playwright to it from TypeScript or Python.
---

The SDKs wrap the [Local API](/docs/automation/): they find the running app, start profiles and connect Playwright to them. Before you start, turn on the Local API and create a key *for Scripts and SDK* with *See profiles* and *Start and stop profiles* (see [Automation overview](/docs/automation/)).

:::note
The SDKs and the command line are not published on npm and PyPI yet, so these commands do not find the packages. *What's new* on the site will say when they are.
:::

## TypeScript

```sh
npm install @mirage-browser/sdk playwright-core@1.63
```

```ts
import { Mirage } from "@mirage-browser/sdk";

const mirage = new Mirage(); // reads MIRAGE_API_KEY and finds the app
const profile = await mirage.profiles.find("Shop 1");
const { browser, context } = await mirage.profiles.connect(profile!.id);
const page = context.pages()[0] ?? (await context.newPage());
await page.goto("https://example.com");
await browser.close(); // disconnects the script; the profile stays open
await mirage.profiles.stop(profile!.id); // closes the profile
```

Run it with the key in the environment:

```sh
MIRAGE_API_KEY=mrg_… npx tsx script.ts
```

| Method | What it does |
|---|---|
| `info()` | App version and what the key may do |
| `profiles.list({ q, sort, dir, limit, offset })` | One page of profiles |
| `profiles.iterate({ q, sort, dir, limit })` | Every profile, with `for await` |
| `profiles.get(id)`, `profiles.find(name)` | A profile by id or exact name |
| `profiles.create({ name, os, coreKind, notes, proxyId, folderId, tagIds, templateId, settings })` | Create a profile with its device OS, browser (`"camoufox"` for Firefox, `"chromium"` for Chrome), proxy, folder, tags and launch settings |
| `profiles.update(id, patch)` | Change name, notes, status, `proxyId`, `folderId`, the whole set of `tagIds` or some launch `settings` |
| `profiles.settings(id)` | Launch settings: `proxyPool`, `timezone`, `locale`, `geolocation`, `startUrls`, `webrtc`, `deleteProtected` and `device` values such as `images: "off"` to save traffic. In a patch, `device` changes only the values you pass; turning `deleteProtected` off is refused |
| `profiles.list({ scope: "trash" \| "running", folderId, tagId, status })` | Filter the list; `folderId: "none"` for profiles outside folders |
| `profiles.delete(id)`, `profiles.restore(id)` | To the trash (30 days) and back; a running profile is not deleted |
| `profiles.importCookies(id, { text, mode })`, `profiles.exportCookies(id, { format, domains })` | Cookies in JSON, Netscape or Base64 |
| `profiles.countCookies(id)` | How many cookies the profile has, and nothing else about them (`cookies:count`) |
| `profiles.recordings(id, { limit })`, `profiles.recordingEvents(id, recordingId)`, `profiles.recordingStatus(id)` | [Recordings](/docs/guides/recordings/) without what was on the pages (`recordings:read`) |
| `profiles.setRecording(id, enabled)` | Turn the profile's recording on or off (`recordings:write`) |
| `folders.list()`, `tags.list()` | Folders and tags with their ids |
| `profiles.start(id, { headless, automation, sendOnce })` | Start; with `automation` the answer has a one-time `wsEndpoint` |
| `profiles.stop(id)` | Stop |
| `profiles.connect(id, { headless, sendOnce })` | Start if needed and connect Playwright (Firefox or Chromium, by the profile): `{ browser, context, profile }` |
| `profiles.openUrls(id, urls)` | Open 1–50 links (http(s) or `about:blank`) in new tabs of the running profile: `{ opened }`. The [site rules](/docs/automation/scenarios/#site-rules) apply first |
| `profiles.setStorage(id, "cloud" \| "local", workspaceId)` | Make the profile cloud (personal or a team workspace) or local again |
| `profiles.mark(id, text)` | Put a mark with a note in the profile's [recording](/docs/guides/recordings/) |
| `proxies.list`, `get`, `create`, `import`, `update`, `delete`, `check`, `changeIp` | The proxy manager |
| `extensions.list`, `get`, `search`, `add`, `setAutoUpdate`, `update`, `delete`, `install(id, profileIds)`, `uninstall(id, profileIds)`, `ofProfile(profileId)` | The [extension library](/docs/guides/extensions-cookies/) |

### Change only what you have read

A person may edit the same profile in the app while your script works. `profiles.get`, `update` and the methods of scenarios, schedules and templates return a `revision`. Send it back with the change, and it is made only if nobody changed the object since:

```ts
const profile = await mirage.profiles.get(id);
await mirage.profiles.update(id, { notes: "checked", expectedRevision: profile.revision });
```

Otherwise you get a `MirageApiError` with status 409 and `problem.reason` `revision_changed`, and nothing is changed: read the object again and decide anew. The `revision` of a profile covers its settings, tags and extensions, so read the profile first and them after it. `replace` and `delete` of scenarios, schedules and templates take `expectedRevision` too, `library.update` and `library.rollback` as well; `extensions.install` and `uninstall` take `expectedRevisions` with one for every profile. In Python it is `expected_revision` and `expected_revisions`. An older Mirage refuses such a call.

### Look at a profile's data without taking it

A monitoring script does not need the right to export cookies or to see pages. Give its key `cookies:count` and `recordings:read` only:

```ts
const { features } = await mirage.info(); // an older Mirage has no "cookie-count" and "recordings" here
const sessions = await mirage.profiles.countCookies(id);
const [latest] = await mirage.profiles.recordings(id, { limit: 1 });
const events = latest ? await mirage.profiles.recordingEvents(id, latest.id) : [];
```

`0` cookies means there are none. When they cannot be read you get an error: 503 with `problem.reason` `cookies_unreadable`, or `cookies_not_here` for a cloud profile that was never open on this device, and 409 while the browser starts or closes. A running browser also counts session cookies, which it drops when it closes. A cloud profile is counted as it was when last open on this device.

A recording has its state, start, end, size and number of events. Each event has a time, a kind such as `page`, `error`, `captcha` or `sign-in`, and how many of the same came in a row. Addresses, texts and screenshots are never sent. `setRecording` answers whether the profile is recorded now: a team's rule or the profile's template may keep recording on.

### Scenarios

With the permissions under *Scenarios*, the SDK runs [scenarios](/docs/automation/scenarios/), also on a server without the app. Read [what differs from the app](/docs/automation/scenarios/#from-a-script-or-a-server) first.

```ts
const scenario = await mirage.scenarios.create({
  format: "mirage.scenario",
  version: 1,
  name: "Check the price",
  steps: [
    { type: "open", url: "https://shop.example/item" },
    { type: "extract", target: { css: ".price" }, into: "price" },
  ],
});
const batch = await mirage.scenarios.runMany(scenario.id, [profile!.id]); // returns at once, the work goes on
console.log((await mirage.scenarios.batches.get(batch.id)).items); // the state of each profile
await mirage.scenarios.schedules.create({
  scenarioId: scenario.id,
  profileIds: [profile!.id],
  when: { kind: "daily", time: "09:00", days: [1, 2, 3, 4, 5] },
});
```

| Method | What it does |
|---|---|
| `scenarios.list()`, `get(id)`, `create(scenario)`, `replace(id, scenario)`, `delete(id)` | Saved scenarios |
| `scenarios.run(id, profileId, { variables, headless })` | Run on one profile |
| `scenarios.runMany(id, profileIds, { concurrency, variables, headless })` | Run on many profiles, all or none |
| `scenarios.runs.list({ scenarioId, profileId, limit })`, `get(id)`, `stop(id)` | Runs; `get` has the log and the variables |
| `scenarios.batches.list()`, `get(id)`, `stop(id)` | Runs on many profiles, with each profile's state |
| `scenarios.schedules.list()`, `create(schedule)`, `replace(id, schedule)`, `delete(id)` | Schedules; `enabled: false` pauses one |
| `scenarios.library.catalog()`, `installed()`, `install(packId, version)` | [Mirage's catalog](/docs/automation/scenarios/#install-from-the-catalog) and what is installed from it |
| `scenarios.library.previewUpdate(id, version?)`, `update(id, previewId)`, `rollback(id, { from, to })` | Update an installed scenario after looking at the changes, and go back |

### A permit for a supervised key

A key made [under supervision](/docs/automation/scenarios/#a-key-under-supervision) runs scenarios only while your program keeps a permit open, and only the versions you name:

```ts
const { features } = await mirage.info(); // an older Mirage has no "supervised-scenarios" here
await mirage.scenarios.permit.hold(120); // open for 120 seconds; call it again before they end
const run = await mirage.scenarios.run(scenario.id, profile.id, {
  approved: {
    scenarioRevision: scenario.revision,
    profileRevisions: { [profile.id]: profile.revision },
  },
});
await mirage.scenarios.permit.close(); // the run stops after its current step
```

`permit.get()` says whether it is open and until when. `runMany` and `schedules.create` take `approved` too, with a revision for every profile. A refused start is a `MirageApiError` with `problem.reason` `permit_closed`, `scenario_changed`, `profile_changed` or `step_not_allowed`; a schedule that did not start says the same in `hold`. In Python: `scenarios.permit.hold(120)` and `approved={"scenarioRevision": ..., "profileRevisions": {...}}`. Any other key is refused with `approved`, and has no permit.

### Profile templates

[Templates](/docs/guides/profiles/#templates) say what new profiles start with. Reading them needs `templates:read`, changing them `templates:write`, and the key must not be limited to some profiles.

```ts
const template = await mirage.templates.create({
  name: "German shops",
  config: { os: "windows", proxy: { kind: "pool", tag: "de" }, settings: { locale: "de-DE" } },
});
await mirage.profiles.create({ name: "Shop 1", templateId: template.id });
```

`templates.list()`, `get(id)`, `replace(id, template)` and `delete(id)` do the rest. Profiles made before stay as they are. When the template asks for a proxy and there is none, because it was deleted or no proxy has the tag, no profile is made: the error has the reason `template_proxy_missing`.

### A request that must not go out twice

When a site closes the connection without an answer, Firefox sends the same request again, up to 10 times and also for a form or an API call. A post, an order or a payment can then reach the site more than once. For a script that sends such things, start the profile with `sendOnce: true` (`send_once=True` in Python): each request goes out once, and the page sees a network error instead of a silent repeat. Check on the site whether the action went through before you try again.

- It covers every request and every repeat Firefox makes. An ordinary page can also fail to load once: after a long pause, or when the server asks for the request over another connection (status 421). Load it again.
- It works from start to stop. If the profile already runs without it, start answers `conflict`: stop the profile and start it again.
- It is for Firefox (Camoufox) profiles. A Chrome profile refuses it with `validation_failed`.

## Python

Python 3.11 or newer. The SDK itself has no dependencies; the `playwright` extra installs Playwright.

```sh
pip install "mirage-browser-sdk[playwright]"
```

```python
from playwright.sync_api import sync_playwright
from mirage_sdk import Mirage

mirage = Mirage()  # reads MIRAGE_API_KEY and finds the app
profile = mirage.profiles.find("Shop 1")
with sync_playwright() as pw:
    session = mirage.profiles.connect(profile["id"], pw)
    page = session.context.new_page()
    page.goto("https://example.com")
    session.browser.close()  # disconnects the script; the profile stays open
mirage.profiles.stop(profile["id"])
```

With `async_playwright()` the same call returns a coroutine: `session = await mirage.profiles.connect(profile["id"], pw)`.

Methods mirror the TypeScript SDK in snake case: `profiles.create(name, os=, folder_id=, tag_ids=)`, `profiles.update(id, name=, notes=, status=, proxy_id=, folder_id=, tag_ids=, settings=)`, `profiles.settings(id)`, `profiles.import_cookies(id, text)`, `profiles.export_cookies(id, format=)`, `profiles.count_cookies(id)`, `profiles.recordings(id, limit=)`, `profiles.recording_events(id, recording_id)`, `profiles.recording_status(id)`, `profiles.set_recording(id, enabled)`, `profiles.delete(id)`, `profiles.open_urls(id, urls)`, `profiles.set_storage(id, storage, workspace_id=)`, `profiles.mark(id, text)`, `proxies.import_list(text, ...)`, `proxies.change_ip(id)`, `scenarios.run(id, profile_id, variables=, headless=)`, `scenarios.run_many(id, profile_ids, concurrency=)`, `scenarios.runs.get(id)`, `scenarios.batches.get(id)`, `scenarios.schedules.create(scenario_id, profile_ids, when)`, `scenarios.library.preview_update(id, version=)`, `scenarios.library.rollback(id, from_version, to_version)`, `templates.create(name, config)`. Answers are dictionaries typed with `TypedDict`.

## Site rules and your script

Mirage does not check a site's robots.txt for what your Playwright, Puppeteer or Selenium code does in a profile: `page.goto` opens any address. Following the rules of the sites your script works on is up to you, as the [Acceptable Use Policy](/legal/aup/) says. Mirage checks the [site rules](/docs/automation/scenarios/#site-rules) for what it opens itself: scenarios, schedules, AI agents and `profiles.openUrls`. An AI agent that works with you is only told what the rules say; its page still opens.

## Human-like input

Playwright moves the mouse in one jump and types every key at the same pace, which anti-bot scripts notice. `humanize` moves the cursor along a curved path at a person's speed (slower for far and small targets), clicks a random point near the middle of an element, holds the button briefly, and types with uneven pauses, longer after words and punctuation.

```ts
import { humanize } from "@mirage-browser/sdk";

const human = humanize(page); // one per page: it remembers where the cursor is
await human.click(page.getByRole("button", { name: "Sign in" }));
await human.type("me@example.com", page.getByLabel("Email"));
await human.press("Enter");
await human.scroll(800);
```

```python
from mirage_sdk import Humanizer  # AsyncHumanizer for async_playwright

human = Humanizer(page)
human.click(page.get_by_role("button", name="Sign in"))
human.type("me@example.com", page.get_by_label("Email"))
```

Options: `speed` (2 is twice as fast), `seed` to repeat the same movements, and `typeLimit` (`type_limit`): text longer than this, 80 characters by default, is typed for its first 20 characters and then pasted, as a person pastes a long text. AI agents connected through MCP use the same input for every click and fill.

`scroll` waits up to 5 seconds for the browser to answer each turn of the wheel and answers `false` (`False`) if one got no answer: Chromium loses a turn that meets a page change, and the page may then have scrolled less. For one plain turn of the wheel with the same limit use `turnWheel(page, 600)`, in Python `turn_wheel(page, 600)` or `await async_turn_wheel(page, 600)`.

## Read a page like a person

`browse(page, human, { seconds, maxSeconds, links, acceptCookies })` stays on the page for `seconds` (or a random time up to `maxSeconds`), scrolls by varied amounts with pauses, moves the mouse, follows up to `links` links of the same site and, with `acceptCookies`, accepts cookie banners. It answers with the links it followed and how many banners and scrolls there were. Profile warm-up in the app runs the same code. In Python: `browse(page, human, seconds=30, links=2, accept_cookies=True)`, or `async_browse` for `async_playwright`.

## Connect Playwright without the SDK

Start the profile with automation and connect with Playwright's Firefox client: Firefox profiles do not speak CDP, so `connectOverCDP` does not work for them. Chrome profiles take `chromium.connect` or CDP clients (see below).

```sh
WS=$(mirage profiles start "Shop 1")
```

```ts
import { firefox } from "playwright-core";
const browser = await firefox.connect(process.env.WS!);
const context = browser.contexts()[0]!;
```

The address works once and only for the key that asked for it. Use the existing context: Mirage does not let a script create a context with its own proxy, since the profile's proxy and fingerprint come from the profile.

In a profile of a team that blocks export a script works but does not get the cookies: `context.cookies()`, `storageState()`, Playwright traces and HAR recording, and reading cookies over CDP are refused with the name of the rule, and headers come without `Cookie` and `Set-Cookie`. The owner and admins are not bound by this.

## Chrome profiles: Puppeteer, Selenium and CDP

A profile on the Chrome-based core answers the start with `automation.browser: "chromium"` and two more addresses. `profiles.connect` picks Playwright's Chromium client by itself; other tools use these:

| Field | For | Notes |
|---|---|---|
| `wsEndpoint` | Playwright `chromium.connect` | Your Playwright must have the minor version in `playwrightVersion` |
| `cdpEndpoint` | Puppeteer `browserWSEndpoint`, Playwright `connectOverCDP`, other CDP clients | Any version: Mirage checks the browser's protocol version, not the client's |
| `debuggerAddress` | Selenium ChromeDriver `debuggerAddress` | Only when started with `debugger: true`; `<random name>.localhost:<port>` while the session lives; pass it on unchanged |

```ts
import puppeteer from "puppeteer-core";

const { automation } = await mirage.profiles.start(profile.id, { automation: true });
const browser = await puppeteer.connect({ browserWSEndpoint: automation!.cdpEndpoint!, defaultViewport: null });
const [page] = await browser.pages();
await page!.goto("https://example.com");
await browser.disconnect(); // the profile stays open
```

```python
from selenium import webdriver

endpoint = mirage.profiles.start(profile["id"], automation=True, debugger=True)["automation"]
options = webdriver.ChromeOptions()
options.debugger_address = endpoint["debuggerAddress"]
driver = webdriver.Chrome(options=options)  # a ChromeDriver for Chrome 158
driver.get("https://example.com")
driver.service.stop()  # disconnects; the profile stays open
```

Pass `defaultViewport: null` to Puppeteer so it keeps the profile's window size. Full examples are in the SDK: `examples/puppeteer.ts` and `examples/selenium_chrome.py`.

What to know:

- Each start answer is for one client: `wsEndpoint` and `cdpEndpoint` share a single-use token, so the one you open first takes it. Start again for another client.
- The debugger port opens only when you start with `debugger: true` (`debugger=True` in Python). It takes no key: the random name in `debuggerAddress` stands in for one, and the port refuses requests by any other name, `127.0.0.1` included. Whoever has the address can drive the profile while the session lives, so do not log or share it. ChromeDriver finds `*.localhost` by itself; a program that asks the operating system for the name may not, so use `cdpEndpoint` there. It closes when the profile stops, 10 seconds after its last client leaves, or at once when `wsEndpoint` or `cdpEndpoint` takes the session.
- Mirage keeps the profile's fingerprint and proxy. Commands that change them (`Emulation.setUserAgentOverride`, `Emulation.setTimezoneOverride`, `Browser.setProxy` and the like) and the browser target itself are refused with a message that says why; the rest of the script goes on. Because Playwright opens its CDP sessions through the browser target, `newCDPSession` and `newBrowserCDPSession` are not available on Chrome profiles; Puppeteer and Selenium work without them.
- AI agents through MCP work with Chrome profiles too. Their guarded click checks the element in an isolated world of the page instead of inside the browser core, so a click that ends up in a cross-site frame is reported as unconfirmed and the agent looks again.

## How the SDK finds the app

1. `baseUrl` (`base_url`) passed to `new Mirage()`: `http://127.0.0.1:<port>`, or `unix:/path/to/local-api.sock` when the app listens on its [Unix socket](/docs/automation/#unix-socket-instead-of-a-port).
2. The `MIRAGE_LOCAL_API_URL` environment variable.
3. The address file the app writes while the Local API is on. If the app keeps its data in a non-standard folder, set `MIRAGE_USER_DATA_DIR`.

The key goes only into the `Authorization` header. Proxy variables such as `HTTPS_PROXY` are ignored for the Local API, so the key never leaves your computer.

## Errors

| Error | When |
|---|---|
| `MirageApiError` with `code`, `status`, `detail`, `requestId` | The app refused: `not_found`, `forbidden`, `unauthorized`, `automation_limit_reached`… |
| `MirageError` `app_not_running` | Mirage is closed or the Local API is off |
| `MirageError` `no_api_key` | No key in the constructor or `MIRAGE_API_KEY` |
| `MirageError` `playwright_missing`, `playwright_version_mismatch` | Install the version from the message, or run `mirage playwright install` |
| `MirageError` `network`, `timeout` | The app did not answer |

Add `requestId` when you report a problem: it points to the line in the app's log.
