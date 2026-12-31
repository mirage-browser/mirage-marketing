---
slug: "headless-docker"
title: "How do I run antidetect browser profiles on a Linux server?"
description: "The Mirage headless runner starts profiles on a Linux server or in Docker without the desktop app, with the same Local API for Playwright, the SDK and the command line."
answer: "Run the Mirage headless runner: the same engine that starts profiles in the desktop app, without a window, on a Linux server or in Docker. A script creates profiles, starts them and connects Playwright through the same Local API as on your computer. The image is not published yet; it is built for linux/amd64 with the Firefox-based core inside."
updated: "2026-12-22"
order: 13
demo: "docker"
---

## What does the runner do?

It keeps local profiles in its own data volume, starts them on the Firefox-based core in the image and answers the same API as the desktop app. The SDK, the `mirage` command and the Local API work the same way against it.

| In the first release | Later |
|---|---|
| Local profiles in the data volume, cloud profiles after you sign in to a Mirage account | Chrome profiles |
| Playwright, SDK, command line | Selenium from another machine |
| AI agents over MCP, webhooks | Images for ARM servers |

## How do I start it with Docker Compose?

Make a device key first. It seals proxy passwords and recordings in the volume; keep a copy off the server.

```sh
openssl rand -base64 32 > device.key
chmod 600 device.key
sudo chown 10001 device.key
```

```yaml
services:
  mirage:
    image: ghcr.io/mirage-browser/mirage-headless:vX.Y.Z
    restart: unless-stopped
    shm_size: 2gb
    stop_grace_period: 30s
    ports:
      - "127.0.0.1:35000:35000"
    volumes:
      - mirage-data:/data
    environment:
      MIRAGE_DEVICE_KEY_FILE: /run/secrets/mirage_device_key
      MIRAGE_ACCEPT_AUP: "POLICY_VERSION"
    secrets:
      - mirage_device_key

volumes:
  mirage-data:

secrets:
  mirage_device_key:
    file: ./device.key
```

```sh
docker compose up -d
docker compose exec mirage mirage-headless key   # the API key made on first start
```

Replace `vX.Y.Z` with the release you want to run: there is no `latest` tag. `MIRAGE_ACCEPT_AUP` is the version of the [Acceptable Use Policy](/legal/aup/) you have read, as that page shows it: profiles do not start without it. The [full guide](/docs/automation/headless/) adds limits for memory and processes, and shows how to check the image signature.

To work with cloud profiles, sign the runner in with a code you enter in your own browser:

```sh
docker compose exec -it mirage mirage-headless login --code --name node1
```

## How do I drive it?

```sh
export MIRAGE_LOCAL_API_URL=http://127.0.0.1:35000
export MIRAGE_API_KEY=mrg_...
mirage profiles create "Worker 1"
mirage profiles start "Worker 1"
```

Your Playwright or SDK script then connects exactly as on a desktop. See the [SDK](/features/automation-sdk/) and the [command line](/features/command-line/).

## Can an AI agent work on the runner?

Yes. Give it a key of its own and connect it to `/mcp` of the runner over MCP. What the app asks in its window, the runner asks on the command line: a new client, a policy for each profile and every risky step.

```sh
docker compose exec mirage mirage-headless keys create --name "agent" \
  --actor mcp --scope mcp --scope profiles:read --scope profiles:launch
docker compose exec mirage mirage-headless agents policies set careful --profile PROFILE_ID --domain shop.example.com
docker compose exec mirage mirage-headless agents clients   # allow CLIENT_ID
docker compose exec mirage mirage-headless agents steps     # allow STEP_ID, decline STEP_ID
```

A step waits up to 15 minutes, so let a webhook call you when an agent needs an answer:

```sh
docker compose exec mirage mirage-headless webhooks add https://n8n.example.com/webhook/mirage --event agent.approval_requested
```

Some MCP clients cannot send a key and only sign in with OAuth. With `MIRAGE_MCP_OAUTH=1` and an `https://` address the runner shows its own page for that: you check who asks, enter the key there, and the client never sees it. The [full guide](/docs/automation/headless/) says what the client needs.

## With a window or without?

A profile starts with a window on a virtual display inside the container, so to a site it looks like a browser on a desktop. `--headless` skips the window; some sites can tell the difference.

## How do I reach it from another machine?

Never over plain HTTP: whoever holds the key controls every profile on the runner. Put a TLS reverse proxy such as Caddy or nginx in front and set `MIRAGE_PUBLIC_URL`, or mount a certificate into the runner with `MIRAGE_TLS_CERT_FILE` and `MIRAGE_TLS_KEY_FILE`. Limit the port with a firewall as well.

## When should I use it instead of the app?

- A job that runs every night on a server.
- A pipeline in CI that checks how a site looks from several regions.
- A team that does not want scripts on anyone's laptop.

For scripts that only manage cloud profiles while every app is closed, use cloud access for scripts, described under [cloud sync](/features/cloud-sync/).
