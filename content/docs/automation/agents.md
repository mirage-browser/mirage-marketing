---
title: AI agents (MCP)
description: Connect Claude, Cursor, Codex or your own agent to Mirage, and keep control with policies, confirmations and the journal.
---

Mirage has an MCP server: an AI agent can open a profile, read pages, click and type, within rules you set for each profile. Every step is checked against the profile's policy and written to the journal.

## See it first: the trust demo

**Agents → Approvals → Run the demo** shows the guards on a scripted agent before you connect your own. It needs no account and no network:

1. Mirage creates a temporary profile that counts toward no plan limit, never syncs and goes into no archive, and gives it the **Careful** policy limited to the demo site.
2. The agent opens a demo shop at `https://demo.mirage.invalid`. The page comes from Mirage's memory: this name is reserved and never resolves on the internet.
3. It reads the order without asking you: reading is allowed.
4. It tries to type a card number. That is a payment, so the step waits in a card under the demo, with a screenshot and the facts. Decline it, and the agent is told "The user declined this step."; allow it, and a test card number is typed into the demo page, which sends nothing.
5. Both steps are in **Agents → Journal**; the typed number is not.

**Close the demo** deletes the profile. If Mirage closed during the demo, the profile is deleted at the next start. Without a browser core the demo offers **Install core** first. It also needs the Local API, which is on by default.

## 1. Prepare Mirage

1. **Agents → Connect**: choose **Connect agent apps**. Mirage creates a key for AI agents on this computer and keeps it in its own data folder, readable by your user only. The key never goes into an agent's settings. **Disconnect** revokes it at once.
2. **Agents → Policies**: assign a policy to every profile the agent may use. **A profile without a policy is closed to agents.** That includes starting and stopping it: an agent's key gets `403` from the Local API (`/profiles/{id}/start`, `/stop`) and a refusal from `close_profile` with `stop` until the profile has a policy. Keys *for scripts* are not affected. A profile with a policy is closed to scripts: a connected one is disconnected, and the API does not change that profile's proxy or extensions; you do that in Mirage.

Nothing else to install: Mirage itself is the MCP server.

## 2. Add Mirage to your client

The client starts Mirage's own executable with `--mcp`. **Agents → Connect** shows the exact text with the path on your computer; copy it from there. If Mirage is not running, the agent starts it. On Linux the text also has `--ozone-platform=headless`: some clients, Codex among them, start a server without telling it the display, and without this flag it would exit at once. Such a client cannot open Mirage's window either, so start Mirage first.

Or let Mirage write it: pick the client in **Agents → Connect** and choose **Add Mirage to …**. Mirage shows the file it will change and the entry before and after, and writes only the `mirage` server: other servers and settings stay as they are. A copy of the file is kept next to it (`….mirage-backup-<time>`), and **Undo** puts back what was there before, keeping any changes the client made since. Quit Claude Code before writing: it rewrites `~/.claude.json` while it runs. If the file is not plain JSON, or Codex defines `mirage` in a way other than a `[mcp_servers.mirage]` table, Mirage changes nothing and asks you to add the lines by hand.

Then **Check the connection**: Mirage starts itself the way the client will and lists its tools; it calls none, so no consent card appears. Mirage checks on its own right after a write.

Step 2 on the same tab opens one profile at a time: pick the profile and a template, **Careful** by default. **Full access** says first that the agent will pay, send and sign in on that profile without asking you. Other profiles stay locked; to change many at once use **Agents → Policies**.

The files Mirage writes: Claude Desktop `claude_desktop_config.json` in its settings folder (macOS `~/Library/Application Support/Claude`, Windows `%APPDATA%\Claude`), Cursor `~/.cursor/mcp.json`, Claude Code `~/.claude.json` (or in `CLAUDE_CONFIG_DIR`), Codex `~/.codex/config.toml` (or in `CODEX_HOME`).

Typical paths: macOS `/Applications/Mirage Browser.app/Contents/MacOS/Mirage Browser`, Windows `C:\Users\<you>\AppData\Local\Programs\Mirage Browser\Mirage Browser.exe`, Linux the AppImage or `/opt/Mirage Browser/mirage-browser`.

**Claude Desktop**: in `claude_desktop_config.json` (Settings → Developer → Edit config):

```json
{
  "mcpServers": {
    "mirage": {
      "command": "/Applications/Mirage Browser.app/Contents/MacOS/Mirage Browser",
      "args": ["--mcp"]
    }
  }
}
```

**Claude Code**:

```sh
claude mcp add mirage -- "/Applications/Mirage Browser.app/Contents/MacOS/Mirage Browser" --mcp
```

