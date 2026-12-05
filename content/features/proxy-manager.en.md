---
slug: "proxy-manager"
title: "How do I manage proxies for many browser profiles?"
description: "Mirage proxy manager: paste a list in any common format, check speed and exit location, assign one proxy per profile, change the IP of mobile proxies and keep proxy passwords out of the browser."
answer: "Paste your proxies into Mirage once, in any common format, and it checks each one: latency, exit IP, country, city and type. Assign them to profiles one per profile or by tag. The profile's time zone and language follow the proxy exit, the browser never sees the proxy password, and mobile proxies change their IP from a link."
updated: "2026-12-05"
order: 3
demo: "proxy-check"
---

## Which formats can I paste?

One proxy per line, in any of these forms:

```text
203.0.113.10:8080
203.0.113.10:8080:user:pass
user:pass@203.0.113.10:8080
socks5://user:pass@203.0.113.10:1080
203.0.113.20:8000:user:pass[https://provider.example/change?key=abc]
```

The link in square brackets is the change-IP link of a mobile proxy. Mirage reports how many lines it recognized, which are duplicates and which have errors, with the line number and the reason.

## What does a proxy check show?

| Field | Meaning |
|---|---|
| Latency | How long the proxy takes to answer |
| Exit IP, country, city | Where sites will think you are |
| Type | Residential, mobile or data center |
| State | Working, Slow, Dead or IP changed |

The location comes from a local GeoIP database, so the check only talks to public IP services through the proxy. Not sure which type you need? See [Residential, mobile or datacenter proxy](/blog/residential-vs-datacenter-proxies/).

## How do I assign proxies to profiles?

1. On the Profiles page, select the profiles.
2. Choose **Assign proxy…**.
3. Pick one proxy for all of them, or several and **Spread one per profile** to hand them out in turn.

Templates can use **Proxies by tag**: each new profile gets the least used proxy with that tag. Self-check warns when several profiles share one proxy, because accounts behind one IP can be linked.

## Why does the browser never see the proxy password?

Each profile talks to a local relay inside Mirage, and the relay connects to your proxy. The browser only knows the relay, so an extension or a page cannot read the proxy login. WebRTC goes through the proxy or is off, so your own address does not leak.

## What happens when a proxy dies?

A profile does not quietly start on your own connection. At launch Mirage gives a silent proxy one more chance. With a change-IP link it opens the link and checks the new exit, because a mobile proxy is often only stuck on a bad IP. If the proxy stays dead, the launch stops and says why. A [webhook](/features/webhooks/) or the [Telegram bot](/features/telegram-bot/) can tell you when a running profile loses its proxy.

## How do I know where a profile went out last time?

Turn on the **Last exit IP** column. A warning sign next to it means the proxy now exits from another address, and sites that remember the account's IP will see the change at the next launch.

## Can I manage proxies from a script?

```sh
mirage proxies import list.txt --type socks5 --tag de
mirage proxies list --status dead
mirage proxies delete PROXY_ID --replace-with OTHER_ID
```

The SDK has the same calls: `proxies.import`, `check`, `changeIp` and more. See the [proxies guide](/docs/guides/proxies/) and [How to set up a proxy in a browser profile](/blog/proxy-in-browser-profile/).
