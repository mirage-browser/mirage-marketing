---
title: Scenarios without code
description: Build a task from blocks or write it as JSON, run it on a profile from the app and read its log. No programming needed.
---

A **scenario** is a list of steps that Mirage runs in a profile for you: open a page, fill a field, click a button, read a value, repeat for every row of a table. Mouse paths and typing look like a person's. A scenario has no code in it, so you can share one and run one you received without risk to your computer.

## Run your first scenario

1. Open **Automation** and find **Scenarios**.
2. Choose **New scenario**. The editor opens with an example in blocks (see below); change it and choose **Save**. To use a file someone sent you, choose **Import** and pick the `.json` file.
3. Choose **Run** (▶) next to the scenario, pick a profile and fill in its variables. **Without a window (headless)** runs a stopped profile in the background.
4. The run appears under **Recent runs**. Click it to see its log, its error if it failed, and the variables at the end. **Stop** (■) ends a run after the current step.

A stopped profile starts first and keeps running after the scenario. One scenario runs on a profile at a time. Scenarios go through the same Gateway as scripts, so a profile locked for agents or scripts is locked for scenarios too.

## Build it from blocks

The editor opens on **Blocks**: each step is a block with its number, its kind and a short line about it. Click a block to open its fields. **Add step** under a list offers every kind of step by group: pages and tabs, actions, waiting, data and logic. An **If** block holds two lists, **Then** and **Otherwise**; **Repeat** and **For each** hold the steps they repeat. Each list has its own **Add step**.

To change the order, drag a block by its handle (⠿), also into or out of a branch, or use **Move up** and **Move down**; with the keyboard, Alt+↑ and Alt+↓ on a block do the same. **Duplicate** and **Delete step** are next to them. **More options** holds what every step has: a title for the log, a timeout and **Go on if this step fails**.

