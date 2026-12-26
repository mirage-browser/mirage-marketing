---
slug: "ai-agents"
title: "A browser for AI agents with separate profiles"
description: "How to give an AI agent its own browser profile through MCP, with allowed sites, approvals for risky steps and a journal of every action."
answer: "Mirage Browser gives an AI agent a real browser profile through its built-in MCP server. Each profile has its own cookies, proxy and fingerprint, and a policy that says which sites the agent may open and which actions need your approval. Claude, Cursor, Codex and other MCP clients connect without extra software. The agent never sees saved passwords."
updated: "2026-12-26"
---

## Why does an AI agent need its own browser profile?

An agent that works in your everyday browser can read every session you are signed in to. A separate profile limits it to one set of cookies, one proxy and one task. If you run several agents, or one agent for several clients, each gets its own profile and they do not share state.

## How does an agent connect to Mirage?

Mirage is itself an MCP server, so there is nothing else to install. You add one entry to the settings of your client and the client starts Mirage with the `--mcp` flag. The first time a client connects, the app asks whether to allow it.

| Client | Where the entry goes |
|---|---|
| Claude Desktop | `claude_desktop_config.json` |
| Claude Code | `claude mcp add mirage` |
| Cursor | `~/.cursor/mcp.json` |
| Codex | `~/.codex/config.toml` |
| Any client with streamable HTTP | `http://127.0.0.1:<port>/mcp` with an API key |

The exact text for your computer is shown in the app. Steps are in [AI agents (MCP)](/docs/automation/agents/).

## What can the agent do in a profile?

It can list the profiles it is allowed to see, open and close them, open pages and tabs, read a page as a snapshot, extracted text or a screenshot, scroll and wait, and, if the policy allows, click, type, press keys and pick options. Clicks and typing move at a human pace.

## How do I keep control of what the agent does?

Every profile has a policy, and a profile without a policy is closed to agents.

- Allowed sites: a list of domains, with other domains set to ask or deny.
- Risky actions: payment, credentials, sending messages, uploads, downloads and deletion are each set to allow, ask or deny.
- Limits: actions per minute, session length and number of tabs.
- Protected mode: while an agent is attached, page requests that change something wait for your approval.

When a step needs your answer, a card shows the action, the site and the goal the agent stated. Payments, credentials and access grants are confirmed one by one. Every tool call is written to a journal, including the ones the policy denied.

## Can I use Playwright instead of MCP?

Yes. The Local API, the SDK for TypeScript and Python, and the command line start a profile and hand your script a Playwright connection. This suits agents you build yourself. See the [automation overview](/docs/automation/).

```ts
import { Mirage } from "@mirage-browser/sdk";

const mirage = new Mirage(); // reads MIRAGE_API_KEY and finds the app
const profile = await mirage.profiles.find("Agent 1");
const { browser, context } = await mirage.profiles.connect(profile!.id);
const page = context.pages()[0] ?? (await context.newPage());
await page.goto("https://example.com");
await browser.close(); // the profile stays open
```

The SDK packages are published together with the public beta.

## Is it free to try?

The free plan has {free.profiles} and includes the API and the MCP server. Mirage is still in development; its closed alpha has not started yet. See [pricing](/pricing/).

## What should I not expect?

Mirage does not supply a model. Outside agents bring their own, and the built-in [assistant](/docs/automation/assistant/) works with your own API key. Until the headless server build arrives with the public beta, the agent and the app run on the same desktop computer. An agent is still bound by the rules of the sites it visits, and you are responsible for what it does there.
