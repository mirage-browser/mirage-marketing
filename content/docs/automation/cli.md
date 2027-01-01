---
title: Command line
description: The mirage command lists, starts and stops profiles, changes their launch settings, manages proxies and extensions, and installs the right Playwright.
---

`mirage` works with the [Local API](/docs/automation/) of the running app. It needs a key *for Scripts and SDK*.

:::note
The SDKs and the command line are not published on npm and PyPI yet, so these commands do not find the packages. *What's new* on the site will say when they are.
:::

```sh
npm install -g @mirage-browser/cli
mirage login            # paste the key, then Enter
mirage status
```

`mirage login` reads the key from the keyboard or from stdin (`mirage login < key.txt`), so it does not end up in your shell history. The key is saved in a file only your user can read. `mirage logout` forgets it.

## Profiles

```sh
mirage profiles list --search shop
mirage profiles start "Shop 1" --headless      # prints the Playwright wsEndpoint
mirage profiles stop "Shop 1"
mirage profiles create "Shop 2"
mirage profiles create "Check" --temporary    # deleted when its browser stops
mirage profiles create "Shop 4" --browser chrome
mirage profiles update "Shop 2" --status Ready --proxy <proxy-id>
```

```sh
mirage profiles create "Shop 3" --os windows --folder Shops --tag warm --tag us --proxy <proxy-id>
mirage profiles update "Shop 3" --folder none --clear-tags
mirage profiles list --folder Shops --tag warm
mirage profiles delete "Shop 3"          # to the trash; kept 30 days
mirage profiles list --trash
mirage profiles restore <profile-id>
mirage folders list
mirage tags list
```

A profile is named by its id or its exact name; folders and tags by id or name. `profiles delete` refuses a running profile: stop it first.

### Links, marks and storage

```sh
mirage profiles open-urls "Shop 1" https://example.com/ https://example.org/   # new tabs, the profile must run
mirage profiles mark "Shop 1" "checkout failed"      # a mark in the profile's Black Box recording
mirage profiles set-storage "Shop 1" cloud           # or local; --workspace <id> for a team
```

