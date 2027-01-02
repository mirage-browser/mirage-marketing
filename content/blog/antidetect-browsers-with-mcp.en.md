---
slug: "antidetect-browsers-with-mcp"
title: "Which antidetect browsers have an MCP server for Claude?"
description: "GoLogin, AdsPower, Dolphin Anty, MoreLogin, Incogniton and Mirage have an MCP server. What each lets Claude do, and what to check before you connect one."
answer: "On 24 December 2026, GoLogin, AdsPower, Dolphin Anty, MoreLogin and Incogniton document an MCP server that Claude can use, and Mirage has one built in. They differ in reach: some only manage profiles, others also click and type inside pages. Kameleo says it has none. For Octo Browser and Multilogin browser profiles we found none."
updated: "2026-12-24"
published: "2026-12-24"
tags: ["ai-agents", "mcp", "choosing"]
author: "Mirage Browser"
---

## Which antidetect browsers have an MCP server?

We make Mirage, so read this as a vendor's list and check the linked pages. Everything about the others comes from their own documentation or published package, read on 24 December 2026. We did not install their servers.

| Browser | MCP server | Manages profiles | Works inside pages |
|---|---|---|---|
| GoLogin | Yes, `gologin-mcp` on npm | Yes | Not listed for browser profiles |
| AdsPower | Yes, `local-api-mcp-typescript` on npm | Yes | Yes |
| Dolphin Anty | Yes, built into the app | Yes | Through a separate server, chrome-devtools-mcp |
| MoreLogin | Yes, runs next to the desktop app | Yes | Yes |
| Incogniton | Yes, hosted by the vendor | Yes | No, attach Playwright yourself |
| Mirage | Yes, built into the app | Opens and closes profiles you allow | Yes |
| Kameleo | No, says so itself | No | Through Playwright MCP |
| Multilogin | None found; a toolkit for its cloud phones | No | No |
| Octo Browser | None found | No | No |

If you have not met the protocol before, start with [What is MCP?](/blog/what-is-mcp/)

## What is the difference between managing profiles and working inside pages?

It decides what you can ask Claude for.

- **Managing** means tasks such as "create ten profiles with these proxies" or "show which profiles are running". The agent never sees a web page.
- **Working inside pages** means "open the orders page and write the totals into a table". The agent reads the page, clicks and types, with every session in that profile open to it.

The second is more useful and carries more risk. A server that only manages profiles can still do damage: several of them can delete a profile.

## How do I connect Claude to one of them?

The steps are close to the same everywhere:

1. Install and start the browser's desktop app. Most of these servers pass commands to it.
2. Get a token, or switch MCP on in the settings. GoLogin and Incogniton use a token from your account; Dolphin Anty has a switch in its settings.
3. Add the server to Claude. Claude Desktop reads `claude_desktop_config.json`; Claude Code has the `claude mcp add` command.
4. Restart Claude and ask for something harmless first, such as a list of profiles.

For Mirage the whole entry is one command, because the app is the server:

```sh
claude mcp add mirage -- "/Applications/Mirage Browser.app/Contents/MacOS/Mirage Browser" --mcp
```

The other clients are covered in [connecting Claude, Cursor or Codex](/blog/connect-claude-cursor-codex-browser-mcp/).

## What should I check before giving Claude a profile?

| Question | Why it matters |
|---|---|
| Where does the server run? | A local server keeps commands on your computer; a hosted one receives them on the vendor's side |
| Can I limit it to certain profiles? | One token often opens the whole account |
| Who asks for my approval? | If only the AI client asks, one "always allow" removes the question |
| Can it delete, export cookies or run scripts? | These are the calls that cannot be taken back |
| Is there a log of every call? | Without one you cannot tell what the agent did |
| Is page text marked as untrusted? | A page can carry instructions written for the agent |

The last point is prompt injection, and no product removes it. We go through the risks in [AI agent browser safety](/blog/ai-agent-browser-safety/).

Read the setup notes too. AdsPower's guide, for example, asks you to switch off API verification while its server is in use, and warns that you should trust the profile before doing so.

## What if my browser has no MCP server?

You can often attach a general one. Playwright MCP and chrome-devtools-mcp connect to a Chromium profile that exposes a debugging address. Dolphin Anty documents this with a small script, and Kameleo describes the same route for Playwright MCP.

Two limits. This works for Chromium profiles, not for Firefox ones. And the general server knows nothing about your accounts, so it has no rules per profile: whatever is signed in is open to the agent. The comparison is in [profile-based MCP or Playwright MCP](/blog/profile-browser-mcp-vs-playwright-mcp/).

For a Firefox browser without a profile manager, the open-source Camoucat project has [its own MCP server](/blog/camoufox-alternatives/).

## How does Mirage answer the same questions?

- **Local.** The server is the app on your computer.
- **Closed by default.** An agent sees only profiles that have a policy.
- **Approval in the browser.** Payments, credentials and access grants wait for you under the default Careful template, whatever the AI client allows.
- **Journal.** Every call is recorded, including the denied ones.
- **Limits of its own.** An agent cannot create or delete profiles through MCP; that needs the [SDK](/features/automation-sdk/) or the app. And Mirage is still in development, while the other products here have public downloads.

Details are on [AI agents and MCP](/features/ai-agents-mcp/).

## Does MCP make a profile harder to detect?

No. MCP changes who drives the profile, not what the profile reports to a site. An agent is still automation, and many sites limit that in their terms. Separate profiles keep sessions apart; they do not give permission.

## Where do these facts come from?

- [MCP Server, GoLogin documentation](https://gologin.com/docs/api-reference/ai-integrations/mcp-server)
- [AdsPower LocalAPI MCP Server, AdsPower blog](https://www.adspower.com/blog/adspower-local-api-mcp-server)
- [Dolphin MCP, Dolphin Anty help center](https://docs.dolphin-anty.com/en/api/dolphin-mcp)
- [Connecting chrome-devtools-mcp, Dolphin Anty help center](https://docs.dolphin-anty.com/en/api/connecting-chrome-devtools-mcp-to-dolphin-anty)
- [MCP overview, MoreLogin guide](https://guide.morelogin.com/mcp/overview)
- [MCP server for AI assistants, Incogniton documentation](https://api-docs.incogniton.com/mcp)
- [MCP and Kameleo, Kameleo glossary](https://kameleo.io/glossary/mcp)
- [AI agents and cloud phones, Multilogin help](https://multilogin.com/help/en_US/cloud-phone-agent)
- [Octo Browser API documentation](https://docs.octobrowser.net/en/)
