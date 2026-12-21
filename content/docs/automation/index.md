---
title: Automation overview
description: Drive Mirage profiles from scripts, the command line and AI agents through the Local API on your computer.
---

Everything you can automate in Mirage goes through the **Local API**: a small HTTP server the app runs on `127.0.0.1` while it is open. Scripts, the `mirage` command line and AI agents all use it. Nothing is reachable from other computers or from web pages.

| You want to | Use |
|---|---|
| Write a script that opens profiles and works with Playwright | [SDK for TypeScript or Python](/docs/automation/sdk/) |
| Start, stop and list profiles from a terminal or a shell script | [Command line `mirage`](/docs/automation/cli/) |
| Let Claude, Cursor, Codex or your own agent work in a profile | [AI agents (MCP)](/docs/automation/agents/) |
| Repeat a task in a profile without writing code | [Scenarios without code](/docs/automation/scenarios/) |
| Send events to n8n, Make, Zapier or your server | [Webhooks](/docs/automation/webhooks/) |
| Build a workflow in n8n, Make or Zapier around Mirage | [n8n, Make and Zapier](/docs/automation/connectors/) |
| Get a Telegram message and decide an agent's step from the chat | [Telegram bot](/docs/automation/telegram/) |
| Say in plain words what to do in a profile, with your own Anthropic key | [Assistant](/docs/automation/assistant/) |
| Work with cloud profiles from a server while the app is closed | [Cloud access for scripts](/docs/automation/cloud/) |
| List, label, start and stop cloud profiles from Zapier, Make or curl, without content | [Cloud REST API with integration keys](/docs/automation/cloud-rest-api/) |
| Run profiles on a Linux server or in Docker, without the app | [Headless runner and Docker](/docs/automation/headless/) |
| Run a farm of runners on several servers | [Runner farm runbook](/docs/automation/runner-farm/) |
| Keep a script written for Dolphin Anty | [Move a script from Dolphin Anty](/docs/automation/dolphin/) |
| Call the HTTP API yourself | [Local API reference](/docs/reference/local-api/) |

## 1. Turn on the Local API

Open **Automation** in Mirage. The **Local API** card shows whether it is on and its address, for example `http://127.0.0.1:52817`.

By default the port is random and changes when the app restarts. The SDKs and the CLI find it on their own: the app writes the address to a file only your user can read. If another tool needs a fixed address, set **Fixed port** (1024–65535).

### Unix socket instead of a port

On macOS and Linux you can set **Connection** to **Unix socket**. The Local API then opens no network port at all and listens on a file, `<data folder>/automation/local-api.sock`, that only your user account can open. Use it where a port is taken or not allowed, or where several apps must not see each other: an agent's sandbox, a container, a shared machine. Web pages cannot reach a socket.

The SDKs, the CLI and `mirage mcp` find the socket on their own. To name it yourself, pass `unix:/path/to/local-api.sock` as `--url`, `MIRAGE_LOCAL_API_URL` or `baseUrl` (`base_url`). Playwright gets a `ws+unix://…` address from start, and `connect()` and `connectOverCDP()` take it as it is. When the socket's path has a space (macOS keeps it under «Application Support»), that address names a link to the socket in the temp folder, removed when the API stops. With `curl`: `curl --unix-socket /path/to/local-api.sock -H "Authorization: Bearer $MIRAGE_API_KEY" http://localhost/v1/`.

On the socket, Dolphin Anty compatibility and the debugger port (`debugger: true`) are not available: both are TCP ports by nature. Windows keeps 127.0.0.1 for now.

## 2. Create an API key

Under **API keys**, choose **Create key**:

- **For**: *Scripts and SDK* for code and the CLI, *AI agent (MCP)* for agents.
- **Permissions**: only what the key needs.
- **Profiles**: all profiles or only the ones you pick. A key never sees other profiles.

| Permission | Allows |
|---|---|
| See profiles | List and read profiles |
| Create and edit profiles | Create, rename and delete profiles, change notes, status, proxy, folder and tags, import and export cookies |
| Start and stop profiles | Open and close profiles, connect Playwright |
| See proxies | List proxies (passwords are never returned) |
| Change proxies | Add, import, check and delete proxies |
| AI agent tools (MCP) | Connect an AI agent |

The key is shown once; Mirage keeps only its hash. Pass it as the `MIRAGE_API_KEY` environment variable or save it with `mirage login`. **Revoke** stops every script and agent using it at once.

## Playwright version

A profile accepts one minor version of Playwright, the one shown in the quick start (currently 1.63). The SDKs check it before connecting, and `mirage playwright install` installs the right one.

## Limits

How many profiles can run under automation at the same time depends on your plan. When the limit is reached, starting another profile with automation fails with `automation_limit_reached`; stop a profile or wait.
