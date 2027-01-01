# Case Study Brief & Template: Verified Browser-Agent Run

> **Status: DRAFT TEMPLATE — NOT ROUTED, NOT PUBLISHED**
>
> This document lives outside `src/pages/` and `content/` so it is never built or exposed publicly.
> Do **not** publish a case study until a real, reproducible browser-agent run has been executed against
> a target environment under our control and every figure below comes from recorded run artifacts.
> Never fabricate metrics, traces, screenshots, or third-party claims.

---

## Pre-Publication Verification Checklist

Every box below must be checked before moving a populated draft into `content/blog/` (or `content/use-cases/`):

- [ ] **Real run recorded:** Executed end to end on an actual Mirage Browser build (desktop or `mirage-headless`), with saved MCP tool-call journal and encrypted Black Box recording or HAR trace.
- [ ] **Controlled target:** Ran only against our own staging app, test suite, or explicitly permitted public sandbox — no third-party platform promises or ToS claims.
- [ ] **Verified figures only:** Every latency, duration, step count, and approval count is copied verbatim from the recorded run log (no estimates or rounded-up claims).
- [ ] **No hardcoded plan figures:** Any mention of Mirage plan limits or prices uses placeholders resolved from `src/lib/billing.ts` (never raw numbers in copy).
- [ ] **Compliance copy check:** Copy obeys `README.md` and `content/README.md` and passes `test/compliance-copy.test.ts` and `test/content.test.ts` (no banned phrases, no competitor logos, honest limits).
- [ ] **Public repo hygiene:** Zero credentials, API keys, proxy passwords, private URLs, personal emails, cookies, or internal tracker IDs anywhere in text, code snippets, or screenshots.
- [ ] **Required locales:** Authored in both English (`.en.md`) and Russian (`.ru.md`) with identical H2 question structure (and optionally `.uk.md`, `.pt.md`, `.es.md`).
- [ ] **Quality gates green:** `pnpm check`, `pnpm a11y`, and `pnpm cwv` all pass cleanly.

---

## 1. Run Metadata & Environment

Fill every field from the actual run log before drafting prose:

| Field | Value |
| --- | --- |
| Run date (UTC) | `<TBD: YYYY-MM-DD>` |
| Operator / author | `<TBD: Mirage Browser team / author name>` |
| Mirage Browser version & channel | `<TBD: vX.Y.Z (beta / stable)>` |
| Browser core & version | `<TBD: Camoucat / Firefox version>` |
| Host OS & architecture | `<TBD: e.g. Ubuntu 24.04 x64 / macOS 15 arm64>` |
| Runner mode | `<TBD: Desktop app / mirage-headless in Docker>` |
| AI model & MCP client | `<TBD: model name + Claude / Cursor / Codex / custom client>` |
| MCP transport | `<TBD: stdio (--mcp) / streamable HTTP>` |
| Target environment | `<TBD: URL or staging repo under our control>` |
| Artifact reference (local / sanitized) | `<TBD: recording ID, journal hash, or trace filename>` |

---

## 2. Task Scope & Guardrails

Describe the real engineering task the agent performed and the exact boundaries configured before launch:

- **Goal:** `<TBD: 1–2 sentences describing the concrete task (e.g., running a checkout regression check or verifying regional pricing on a staging storefront)>`
- **Profile isolation:** `<TBD: dedicated profile name/role, proxy region or local network, clean vs. pre-seeded test session>`
- **MCP policy configured on the profile:**
  - Allowed domains: `<TBD: exact domain allowlist>`
  - Action classes allowed automatically: `<TBD: e.g. read, navigate, screenshot>`
  - Action classes requiring human approval: `<TBD: e.g. form submit, cookie/storage write, download>`
  - Protected mode / hold duration / approval timeout: `<TBD: actual policy settings, matching docs/automation/agents.md>`
- **Explicit non-goals & limits:** `<TBD: what the agent was not allowed to touch and what this run does not attempt to prove>`

---

## 3. Reproducible Setup (Sanitized)

Include the exact, minimal configuration someone else can adapt without secrets:

```json
{
  "//": "Replace with the sanitized MCP client config used in the verified run"
}
```

```sh
# Replace with the exact launch / CLI / Docker commands used in the verified run
```

---

## 4. Verified Run Timeline & Evidence

Record the real sequence of steps from the MCP tool-call journal and session recording:

| Step | Timestamp (UTC) | MCP tool / action | Policy decision | Outcome |
| --- | --- | --- | --- | --- |
| 1 | `<TBD>` | `<TBD>` | `<auto-allow / prompt / denied>` | `<TBD>` |
| 2 | `<TBD>` | `<TBD>` | `<auto-allow / prompt / denied>` | `<TBD>` |
| 3 | `<TBD>` | `<TBD>` | `<auto-allow / prompt / denied>` | `<TBD>` |

- **Human-in-the-loop gate verified:** `<TBD: describe the exact risky step paused by policy, where it was reviewed (desktop dialog / Telegram), and how long it waited>`
- **Denied or blocked step (if observed):** `<TBD: exact error returned to the agent and confirmation that the browser did not execute it>`
- **Audit artifacts captured:** `<TBD: MCP journal entry count, Black Box recording duration/size, HAR entry count>`

---

## 5. Measured Results

Populate strictly from the recorded run; remove any metric that was not actually measured:

| Metric | Measured value | How it was measured |
| --- | --- | --- |
| Total wall-clock duration | `<TBD: Ns>` | `<TBD: journal first-to-last timestamp>` |
| Total MCP tool calls | `<TBD: N>` | `<TBD: MCP journal count>` |
| Actions paused for approval | `<TBD: N>` | `<TBD: MCP journal>` |
| Actions denied by policy | `<TBD: N>` | `<TBD: MCP journal>` |
| Unplanned retries / errors | `<TBD: N>` | `<TBD: journal + recording>` |
| Peak memory / CPU (if server runner) | `<TBD: MB / %>` | `<TBD: docker stats / host metrics>` |

---

## 6. What Worked, Friction, and Limits

Keep this section concrete and candid:

- **What worked cleanly:** `<TBD: observed behaviors confirmed by the trace>`
- **Friction or failures encountered:** `<TBD: real flakes, selector/timing issues, policy tuning needed>`
- **Limits of this test:** `<TBD: single-run scope, controlled staging target, what changes in production>`

---

## 7. Publication Skeleton (`content/blog/<slug>.en.md`)

Once all sections above are verified, draft the publishable article in `content/blog/<slug>.en.md` and
`content/blog/<slug>.ru.md` using the repo's required JSON-valued front matter (`src/lib/content/schema.ts`)
and question-form H2s (`test/content.test.ts`):

```markdown
---
slug: "<tbd-slug>"
title: "<Question title the article answers?>"
description: "<Concise summary <= 160 chars>"
answer: "<Direct answer <= 60 words summarizing the verified run and outcome.>"
updated: "<YYYY-MM-DD>"
published: "<YYYY-MM-DD>"
tags: ["ai-agents", "mcp", "qa"]
author: "Mirage Browser"
---

## What task did the browser agent run?

<Populated from Section 2.>

## How was the profile and MCP policy configured?

<Populated from Section 2 & 3.>

## What happened during the run?

<Populated from Section 4 & 5, with measured numbers only.>

## What broke or needed adjustment?

<Populated from Section 6.>

## Where do these facts come from?

- [AI agents (MCP) documentation](/docs/automation/agents/)
- [Session recordings documentation](/docs/guides/recordings/)
- [Source / staging benchmark link](https://example.com)
```
