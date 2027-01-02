---
title: Runner farm runbook
description: "Several headless runners on your own servers: one runner per node, TLS and a firewall, capacity, backups, rolling updates, monitoring and API keys."
---

This page is for running more than one [headless runner](/docs/automation/headless/): a farm of Linux servers that start Mirage profiles for your scripts. The steps here are checked by a script in the Mirage repository (the farm runbook test): two nodes on clean containers behind Caddy with TLS, scoped keys and refusals, Playwright through TLS, a backup restored into a new volume and an update node by node.

:::note
The image of the headless runner is not published yet: see [Headless runner](/docs/automation/headless/).
:::

## How a farm is built

- **One runner per node.** A node is a server or a VM with Docker. It runs one runner container, with one data volume and one device key of its own.
- **TLS in front of every runner.** A reverse proxy on the node (Caddy below) takes HTTPS on port 443 and passes it to the runner on `127.0.0.1:35000`. The runner's port is never open to the network.
- **Scripts get keys per node.** A script that drives profiles on a node uses an API key made on that node, with only the permissions it needs.
- **Profiles that must move between nodes are cloud profiles.** A local profile lives in one node's volume. A cloud profile syncs, end-to-end encrypted, and runs on whichever node starts it; the cloud lease keeps it from running on two nodes at once.

## Size a node

Measured on the runner image with a browser window per profile (the default):

| | Processes and threads | Memory |
|---|---|---|
| The runner with no browsers | about 40 | about 0.3 GB |
| Each browser, light page | about 170 | about 0.35 GB |
| Each browser, real site | about 170 | 0.5–1 GB |

For N browsers at once set the container's `pids_limit` to 200 × N + 100 and `mem_limit` to N + 1 gigabytes, and give the node that much memory plus 1 GB for the system. `shm_size: 2gb` is enough for the browsers of one runner. Each profile also takes disk in the volume: its browser data grows as the sites it visits store data, so watch the volume (below) rather than plan a fixed size.

How many browsers you may run at once also depends on your plan: `mirage-headless status` shows the limit. A start above it is refused with `automation_limit_reached`.

## Set up a node

On every new node:

1. Install Docker and Caddy, and open only SSH and HTTPS:

   ```sh
   ufw default deny incoming
   ufw allow OpenSSH
   ufw allow 443/tcp
   ufw enable
   ```

   Docker publishes ports past `ufw`. That is why the runner's port below is published on `127.0.0.1` only.

2. Make a device key for this node, on this node. Never copy a key or a data volume from another node: two runners with the same identity look like one device to your account, so they fight over the same cloud leases and remote commands, and you cannot remove one without the other.

   ```sh
   mkdir -p /srv/mirage && cd /srv/mirage
   openssl rand -base64 32 > device.key
   chmod 600 device.key
   sudo chown 10001 device.key
   ```

   Keep a copy of `device.key` off the node, next to the node's name. The sealed data in its volume cannot be opened without it.

