---
title: Assistant
description: Tell Mirage in plain words what to do in a profile and have a model do it with your own API key, from Anthropic or any OpenAI-compatible service.
---

The assistant does in your profiles what you wrote in plain words: it opens pages, reads them, clicks and fills in. A model does the work with your own API key: Claude at Anthropic, or a model at any service with an OpenAI-compatible API (OpenAI, OpenRouter, Ollama or LM Studio on this computer). You pay the service directly and Mirage adds nothing on top.

## What to know first

- Your requests and what the assistant reads on pages go from your computer to the service whose key you saved. Mirage's server takes no part and does not see them. Pages go as text; screenshots go only if you tick **Show pages to the assistant as pictures**.
- Every request costs money on your account at the service. The number of tokens it took is shown under the answer.
- The assistant works only in profiles that have an agent policy. A profile without one is closed to it, as to any other agent.
- Before the steps the policy names (paying, typing a password, sending messages and others) the assistant waits for your approval.
- The model can be wrong. Check the result where a mistake costs money or an account.

## Save the key

One key is saved at a time: saving a key of another service replaces the previous one.

### Claude at Anthropic

1. Create an API key in the [Claude Console](https://platform.claude.com) and add credit.
2. In Mirage open **Agents** and the **Assistant** tab.
3. In **Service** keep **Anthropic (Claude)**, paste the key into **Anthropic API key** and press **Save the key**.

### A service with an OpenAI-compatible API

1. In **Service** pick **OpenAI-compatible service**.
2. In **Address of the API** enter the address with the version, for example `https://api.openai.com/v1`, `https://openrouter.ai/api/v1` or, for Ollama on this computer, `http://localhost:11434/v1`. Plain `http` is accepted only for this computer: page text and screenshots go to that address.
3. In **Model** enter the model's name as the service lists it.
4. Paste the key into **API key** and press **Save the key**. A server on this computer that needs no key takes any word.

Some services do not report the tokens a request took; the window then shows 0. The model must support tool calls (function calling). A model that takes no pictures works without the screenshots. Small local models often do not, or use the tools poorly: Claude does this work best.

### Either way

To check the key, Mirage asks the service for its list of models: this is free. A key the service refuses is not kept. Only the last four characters of a saved key are shown.

The key is stored on this computer, encrypted. It goes only to the service. It is not synced, and Mirage's server does not see it.

## Choose the model

At an OpenAI-compatible service, type another name in **Model** and press **Use this model**. At Anthropic, pick one of four in **Model**:

| Model | When to pick it |
|---|---|
| Claude Opus 5.5 | The default. Best at long tasks of several steps |
| Claude Opus 5.6 | The newer Opus at the same price. Anthropic keeps its requests and answers for 30 days: a key from an organization with zero data retention may be refused |
| Claude Sonnet 5.5 | Faster and about half the price |
| Claude Haiku 5.5 | The cheapest, for simple actions on one page |

## Limit what one request spends

**Limit per request** sets how many tokens one request may use, input and output together: 300,000 by default. The request stops when it has used them and says so; whatever it did up to then stays done. Page pictures cost the most, so a long task on many pages needs a higher limit. The window shows the tokens a request took under its steps.

Two more limits stop a request the same way:

- **Money per request**: $5 by default, estimated at Anthropic's prices. A service whose price Mirage does not know is not counted, so there only the other limits hold.
- **Time per request**: 30 minutes by default. The time you take to answer the assistant does not count.

**Show pages to the assistant as pictures** is off at first. Off, the assistant reads pages by their structure and data: it is cheaper, and no picture of a page leaves your computer. Tick it when a task needs to see the page, for example a chart or a picture without text.

## Give the assistant a profile

Open the **Policies** tab and assign the profile an agent policy: it sets the sites the assistant may visit and the steps it must ask you about. See [AI agents](/docs/automation/agents/).

## Profiles, proxies and scenarios

Besides working in pages, the assistant can manage Mirage itself:

| It can | Needs your confirmation |
|---|---|
| List your saved proxies and check one now | No |
| List your saved scenarios and show how a run goes | No |
| Put a saved proxy on a profile or take it off | Yes, every time |
| Create a profile, optionally behind a saved proxy | Yes, every time |
| Run a saved scenario on a profile | Yes, every time |

Each change waits for a card in **Agents → Approvals**; there is no 10‑minute pass for these, and they cannot be allowed from Telegram. The card for a scenario shows the values the assistant passes in place of the saved ones. A new proxy applies to a running profile at once. The assistant uses only proxies and scenarios you saved, never addresses or code it wrote itself, and sees no proxy passwords. It can change the proxy or run a scenario only on a profile with an agent policy. A profile it creates gets no policy: assign one before the assistant can open it. Scenario values such as passwords are not written to the journal, only their names, and are masked in the run log the assistant reads.

## Ask

1. On the **Assistant** tab, write what you need in **What to do** and name the profile. For example: "open the profile Shop 1 and check that the cart is empty".
2. Press **Send**.

The steps appear under the request: what the assistant said and what it did. The assistant's text appears as the model writes it. A step marked **Refused** was not done: the policy forbids it or you rejected the approval. **Stop** interrupts the request; the profile stays open.

One request runs at a time. Everything the assistant does is in the **Journal** tab under the name "Mirage assistant".

## Continue a conversation

Requests follow one another as one conversation: a next request can say "now close it" or "do the same in Shop 2". With each request the model is sent the earlier ones: your words, its answers and which tools it called with which values. What the pages showed is not sent again. The last 10 requests are kept; when they are long, only the latest fit, within a tenth of **Limit per request**. A request the model declined is not sent again.

**New conversation** forgets the earlier requests. The conversation is also forgotten when you remove the key, choose another service or restart Mirage. Earlier requests are sent with every new one, so a long conversation costs more tokens.

## If it does not work

| What you see | What to do |
|---|---|
| The service does not accept this key | Copy the key again, whole. Check that it was not revoked |
| The account at the service is out of credit or over its rate limit | Add credit or wait a minute |
| The service does not answer, or answers with an error | Check the address (with `/v1` at the end for most services) and the model name. A local server must be running |
| Turn on the Local API | Click **Turn on the Local API** in the Assistant tab, or turn on **Local API** under **Automation**: the assistant drives the browser through it |
| A step is marked "Refused" with a text about the policy | Assign the profile a policy, or allow the site and the action in it |
| The request took too many steps | Split the task and ask for the first part |
| The request used the token limit set for one request | Raise **Limit per request** or ask for a smaller part of the task |
| The request reached its spending limit, or its time limit | Raise **Money per request** or **Time per request**, or ask for a smaller part of the task |
| The model declined this request | Rephrase the request. The model does not do what it considers harmful |
