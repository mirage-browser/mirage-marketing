---
slug: "browser-profiles-in-docker"
title: "How do I run browser profiles in Docker?"
description: "What a browser needs inside a container: shared memory, a display, a data volume and a key kept out of the image. A working Compose file and the mistakes that break profiles on a server."
answer: "Run the browser in a container with a persistent data volume, enough shared memory, a virtual display if you want windows, and secrets passed as files rather than baked into the image. Bind the control port to localhost or put TLS in front of it. Keep the volume and its key backed up separately, because the profiles live there."
updated: "2026-12-22"
published: "2026-12-05"
tags: ["automation", "docker", "how-to"]
author: "Mirage Browser"
---

## Why do browsers crash in containers?

The most common reason is shared memory. Docker gives a container 64 MB of `/dev/shm` by default, and a browser uses it for rendering. Pages with heavy graphics then crash or hang. Set `shm_size` to a gigabyte or two. The second reason is a missing display: a browser started with a window needs one, so the container runs a virtual display, or the browser runs headless.

## Where do profiles live?

In a volume, never in the container's own layer. A container is replaced on every update; a volume stays. Back the volume up like any database: it holds cookies and storage that open accounts.

## How should secrets get into the container?

As files mounted at run time, not as environment variables in the image or the Compose file. Docker Compose secrets mount a file under `/run/secrets/`, readable inside the container and absent from the image:

```yaml
services:
  mirage:
    image: ghcr.io/mirage-browser/mirage-headless:vX.Y.Z
    shm_size: 2gb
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

In the Mirage headless runner, which comes with the public beta, the device key seals proxy passwords and recordings in the volume. Lose the key and that data cannot be opened, so keep a copy off the server. Replace `vX.Y.Z` with the release you want to run: there is no `latest` tag. `MIRAGE_ACCEPT_AUP` names the version of the [Acceptable Use Policy](/legal/aup/) you have read; profiles do not start without it.

## Who can reach the control port?

Whoever reaches it controls every profile. Bind it to `127.0.0.1`, as above, and connect from the same machine. For access from elsewhere put a TLS reverse proxy such as Caddy or nginx in front, and limit the port with a firewall. Plain HTTP across a network sends the API key in clear text.

## Headless or a window on a virtual display?

Headless mode is lighter, but some sites can tell it apart from a normal browser. A window on a virtual display looks like a desktop browser and costs more memory. Start with windows and switch to headless only where you have checked it works. If a person works at the machine, you may not need a container at all: compare [the desktop packages for macOS and Linux](/blog/isolated-browser-profiles-macos-linux/).

## How do I check it works?

1. `docker compose up -d` and read the logs.
2. Create and start one profile from the command line.
3. Connect a script and open a page that shows the IP and browser values, such as our [browser check](/check/).

```sh
export MIRAGE_LOCAL_API_URL=http://127.0.0.1:35000
mirage profiles create "Worker 1"
mirage profiles start "Worker 1"
```

Full setup: [headless and Docker](/features/headless-docker/) and [command line](/features/command-line/).

## Where do these facts come from?

- [Manage secrets securely in Docker Compose, Docker docs](https://docs.docker.com/compose/how-tos/use-secrets/)
- [Services top-level element: shm_size, Docker docs](https://docs.docker.com/reference/compose-file/services/)
