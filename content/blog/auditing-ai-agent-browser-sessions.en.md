---
slug: "auditing-ai-agent-browser-sessions"
title: "How do you audit what an AI agent did in a browser?"
description: "Model chat logs miss network requests and denied calls. Combine an MCP tool-call journal with encrypted Black Box session recordings to audit agent runs."
answer: "Do not rely on an AI agent's own chat summary alone, because it omits background network requests, redirects and blocked attempts. Pair an MCP tool-call journal—recording time, client, profile, tool, arguments and decision—with an encrypted Black Box session recording covering pages, clicks, screenshots and HAR network errors."
published: "2026-12-07"
updated: "2026-12-07"
tags: ["ai-agents", "mcp", "security", "recordings"]
author: "Mirage Browser"
---

## Why are model chat logs not enough for an audit?

A chat transcript only shows what the language model decided to call and how it summarized the result. It misses most of what actually happened inside the browser:

- Background XHR, `fetch` and WebSocket requests triggered by scripts on the page.
- HTTP redirects, 4xx/5xx API errors and console warnings.
- Tool calls that the MCP server blocked or that expired waiting for human approval, if the model simply moved on.
- What was visibly rendered on screen when the agent clicked a button.

If a page tricked the model with prompt injection or an API failed silently, the chat log rarely holds enough evidence to explain why an account was flagged or an order went wrong.

## What does an MCP tool-call journal record?

An audit trail starts at the boundary between the client and the browser. In Mirage, **Agents › Journal** logs every MCP tool call made by any client, independent of the model's memory:

| Field | What it tells you |
|---|---|
| Timestamp | Exact order and pacing of calls |
| Client | Which MCP host (Claude, Cursor, Codex) sent the request |
| Profile | Which isolated browser profile the call touched |
| Tool and arguments | Action (`navigate`, `click`, `fill`, `snapshot`) and target parameters |
| Decision | Allowed, denied by policy or limit, or expired without approval |

Denied and expired entries are often the clearest signal in a review: they show whether an agent probed disallowed domains or tried a restricted action such as exporting a session or submitting credentials.

## What do encrypted Black Box session recordings add?

The MCP journal answers *what the agent asked the browser to do*. Encrypted Black Box session recordings answer *what the page and network actually did*.

When recording is enabled for a profile or template in Mirage, the player aligns everything on a single timeline:

- **Moments**: turning points detected during the session, plus any hotkey marks (`Ctrl+Shift+M` / `Cmd+Shift+M`) with screenshots.
- **Requests and Connections**: every HTTP request and WebSocket connection, filterable by host, method or error status, with **Save HAR** export in HAR 1.2 format.
- **Page activity**: console messages, runtime errors and browser dialogs.
- **Screenshot and Page playback**: what appeared on screen and a static DOM rebuild with scripts stripped out.
- **Agent**: the agent's steps aligned directly next to the page and network events.

Read more on [session recordings](/features/session-recordings/) and [What is a HAR file?](/blog/what-is-a-har-file/).

## How do you run a post-incident review step by step?

1. Open **Agents › Journal**, filter by the profile and time range, and scan for `deny` or `expired` decisions first.
2. Open the matching recording in **Recordings** and jump to **Moments** or the **Agent** tab around the timestamp of the unexpected step.
3. Switch to **Requests**, filter for `4xx`/`5xx` statuses or unfamiliar hosts, and check the **API** map to see which endpoints were called.
4. Export a sanitized HAR or Markdown **API** map if engineers need to investigate a backend failure without getting your cookies.
5. Tighten the profile's **Allowed domains** or risky-action rules before putting the agent back to work.

## How are sensitive fields handled inside recordings?

Audit trails should not create a second security leak. In Mirage, passwords and credit card numbers are masked inside the browser, and **Hide the values of all fields** hides remaining form inputs when enabled. Every Black Box recording is encrypted with the local device's key and never leaves your computer, and **Save HAR** hides `Cookie`, `Set-Cookie` and `Authorization` headers unless you explicitly tick **With cookies and tokens**.

## Where do these facts come from?

- [Guide to Computer Security Log Management, NIST SP 800-92](https://csrc.nist.gov/pubs/sp/800/92/final)
- [HTTP Archive (HAR) format, W3C draft](https://w3c.github.io/web-performance/specs/HAR/Overview.html)
- [Architecture, Model Context Protocol specification](https://modelcontextprotocol.io/specification/latest/architecture)
