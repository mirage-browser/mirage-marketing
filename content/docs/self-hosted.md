---
title: Self-hosted server
description: Run the Mirage server on your own machine with Docker Compose, back it up to your own storage and update it with rollback.
---

The Mirage server keeps accounts, teams, the audit log and the end-to-end encrypted copies of cloud profiles. With a Mirage licence you can run it on your own machine, so this data never leaves your infrastructure. It is the same server Mirage runs, delivered as a Docker Compose setup for one machine.

:::note
This is phase 1. Headless runners and builds that are given the server's address and keys work with your server today. The official desktop app connects to a self-hosted server once your licence is installed on it, in a later release. Single sign-on (SAML, OIDC) and setups with several machines are not available yet.
:::

## What you need

- A Linux machine with Docker Engine 24 or later and the Compose plugin: 2 vCPU, 4 GB of memory and enough disk for your profiles (each cloud profile takes from a few MB to a few hundred MB).
- Two DNS names pointing at the machine, for example `mirage.example.com` for the API and `s3.mirage.example.com` for profile uploads. Apps and runners must reach both over HTTPS. With your own S3 storage (see [Object store](#object-store)), only the first one.
- Ports 80 and 443 open, if the server gets its certificate from Let's Encrypt. You can use your own certificate instead.
- An SMTP account for sign-in codes and invitations.
- S3-compatible storage on another machine or with a provider, for backups.
- The onboarding package from Mirage: the image versions with their digests and Mirage's remote config key.

## Install

1. Copy the `deploy/self-hosted` folder of the Mirage repository to the machine, for example to `/opt/mirage`.
2. Copy `.env.example` to `.env` and fill in its first block: the two domains, the certificate mode, the image versions with digests, SMTP and `REMOTE_CONFIG_KEYS`.
3. Run:

   ```sh
   ./mirage-selfhost.sh init
   ```

   It generates the server's secrets into `.env` and `secrets/` (readable only by you), prepares the object store and the database, and starts everything. It prints the line runners need, for example `MIRAGE_ENTITLEMENT_KEYS=ent-202612:…`. Running `init` again changes nothing it has made.

4. Check the result:

   ```sh
   ./mirage-selfhost.sh check
   ```

   `ok` lines are fine, `warn` lines need attention (usually backups), and `FAIL` lines must be fixed. The command exits with 1 on a failure and 2 on a warning, so monitoring can run it.

:::caution
Keep a copy of `.env` and `secrets/` in your password manager or vault, apart from the backups. Without these keys a backup cannot be read, and anyone with both the keys and a backup has the whole server.
:::

### Certificates

`TLS_MODE` in `.env` chooses where the certificate comes from:

- `acme`: Let's Encrypt, renewed automatically. Needs `ACME_EMAIL` and ports 80 and 443 reachable from the internet.
- `files`: your own certificate, `cert.pem` (with the chain) and `key.pem` in `secrets/tls`, or in the folder `TLS_DIR` names. It must cover both domains. Caddy runs without privileges, so the files must be readable by everyone: `init` makes them so in `secrets/tls`, which is closed to other users of the machine; in your own `TLS_DIR`, close the folder and open the files yourself.
- `internal`: a certificate authority of the server itself, for tests and closed networks. Apps and runners must trust its root certificate.

### Object store

By default profile data is stored in [Garage](https://garagehq.deuxfleurs.fr/), an S3-compatible store that runs as one more container behind `S3_DOMAIN`. Either way, the store only ever sees data the apps have already encrypted.

To use storage you already run (AWS S3, Ceph, SeaweedFS, MinIO and others) instead, set in `.env` before `init`:

```sh
S3_MODE=external
S3_ENDPOINT=https://s3.example.com     # apps and runners reach this address directly
S3_REGION=eu-central-1
S3_BUCKET_SNAPSHOTS=mirage-snapshots   # create the bucket first
S3_ACCESS_KEY_ID=…                     # a key that can list, read, write and delete in this bucket only
S3_SECRET_ACCESS_KEY=…
S3_CA_FILE=                            # the root certificate (PEM) if the store uses your own certificate authority
```

Then no Garage container runs and `S3_DOMAIN` is not needed. `init` and `check` make sure the bucket answers with these keys, and backups copy the profile data from your store the same way as from Garage. The store must use path-style addresses (`https://s3.example.com/bucket/…`), which all of these support.

### Remote config

Mirage signs a small configuration document that withdraws core and app versions with known problems. Your server keeps a copy and hands it to its apps and runners; it checks Mirage's signature with `REMOTE_CONFIG_KEYS` and never changes the document. `init` fetches it once. Keep it fresh with a line in the root crontab:

```sh
17 * * * * /opt/mirage/mirage-selfhost.sh remote-config > /dev/null
```

In a closed network, ask Mirage for the file and load it:

```sh
./mirage-selfhost.sh remote-config --file config.json
```

A document that is the same or older than the one the server has is skipped without error.

## Connect runners

Start the [headless runner](/docs/automation/headless/) with your server's address and keys:

```sh
MIRAGE_API_URL=https://mirage.example.com
MIRAGE_ENTITLEMENT_KEYS=ent-202612:…   # the line init printed
MIRAGE_REMOTE_CONFIG_KEYS=…            # Mirage's key, the same as REMOTE_CONFIG_KEYS
```

## Accounts

With `SIGNUP_MODE=invite` (the default), only invited addresses can create an account. Invite the first people yourself:

```sh
./mirage-selfhost.sh invite you@example.com colleague@example.com
```

After that, team owners invite colleagues from the app as usual. Set `SIGNUP_MODE=open` to let anyone who can reach the server create an account. Runners sign in with `mirage-headless login --code`: the owner confirms the code on this server's page.

## Licence

Without a licence every account on your server is on Free. With one, every account gets the licence's plan: the seats, cloud profiles and API browsers you bought, no storage caps, and no payment screens.

1. Send Mirage your server's address (`https://` and `API_DOMAIN`) and the `MIRAGE_ENTITLEMENT_KEYS` line that init printed. The licence names both.
2. Save the licence you receive next to `.env`, for example as `licence.token`, and add `LICENCE_FILE=./licence.token` to `.env`.
3. Run `./mirage-selfhost.sh init` again (it keeps your secrets and data and restarts the server with the licence), then `./mirage-selfhost.sh check`: it reports `licence accepted`.

The server refuses to start with a licence for another address or another key, and says why in `docker compose logs api`. A licence keeps working for 30 days after it expires; after that accounts drop to Free and keep their data. One seat is one account on the server: when all are taken, new accounts are refused. A server image without the Mirage licence key refuses `LICENCE_FILE`: update to a release that has it.

## Backups

The database is backed up with WAL-G: every change is archived continuously, and a full base backup is made daily. Profile data is copied with rclone, and objects deleted on the server are kept in the copy for `BACKUP_KEEP_DAYS` (30 by default). Both go to your backup storage, encrypted before they leave the machine.

1. Create a bucket on the backup storage and a key that can read and write it.
2. Write `secrets/walg.env`:

   ```sh
   WALG_S3_PREFIX=s3://mirage-backups/db
   AWS_ENDPOINT=https://s3.backup-provider.example
   AWS_ACCESS_KEY_ID=…
   AWS_SECRET_ACCESS_KEY=…
   AWS_REGION=…
   AWS_S3_FORCE_PATH_STYLE=true
   WALG_LIBSODIUM_KEY=…          # openssl rand -hex 32; keep a copy apart from the backups
   WALG_LIBSODIUM_KEY_TRANSFORM=hex
   WALG_COMPRESSION_METHOD=zstd
   PGHOST=/var/run/postgresql
   PGUSER=mirage
   ```

3. Write `secrets/rclone.conf` with a remote named `backup` for the same storage, and set `BACKUP_CHUNKS_DEST` in `.env` (for example `backup:mirage-backups/chunks`):

   ```ini
   [backup]
   type = s3
   provider = Other
   endpoint = https://s3.backup-provider.example
   access_key_id = …
   secret_access_key = …
   ```

4. Restart the database so it starts archiving, and make the first backup:

   ```sh
   chmod 600 secrets/walg.env secrets/rclone.conf
   docker compose up -d --force-recreate postgres
   ./mirage-selfhost.sh backup
   ```

5. Add a daily run to the crontab of the user who runs Docker:

   ```
   23 3 * * * /opt/mirage/mirage-selfhost.sh backup >> /var/log/mirage-backup.log 2>&1
   ```

`./mirage-selfhost.sh status` shows the latest backups.

### Restore

On a new machine, copy the folder with your saved `.env` and `secrets/` back and run `restore` instead of `init`: it sets up the object store with the saved keys and creates the database from the backup. (`init` refuses to start an empty database while backup storage is set: the new database would write its own history over the old one in the backup storage.)

```sh
./mirage-selfhost.sh restore --chunks          # the latest state, and the profile data from its copy
```

To undo a mistake, restore the moment just before it. Pick a base backup that finished earlier with `docker compose run --rm --no-deps --entrypoint walg.sh postgres backup-list --detail`, then:

```sh
./mirage-selfhost.sh restore --backup base_000000010000000000000042 --time '2026-12-03 10:15:00+00'
```

The command asks you to type `RESTORE` (or takes `--yes`), stops the server, keeps the current database in a spare Docker volume, fetches the backup, replays the archived changes, updates the database and starts everything again. With `--time` and `--chunks`, profile data deleted after that moment comes back too. Apps and runners notice the restore at their next sync and upload what the server lost. Remove the spare volume, which the command names, once you have checked the result.

Practise a restore on a spare machine at least every quarter: a backup that was never restored is a hope, not a backup.

## Update

Each release names the new image with its digest. First copy the files of the release's `deploy/self-hosted` folder over yours. Keep your `Caddyfile` if you changed it; `.env` and `secrets/` are not in the folder and stay as they are. Then update with:

```sh
./mirage-selfhost.sh update ghcr.io/mirage-browser/mirage-server:v1.1.0@sha256:…
```

The command makes a backup, downloads the image, updates the database, restarts the server and waits until it is healthy. If the new version does not come up, it goes back to the previous image on its own and says at which step it failed. `.update-history` lists every attempt. Database changes in a release never break the version before it, so going back is safe. You can skip versions: changes are applied in order.

To go back by hand, run `update` with the previous image.

Before the backup, `update` also repairs a known mistake in a `Caddyfile` from before 20 December 2026. The line `header_up -X-Forwarded-For` made the server see Caddy's address for every client, so limits per address counted all clients together and team address lists did not work. The command removes that line, keeps your previous file as `Caddyfile.before-<time>` and restarts Caddy. If Caddy does not start with the changed file, the command puts your file back and stops before anything else changes. `check` reports such a line as a failure. It also warns when the `Caddyfile` has no `log` block with `ip_mask` at the top. Copy that block from the release's `Caddyfile`, so that Caddy's error lines keep only the client's network and not the full address.

## Security

- Only ports 80 and 443 are open. The database and the object store are reachable only inside the Compose network.
- The server runs with a read-only file system, without Linux capabilities and without privilege escalation.
- Administration pages are closed to the outside; `OPS_ALLOW_IPS` opens them to the addresses you list (in quotes, space-separated). `invite` works without it.
- The server connects to the database as a restricted role and does not get the owner's password.
- Profile contents, cookies and passwords are encrypted by the apps before upload: the server and the object store never see them.