3. Save `compose.yml` from [the headless page](/docs/automation/headless/#start-it) in `/srv/mirage`, with the pinned image, the [container limits](/docs/automation/headless/#container-limits) sized above, and the address clients use:

   ```yaml
       environment:
         MIRAGE_DEVICE_KEY_FILE: /run/secrets/mirage_device_key
         MIRAGE_PUBLIC_URL: https://node1.example.com
   ```

4. Point the node's name (`node1.example.com`) at the node, and put it in `/etc/caddy/Caddyfile`:

   ```
   node1.example.com {
       reverse_proxy 127.0.0.1:35000
   }
   ```

   Caddy gets a certificate for the name by itself and passes WebSocket connections on, so Playwright endpoints in the API's answers work through the same address. Reload it with `systemctl reload caddy`.

5. Start the runner and sign it in to your account, if its profiles should sync:

   ```sh
   docker compose up -d --wait
   docker compose exec -it mirage mirage-headless login --code --name node1
   ```

   Open the address it shows in a browser where you are signed in, enter the code and check that the page names `node1` and this server's IP address before you connect it. Then approve the node on a device that is already signed in. Each node appears under **Devices** in your account settings as a headless runner with its name.

6. Make the keys your scripts will use on this node, then take away the first key the runner made:

   ```sh
   docker compose exec mirage mirage-headless keys create --name "scraper" --scope profiles:read --scope profiles:launch
   docker compose exec mirage mirage-headless keys list
   docker compose exec mirage mirage-headless keys revoke <id of the first key>
   ```

From a script's machine the node now answers on `https://node1.example.com` with that key. Caddy redirects plain HTTP to HTTPS, and the runner refuses a request without the key, with the key in the address, or with a key made on another node.

## Watch the nodes

- Docker checks the runner every 15 seconds (`HEALTHCHECK`); `docker compose ps` shows `healthy` or `unhealthy`, and a monitoring agent that reads Docker health (Uptime Kuma, Netdata, Prometheus with cAdvisor) can alert on it.
- `docker compose exec -T mirage mirage-headless status --json` gives the state for monitoring: alert when `localApi.port` is `null`, `vault` is not `ready` on a signed-in runner, `sync.error` is not `null`, or `launches.failed` and `launches.crashed` grow. `profiles.runningCloud` is the number of cloud leases the node holds. With a [self-hosted server](/docs/self-hosted/), `licence` holds the state and the dates of its licence. The status never contains profile names, pages, proxies or keys, so it is safe to ship to a monitoring service.
- `docker stats` shows memory and processes against the limits. A container that ran out of memory shows `OOMKilled` in `docker inspect`; raise its limit.
- `df` on the Docker disk: the data volume grows with the profiles' browser data.

## Back up a node

What to keep, per node: its `device.key` (once, when you make it) and its data volume (regularly). Cloud profiles are also in the cloud; local profiles, the runner's API keys and its settings are only in the volume.

```sh
cd /srv/mirage
docker compose stop                     # closes browsers and saves their sessions
docker compose run --rm --no-deps -T --entrypoint tar mirage -czf - -C /data . > mirage-data-$(date +%F).tar.gz
docker compose start
```

The archive holds sealed proxy passwords and API keys, so store it like the key, encrypted and off the node.

To restore, on the same node or a new one, with the node's own `device.key` in place:

```sh
docker compose down
docker volume ls                       # the node's volume, for example mirage_mirage-data
docker volume rm mirage_mirage-data    # only when replacing it on the same node
docker compose run --rm --no-deps -T --entrypoint tar mirage -xzf - -C /data < mirage-data-2026-12-10.tar.gz
docker compose up -d --wait
docker compose exec mirage mirage profiles list
```

The archive goes into an empty volume: `docker compose run` makes a new one when there is none. A restored node keeps its identity and its API keys, because they are in the volume and the key file.

## Update and roll back

Update one node at a time, so the farm keeps working:

1. Put the new version and its digest in the node's `compose.yml` (see [Versions, signature and updates](/docs/automation/headless/#versions-signature-and-updates) for checking the signature first).
2. `docker compose up -d --wait`. The runner closes its browsers, saving their sessions, and the new one starts on the same volume.
3. Check it: `mirage-headless status`, and start one profile from a script.
4. Go on to the next node.

To roll back a node, put the previous version and digest back and run `docker compose up -d --wait` again. Before a major version, back up the volume first: a new version may change the data in it, and the old one may not read it back.

## Change API keys

Change a script's key without stopping it: make a new key with the same permissions, give it to the script, check that it works, then revoke the old one. A revoked key stops working with the next request.

## Take a node away, or when one is compromised

To retire a node: stop its runner, remove the node under **Devices** in your account settings (or from another node: `mirage-headless devices revoke <id>`), and delete its volume and key.

If a node may be compromised (someone else got into the server, its key or its backup):

1. Stop the runner and disconnect the node from the network.
2. Remove the node under **Devices** in your account settings. It is signed out of the cloud at once, its keys stop working, and your other devices get new keys, so it cannot read anything new.
3. Change the passwords of the proxies its profiles used, and of the accounts on sites that were logged in on its profiles: their cookies and saved logins were in its volume.
4. Treat its data volume, its `device.key` and its backups as exposed. Do not restore them onto a new node: set the new node up from scratch, and let cloud profiles sync to it.
5. API keys are per node: keys made on the compromised node die with it, keys on other nodes keep working.
