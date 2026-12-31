---
title: Proxies
description: Add proxies in bulk, check them, assign them to profiles and change the IP of mobile proxies.
---

Add proxies once on the **Proxies** page and assign them to any number of profiles. Mirage checks each proxy's speed and exit location, and fills in the profile's time zone, language and coordinates from it.

Mirage never hands the proxy to the browser directly. Each profile talks to a local relay inside the app, which connects to your proxy. The browser never sees the proxy's login and password. WebRTC is either sent through the proxy or turned off, so your real IP does not leak.

## Add proxies

**Paste a list** accepts one proxy per line in any of these forms:

- `host:port`
- `host:port:user:pass`
- `user:pass@host:port`
- `socks5://user:pass@host:port`, `http://…`, `https://…`
- `ssh://user:pass@host:port` for an SSH server (see below)

A change-IP link for a mobile proxy goes in square brackets at the end of the line: `host:port:user:pass[https://example.com/change?key=…]`.

Mirage shows how many lines it recognized, which are duplicates and which have errors, with the line number and the reason. **Type when not given** sets the protocol for lines without a scheme. **Skip duplicates** leaves out proxies you already have. **Check after adding** checks the new ones at once.

**Add one proxy** opens a form for a single proxy with a name, tags and a change-IP link.

## VPN: WireGuard and VLESS

**Add VPN (WireGuard, VLESS…)** in the **Add** menu takes a WireGuard `.conf` file, a `vless://`, `vmess://`, `trojan://` or `ss://` link, or Xray JSON with one outbound. Paste it or use **Open file…**. Before anything is saved, Mirage shows the format and the server, marks WireGuard and VLESS as **Recommended** and the other protocols as **Experimental**, and names the lines of the file it does not run, such as `PostUp`.

Each profile behind a VPN gets a tunnel of its own, without administrator rights and without changing this computer's network. If the tunnel closes, the profile's connections are blocked until you start it again; they never go direct. OpenVPN files and files that send only part of the traffic through the VPN are refused with the reason. The VPN's keys are kept like proxy passwords.

## Choose a provider

Mirage works with any proxy you have. Where the proxy comes from is up to you, and it matters:

- Residential and mobile IPs are often other people's home devices and phones. Good providers get the owners' consent, pay them and do not let traffic into their home network. Others use free apps that quietly turn phones into proxies, or infected TV boxes and routers.
- Sites see the proxy's traffic as yours. If an IP is part of a botnet, your accounts share its reputation.
- Ask the provider where its IPs come from and how owners agree, whether it checks its customers, how it handles abuse reports, and where it is registered. Avoid providers that cannot answer.
- Datacenter and ISP proxies come from hosting companies and carriers, not from people's devices.

## SSH servers

Any SSH server you can log in to works as a proxy. Add it with **Add one proxy**, type SSH. **Sign in with** is either **Password** or **Private key**: paste an OpenSSH or PEM key or choose the file, with its passphrase if it has one. The key is stored encrypted, like proxy passwords.

Mirage checks the server's identity before it sends any login. After you add the server, **Show the server key** shows its SHA256 fingerprint. Compare it with the one your provider gave you and press **Trust this key**. If you already have the fingerprint, put it in **Server key fingerprint** when adding the server. Until a key is trusted, profiles behind the server do not start.

If the server later shows a different key, profiles behind it stop connecting and the proxy form shows the new key. Press **Trust the new key** only if your provider really replaced the server. Pages travel through the SSH connection as TCP tunnels; names are resolved on the server, and UDP is not sent.

## Check proxies

**Check** and **Check all** measure latency and find the exit IP, its country and city, and its type: residential, mobile or data center. The state column shows **Working**, **Slow**, **Not working** or **IP changed**.

The location comes from a local GeoIP database. **Download GeoIP database** installs it once (IP geolocation by DB-IP, CC BY 4.0). The check itself goes only to public IP services through the proxy.

## Assign to profiles

Select profiles on the **Profiles** page and choose **Assign proxy…**. Pick one proxy for all of them, or several and **Spread one per profile** to give them out in turn. **Without proxy** removes the proxy. A profile without a proxy uses this computer's connection, time zone and language.

Accounts behind one IP can be linked. Self-check warns when a proxy is shared by several profiles.

## Mobile proxies: change the IP

If a proxy has a change-IP link, **Change IP** in its menu on the **Proxies** page opens the link. Mirage then shows the new exit IP.

A proxy that does not answer when a profile starts gets one more chance before the browser opens. With a change-IP link, Mirage opens the link and checks the new exit, as a mobile proxy is often only stuck on a bad IP. Without one, or when another profile is working behind the same proxy, Mirage leaves the IP alone and checks the proxy again after a short pause.

## Where a profile went out

The **Last exit IP** column on the **Profiles** page shows the address and country of the last launch behind a proxy. Turn it on under **Columns**. A warning sign next to it means the proxy now exits from another address: sites that remember the account's IP will see a change at the next launch. The Local API returns the same value as `lastExit`.

## Delete and replace

Deleting a proxy that profiles use asks what to do with them. They can stay without a proxy, or **Replace in profiles with** another proxy in one step.

## Copy as a list

**Copy as list** and **Copy all as list** put proxies on the clipboard in the same text format, for a backup or another tool. **Copy login and password** copies the credentials of one proxy.
