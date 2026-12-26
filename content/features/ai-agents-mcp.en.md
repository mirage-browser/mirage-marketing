---
slug: "ai-agents-mcp"
title: "How do I let an AI agent work in a browser profile safely?"
description: "Mirage is an MCP server: connect Claude, Cursor or Codex to your browser profiles, with policies per profile, confirmations for risky steps, a protected mode and a journal of every action."
answer: "Mirage is itself an MCP server. Connect Claude, Cursor, Codex or another MCP client, and the agent can open a profile, read pages, click and type. Every step is checked against the profile's policy: allowed domains, which risky actions need your approval, and limits. By default payments and credentials wait for you, and every call goes into a journal."
updated: "2026-12-26"
order: 8
demo: "mcp"
---

## How do I connect an agent?

1. In Mirage open **Agents › Connect** and choose **Connect agent apps**. The key stays in Mirage's own data folder and never goes into the agent's settings.
2. In **Agents › Policies**, assign a policy to each profile the agent may use. A profile without a policy is closed to agents.
3. Add Mirage to your client. **Agents › Connect** shows the exact path on your computer.

Claude Code:

```sh
claude mcp add mirage -- "/Applications/Mirage Browser.app/Contents/MacOS/Mirage Browser" --mcp
```

Claude Desktop or Cursor:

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

The first time the client calls, Mirage asks whether to allow it.

## What can the agent do?

| Tools | Does |
|---|---|
| `list_profiles`, `open_profile`, `close_profile` | Finds and opens profiles its policies allow |
| `tabs`, `navigate` | Opens and switches tabs, goes to a page |
| `snapshot`, `extract`, `extract_data`, `screenshot`, `scroll`, `wait_for` | Reads the page |
| `click`, `fill`, `press_key`, `select_option`, `hover` | Acts, if the policy allows clicks and typing |
| `hand_to_person` | Asks you to do a step yourself: a captcha, a sign-in, a second factor or a payment |

Clicks and typing move like a person, and page text reaches the agent marked as untrusted, so it can tell a page from your instructions.

## What does a policy control?

| Template | Clicks and typing | Risky actions | New sites | Protected mode |
|---|---|---|---|---|
| Careful | Yes | Ask; downloads allowed; uploads and deletion denied | Ask | On |
| Read only | No | Denied | Ask | On |
| Full access | Yes | Allowed | Allowed | Off |

On top of the template: **Allowed domains** (`*.example.com` includes subdomains), allow, ask or deny for payment, credentials, sending messages, session export, app authorization, access grants, upload, download and delete, and limits on actions per minute, session length and tabs.

A page can try to send the agent elsewhere with what it has just read. With **Ask before new sites** on, the agent works on the site it started on and your **Allowed domains**, and any other site waits for your yes. Known banks, payment and health services stay closed unless you list them, and so does your local network under every policy.

## What does a confirmation look like?

A card in **Agents › Approvals** shows the action, the site and the agent's stated goal. Allow or decline, with a reason the agent will see. Payments, credentials and access grants are confirmed one by one, by holding the button for a second, and are declined if nobody answers within 15 minutes; a team can set this wait from 1 to 60 minutes. You can also decline from [Telegram](/features/telegram-bot/). On a server without the app, the [headless runner](/features/headless-docker/) asks the same questions on the command line.

## What is protected mode?

An agent could try to make the page send a request itself. In protected mode, every request of the page that changes something waits for you while an agent is attached. On known ad platforms, reads pass and launching a campaign or changing a budget is always held.

## Where do I see what the agent did?

**Agents › Journal** records every tool call: time, client, profile, tool, arguments and the decision, including denied steps. A [session recording](/features/session-recordings/) adds the screen and network requests.

Example tasks and setup for teams: [browser for AI agents](/use-cases/ai-agents/) and the [agents guide](/docs/automation/agents/).
