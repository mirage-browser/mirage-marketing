---
slug: "telegram-bot"
title: "How do I get browser profile alerts in Telegram?"
description: "Connect your own Telegram bot to Mirage to hear when a profile crashes, a proxy fails, a scenario ends or an AI agent waits, and decline or allow the agent's step from the chat."
answer: "Create a bot with BotFather, paste its token into Mirage and press Start. Mirage then writes to you when a profile starts or crashes, a proxy fails, a scenario finishes or an AI agent waits for a decision. You can decline the agent's step from the chat. The bot is yours and Mirage's server never sees the messages."
updated: "2026-12-05"
order: 12
demo: "telegram"
---

## How do I connect a bot?

1. In Telegram open @BotFather, send `/newbot`, give it a name and copy the token.
2. In Mirage open **Automation › Integrations**, find **Telegram bot**, paste the token and press **Connect the bot**.
3. Open the link Mirage shows and press **Start**. The chat appears under **Chats that get messages**.

Up to five chats can be linked, groups included. Use a separate bot for each computer: Telegram gives a bot's messages to one program only.

## What do the messages say?

By default only what happened: "A profile started.", "An agent waits for your decision in Mirage." Telegram stores everything a bot sends, so names stay on your computer until you turn on **Show names in messages**. A screenshot and the full page address are never sent.

## Can I approve an AI agent's step from the chat?

Every message about a waiting step has a **Decline** button. **Allow agent steps from Telegram** adds **Allow once**, and it needs names in messages, so you decide by what you see. Payments, credential changes, access grants and other steps Mirage confirms one by one are never allowed from Telegram: for those, open Mirage. Every decision is written to the [agent journal](/features/ai-agents-mcp/) with the person's Telegram name.

## Which events can I pick?

| Event | Example message |
|---|---|
| Profile started or stopped | A profile started. |
| Profile crashed | A profile crashed, with the reason if names are on |
| Proxy failed | A profile lost its proxy, with the failure |
| Scenario finished | A scenario succeeded or failed |
| Agent waits | An agent waits for your decision, with Decline |

## Where does the bot run?

On your computer, inside Mirage, while the app is open. Mirage talks to Telegram directly. If Telegram is blocked on your network, the bot cannot work there, and events from that time are not sent later.

## How do I stop it?

`/stop` in a chat unlinks it. **Disconnect** in Mirage forgets the token and all chats; delete the bot in BotFather if you no longer need it.

For events in your own systems, use [webhooks](/features/webhooks/). Full guide: [Telegram bot](/docs/automation/telegram/).
