---
slug: "human-in-the-loop-browser-agents"
title: "How do you design human-in-the-loop controls for browser agents?"
seoTitle: "Human-in-the-loop controls for browser AI agents"
description: "How to build real human-in-the-loop gates for a browser AI agent: domain allowlists, action classes, protected mode, 1-second holds and Telegram."
answer: "A human-in-the-loop browser agent can help you test your own product. In Mirage Browser, you set the sites your agent can visit and the actions that need your approval. Ask the agent for a screenshot, then compare what the page shows with the result you expected."
updated: "2026-12-22"
published: "2026-12-07"
tags: ["ai-agents", "mcp", "security"]
author: "Mirage Browser"
---

Change the rules in the [Mirage Browser policy demo](/#agent-policy) to see which simulated steps go through, wait for approval or stop.

## Why must human-in-the-loop gates sit outside the model?

A language model reads instructions and web page text in the same context. OWASP classifies both prompt injection (LLM01) and excessive agency (LLM06) as top risks for LLM applications: if untrusted page copy tells the model to click a payout button or hand over access, prompt wording alone is not a reliable security boundary.

In Mirage Browser, page text reaches the agent marked as untrusted, while enforcement happens inside the browser's MCP server. Policies decide what runs before a click, navigation or page request completes. For the underlying threat model, see [How do I give an AI agent a browser without giving it everything?](/blog/ai-agent-browser-safety/).

## How do domain allowlists and templates narrow the blast radius?

Every profile the agent may touch gets its own policy; profiles without a policy stay closed. Starting from a template (**Careful**, **Read only** or **Full access**) copies its rules onto that single profile so tightening one task never loosens another.

1. List only the sites the task needs under **Allowed domains**, one per line—wildcard patterns such as `*.example.com` include subdomains.
2. Set **Other domains** to ask or deny so a stray link or redirect cannot lead the agent somewhere unexpected.
3. Keep **Ask before new sites** on: a site outside the task waits for your yes, and known banks and health services stay closed unless listed.
4. Add session caps for **Actions per minute**, **Session, minutes** and **Tabs** so a confused loop stops on its own.

## Which action classes should allow, ask or deny?

Not every action deserves an interruption. Routine navigation on an allowlisted site should flow, while irreversible or sensitive steps stop at a boundary. Mirage splits risky browser actions into nine classes, each set to **allow**, **ask** or **deny**:

| Action class | Typical default (Careful) | Recommended production rule |
|---|---|---|
| Payment | Ask | Ask (never auto-allow) |
| Credentials | Ask | Ask (never auto-allow) |
| Access grants & app authorization | Ask | Ask |
| Sending messages | Ask | Ask, or deny on read-focused tasks |
| Session export | Ask | Deny unless explicitly needed |
| Downloads | Allow | Allow on trusted domains, else ask |
| Uploads & delete | Deny | Deny by default; ask only when required |

When low-risk actions flow without prompts, people actually pay attention when an **ask** card appears.

## What does protected mode catch that click rules miss?

An agent tricked by a page does not always need a suspicious click: it can trigger the page's own JavaScript to fire a `POST`, `PUT` or `DELETE` request directly. Click-level checks would not see what that request changes.

With **protected mode** on, while an agent is attached, Mirage holds every state-changing request from the page (anything other than `GET`) and shows a card with the HTTP method, host, path without IDs and operation name. On known ad and social platforms, read requests pass normally while actions such as launching a campaign or raising a budget are always held. If a harmless endpoint triggers often, *Always allow this request* saves it to the profile's **Allowed requests**, which you can clear anytime.

## How do you stop approval fatigue without blocking real work?

Approval fatigue happens when every minor step pops up a dialog: humans switch to muscle memory and approve without reading. Mirage separates routine pauses from high-stakes gates in **Agents › Approvals**:

- Every card states the **action**, the **site** and the **goal the agent declared**. Press `A` to allow or `D` to decline with a note that goes straight back to the agent.
- For repeated low-risk steps, *Allow such steps for 10 min* lets the run finish without nagging you.
- For **payments, credentials and access grants**, there is no 10-minute pass: each action is confirmed one by one by **holding the button for one second**, forcing a deliberate pause.
- Any unanswered request **expires and declines automatically after 15 minutes** (a team can set 1 to 60), failing closed rather than passing when you step away.

## How do Telegram alerts and the journal close the loop?

You do not have to stare at the desktop window while an agent works. Connect a [Telegram bot](/features/telegram-bot/) to receive waiting-step alerts on your phone: every alert includes a **Decline** button, and turning on **Allow agent steps from Telegram** adds **Allow once** (requiring site and profile names in messages so you can verify what you approve). Payments, credential changes, access grants and other steps confirmed one by one can never be approved from Telegram—for those, you must open Mirage itself.

**Agents › Journal** lists the tools your agent used and the decision on each call, including blocked steps. To review what appeared on screen, turn on [session recording](/features/session-recordings/) for the test profile before you start. See [AI agents and MCP](/features/ai-agents-mcp/) for setup instructions.

## Where do these facts come from?

- [LLM01:2025 Prompt Injection, OWASP GenAI Security Project](https://genai.owasp.org/llmrisk/llm01-prompt-injection/)
- [LLM06:2025 Excessive Agency, OWASP GenAI Security Project](https://genai.owasp.org/llmrisk/llm06-excessive-agency/)
- [Architecture, Model Context Protocol specification](https://modelcontextprotocol.io/specification/latest/architecture)