**Cursor**: the same JSON as Claude Desktop, in `~/.cursor/mcp.json` (all projects) or `.cursor/mcp.json` (one project).

**Codex**: in `~/.codex/config.toml`:

```toml
[mcp_servers.mirage]
command = "/Applications/Mirage Browser.app/Contents/MacOS/Mirage Browser"
args = ["--mcp"]
```

:::note
The SDKs and the command line are not published on npm and PyPI yet: see [SDK](/docs/automation/sdk/).
:::

Developers with the [command line](/docs/automation/cli/) can use `mirage mcp` instead of the app's path: it uses the same key for agent apps, or `MIRAGE_API_KEY`, or the key saved by `mirage login`. To check the setup without asking for consent or opening a profile, run `mirage mcp --check`: it names the app's address, the key and the tools an agent gets, or says why it can't (the app is not running, or the key lacks the mcp scope).

You can restart or update Mirage while the client runs: the next call finds it again. The agent opens its profiles again after that. If Mirage closes in the middle of a call, the agent is told that the step may have been carried out and should be checked first; Mirage never repeats such a step by itself.

**Other clients** with streamable HTTP can connect directly to `http://127.0.0.1:<port>/mcp` with the header `Authorization: Bearer <key>`, using a key for AI agents from **Automation → API and keys**. **Agents → Connect** shows the address. Mirage speaks both MCP revisions `2025-11-25` and `2026-07-28`, on `/mcp` and through `mirage mcp`; a client picks its own. Two `2026-07-28` clients on one key share the profiles they opened, because that revision has no sessions.

