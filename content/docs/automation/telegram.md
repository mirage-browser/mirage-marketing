---
title: Telegram bot
description: Get a Telegram message when a profile crashes, a proxy fails, a scenario ends or an AI agent waits for you, and decline or allow the agent's step from the chat.
---

Mirage can write to you in Telegram when something happens on this computer: a profile started or crashed, its proxy failed, a scenario finished, an AI agent waits for your decision. You can decline the agent's step from the chat and, if you turn it on, allow it.

This page is about a bot of your own. You create it in Telegram, and Mirage on your computer talks to Telegram directly. Mirage's server takes no part and does not see these messages. The bot works while Mirage is open.

## Connect a bot

1. In Telegram, open [@BotFather](https://t.me/BotFather) and send `/newbot`. Give the bot a name and a username.
2. BotFather answers with a token that looks like `123456789:AA…`. Copy it.
3. In Mirage, open **Automation**, find **Telegram bot**, paste the token and click **Connect the bot**.
4. Mirage shows a link. Open it where your Telegram is and press **Start**. The chat appears under **Chats that get messages**.

The link works for 15 minutes and for one chat. **Add a chat** makes a new one; up to five chats can be linked. To link a group, add the bot to the group and send `/start` followed by the code from the end of the link.

The token is stored on this computer, encrypted. Whoever has it controls the bot, so do not share it.

Use a separate bot for each computer. Telegram gives a bot's messages to one program only, so the same bot on two computers stops working on one of them, and Mirage shows **Bot is busy**.

## What the messages say

By default a message says what happened and nothing else: “A profile started.”, “An agent waits for your decision in Mirage.” Telegram stores everything a bot sends, so names stay on your computer until you decide otherwise.

**Show names in messages** adds the profile's name, the reason of a crash or a proxy failure, and for an agent's step: the agent, the step, the site and why Mirage asks. A screenshot and the full page address are never sent.

Choose which events to send under **Events**. **Send messages** pauses everything and keeps the bot and its chats.

## Decide an agent's step from the chat

A message about a waiting step always has a **Decline** button.

**Allow agent steps from Telegram** adds an “Allow once” button. It needs **Show names in messages**: you allow a step by what you see. Steps that Mirage [confirms one by one](/docs/automation/agents/#confirmations) are never allowed from Telegram, whatever the settings: payments, credentials, access grants, app authorizations, session exports, changes to your Mirage data, hand-overs to you and anything the profile's policy sets to **Ask each time**. For those, open Mirage, where the screenshot is.

When the step is decided, in the chat or in Mirage, the message loses its buttons and says how it ended and who decided. Every decision from a chat is written to the agent journal with the person's Telegram name.

Anyone in a linked chat can press the buttons. Link a group only if you trust everyone in it.

## Ask the assistant from the chat

With **Take requests to the assistant** on, the [assistant](/docs/automation/assistant/) takes requests in a private chat with the bot. It needs **Show names in messages** and a saved API key.

1. Send `/ask` and the request, for example: `/ask check that the cart in Shop 1 is empty`.
2. The bot replies that the assistant started. The request runs as if you typed it on the **Assistant** tab, and you can watch it there.
3. When it ends, the bot sends the assistant's answer, how many steps were done or refused, and the tokens used.

`/cancel` stops a request started from that chat. In a group the bot does not take requests: anyone in it could spend your credit. Steps that need your decision wait in **Agents → Approvals**, or behind the chat's buttons if you allowed that. The journal records who asked and the length of the request, not its text.

## Mirage’s own bot

**Automation → Integrations** also has **Mirage’s Telegram bot**. It needs no bot or token of yours, only a sign-in to your Mirage account, and it works once the Mirage server offers it: until then the block says that the bot is not available yet. **Add chat** gives a link for one chat, good for 15 minutes.

It sends the same events and can take the answers to an agent's steps, but not requests to the assistant. Its messages go through the Mirage server, so Mirage and Telegram both see what they say. With **Show names in messages** off, they only say what happened. Use a bot of your own if messages must not pass through Mirage.

## Stop

- `/stop` in a chat unlinks that chat.
- The bin icon next to a chat in Mirage does the same.
- **Disconnect** forgets the token and all chats. The bot itself stays in Telegram; delete it in @BotFather if you no longer need it.

## If something is wrong

| Mirage shows | What it means | What to do |
|---|---|---|
| **Token refused** | Telegram no longer accepts the token | Get a new token in @BotFather (`/token`), disconnect the bot and connect it again |
| **Bot is busy** | Another program reads this bot: Mirage on another computer, or a service with a webhook | Make a separate bot for this computer |
| **No connection** | Telegram does not answer from this computer | Check the connection; if Telegram is blocked in your network, the bot cannot work there. Events that happen meanwhile are not sent later |
