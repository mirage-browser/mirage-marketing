---
title: Headless runner and Docker
description: Run Mirage profiles on a Linux server without the desktop app, in a Docker container, and drive them with Playwright, the SDK or the command line.
---

The headless runner is Mirage without a window: the same engine that starts profiles in the desktop app, with the same [Local API](/docs/automation/), on a Linux server. A script creates profiles, starts them and connects with Playwright exactly as it does on your computer.

:::note
The image is not published yet. Until it is, ask Mirage support for it. The SDKs and the command line are not published on npm and PyPI yet either: see [SDK](/docs/automation/sdk/).
:::

## What the runner does and does not do yet

- It runs profiles on the Firefox-based core that ships in the image.
- Without an account it keeps local profiles in its own data volume, within the Free limits on that machine: a few profiles and a few browsers at a time through the API (see the [pricing page](/pricing/)).
- Signed in to a Mirage account, it syncs your cloud profiles and works within your plan. See "Sign in to your account" below.
- Chrome profiles need a Chromium core, which is not in the image yet.
- The image is for `linux/amd64`.

## Start it

1. Make a device key. It seals the proxy passwords and recordings in the data volume.

   ```sh
   openssl rand -base64 32 > device.key
   chmod 600 device.key
   sudo chown 10001 device.key
   ```

   The runner works in the container as user 10001, so the file must belong to that user. It needs no Linux capabilities and writes only to its volume and `/tmp`, so the file below drops the capabilities and makes the image read-only. See "Container limits" below.

   Keep a copy somewhere other than the server. Without this file the sealed data in the volume cannot be opened.