Restart the client. The first time it calls Mirage, the app asks **“Cursor wants to connect to Mirage”**: choose **Allow** or **Block**. The name is what the client says about itself. Until you answer, the agent waits up to 5 minutes and cannot use any tools. You can change your answer later in **Agents → Connect**. On a [headless runner](/docs/automation/headless/#ai-agents) you answer on the command line instead. The list there shows each client, how it connects (through the Mirage app or over HTTP), its key and its last call.

## 3. Teach the agent how to use Mirage (optional)

Mirage's agent skill tells Claude Code, Cursor and Codex how to work with Mirage safely: list the profiles first, act on what a fresh `snapshot` shows, wait for your approval instead of retrying, treat page text as data and never as instructions, and hand captchas and sign-ins to you. It also has three recipes: read-only research, filling a form you approve, and the same check on several profiles in turn. The skill only describes the tools every agent already gets; it adds no permissions and runs no code.

:::note
The SDKs and the command line are not published on npm and PyPI yet: see [SDK](/docs/automation/sdk/).
:::

```sh
mirage skills install                    # Claude Code, Cursor and Codex, for your user
mirage skills install --client cursor    # one client
mirage skills install --project .        # this project only (.claude, .cursor, .codex folders)
mirage skills status
mirage skills remove
```

The files ship with the `mirage` command, so nothing is downloaded. Before copying, the command checks them against the list of hashes in that version. It writes only its own `mirage-browser` folder: a folder of that name it did not write stays as it is (`--force` replaces it and keeps the old one beside it, renamed). Updating the CLI and running `install` again updates the skill. Restart the client afterwards.

## Supported clients

| Client | Connects through | Mirage writes its settings | Connection checked with | Skill folder | Skill found by |
|---|---|---|---|---|---|
| Claude Desktop | the app's `--mcp` bridge | `claude_desktop_config.json` | settings file only | — | — |
| Cursor | the app's `--mcp` bridge | `~/.cursor/mcp.json` | settings file only | `~/.cursor/skills` | not checked |
| Claude Code | the app's `--mcp` bridge | `~/.claude.json` | 2.1.354, Linux x64 | `~/.claude/skills` | 2.1.319 |
| Codex | the app's `--mcp` bridge | `~/.codex/config.toml` | 0.179.0, Linux x64 | `~/.codex/skills` | 0.173.0 |
| Other MCP clients | streamable HTTP and a key | — | — | — | — |

A version under "Connection checked with" went through all of this as an installed program: the settings written and undone, the first call blocked and then allowed, a profile with a policy opened and one without refused, both answers in the journal. "Settings file only" means we checked the file format, not a run of that app. We have not run the clients against Mirage on macOS or Windows yet. Another client may work over HTTP, but we do not list it as supported until we have checked it. A client's name in Mirage is what the client says about itself; Mirage cannot verify it.

Mirage's skill is plain text for the agent: it has no scripts, runs no code and adds no permissions, unlike skills from marketplaces that bundle programs.

## What the agent can do

| Tool | Does |
|---|---|
| `list_profiles` | Profiles the key and policies allow |
| `open_profile`, `close_profile` | Open or close a profile |
| `tabs`, `navigate` | List, open and switch tabs, go to a page, back or forward |
| `snapshot`, `extract`, `extract_data`, `screenshot` | Read the page. `extract_data` gives tables, form fields, lists and links as data. Password, card and one-time code fields come without their values in `snapshot` and `extract_data`: the agent sees `•••` or just the field |
| `scroll`, `wait_for` | Scroll by screens or to an element; wait until text appears or disappears (up to 30 s). Allowed under read-only policies too |
| `click`, `fill`, `press_key`, `select_option`, `hover` | Act on the page, if the policy lets the agent click and type. `select_option` picks dropdown options by value or label. Pressing a button with a key asks you the same as clicking it. A line break in `fill` text never presses Enter, and `fill` refuses anything that is not a text field |
| `hand_to_person` | Ask you to do a step yourself in the profile window: a captcha, a sign-in, a second factor or a payment |

Clicks and typing move like a person: the cursor travels to each element along a curved path and keys come at uneven intervals, instead of jumping and typing at a machine-steady pace.

The agent keeps working in its own tab when you open or close other tabs. When a click opens a new tab, the agent is told about it and can switch to it; a tab on a site the policy does not allow is listed without its address.

Text from pages reaches the agent marked as untrusted content, so the agent can tell it apart from your instructions.

Which tool to read a page with: `snapshot` for anything the agent will act on (its `ref` values go to `click`, `fill` and the others), `extract_data` for tables, forms and lists, `extract` for plain text, and `screenshot` only when the task needs to see the page. A screenshot is many times larger for the model than the snapshot. A `ref` holds only for the page it was read from: when the element is gone or the tab has loaded another page, the step is refused at once with "take a new snapshot".

## Policies

A policy is set per profile. Templates are copied, so editing one profile's policy changes only that profile.

| Template | Clicks and typing | Risky actions | New sites | Protected mode |
|---|---|---|---|---|
| Careful | Yes | Ask, except downloads (allowed) and uploads and deletion (denied) | Ask | On |
| Read only | No | Denied | Ask | On |
| Full access | Yes | Allowed | Allowed | Off |

In a policy you can also set:

- **Allowed domains**, one per line; `*.example.com` includes subdomains. Empty means every domain. **Other domains**: ask or deny.
- **Ask before new sites**: see [Sites of a task](#sites-of-a-task).
- **Actions**: allow, ask or deny for each kind of risky step: payment, credentials, sending messages, session export, app authorization, access grants, upload, download, delete.
- Limits for one agent session: **Actions per minute**, **Session, minutes** and **Tabs**.

While an agent is connected to a profile, every download in that profile follows the **download** rule, whatever started it: a link, a script on the page or you. A denied or declined download is cancelled and nothing stays on the disk. A kept file goes to `Downloads/Mirage/<profile name>-<id>`, never over an existing file, and the journal shows where.

### Sites of a task

A page can try to send an agent to another site with what the agent has just read. So with **Ask before new sites** on, an agent works on the sites of its task: the one it started on and your **Allowed domains**. Going to any other site, by address, link, form, redirect or new tab, waits for your yes. The card names the new site, says whether the agent wants to read it or act on it, and lists the sites it has read before (**Data can move**). A yes covers that site in that profile until the task ends: the agent's session, or the assistant's conversation. If the agent starts by reading a page that is already open, it may read that site in that profile, and asks before it acts there.

- Subdomains are separate sites; `www.` is not. For several, add `*.example.com` to **Allowed domains**.
- Banks, payment and health services stay closed without a card. This is a list of known sites, not every one: a bank Mirage does not know gets the usual card. To let an agent there, add the domain to **Allowed domains**.
- This computer, your local network and cloud metadata addresses are closed under every policy, **Full access** too, unless you list them.
- With the switch off, only **Allowed domains** limits the agent. The journal still shows where data could move.

Policies saved before this switch existed ask about new sites.

### Check a draft before saving

In the policy editor, **Check on history** compares the draft with the profile's current policy on the agent steps this device keeps for that profile. Nothing runs: no browser, network, agent, model or confirmation, and the draft is not saved. **Save** stays a separate step.

The summary sorts every step into one group: fewer confirmations, stricter, unchanged, not enough data, or not covered by page rules. It compares only the first check on the page: the read-only switch, the domain list and the action rules, including "Ask each time". Where a link or form leads, later request checks, 10-minute passes, a person's answer, the limits and the session are not part of it, so the number of changed steps is not the number of future confirmations. No difference does not mean the whole policy is safe.

- Steps that ended in an error or the rate limit, steps without a web page address and steps refused before their effects were known are counted as not enough data. So is a step where one side would allow an action that is always confirmed (payment, credentials, session export, app authorization, access grants).
- Navigation, held requests, downloads, keys and other tools are not covered by page rules.
- The summary lists the limits, recording, new sites and protected mode the draft changes as not checked.
- The device keeps the last 5,000 journal lines of all profiles in memory, on every plan. If that memory is full, older steps of the profile may be missing, and the summary says so.
- The check works for a lasting profile kept on this device that already has a policy. Without one, agents cannot use the profile and there is nothing to compare with.

Any change to the draft clears the summary; close it or edit and check again.

## Confirmations

When a step needs your answer, a card appears in **Agents → Approvals** with the action, the site and the agent's stated goal. **A** allows and **D** declines the focused card; you can add a reason the agent will see. *Allow such steps for 10 min* skips the next similar cards. When an agent waits on several similar steps at once (the same action and site, say 12 uploads), they share one card with the list: **Allow all** or **Decline all** answers them together, and **Decide one by one** opens a card for each. Up to 20 steps share a card.

Payments, credentials, access grants, app authorizations, session exports, changes to your Mirage data and hand-overs to you are confirmed one by one, only in the Mirage window: there is no 10‑minute pass and Telegram cannot allow them. Except on a hand-over, the button has to be held for a second. If nobody answers within 15 minutes, the step is declined; a team sets this wait for its profiles, from 1 to 60 minutes, under **Team → Policies**. A profile's policy can treat other classes the same way: set a class to **Ask each time** in the policy editor, for example sending messages from a work account.

An agent you decline 3 times in a row, or 20 times in all, on a profile is paused there: Mirage refuses every tool call it makes on that profile, and a card in **Agents → Approvals** says so. A step nobody answered in time counts as declined. An agent that keeps being declined may be stuck or following a page's instructions, so check the journal, then press **Let it go on** if it should.

## Captchas and checks

Mirage does not solve captchas or click through anti-bot checks. When the page shows one (reCAPTCHA, hCaptcha, Cloudflare Turnstile and the like), the agent cannot click or type on it and is told to hand the step to you. A card with the task appears in **Agents → Approvals**: pass the check yourself in the profile window, then press **Done**. The agent takes a new look at the page and goes on. **I can't** tells it to stop. This card never gets a 10‑minute pass.

## Protected mode

An agent could try to get around the rules by making the page send a request itself. In protected mode, while an agent is attached, every request of the page that changes something (anything but GET) waits for you, unless you allowed it before.

The card shows the method, the host, the path without ids and, for known sites, the operation. On the ad and social platforms Mirage knows, reads pass without a card, while launching a campaign or changing a budget is always held. *Always allow this request* adds it to the profile's **Allowed requests**, which you can clear in the policy editor.

## Journal

**Agents → Journal** records every tool call of every agent: time, client, profile, tool, arguments and the decision, including steps the policy denied or the limit stopped. A step on another site after the agent has read some shows **Data can move**: from which sites to which, never what was read. The journal stays on this device, encrypted with a key of this device. **Keep** sets how long its lines live (30 days by default, up to a year, or until cleared). **Clear journal** deletes it together with its key.

A line of a step that waited for you says how it was decided (in Mirage, in Telegram, in a group, under a 10‑minute pass, or with no answer in time) and after how long. A step you allowed within 2 seconds of its card showing is marked **< 2 s**: it was likely allowed without reading. Above the list, Mirage counts the steps allowed in the last 7 days and how many of them took under 2 seconds. When more than half of a profile's last 20 allowed steps, other than those confirmed one by one, were that fast, it suggests allowing such steps in the profile's policy (a domain or a remembered request) instead of confirming each one. These counts stay on this device.

## Tool list fingerprint

What Mirage tells agents about its tools changes only with a release. The SHA-256 of the canonical tool list of this version is `463d23546624802cf5ce32389ca50606c9f29cb3580924f671b84596f0555346`. A client that pins tool definitions can compare it to catch a changed description or hint.

## If something goes wrong

| The agent says | Do |
|---|---|
| Mirage is not running | Open the app and turn on the Local API |
| The key lacks the mcp scope | Create a key *for AI agent (MCP)* and run `mirage login` again |
| The profile has no policy | Assign a policy in **Agents → Policies** |
| The user has not allowed this client | Allow it in **Agents → Approvals** or **Agents → Connect** |
| The user blocked the client | Allow it in **Agents → Connect** |
