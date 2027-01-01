---
title: Cloud REST API with integration keys
description: Let Zapier, Make, n8n or curl list, label, start and stop your cloud profiles on your own devices, without access to profile content.
---

An integration key (`mrgi_…`) lets a no-code platform or a plain `curl` call the Mirage server directly. The key sees the list of cloud profiles of one workspace and where each one runs, sets labels and, if you allow it, starts and stops profiles on devices you choose. It never opens profile content: names, proxies, fingerprints and cookies stay encrypted, and the server cannot read them.

For code that needs profile content while the app is closed, use [cloud access for scripts](/docs/automation/cloud/) instead.

## Make a key

In the app: **Automation › Integrations › Integration keys**, then **Make a key**. Cloud sync must be on.

- **Name**: shown in the list and in the team log.
- **What the key may do**:
  - *Read the profile list*: ids, folders, labels and where each profile runs.
  - *Set labels*: write the labels integrations find profiles by.
  - *Start and stop profiles*: only on the devices you tick, and only the commands you tick.
- **Valid for**: 30 days, 90 days or a year. A key never lives longer than a year.

The key is shown once. Mirage keeps only its hash. A workspace has at most 20 live keys. A key acts with your rights in the workspace and stops working when you leave it or revoke the key.

### Hand over browser control

*Hand over browser control* is a separate box, off by default. With it, a `profile.session` command starts the profile and returns an address to drive the browser with Playwright. Mirage's server sees that address and could control the browser until your client connects. Tick it only if you trust the server with that.

A runner started with `MIRAGE_RELAY=e2e` keeps the session itself out of the server's sight: TLS ends on the runner, and the address carries a `tls` field with the runner's certificate fingerprint. Open such an address with the Node SDK, which checks the fingerprint before anything is sent:

:::note
The SDKs and the command line are not published on npm and PyPI yet, so this import does not find the package. *What's new* on the site will say when they are.
:::

```ts
import { relayTunnel } from "@mirage-browser/sdk";
import { firefox } from "playwright-core";

// Pin what `mirage-headless relay-tls` prints on the runner, not what the address says.
const tunnel = await relayTunnel(command.endpoint, { expectedFingerprints: ["sha256/…"] });
const browser = await firefox.connect(tunnel.wsEndpoint);
```

If the runner shows another certificate, `relayTunnel` fails with `fingerprint_mismatch` and the session is not opened. If the server took the address before your client did, your client is refused: the address is single-use, so a takeover does not go unnoticed. Plain Playwright cannot open an address with `tls`. Without `expectedFingerprints` the tunnel takes the fingerprint the address names and reports `trust: "server"`: that trusts the Mirage server, so pin the fingerprint for full end-to-end protection.

## Labels

The server cannot read profile names, so integrations find profiles by labels. Set one in the profile's **Advanced** tab, under **Label for integrations**, or with a key that may set labels. Labels are stored on the server unencrypted: don't put anything private in them.

## Let a device run commands

A key starts and stops profiles only on devices that take integration commands. This is off everywhere until you turn it on:

- In the app: **Settings › Account › Run start and stop from integration keys**.
- On a [headless runner](/docs/automation/headless/): `MIRAGE_INTEGRATION_COMMANDS=1`. A runner can also make keys itself: `mirage-headless integration-keys create`. Its image is not published yet.

The device checks every command against the grant the app signed when you made the key: the device must be in the grant, the command kind allowed, the grant not expired and the profile a cloud profile of the key's workspace. The server cannot widen any of that.

## Calls

Send the key as a bearer token to `https://api.mirage-browser.app/v1`:

```sh
KEY=mrgi_…
curl -H "Authorization: Bearer $KEY" "https://api.mirage-browser.app/v1/integration/profiles?label=shop-12"
curl -H "Authorization: Bearer $KEY" https://api.mirage-browser.app/v1/integration/devices
curl -H "Authorization: Bearer $KEY" -H "Content-Type: application/json" \
  -d '{"kind":"profile.start","profileId":"…","deviceId":"…"}' \
  https://api.mirage-browser.app/v1/integration/commands
curl -H "Authorization: Bearer $KEY" https://api.mirage-browser.app/v1/integration/commands/<id>
```

| Route | Needs | Returns |
|---|---|---|
| `GET /integration/profiles` | read | Profiles you may see: `id`, `folderId`, `label`, `running`. Filters `label`, `folderId`; pages with `cursor` and `limit` |
| `GET /integration/profiles/{id}` | read | One profile |
| `PUT /integration/profiles/{id}/label` | set labels | Sets `{"label": "…"}`; `null` removes it |
| `GET /integration/devices` | start and stop | The devices the key's grant names |
| `POST /integration/commands` | start and stop | Queues `profile.start`, `profile.stop` or `profile.session`; the last one needs the right to edit the profile |
| `GET /integration/commands/{id}` | start and stop | `status`: `queued`, `delivered`, `done`, `failed`, `refused` or `expired`, with `detail`; for a finished `profile.session` also `endpoint`, the address to open |

A command expires five minutes after it is queued if no device took it. Up to 60 commands a minute per account, shared with [remote commands](/docs/automation/remote-commands/). The full schema is in the OpenAPI file of the server.

## Revoke

**Automation › Integrations › Integration keys**, then the bin next to the key. It stops at once, its queued commands expire, and the browser sessions it opened end; the profile stays running. A device that is offline ends them once it is back online, or when the key expires. To stop commands and sessions on one device without touching the key, turn integration commands off there.
