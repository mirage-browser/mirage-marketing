---
slug: "sandbox-profiles-for-ai-agents"
title: "How do I isolate cookies and sessions used by AI agents?"
description: "Keep AI agents out of your main browser. Use per-task profiles with separate cookies, storage, proxies, disposable sessions and strict MCP policy gates."
answer: "Run each AI agent task in its own browser profile with separate cookies, storage, dedicated accounts and proxy, instead of your everyday browser. Keep global password managers out of agent profiles, use one-time profiles for throwaway reads, and enforce MCP policy gates on domains and risky actions."
published: "2026-12-07"
updated: "2026-12-07"
tags: ["ai-agents", "mcp", "security"]
author: "Mirage Browser"
---

## What is the blast radius of running an agent in your main browser?

Your everyday browser already holds live session cookies for personal and work email, cloud dashboards, payment portals, Git repositories and a signed-in password manager. Because a browser agent acts inside whatever session is already open, it does not need your master password to read private messages, change recovery settings or trigger a purchase. One misunderstood instruction or prompt injection on an untrusted page can reach every tab and saved cookie in that browser.

## What belongs in a least-privilege agent profile?

Give each agent workflow its own browser profile built on least privilege:

| Layer | Everyday browser | Isolated agent profile |
|---|---|---|
| Cookies and local storage | Shared across all work and personal sites | Only the task's own cookies and storage |
| Accounts | Admin and personal logins | Dedicated account scoped to the job |
| Password manager | Global vault unlocked | No global password vault attached |
| Network exit | Your main IP and location | Dedicated proxy matching the task's region |
| Extensions | Everyday add-ons | Only what the workflow needs |

In Mirage, profiles share nothing with each other unless you explicitly export or import data, and an agent connected over MCP never sees saved passwords directly.

## When should you choose a disposable or persistent agent profile?

Not every task needs cookies to survive until tomorrow:

- **Use a one-time (disposable) profile** for quick research, checking public pages or opening untrusted links. Mirage deletes a one-time profile along with its cookies, storage and history as soon as you close it, so nothing carries over to the next run.
- **Use a persistent profile** when an agent repeats a workflow on a portal that requires a long-lived login, two-factor session or workspace preferences. Keep each client or project in its own persistent profile, and enable **Protect from deletion** on important profiles so a stray script or tool call cannot remove them.

## How do policy gates enforce isolation?

Separate cookies stop an agent from reaching accounts outside the profile; policy gates stop it from misusing the accounts inside the profile.

In Mirage, **a profile without a policy stays closed to agents**—the MCP server refuses to open it, and agent keys get `403` from the Local API. For every profile an agent may use, configure **Agents › Policies**:

- **Allowed domains**: list exact hosts or `*.example.com`, and set **Other domains** to ask or deny so a link on a page cannot pull the agent to an unknown site.
- **Risky actions**: allow, ask or deny per category—payments, credentials, sending messages, session export, app authorization, access grants, uploads, downloads and deletion.
- **Protected mode**: holds state-changing page requests while an agent is attached, stopping page scripts from quietly firing changes behind a click-level rule.
- **Limits**: cap actions per minute, session length in minutes and open tabs.

See [How do I give an AI agent a browser without giving it everything?](/blog/ai-agent-browser-safety/) and [browser profiles](/features/browser-profiles/) for full configuration options.

## How do you set up a separate agent profile cleanly?

1. Create a profile from a clean template in Mirage with its own proxy and zero personal logins.
2. Sign in manually only to the dedicated service account the agent needs for that task.
3. Open **Agents › Policies** and attach a **Careful** or **Read only** policy with explicit **Allowed domains**.
4. Watch the first run in **Agents › Approvals** and **Agents › Journal** before trusting longer sessions.

## Where do these facts come from?

- [LLM06:2025 Excessive Agency, OWASP GenAI Security Project](https://genai.owasp.org/llmrisk/llm06-excessive-agency/)
- [Least privilege, NIST CSRC Glossary](https://csrc.nist.gov/glossary/term/least_privilege)
- [Same-origin policy, MDN Web Docs](https://developer.mozilla.org/en-US/docs/Web/Security/Same-origin_policy)
