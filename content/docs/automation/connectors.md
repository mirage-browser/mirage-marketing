---
title: n8n, Make and Zapier
description: Start an n8n, Make or Zapier workflow when something happens in Mirage, and manage profiles from n8n running on the same computer.
---

Mirage works with workflow tools in two directions:

- **Events out.** Mirage calls a webhook when a profile starts or crashes, a proxy fails, a scenario ends or an agent waits for you. This works with n8n, Make, Zapier and anything else that can receive a webhook, in the cloud or on your computer.
- **Actions in.** A workflow starts or stops a profile, checks a proxy or creates a profile. This works only from n8n that runs on the same computer as Mirage, because Mirage is controlled through its Local API, which listens on this computer only.

| | Events from Mirage | Actions in Mirage |
|---|---|---|
| n8n on the same computer | Yes | Yes |
| n8n in the cloud or on another machine | Yes, if Mirage can reach its webhook URL | No |
| Make, Zapier | Yes | No |

There is no Mirage app in the Make and Zapier catalogs, and the Mirage node for n8n is not in the npm registry yet. Until then, use the built-in webhook step of each tool, as described below.

## Events in any tool

1. Create the step that receives a webhook and copy its URL:
   - n8n: a *Webhook* node, method POST.
   - Make: *Webhooks*, *Custom webhook*.
   - Zapier: *Webhooks by Zapier*, *Catch Hook* (a paid Zapier feature).
2. In Mirage, open **Automation**, find **Webhooks**, click **Add webhook** and paste the URL as the **Address**.
3. Choose the **Events** and save. Copy the secret Mirage shows if you are going to check the signature.
4. Click **Send a test**. The tool receives a `webhook.test` event and learns the shape of the data.

The event's fields are described in [Webhooks](/docs/automation/webhooks/#events). For example, `data.profile.name` is the profile's name and `type` is the event.

Events go out while Mirage is open. If the tool does not answer, Mirage repeats the event for about 24 hours with the same `id`.

### Check that the event is from Mirage

The webhook URL is the only protection unless you check the signature. Whoever knows the URL can send a fake event.

- n8n: the Mirage Trigger node checks it for you (see below). With the plain Webhook node, turn on *Raw Body* in its options and compare the `mirage-signature` header with a Crypto node, as [Webhooks](/docs/automation/webhooks/#check-the-signature) describes.
- Make and Zapier: neither gives the raw body to a no-code step in a way that makes the check reliable. Keep the URL secret, and do not let such a workflow do anything costly or irreversible on an event alone.

## The Mirage node for n8n

The package `@mirage-browser/n8n-nodes-mirage` adds two nodes:

- *Mirage Trigger* starts a workflow on the events you choose and refuses requests that Mirage did not sign. When Mirage sends an event again because the answer to it was lost, the workflow runs only once: the node remembers the ids of the last 5000 events for at most 48 hours, apart for this computer and for the team's server. Once 5000 other events have come after an event, a repeat of it runs the workflow again. Two deliveries of one event handled at the same time are caught within one n8n process; with several webhook processes (queue mode) they are not. Before an action that cannot be undone (a payment, a deletion), check the event id yourself as well, for example against your own table. It offers team events too, for a webhook on a team's tab.
- *Mirage* manages the app on this computer: get, create, start, stop and delete profiles; list and check proxies and change a mobile proxy's IP.

The package is not published to npm yet, so it cannot be installed from *Settings*, *Community Nodes*. It will be announced here when it is.

### Set up the trigger

1. Add a *Mirage Trigger* node and copy its production webhook URL.
2. In Mirage, add a webhook with this URL and copy the secret.
3. In n8n, create a *Mirage Webhook Secret* credential with that secret and select it in the node.
4. Activate the workflow and click **Send a test** in Mirage. The test event starts the workflow only if the node listens to *All Events* or to *Test*; otherwise it is accepted and nothing runs, so a test does not restart a profile or post to your chat.

### Set up actions

1. In Mirage, open **Automation**. Under **Local API**, set a **Fixed port**, for example 35000, so that the address does not change between starts.
2. Under **API keys**, click **Create key** and give it the permissions the workflow needs.
3. In n8n, create a *Mirage Local API* credential: the address `http://127.0.0.1:35000` and the key.

n8n must run on the same computer, directly (`npx n8n` or the desktop install). n8n in Docker reaches the host under another name, and the Local API refuses requests that do not come to `127.0.0.1` or `localhost`; on Linux, `docker run --network host` works. Mirage must be open.

### Example: restart a crashed profile

1. *Mirage Trigger*, event *Profile Crashed*.
2. *Mirage*, resource *Profile*, operation *Start*, *Profile ID* `{{ $json.data.profile.id }}`.

Add a Telegram or Slack node after it to be told about each restart, and a limit so that a profile that crashes at once does not restart forever.