2. Save this as `compose.yml` next to `device.key`:

   ```yaml
   services:
     mirage:
       image: ghcr.io/mirage-browser/mirage-headless:v0.1.0@sha256:<digest>
       restart: unless-stopped
       cap_drop: [ALL]
       security_opt:
         - no-new-privileges:true
       read_only: true
       tmpfs:
         - /tmp
       pids_limit: 2048
       mem_limit: 8g
       shm_size: 2gb
       stop_grace_period: 30s
       ports:
         - "127.0.0.1:35000:35000"
       volumes:
         - mirage-data:/data
       environment:
         MIRAGE_DEVICE_KEY_FILE: /run/secrets/mirage_device_key
         MIRAGE_ACCEPT_AUP: "<policy version>"
       secrets:
         - mirage_device_key

   volumes:
     mirage-data:

   secrets:
     mirage_device_key:
       file: ./device.key
   ```

   `MIRAGE_ACCEPT_AUP` is the version of the [Acceptable Use Policy](https://mirage-browser.app/legal/aup/) you read and accept, as the page shows it. Profiles start only once the current version is accepted; when the policy changes, the runner's log names the new version and starting a profile answers `aup_not_accepted` until you set it.

3. Start it and take the API key the runner made on its first start:

   ```sh
   docker compose up -d
   docker compose exec mirage mirage-headless key
   ```

The API now answers on `http://127.0.0.1:35000` of the server. `docker compose down` closes the browsers and saves their sessions first; give it the 30 seconds from the file above.

Run one runner per data volume. For several servers, see the [runner farm runbook](/docs/automation/runner-farm/).

### Container limits

The settings in the file keep a compromised browser inside the container and the server alive:

- `cap_drop: [ALL]` and `no-new-privileges`: the runner holds no Linux capabilities and cannot gain any, so a process that breaks out of a page is not root in the container.
- `read_only: true` with `tmpfs: /tmp`: nothing can change the image's files. The runner and the browser write only to the data volume (their home directory is `/data/home`) and to `/tmp`.
- `pids_limit` and `mem_limit`: a page that spawns processes or eats memory hits the container's ceiling, not the server's. A browser with a window takes about 170 processes and threads and 0.5–1 GB of memory on a real site; the runner itself about 40 and 0.3 GB. For N browsers at once set `pids_limit` to 200 × N + 100 and `mem_limit` to N + 1 gigabytes. The values in the file fit about 7 browsers.

When a limit is too low, starting a profile fails with a browser timeout, or the container is restarted after running out of memory (`docker inspect` shows `OOMKilled`). Raise the limit rather than remove it.

## Versions, signature and updates

Each release is published once as `ghcr.io/mirage-browser/mirage-headless:vX.Y.Z` and never replaced. There is no `latest` tag: put the version and its digest in `compose.yml`, as above, so the server runs exactly the image you checked. `docker buildx imagetools inspect ghcr.io/mirage-browser/mirage-headless:vX.Y.Z` prints the digest.

Every image is signed by the Mirage build itself, without a stored key ([Sigstore](https://www.sigstore.dev/) keyless signing). Check that an image comes from the Mirage release workflow with [cosign](https://docs.sigstore.dev/cosign/system_config/installation/):

```sh
cosign verify ghcr.io/mirage-browser/mirage-headless@sha256:<digest> \
  --certificate-identity-regexp '^https://github\.com/mirage-browser/mirage-app/\.github/workflows/headless-image\.yml@refs/tags/headless-v' \
  --certificate-oidc-issuer https://token.actions.githubusercontent.com
```

The image also carries the list of its components (SBOM, SPDX) and the record of how it was built (SLSA provenance):

```sh
docker buildx imagetools inspect ghcr.io/mirage-browser/mirage-headless:vX.Y.Z --format '{{ json .SBOM }}'
docker buildx imagetools inspect ghcr.io/mirage-browser/mirage-headless:vX.Y.Z --format '{{ json .Provenance }}'
```

To update, put the new version and digest in `compose.yml` and run `docker compose up -d`: the runner closes its browsers, saving their sessions, and the new one starts on the same volume. To roll back, put the previous version and digest back the same way. Keep a backup of the volume before a major version.

## Use it

From the same machine, point the SDK or the command line at the runner:

```sh
export MIRAGE_LOCAL_API_URL=http://127.0.0.1:35000
export MIRAGE_API_KEY=mrg_…
mirage profiles create "Shop 1"
mirage profiles start "Shop 1"      # prints the Playwright endpoint
```

The `mirage` command is also inside the container, already signed in: `docker compose exec mirage mirage profiles list`.

Everything in the [SDK](/docs/automation/sdk/), the [command line](/docs/automation/cli/) and the [Local API reference](/docs/reference/local-api/) works the same way.

The runner also runs [scenarios](/docs/automation/scenarios/#from-a-script-or-a-server) and their schedules: save them over the API or the SDK. A schedule goes on after a restart; a time missed while the runner was down is skipped. Times such as 09:00 are in the container's time zone, normally UTC.

Ready-made scenarios come from [Mirage's catalog](/docs/automation/scenarios/#install-from-the-catalog) the same way, without a Mirage account. The runner asks Mirage's server for the list of withdrawn versions when it starts, once a day and before each install and update, as soon as one scenario from the catalog is installed. What is installed works without that server.

### With a window or without

A profile starts with a window unless you ask otherwise. The container has a virtual display, so the window exists but nobody sees it. To a website this looks like a browser on a desktop. Starting with `headless: true` (`mirage profiles start --headless`) skips the window; some sites can tell.

## Reach it from another machine

An API key sent over plain HTTP can be read by anyone on the way. So the runner is published on `127.0.0.1` above, and other machines need TLS in front of it. Two ways:

### A reverse proxy with TLS

A proxy (Caddy, nginx, Traefik) on the same server passes requests on to `127.0.0.1:35000`, WebSocket upgrades included. Tell the runner the address clients use, so that it accepts it and puts it into Playwright endpoints:

```yaml
    environment:
      MIRAGE_PUBLIC_URL: https://runner.example.com
```

### TLS in the runner itself

Mount your certificate files into the container:

```yaml
    ports:
      - "35000:35000"
    environment:
      MIRAGE_TLS_CERT_FILE: /certs/fullchain.pem
      MIRAGE_TLS_KEY_FILE: /certs/privkey.pem
      MIRAGE_PUBLIC_URL: https://runner.example.com:35000
```

On the other machine, use the same address as in `MIRAGE_PUBLIC_URL`:

```sh
export MIRAGE_LOCAL_API_URL=https://runner.example.com          # behind a reverse proxy
export MIRAGE_LOCAL_API_URL=https://runner.example.com:35000    # TLS in the runner itself
```

Whoever holds the API key controls every profile on the runner, including its cookies and saved logins. Limit who can reach the port with a firewall as well.

Selenium's `debuggerAddress` is not available from another machine: it is a port inside the container.

Starting a profile through this address returns an endpoint like `wss://runner.example.com/v1/browser?token=…` (for a Chromium profile also `cdpEndpoint`, `…/v1/cdp?token=…`). Pass it to `firefox.connect` or `chromium.connectOverCDP` as it is. The token works once and waits 5 minutes for the first connection; after that, start the profile again for a new one.

## API keys

On its first start the runner makes one key and saves it where the `mirage` command inside the container finds it (`mirage-headless key` prints it). It has every permission except `cookies:count`, `recordings:read` and `recordings:write`, which only a key you make yourself can have. Give scripts on other machines keys of their own, with only what they need, and take the first one away once you do not need it:

```sh
# Prints the new key once. Scopes: profiles:read, profiles:write, profiles:launch, proxies:read, proxies:write,
# scenarios:read, scenarios:write, scenarios:run, templates:read, templates:write, cookies:count,
# recordings:read, recordings:write, mcp
docker compose exec mirage mirage-headless keys create --name "scraper" --scope profiles:read --scope profiles:launch
docker compose exec mirage mirage-headless keys list
docker compose exec mirage mirage-headless keys revoke <id>
```

`--profile <id>` (repeat it) limits a key to those profiles. `--supervised` makes a key whose scenarios run only [under an open permit](/docs/automation/scenarios/#a-key-under-supervision); it does not go with `profiles:launch` or `mcp`. A revoked key stops working with the next request; the runner keeps running. Revoking the saved first key also removes its file, and the runner does not make a new all-powerful key on the next start.

### AI agents

An [AI agent](/docs/automation/agents/) connects to the runner over MCP with a key of its own, at `/mcp` of the runner's address:

```sh
docker compose exec mirage mirage-headless keys create --name "agent" --actor mcp --scope mcp --scope profiles:read --scope profiles:launch
```

What the app asks in its window, the runner asks on the command line. Its log says when an agent waits. The agent gets nothing until you answer:

```sh
# 1. A new client waits for your yes, up to 5 minutes. The name is what the client says about itself.
docker compose exec mirage mirage-headless agents clients
docker compose exec mirage mirage-headless agents clients allow <client id>     # or block, forget

# 2. A profile is closed to agents until it has a policy: a template, and the sites it may use.
docker compose exec mirage mirage-headless agents policies                      # templates and what is set
docker compose exec mirage mirage-headless agents policies set careful --profile <profile id> --domain shop.example.com
docker compose exec mirage mirage-headless agents policies clear --profile <profile id>

# 3. A step the policy asks about waits up to 15 minutes.
docker compose exec mirage mirage-headless agents steps
docker compose exec mirage mirage-headless agents steps allow <step id>         # --for-10-minutes for the same site and kind of step
docker compose exec mirage mirage-headless agents steps decline <step id> --reason "wrong shop"
```

`steps` shows what the app's card shows, without the picture: the agent, the action, the site, why it waits, and what the agent says about it. The last is the agent's word, not a fact. Steps marked `one by one` (paying, passwords, giving access and others [confirmed one by one](/docs/automation/agents/#confirmations)) cannot be allowed for 10 minutes. After several refusals the agent is paused; `steps` lists it, and `agents steps resume --key <key id> --profile <profile id>` lets it go on. The lists take `--json`.

These commands work only on the server itself, for the user the runner works under. No API key can answer an agent. So do not run the agent there as that user or give it access to Docker: with a shell on the runner it could answer its own questions.

### AI agents: sign in instead of a key

Some MCP clients cannot send a key, only sign in with OAuth. Set `MIRAGE_MCP_OAUTH=1` for them. It needs `MIRAGE_PUBLIC_URL` with an `https://` address, so TLS in a reverse proxy or in the runner.

Give the client the address `https://runner.example.com/mcp`. It opens the runner's page in your browser. Check who asks and where the answer goes, enter an API key of the runner with the `mcp` scope, and choose **Allow**. The client never sees the key. It gets the key's profiles, for `/mcp` only, and may start and stop them only if the key can and you left that ticked. Make a key for this and enter it only on your runner's address.

The client still waits for `agents clients allow`, and policies and steps work as above. It stays signed in until it is unused for 30 days, you end the sign-in, or you revoke the key:

```sh
docker compose exec mirage mirage-headless agents sign-ins
docker compose exec mirage mirage-headless agents sign-ins end <id>
```

The client has to publish a [Client ID Metadata Document](https://datatracker.ietf.org/doc/draft-ietf-oauth-client-id-metadata-document/); the runner downloads it, so it needs to reach the internet. A client that does not have one connects with a key.

### Integration keys

Keys of the [Cloud REST API](/docs/automation/cloud-rest-api/) (`mrgi_…`) can be made on a runner signed in to your account too, the same way as in the app. A key that may run profiles gets a grant signed by this runner: by default it lets the key start and stop profiles on this runner only.

```sh
# Prints the new key once. Scopes: profiles:read, labels:write, profiles:run
docker compose exec mirage mirage-headless integration-keys create --name "zapier" --scope profiles:read --scope profiles:run
docker compose exec mirage mirage-headless integration-keys list
docker compose exec mirage mirage-headless integration-keys revoke <id>
```

`--device <id>` (repeat it) names other devices of the account instead, `--kind profile.start` limits what the key may do, `--workspace <id>` makes it in a team's workspace, `--expires 2027-06-30` ends it earlier. `--session` lets the key get `profile.session` browser addresses, which Mirage's server sees: add it only if you trust the server with that. Commands run only on devices that take them (`MIRAGE_INTEGRATION_COMMANDS=1`); revoking a key cancels its waiting commands.

### Scripts that send commands

The `mirage` CLI on a script's machine can start and stop cloud profiles on this runner with commands it signs (`mirage cloud remote start <profile> --device <id>`), once the runner takes them (`MIRAGE_REMOTE_COMMANDS=1`). Connect the CLI from the runner, without the app:

```sh
docker compose exec mirage mirage-headless automata connect --name "ci"
# prints: mirage cloud enroll mrge_… --url https://…   run it on the script's machine,
# then type here the 6 digits the CLI shows
docker compose exec mirage mirage-headless automata list
docker compose exec mirage mirage-headless automata revoke <device id>
docker compose exec mirage mirage-headless commands
```

`commands` lists the commands this runner received, newest first: when, what, which profile, who sent it (a device or an integration key) and the outcome with its reason. A revoked CLI's commands are not taken.

### The account's devices

A runner signed in to your account sees its devices and can take another one out of it, for a farm without the app:

```sh
docker compose exec mirage mirage-headless devices list
docker compose exec mirage mirage-headless devices revoke <id>
```

A revoked device is signed out of the cloud at once and your other devices get new keys, so it reads nothing new. A runner that opened the account with the recovery key can revoke devices only 24 hours later. If the account has a vault passphrase, add `--passphrase-stdin` and pipe it in (for example `printf %s "$PHRASE" | docker compose exec -T mirage mirage-headless devices revoke <id> --passphrase-stdin`): without it the revoke would turn the passphrase off.

### Webhooks

The runner can call an address when something happens on it: an AI agent waits for your answer, a profile crashed, a scenario ended. The [events and the signature](/docs/automation/webhooks/#events) are the same as in the app.

```sh
# Prints the signing secret once. Without --event the address gets every event.
docker compose exec mirage mirage-headless webhooks add https://n8n.example.com/webhook/mirage --event agent.approval_requested
docker compose exec mirage mirage-headless webhooks list          # what is set and how the last call went
docker compose exec mirage mirage-headless webhooks test <id>     # sends webhook.test, exit code 1 if it was not taken
docker compose exec mirage mirage-headless webhooks off <id>      # or on, rotate (a new secret), remove
```

An agent's step waits 15 minutes, so send `agent.approval_requested` to where you see it at once. A new MCP client that waits for its first yes has no event: look for it in the log. In a container `localhost` is the container itself.

## Check its state

```sh
docker compose exec mirage mirage-headless status          # or --json for monitoring
```

It shows the version, whether the runner is signed in and its vault open, the last sync and its error, the plan and its limit, how many profiles run and how many of them are cloud ones (each holds its cloud lease), how many starts succeeded, failed or crashed since the runner started, how long the last start took and the reason of the last failure, the API ports and whether remote commands are on. It never shows profile names, pages, proxies or keys. With no runner running it exits with code 3.

## Sign in to your account

Run the sign-in in the running container. It needs a terminal, so use `-it`:

```sh
docker compose exec -it mirage mirage-headless login --code --name node1
```

The runner keeps working meanwhile: the command talks to it over a socket in the data directory that only its own user can open. A stopped runner works too: `docker compose run --rm -it mirage login --code --name node1` starts it for the sign-in and stops it after.

1. The terminal shows an address and a code such as `K7QD-M2XV`. Open the address in a browser on your own computer, sign in to Mirage there if you have not yet, and enter the code. The code works once, for 10 minutes.
2. The page shows the runner's name, the IP address and the country the request came from. Connect it only if you started this sign-in yourself, on this server. Otherwise decline: someone may be trying to get you to sign in their runner.
3. The runner then needs the keys of your account. Open Mirage on a device that is already signed in, go to the account settings and approve the new device with the 6 digits the terminal shows. If you have no such device at hand, run the command with `--recovery` and type your 24-word recovery key instead.
4. The runner starts syncing your cloud profiles right away. If it was stopped, start it again: `docker compose up -d`. Its log says which account it works under.

`--name` is how the runner appears on the confirmation page and in your account's devices; without it the runner takes the container's host name. Nothing secret is typed on the server and nothing lands in its shell history.

Without a browser on your own computer, sign in with a letter instead: `login --email you@example.com` sends a link and a 6-digit code. Type the code into the terminal, or open the link in any browser: it ends on an address that starts with `http://127.0.0.1`, which you paste into the terminal. `--google` and `--telegram` print an address to open and work the same way.

On a new account that never had cloud sync, the runner creates the vault itself. It shows 24 words once and asks for three of them back. Write them down and keep them away from the server: without them and without a signed-in device nobody can open your cloud data.

The session and the keys are stored in the data volume, sealed with the device key. `mirage-headless logout` ends the session, on a running runner too; local profiles stay.

The runner receives cloud profiles by sync. To make one of its own profiles a cloud one, call the Local API: `PUT /v1/profiles/{id}/storage` with `{"storage": "cloud"}`, or `mirage.profiles.setStorage(id, "cloud")` in the SDK (`set_storage` in Python). Add `workspaceId` to put it in a team: your role there must allow adding profiles, otherwise the answer is 403 with reason `team_permission`. `{"storage": "local"}` makes it local again and takes the cloud copy away from your other devices.

An image without a server set needs `MIRAGE_API_URL`, and the public keys the server signs with in `MIRAGE_ENTITLEMENT_KEYS` and `MIRAGE_REMOTE_CONFIG_KEYS`.

### Your own server

With a [self-hosted Mirage server](/docs/self-hosted/) that has a licence, set `MIRAGE_API_URL` to its address. The runner fetches the server's licence, checks that Mirage signed it for this address, and from then on accepts the plan the server gives, up to the API browsers in the licence. It keeps the last licence for starts without network. Without a valid licence, or 30 days after it expires, the runner works with Free limits and says why in its log.

Only one runner can use a data volume at a time. A second one refuses to start.

## Settings

| Variable | Meaning | In the image |
|---|---|---|
| `MIRAGE_USER_DATA_DIR` | Data directory: profiles, keys, settings | `/data` |
| `MIRAGE_DEVICE_KEY_FILE` | Device key file, 32 random bytes in base64. Created on the first start if missing | `/data/device.key` |
| `MIRAGE_LISTEN_HOST`, `MIRAGE_LISTEN_PORT` | Where the runner listens for clients | `0.0.0.0`, `35000` |
| `MIRAGE_PUBLIC_URL` | The address clients use, when it differs: a reverse proxy or a remapped port | — |
| `MIRAGE_MCP_OAUTH` | `1` lets [AI agents sign in](#ai-agents-sign-in-instead-of-a-key) with OAuth instead of a key. Needs `MIRAGE_PUBLIC_URL` with `https://` | off |
| `MIRAGE_RELAY` | `1` reaches clients through the Mirage server when the runner has no public address (behind NAT): the runner keeps one outgoing link to the server, signed in as this device, and session addresses name the relay. TLS ends on the Mirage server, so the server can see the traffic. While the link is up, the runner shows **Through the Mirage server** in Settings › Account › Devices. A session whose client sends and receives nothing for 5 minutes is closed, and each session's start and end, without its token, is recorded on the Mirage server against this device. `e2e` goes through the relay too, but TLS ends on the runner: the server sees how much passes and when, not what. Clients open such sessions with the Node SDK, which checks the runner's fingerprint; `mirage-headless relay-tls` prints it and `mirage-headless relay-tls rotate` makes a new key | off |
| `MIRAGE_TLS_CERT_FILE`, `MIRAGE_TLS_KEY_FILE` | Serve TLS with these PEM files | — |
| `MIRAGE_ALLOW_PLAINTEXT` | `1` allows plain HTTP on a non-loopback address | `1`, because the published port decides who reaches it |
| `MIRAGE_CORE_PATH` | Browser core for Firefox profiles | the core in the image |
| `MIRAGE_API_URL` | The Mirage server to sign in to. `https://` only | set when the image is built |
| `MIRAGE_REMOTE_COMMANDS` | `1`: start and stop profiles on [commands](/docs/automation/remote-commands/) that other devices of the account sign; `0`: do not take them, they expire on the server | off |
| `MIRAGE_INTEGRATION_COMMANDS` | `1`: start and stop profiles on commands of [integration keys](/docs/automation/cloud-rest-api/), within the grant the app signed; `0`: do not take them | off |
| `MIRAGE_ACCEPT_AUP` | The version of the Acceptable Use Policy you accept. Without the current one profiles do not start | — |
| `MIRAGE_OPENH264` | `1`: download OpenH264 Video Codec provided by Cisco Systems, Inc. from Cisco and let Firefox profiles use it for H.264 video calls; `0`: do not. Its licence is in `/usr/share/doc/mirage` | on |
| `MIRAGE_XVFB` | `0` turns the virtual display off; every profile then starts headless, whatever the call asked | on |

If you publish the port under another number, for example `-p 127.0.0.1:8080:35000`, set `MIRAGE_PUBLIC_URL=http://127.0.0.1:8080`: the runner refuses requests that name an address it does not know.

## Without Docker

On a Linux server with Node 24, a display (or `xvfb-run`) and a core on disk, the same runner starts as `mirage-headless` with the variables above. Without `MIRAGE_LISTEN_HOST` it listens only on the loopback of that machine, on a random port the SDK and the command line find on their own through `MIRAGE_USER_DATA_DIR`. Stop it with `SIGTERM` (`systemctl stop`, `kill`): Ctrl+C in a terminal also kills the browsers before they save their sessions.
