---
slug: "automate-browser-profiles-n8n-make-webhooks"
title: "How do I automate browser profiles with n8n, Make and webhooks?"
description: "Connect Mirage profile webhooks to n8n and Make, verify mirage-signature HMAC headers, deduplicate retries by id and trigger Local API actions."
answer: "Configure a Mirage webhook pointing to your n8n Webhook node or Make Custom webhook to react to profile, proxy, agent approval and scenario events in real time. Verify every request with the mirage-signature HMAC header over the raw body, deduplicate 24-hour retries by event id, and call the Local API or CLI next."
updated: "2026-12-08"
published: "2026-12-08"
tags: ["automation", "webhooks", "how-to"]
author: "Mirage Browser"
---

## How do webhooks turn browser profile activity into workflows?

Polling the Local API every few seconds to check whether a scenario finished or a proxy dropped wastes resources and delays alerts. Mirage [webhooks](/features/webhooks/) reverse the flow: the app pushes an HTTPS or local HTTP `POST` request the moment an event occurs.

In n8n, a **Webhook** node receives that payload and routes it to Slack, Telegram, Google Sheets or an HTTP Request node. In Make, a **Custom webhook** module starts a scenario immediately. When n8n runs on the same machine as Mirage, a local URL such as `http://localhost:5678/webhook/mirage` works without exposing your workstation to the internet.

## Which events can trigger an n8n or Make scenario?

| Event | Trigger | Practical automation |
|---|---|---|
| `profile.started`, `profile.stopped` | Profile opens or closes | Log session duration or start post-run cleanup |
| `profile.crashed` | Browser process exits unexpectedly | Alert an operator and mark the run for inspection |
| `profile.proxy_failed` | Running profile loses proxy connectivity | Post an alert or swap to a backup proxy via CLI/SDK |
| `agent.approval_requested` | AI agent pauses for human confirmation | Notify the reviewer on duty with the approval metadata |
| `scenario.succeeded`, `scenario.failed` | No-code scenario run completes or fails | Write status to Airtable or queue the next step |

Team webhooks sent from the Mirage server cover workspace events such as member changes and profile holds even when desktop apps are closed, though they carry IDs rather than decrypted profile names and require `https://` public endpoints.

## How do you verify `mirage-signature` before acting on an event?

Because any caller who discovers a webhook URL can send forged JSON to it, receivers must verify the `mirage-signature` header before touching profiles or databases. Mirage formats the header as `t=<unix_timestamp>,v1=<hex_hmac>`, computed as HMAC-SHA256 over `timestamp + "." + rawBody` using your webhook secret.

- **In TypeScript or Python receivers**: Call `verifyWebhook` from `@mirage-browser/sdk` or `mirage_sdk` with the unparsed request bytes. It checks both the HMAC and a 5-minute timestamp window.
- **In n8n**: Enable **Raw Body** on the Webhook node, compute HMAC-SHA256 over `t + "." + rawBody` in a Crypto node, and compare the hex digest in an IF node before running downstream nodes.

Never re-serialize parsed JSON before hashing—whitespace or key reordering breaks the signature check. See [how to verify a webhook signature](/blog/verify-webhook-signature/) for step-by-step code examples.

## How do you handle retries and duplicate deliveries safely?

Mirage expects a `2xx` HTTP response within 10 seconds. If your endpoint times out or returns an error, Mirage retries delivery with the same event `id` using increasing delays (10 seconds, 30 seconds, 2 minutes and onward) for roughly 24 hours while the app stays open.

1. Return `200 OK` immediately after verifying the signature and enqueuing the work.
2. Store each processed `id` (for example in n8n static data, Redis or a Make Data Store) and drop any duplicate `id` that arrives during a retry window.

## How do webhooks combine with the Local API and CLI?

Webhooks tell your workflow what happened; the [automation SDK](/features/automation-sdk/) and CLI let your workflow respond. A typical loop pairs both:

```sh
# Triggered when a profile.proxy_failed webhook arrives for a profile ID
mirage proxies check "$PROXY_ID" --json
mirage profiles update "$PROFILE_ID" --proxy "$BACKUP_PROXY_ID"
```

In n8n running alongside Mirage on the same desktop or runner, an **Execute Command** node can invoke `mirage` CLI commands, or an **HTTP Request** node can call the Local API on `127.0.0.1` using a scoped API key so a failed proxy or completed scenario triggers the next action automatically.

What works in n8n, Make and Zapier today, step by step, is in the [connectors guide](/docs/automation/connectors/).

## Where do these facts come from?

- [Webhook node documentation, n8n](https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.webhook/)
- [Webhooks documentation, Make](https://www.make.com/en/help/tools/webhooks)
- [RFC 2104: HMAC, Keyed-Hashing for Message Authentication](https://www.rfc-editor.org/rfc/rfc2104)