`open-urls` takes http(s) links and `about:blank`, up to 50, and they pass the [site rules](/docs/automation/scenarios/#site-rules) like any link a key opens. `mark` needs recording turned on for the profile. `set-storage cloud` needs Mirage signed in with cloud sync on.

### Launch settings

```sh
mirage profiles settings "Shop 1"                    # what the next start uses
mirage profiles update "Shop 1" --webrtc disabled --timezone Europe/Berlin --locale de-DE
mirage profiles update "Shop 1" --start-url https://example.com/ --images off --video off
mirage profiles update "Shop 1" --timezone auto --clear-start-urls --proxy-pool mobile
mirage profiles update "Shop 1" --settings '{"geolocation": {"latitude": 52.52, "longitude": 13.4}}'
```

`auto` takes the time zone or language from the proxy. `--proxy-pool <tag>` gives each launch a free proxy with that tag, `none` goes back to the profile's own proxy. `--images off` and `--video off` save paid proxy traffic. `--protect` protects the profile from deletion; only Mirage turns that off. `--settings` takes any launch settings as JSON (inline, a file or `-` for stdin) in the shape of the Local API's `settings`; the single flags apply on top.

## Cookies

```sh
mirage cookies import "Shop 3" cookies.json          # JSON (EditThisCookie, Dolphin), Netscape or Base64
mirage cookies import "Shop 3" - --replace < cookies.txt
mirage cookies export "Shop 3" --format netscape --domain example.com -o shop3.txt
```

Imported cookies reach a running browser at once, a stopped one at its next start. Cookies are logins: `-o` writes a file only your user can read, and both commands need a key with *Create and edit profiles*. `profiles start` prints a one-time address for `firefox.connect`; add `--no-automation` to only open the profile. A profile made with `--temporary` is deleted, with its data, when its browser stops.

## Proxies

```sh
mirage proxies import list.txt --type socks5 --tag de   # one proxy per line, "-" reads stdin
mirage proxies list --status dead
mirage proxies check "Mobile DE"
mirage proxies delete <proxy-id> --replace-with <other-id>
```

```sh
mirage proxies create - --name "Mobile DE" --tag mobile < proxy.txt   # socks5://user:pass@host:port
printf "%s" "$CHANGE_IP_URL" | mirage proxies create socks5://host:1080 --change-ip-url - --rotate-every 30
mirage proxies create ssh://deploy@ssh.example:22 --key-file ~/.ssh/id_ed25519 --host-key SHA256:…
mirage proxies create --tunnel office.conf --name "Office VPN"         # WireGuard, vless:// or Xray JSON
mirage proxies get "Mobile DE"
mirage proxies update "Mobile DE" - < new-proxy.txt                     # a URL replaces address and login
printf "%s" "$CHANGE_IP_URL" | mirage proxies update "Mobile DE" --change-ip-url - --rotate-on-launch on
mirage proxies change-ip "Mobile DE"                                    # call the link, then check
mirage proxies update "Mobile DE" --change-ip-url none                  # forget the link
```

A proxy is named by its id or its exact name. A proxy URL with a password on the command line is visible to other users of the computer in the process list: pass `-` and give it on stdin. The same goes for a change-IP link, which usually holds the provider's key: `--change-ip-url -` reads it from stdin (only one of the two can come from stdin in one command), and one written out works with a warning. The SSH key's passphrase comes from `MIRAGE_SSH_PASSPHRASE`. Mirage never prints a stored password, key or change-IP link: `get` shows only whether one is stored. `create`, `update` and `change-ip` need a key with *Change proxies* that is not limited to some profiles.

## Extensions

```sh
mirage extensions add ublock-origin                      # a Firefox Add-ons page, slug or id
mirage extensions add <chrome-web-store-page-or-id> --browser chrome
mirage extensions search "password manager"
mirage extensions install "uBlock Origin" "Shop 1" "Shop 2"
mirage extensions of-profile "Shop 1"
mirage extensions uninstall "uBlock Origin" "Shop 2"
mirage extensions auto-update "uBlock Origin" on
mirage extensions update "uBlock Origin"                 # the newest store version now
mirage extensions remove "uBlock Origin"                 # from the library and every profile
```

An extension is named by its library id, its exact name or its own id. A running profile gets an installed or removed extension at its next start. Changes need a key that may change profiles and is not limited to some profiles; a profile under an agent policy keeps its extensions. A new version that may reach more sites or data waits until you allow it in the app, and the CLI says so.

## Playwright

```sh
mirage playwright install            # playwright-core for Node.js, in the current folder
mirage playwright install --python   # playwright for Python, with pip
```

It installs the Playwright version the app needs. `--dry-run` prints the command instead.

## Agent skill

`mirage skills install` puts Mirage's agent skill where Claude Code, Cursor and Codex look for skills; `--client` picks one, `--project <dir>` writes into that project instead of your user folders, `status` and `remove` do what they say. See [AI agents (MCP)](/docs/automation/agents/).

## In scripts

- `--json` on any command prints the API answer as JSON; errors also go to stderr as JSON.
- Exit codes: `0` success, `1` error, `2` wrong arguments.
- The key comes from `--key`, then `MIRAGE_API_KEY`, then the saved one. Avoid `--key`: other users of the computer can see the command line, and it stays in shell history. The CLI warns when it is used. The address comes from `--url`, then `MIRAGE_LOCAL_API_URL`, then the app's address file.

```sh
for id in $(mirage profiles list --all --json | jq -r '.profiles[].id'); do
  mirage profiles stop "$id"
done
```

`mirage mcp` connects AI agents: see [AI agents (MCP)](/docs/automation/agents/). `mirage mcp --check` checks the app, the key and the tools an agent gets, without asking for consent; add `--json` for scripts.

## Cloud access

`mirage cloud …` works without the app: it connects the computer to the Mirage server as a script with its own keys and manages a workspace's cloud profiles. See [Cloud access for scripts](/docs/automation/cloud/).