A step that acts on an element asks how to find it: **Find by** a role and name, a label, a placeholder, text, a test id or a CSS selector (see [Finding elements](#finding-elements)). **Insert a variable** next to a field puts `{{name}}` of a variable the scenario has into it. A block with a problem has a red border and says what is wrong; **Save** shows the first problem too.

**Variables** sets the starting values, and **Data table** holds rows for **For each** over `data`: add columns and rows by hand or **Import CSV** (the first row names the columns). The **JSON** tab shows the same scenario as text: a change on either tab is there on the other.

## Many profiles and schedules

In the **Run** dialog, tick several profiles (the search box and **Select all** help with long lists). **At a time** sets how many of them work together, 1 to 20; the rest wait their turn. The run button (it reads, say, “Run on 3 profiles”) starts them: **Runs on several profiles** shows how many are done and which failed, and each profile's run appears under **Recent runs** with its log. **Stop** (■) on the batch starts no more profiles and stops the ones running. A profile where another scenario is running counts as failed.

**Repeat** turns the run into a schedule: **Every N minutes** (5 or more) or **On days, at a time** with the weekdays to run on (none means every day). **Save schedule** keeps it under **Schedules**, with when it runs next. The switch turns a schedule off and on; the calendar button changes it. The time is this computer's clock, and Mirage must be running: a time missed while the app was closed is skipped, and a time that comes while the last run of the same schedule still goes on is skipped too.

## Warm up profiles

A new profile has no history and no cookies, and sites treat it with more suspicion. **Warm up** on the **Scenarios** page makes a scenario that opens a list of sites in the profile and reads each one like a person: it scrolls by varied amounts with pauses, sometimes scrolls back, moves the mouse, follows a few links of the same site and accepts cookie banners.

In **Warm up profiles**, pick a **Set of sites** by niche (news, shopping, tech, Europe, Ukraine and others) or type **My list**, one site per line; editing the list makes it your own. Set how long to stay on a site (a random time between the two numbers), **Links per site** and **Accept cookie banners**. The dialog shows how long one run takes on a profile. **Create and choose profiles** saves the scenario and opens the **Run** dialog: tick the profiles, how many at a time, and a schedule if the warm-up should repeat, say, every day.

Links that sign out, unsubscribe or delete something, open a new tab or download a file are never followed. A site that fails to open is skipped, and the run goes on with the next one. When none of the sites opened, the run ends as failed: check the profile's proxy and connection. The scenario is an ordinary one: open it with the pencil to change sites or timing. Its main step is `browse`, which works in any scenario too.

## The file

```json
{
  "format": "mirage.scenario",
  "version": 1,
  "name": "Sign in",
  "variables": { "email": "anna@shop.test" },
  "steps": [
    { "type": "open", "url": "https://shop.test/login" },
    { "type": "fill", "target": { "label": "Email" }, "value": "{{email}}" },
    { "type": "click", "target": { "role": "button", "name": "Sign in" } },
    { "type": "extract", "target": { "css": "h1" }, "into": "title" },
    { "type": "log", "message": "signed in: {{title}}" }
  ]
}
```

- `variables` are starting values; you can change them for each run.
- `secrets` names variables whose values are secret (**Secret** next to a variable in the builder): their values show as `•••` in the log, the error and the variables at the end, a schedule does not keep them, and an exported pack leaves them out.
- `data` is a table: `{ "columns": ["email", "code"], "rows": [["a@x.test", "1"]] }`. Walk it with `forEach` and `"in": "data"`.
- `humanize` is on unless you set it to `false`.
- `{{name}}` in any text puts a variable there. `{{row.email}}` reads a column of a row, `{{items.0}}` an item of a list. An unknown name fails the step, so typos show up at once.
- In the address of `open`, `newTab` and `http`, a variable that is a whole query parameter value (`?q={{query}}`, `&page={{n}}`) is percent-encoded: with `C++ & R&D` it sends `C++ & R&D`, not three broken parameters. The value is taken as text, so a value that is already encoded (`a%20b` from a table) is encoded once more; put such a value in without `key=` in front, or decode it first. Everything else goes in as it is: a whole address, a path, a whole query string (`?{{query}}` with `a=1&b=2`), a value glued to text (`?q=x{{n}}`) and the part after `#`. Before this rule every variable went in as it is.

## Finding elements

A `target` says which element a step works with. Use the way a person would describe it:

| Field | Finds |
|---|---|
| `role` + `name` | A button, link, checkbox, heading by its role and visible name: `{ "role": "button", "name": "Buy" }` |
| `label` | A field by its label: `{ "label": "Email" }` |
| `placeholder` | A field by its grey hint text |
| `text` | An element with this text |
| `testId` | `data-testid` |
| `css` | A CSS selector, when nothing else fits |

`exact: true` matches the whole text only. A target must match exactly one element: if it matches several (two
"Delete" buttons, say), the step fails with "the target is ambiguous" and clicks nothing, rather than guess.
Make the target narrower (`exact`, a `css` around it), or pick one on purpose with `nth`, counting from 0.

Scenarios saved before Mirage made targets strict keep `"legacyFirstMatch": true`: their ambiguous targets still
take the first match, and every run logs a warning. Make their targets unique, then remove the flag.

## Steps

| Step | Does |
|---|---|
| `open` `url` | Opens a page in the current tab |
| `newTab` `url?`, `switchTab` `index`, `closeTab` | Works with tabs |
| `back`, `reload` | Goes back, reloads |
| `browse` `seconds` `maxSeconds?` `links?` `acceptCookies?` | Reads the page like a person for this many seconds (or a random time up to `maxSeconds`): scrolls, pauses, follows up to `links` links of the same site, accepts a cookie banner |
| `click` `target` `button?` `double?` | Clicks |
| `fill` `target` `value` | Types into a field, replacing its text |
| `press` `key` `target?` | Presses a key: `Enter`, `Tab`, `Control+A` |
| `select` `target` `value` | Picks an option by its text or value |
| `check` `target` `checked?` | Ticks or clears a checkbox |
| `hover` `target`, `scroll` `deltaY?` `target?` | Moves the mouse, scrolls |
| `wait` `ms` `maxMs?` | Waits, or a random time between `ms` and `maxMs` |
| `waitFor` `target` `state?` | Waits until an element is visible, hidden, attached or gone |
| `waitUrl` `contains` | Waits until the address contains this text. Right after a `click` or `press` that sends a form, it waits for the new page, even when the old address already contained the text (a second search) |
| `extract` `target` `into` `attribute?` `all?` | Puts an element's text (or attribute, or every match as a list) into a variable |
| `set` `name` `value` | Sets a variable |
| `http` `method?` `url` `headers?` `body?` `into?` `direct?` | Sends a request from the app, not the page, through the profile's proxy. A JSON reply becomes an object or list. `direct: true` sends it from this device's real IP instead |
| `log` `message` | Writes a line to the log |
| `stop` `failed?` `message?` | Ends the run here |
| `if` `when` `then` `else?` | Runs steps if a condition holds |
| `repeat` `times` `index?` `steps` | Runs steps several times |
| `forEach` `in` `as` `steps` | Runs steps for every item of a list or row of `data` |

Every step can have `title` (shown in the log), `timeoutMs` (30 s by default) and `optional: true`: a failure of an optional step is logged and the run goes on.

Conditions for `if`: `exists` and `visible` with a target, `urlContains`, `equals` and `contains` with two texts, and `not`, `all`, `any` to combine them.

```json
{ "type": "if",
  "when": { "all": [{ "exists": { "role": "button", "name": "Buy" } }, { "not": { "urlContains": "/sold-out" } }] },
  "then": [{ "type": "click", "target": { "role": "button", "name": "Buy" } }],
  "else": [{ "type": "stop", "failed": true, "message": "out of stock" }] }
```

## Record a scenario

**Record** on the Scenarios card records what you do in a profile and turns it into steps. Pick a profile and press **Start recording**: a stopped profile opens in a window. Do the task in it, then press **Done** on the card. Mirage shows the scenario: pages as `open` and `waitUrl`, clicks, ticks and choices as `click`, `check` and `select`, and the text you typed as `fill` steps whose values are variables. Check it, fix the JSON if needed, and **Save scenario**. The **TypeScript** and **Python** tabs show the same steps as Playwright code.

Passwords and other hidden fields are not recorded: their variables stay empty. If [Black Box](/docs/guides/recordings/) already records the profile, the scenario is taken from its recording, starting when you pressed **Start recording**; without its DOM recording typed text is not available and fields become empty variables. **Cancel** stops recording without a scenario.

## From a recording

Instead of writing steps by hand, record yourself doing the task in a profile with [Black Box](/docs/guides/recordings/) on, then press **Make a scenario** in the recording's player. See [Turn a recording into a scenario](/docs/guides/recordings/#turn-a-recording-into-a-scenario).

## Export: a file or Playwright code

**Export** (`</>`) next to a scenario has four tabs:

- **JSON** is the scenario file. Send it to someone, keep it in git, import it in another Mirage.
- **Pack** is the scenario with a description of where it goes and what it does: see [Scenario packs](#scenario-packs).
- **TypeScript** and **Python** turn the scenario into Playwright code on the [SDK](/docs/automation/sdk/). Use it when the scenario needs something steps cannot do, or to run it from your own scripts and servers.

The code does what the scenario does, step by step: the same ways of finding elements, human-like input when `humanize` is on, and `{{templates}}` as variables in a `v` object. Its `run(context)` function works on any Playwright browser context; the end of the file connects to a profile by name:

:::note
The SDKs and the command line are not published on npm and PyPI yet: see [SDK](/docs/automation/sdk/).
:::

```bash
MIRAGE_API_KEY=mrg_... npx tsx sign-in.ts "Shop 1"     # needs @mirage-browser/sdk and playwright-core
MIRAGE_API_KEY=mrg_... python sign_in.py "Shop 1"      # needs mirage-browser-sdk and playwright
```

Changes to the code do not go back to the scenario.

## Scenario packs

A pack is a scenario file that says, before anyone installs it, which sites it opens, which addresses its `http` steps call, whether it types, clicks or reads data, and which values it asks for. A pack holds no code: only the steps described on this page.

**Import** opens a pack as **Install**: who made it, whether Mirage signed it, the sites and actions, and the values marked secret. Mirage compares the steps with that description, and a pack whose steps do more than it says cannot be installed. **Install** adds the pack as a new scenario and runs nothing. An installed pack runs only within its description: a step or a redirect to a site it does not list stops the run, and it works only in the tabs it opened itself.

Next to an installed scenario you see how far Mirage trusts it:

- **Verified**: signed by Mirage and unchanged since.
- **Not signed**: made on this device or by someone else. Install such packs only from people you trust.
- **Changed here**: you edited the copy; it still runs within its description.
- **Withdrawn**: Mirage withdrew the pack, and it does not run.

A pack's secrets stay out of everything a run leaves: the run log, the variables at the end, the error, webhooks and Telegram messages show `•••` instead. When you run such a scenario, its secret fields are hidden as you type, and values the pack needs are listed before the run starts. A schedule does not keep secrets: each scheduled run takes them from the scenario on this device.

**Catalog** opens Mirage's catalog of signed packs. Search by name or pick a niche; each card shows who made the pack, the sites it opens, what it does there and the values it asks for. **Install** adds it as a new scenario that does not run by itself, and **Report** tells Mirage that a pack is broken, unsafe or breaks a site's rules. Without a connection the catalog shows the copy from the last time you opened it, and installed scenarios run without it. A version Mirage took down cannot be installed again; copies already installed stay on your device.

To share a scenario as a pack, open **Export** and the **Pack** tab. Values are left out of the file unless you tick **Keep the other values in the file**. Mark passwords, tokens and other secrets as secrets: they never go into the file.

### Share with your team

If your role in a team lets you edit automation, each scenario has **Share with team**. Pick the team and mark the secret variables. The team gets the steps, the sites they open and the names of the variables. Values, table rows and secrets stay on your device. A version Mirage signed and you did not change keeps its **Verified** mark; any other goes as **Not signed**.

**Team scenarios** lists the versions teammates shared with you: who sent each one, when, and how far Mirage trusts it. **Make a copy** opens the same **Install** window as a pack file. The copy becomes your own scenario: your edits do not change the original, it never runs by itself, and you enter your own values. In the same window you see the versions shared from this device, and **Stop sharing** takes yours away from the team. Copies teammates already made stay theirs. To remove a teammate's version from the team, your role needs to manage automation.

If you lose access to the team's automation or leave the team, the copies you made stay with you, but new versions stop reaching you. They come back when you get access again.

The team's journal, in **Automation and webhooks**, shows who shared a scenario, who stopped sharing it and who made a copy, with the scenario's name and version. Variables and their values never go to the journal. Installs from a file, the catalog or the team, pack updates and going back to an earlier version are noted on your device only: see them with **Pack history** under the scenario's name. Each event there has its date, version, where it came from, the publisher and Mirage's signature. Your other devices and the team do not see this history.

## When a site changes: repairs

A site renames a button, and the scenario that clicked it fails. Mirage can look at the page of the failed step and suggest a fix. It only suggests: the scenario changes when you accept, and you can roll the change back.

Turn it on next to **Recent runs** with **Repairs**:

- **Off** (default): failed runs are not looked at.
- **Log only**: a possible fix is written to the repair log; nothing is shown or changed. Use it to see how often repairs would help.
- **Suggest**: open the failed run to see the fix: the old and the new element, how well it matches, and the next best match. **Accept** saves the scenario with the fix and runs use it from the next run; **Roll back** returns the previous version. A `hover` step, or a `scroll` step to an element, does not wait for you: when one element is clearly the right one, the same run tries the step once more on it. The run can then succeed; open it to accept or reject the fix for the scenario itself. Steps that click, type, choose or press never change during a run.

A fix changes one step and only one of two things: the element it looks for, or how long it waits. It never changes values, variables or other steps, never picks an element by its position, and never sends a step to another site. Mirage does not suggest anything when:

- the site asks for a person (a captcha, a sign-in, a refusal such as 403 or 429): a person takes over, as above;
- the step is `if`, `waitFor`, `waitUrl` or `extract`: their failure is the answer, not a broken element;
- the element is built from `{{variables}}` or found only by `css` or `testId`;
- no element on the page is clearly the right one.

Repairs read the page and press nothing on it; the one retry above only points at or scrolls to the element. The run log names the kind of failure, never the page's text or your values.

When no element is clearly the right one, the assistant's model can choose instead. Tick **Let the assistant's model choose** next to **Repairs**; it is available once a key is saved in **Agents › Assistant**, and the choice goes to that service on that key. The model sees up to 10 elements of the page by role and name, never field values, addresses or your secrets, and may answer only with one of them or with none. Its choice is a suggestion like any other, marked as the model's: nothing changes until you accept it, and a step that clicks or types is never retried with it. At most 100 choices a day are asked, and no more once they cost $1 that day; past that, or when the service fails, the repair suggests nothing.

## Why a run failed: compare two runs

A run failed where an earlier one succeeded. Open the failed run under **Recent runs** and press **Compare runs**, or use the button next to the list to pick any two runs.

- **Latest earlier success (found automatically)** (the default) looks back through the runs kept on this device for the newest successful run of the same scenario version on the same profile, and says how many runs it looked at.
- Or choose a run by hand. Runs of another version of the scenario, of another profile, or made before Mirage started recording versions, can't be chosen: the list says why.

The result shows the last step both runs finished and the first place they parted: a step one run started and the other did not, a different branch of an `if`, another pass of a loop, or one run ending early. Places are step numbers, passes and branches, never the text of steps or your values. When the run log has a gap in the middle (very long runs keep the beginning and the end), Mirage says so instead of guessing.

A difference shows where the runs parted, not why. Comparing reads the history only: nothing runs again and nothing is sent. Members who may only run profiles of a team can't compare runs.

## Site rules

Before a run starts, Mirage reads the robots.txt of every site the scenario opens, through the profile's own route, and keeps it on your computer for up to 24 hours. Nothing about the sites you visit goes to the Mirage server. We show the site's machine-readable rules; this is not a legal assessment.

- A run you start from the app with **Run** stops first if a site's rules warn about it: the **Site rules for this run** window lists each rule with its step and robots.txt line, and **Run anyway** goes on.
- A schedule or a run on several profiles has nobody to ask, so a site's rules stop it; the reason is in the run's log and in the agent journal. Under **Runs on several profiles** each refused profile shows its reason, and **Site rules for this run** next to it lets you mark a site as yours. The permission starts nothing by itself: run the scenario again.
- An address the scenario only learns as it runs, such as a link read from a page or from an API reply, is checked right before the step opens or calls it. A schedule or a run on several profiles fails at that step without opening the site. A run you started yourself goes on, with a warning in its log, because it can't stop to ask you; if your team blocks such sites, the step fails there too. An `http` step to a local address found this way fails in every run. If a site doesn't serve its robots.txt right now, that counts as such a warning too. If the check itself breaks, the step fails in every run.
- Acting on ticket sellers' pages is never automated, and on banks' and payment pages a person takes the actions. Mirage checks the page right before each click, text or choice, so this holds for a page a click led to as well: a step on a ticket seller's page fails in every run. On a bank's page it fails in a schedule or a run on several profiles, and a run you started goes on with a warning in its log.
- More than 100 addresses of one site in a run counts as collecting data in bulk. A run you start warns you about it. A schedule or a run on several profiles stops at the 101st address, also when the scenario learns the addresses as it runs. Pages it extracts data from count the same way, on their own, so a list read page by page behind a **Next** button stops at the 101st page. If the site is yours, add a permission for it.

If the site is yours, or its owner agreed, choose **This is my site…** in that window, or **Add permission** under **Site permissions** on the **Scenarios** tab. Name the site, tick **Include subdomains** if they are yours too, and say why you may automate it. A permission lasts 90 days: **Extend for 90 days** renews it. Every permission you add, extend or remove goes to the agent journal.

## From a script or a server

Your own program can do the same over the [Local API](/docs/reference/local-api/): save scenarios, run them on one profile or many, keep schedules and read the results. A [server runner](/docs/automation/headless/) has no window, so this is the way to use scenarios there; it runs its schedules by itself, also after a restart. The [SDKs](/docs/automation/sdk/#scenarios) have methods for all of it.

Give the key the permissions it needs under **Scenarios** (**Automation → API and keys**, kind *Scripts and SDK*). Keys made before this keep the permissions they had.

- *See scenarios, schedules and runs* (`scenarios:read`): results and logs, scenarios with their steps and tables.
- *Create, edit and delete scenarios and schedules* (`scenarios:write`). Saving a schedule needs `scenarios:run` too, and so does replacing a scenario that an enabled schedule uses.
- *Run and stop scenarios* (`scenarios:run`).

What differs from the app:

- **Nobody is asked.** Where the app would show **Site rules for this run**, the API refuses the run. Calling run again and again counts as a schedule that often.
- **No local network.** A scenario saved or started over the API never reaches private addresses, whatever the setting for files and packs says. A scenario of yours that a script replaces loses this access in the app too.
- **Secrets stay in.** The API never returns the value of a variable marked secret, only its name in `secretsSet`. Saving a scenario back without the value keeps it; taking the mark off erases it. The table, the text of steps and `http` headers come back as they are, so do not keep passwords there. A key that may both change and run scenarios can send a secret out with a scenario of its own: give such a key only to a program you trust with the secret. A key that may only run them cannot do it by filling in a variable: when a variable decides which site the scenario opens and the scenario keeps secret values, giving it a value takes `scenarios:write` too.
- **Agent profiles are closed.** A profile with an agent policy does not run scenarios over the API.
- **Limited keys stay limited.** A key for some profiles runs scenarios on them only and sees only their runs. It cannot read the steps of a scenario or change scenarios and schedules. Of a run it gets the outcome, the place of the step that failed and what `extract` steps read on the pages, without the log and the other variables.
- **A change can name the version you read.** Send the `revision` of a scenario or a schedule back as `expectedRevision`: when somebody changed it since, the answer is 409 with reason `revision_changed` and nothing changes. A scenario that runs now or belongs to an enabled schedule is not changed then either (`scenario_in_use`): stop the run or pause the schedule first. Without `expectedRevision` the change is made over whatever is there.
- **A schedule outlives its key.** Revoking the key does not turn off the schedules it saved: delete them, or switch them off under **Schedules**. Those of a [supervised key](#a-key-under-supervision) turn off with it.
- Keys of AI agents cannot use scenarios.

### A key under supervision

A program that decides what may run, and must be able to stop it, needs more than a key: between its decision and the first step stand a queue or a schedule, and the program itself may be gone by then. For this, tick **Under supervision** when you create the key. Mirage then checks every start itself:

- **A permit is open.** The program opens it for 30 seconds to 15 minutes and extends it while it watches. It is kept in memory only: closing it, letting it run out, revoking the key, turning the Local API off or restarting Mirage ends it.
- **Exactly what was approved.** Each run and schedule names the `revision` of the scenario and of every profile in `approved`. When one of them changed since, nothing starts. Any edit of a profile counts, a note too.
- **Checked twice.** Before the browser opens, and again right before the first step.

When the permit ends, a running scenario stops after its current step, and a run on several profiles goes no further, even if the permit opens again. A schedule without a permit skips its time, says why, and goes on with the next one; missed times are not made up for. When the scenario or a profile changed, or the key was revoked, the schedule turns off until the program saves it with a new approval.

Such a key only reads pages. Its scenarios open addresses and tabs, scroll, wait, extract, log and branch. Clicks, typing, keys, choices, pointing at things and `http` steps are refused before a browser opens, and so is `browse` with links or cookie banners. The key cannot start a profile for Playwright and is not for AI agents. It cannot be turned into an ordinary key later.

Opening an address is itself a request to the site: supervision does not stop a site that changes something from that alone. The [site rules](#site-rules) apply as always.

An older Mirage does not know these keys and does not run their schedules. Look for `supervised-scenarios` in `features` of `GET /v1/`. The [SDKs](/docs/automation/sdk/#a-permit-for-a-supervised-key) have methods for the permit.

### Install from the catalog

A program can also install the signed packs of [Mirage's catalog](#scenario-packs). It needs `scenarios:write` and a key that is not limited to some profiles. An installed pack is an ordinary scenario: fill its variables in by saving it back, then run it.

- **Only what Mirage signed.** The API installs from the catalog and nowhere else. A pack from a file or from your team is installed in the app; steps of your own go in as an ordinary scenario.
- **An update is seen first.** A preview shows the steps, sites, actions and variables that change. It lasts 10 minutes and the update does exactly what it showed: when the pack, the scenario or your values changed in between, the update is refused and you ask for a new preview.
- **Your values stay.** The variables you filled in carry over, and so does the table when its columns are the same. A variable that stops being secret loses its value, so it does not come out.
- **One step back.** Mirage keeps the copy from before the update. Going back brings back its steps, with the values you have now. Edits to the steps are lost only when the request says so.
- **Withdrawn versions stop.** Mirage asks its server for the list of withdrawn versions when it starts and once a day. A withdrawn version does not install, does not run and does not come back.
- **No connection:** installing and updating are refused. What is installed goes on working.
- **No local network.** A scenario installed or updated over the API does not reach private addresses, in the app too.

Installs, updates and rollbacks over the API are in **Pack history** with the others.

## Limits

- A run takes at most 100,000 steps, counting every pass of a loop.
- `http` only goes to `http://` and `https://` addresses and reads at most 5 MB of a reply. It leaves the way the profile's browser does: through its proxy, and not at all while the proxy is down. It shares the profile's cookies for the address. A step with `direct: true` goes from this device's own IP and sends no cookies: use it only for your own services, such as a webhook on your network. No `http` step goes to this computer (`localhost`, `127.0.0.1`, `[::1]`) or to link-local addresses such as `169.254.169.254`, and every redirect is checked the same way: a page cannot use a scenario to reach the services on your computer. Your own scenarios may call addresses on your local network from a step with `direct: true`, if the scenario itself names the host, in the address, a variable, a table row or a repeat's number: a host read from a page, a reply or a redirect to another host is refused, also when its public name points to an address on your network. A scenario from a file or a pack may not: its requests to private addresses (`192.168.x.x`, `10.x.x.x`, `172.16–31.x.x`, `fd00::/8`) and `.local` names fail, including after a redirect and when a name resolves to such an address only at connection time. To let them through, turn on **Scenarios from files and packs may reach the local network** under the scenario list.
- A scenario never solves captchas or clicks through anti-bot checks. When a step that clicks, types or scrolls meets a page that shows one (reCAPTCHA, hCaptcha, Cloudflare Turnstile and the like), the run waits and says so in the log: pass the check yourself in the profile window, and the scenario goes on. A checkbox widget inside a form holds only the step that sends the form (a click or a key press): the scenario types into the fields first, and goes on once the box is ticked. If nobody passes a check in 5 minutes, the step fails, and later steps of the run do not wait for that check again. Invisible widgets that ask nothing do not stop a run.
- The log keeps the first 100 and the last 300 lines of a run; the app keeps the last 200 runs, encrypted on this device, for 30 days unless **Keep** above **Recent runs** says otherwise. **Clear history** deletes them together with their key.
- A scenario has at most 1,000 steps at each level and the app keeps up to 500 scenarios.
