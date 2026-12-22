---
slug: "profile-browser-mcp-vs-playwright-mcp"
title: "Profile-based browser MCP vs Playwright MCP: what is the difference?"
seoTitle: "Profile-based browser MCP vs Playwright MCP"
description: "Playwright MCP vs profile-based browser MCP: ephemeral contexts vs persistent profiles with cookies, proxies, policies, protected mode and team sync."
answer: "Playwright MCP drives a fresh or single local browser context suited to testing your own app and stateless web tasks. A profile-based browser MCP like Mirage gives agents persistent isolated profiles, each with its own cookies, proxy, consistent fingerprint, per-profile policy, approval queue, protected mode and encrypted team sync."
updated: "2026-12-22"
published: "2026-12-07"
tags: ["ai-agents", "mcp", "choosing"]
author: "Mirage Browser"
---

## What do Playwright MCP and profile-based browser MCP have in common?

Both tools let an MCP host such as Claude, Cursor or Codex drive a real browser over the Model Context Protocol. Instead of forcing the model to guess coordinates from screenshots on every turn, both expose structured page reading (accessibility snapshots, text extraction, screenshots when needed) alongside navigation, clicking and form input.

The difference is not whether the agent can click a button. The difference is what browser environment sits behind those MCP tools and who controls what the agent is allowed to touch.

## How do browser state, proxies and fingerprints differ?

Playwright is built around clean-slate `BrowserContext` sessions for test isolation. By default, Playwright MCP runs in an ephemeral context—or points at one local user-data directory on your machine—sharing your host IP and machine fingerprint unless you assemble proxy and launch configurations yourself.

A profile-based browser like Mirage starts from persistent, isolated identities. Each profile keeps its own cookies, storage, proxy and consistent engine-level fingerprint across Chromium or Firefox cores, and moves clicks and typing at a human pace.

| Aspect | Playwright MCP | Profile-based browser MCP (Mirage) |
|---|---|---|
| Browser state | Ephemeral context or single local directory | Persistent isolated profiles per task or client |
| Cookies and logins | Fresh per session unless managed manually | Saved per profile; agent never reads stored passwords |
| Proxies | Optional global or manual launch flag | Dedicated proxy per profile |
| Fingerprint | Standard Playwright defaults | Consistent per-profile fingerprint across sessions |
| Policy & approvals | Generic MCP host tool prompts | Per-profile policy, domain allowlist, 1-second high-risk hold |
| Page request guard | None built in | Protected mode holds state-changing requests |
| Team sharing | Local folder on one machine | End-to-end encrypted sync with roles and session lock |

## How do per-profile policies and protected mode change agent safety?

An MCP host such as Claude Desktop or Cursor can ask you before calling `click` or `navigate`, because the host sees tool names and arguments. What the host does not know is which signed-in account lives inside the active tab or whether a click is about to spend money on a client ad account.

Mirage puts that enforcement in the browser itself:

- **Unpolicied profiles stay closed**: an agent only sees profiles with an assigned policy in **Agents › Policies**.
- **Domain and action boundaries**: each profile sets **Allowed domains**, rate/tab/session limits, and **allow / ask / deny** rules across payments, credentials, messaging, session export, app authorization, access grants, uploads, downloads and deletion.
- **Deliberate approvals**: cards in **Agents › Approvals** show the action, site and agent's stated goal; payments, credentials and access grants require holding the button for one second and are declined after 15 minutes without an answer.
- **Protected mode**: while an agent is attached, state-changing requests sent by page scripts wait for approval, while known read calls pass.
- **Full audit trail**: **Agents › Journal** records every tool call and decision, including denied steps.

## How does team collaboration and sync compare?

With Playwright MCP, a persistent profile lives as a directory on one developer's disk. Handing that session to a colleague means shipping cookies or credentials manually, and two people opening the same folder risk overwriting session state.

In Mirage, cloud profiles use [end-to-end encrypted cloud sync](/features/cloud-sync/) with keys kept on your devices. With [team access](/features/team-access/), you assign roles (`Manager`, `Member`, `Viewer`) to specific folders and profiles, enforce one active session hold at a time, and let an agent work inside a shared profile while human teammates audit its journal or step in when an approval card waits.

## When is Playwright MCP enough, and when do you need isolated profiles?

**Playwright MCP is usually the better fit when:**

- You are testing your own web application, local dev server or staging environment.
- You want clean, reproducible browser runs in CI or IDE debugging with zero leftover cookies.
- The agent reads public documentation or performs stateless checks that need no client logins or separate proxies.

**A profile-based browser MCP matters when:**

- One operator or team manages multiple client workspaces or signed-in accounts that must never mix cookies or proxies.
- The agent works inside live accounts where domain allowlists, spend/credential holds, protected mode and a call journal are non-negotiable.
- Multiple devices or teammates need controlled, encrypted access to the same persistent profiles.

Both approaches also complement each other: when you outgrow an LLM tool loop and want deterministic code inside an isolated profile, Mirage exposes Playwright connections directly through its SDK and Local API, as covered in [connecting Playwright to a browser profile](/blog/connect-playwright-to-browser-profile/). More on agent setup: [AI agents and MCP](/features/ai-agents-mcp/) and [a browser for AI agents](/use-cases/ai-agents/).

## Where do these facts come from?

- [Playwright MCP repository, Microsoft](https://github.com/microsoft/playwright-mcp)
- [BrowserContexts, Playwright docs](https://playwright.dev/docs/browser-contexts)
- [Architecture, Model Context Protocol specification](https://modelcontextprotocol.io/specification/latest/architecture)
- [LLM06:2025 Excessive Agency, OWASP GenAI Security Project](https://genai.owasp.org/llmrisk/llm06-excessive-agency/)
