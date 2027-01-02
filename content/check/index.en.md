---
slug: "index"
title: "How do I check my browser fingerprint?"
description: "A free browser check: see the fingerprint, IP address, time zone and WebRTC addresses that websites see. Everything is read in your browser and nothing is stored."
answer: "Open this page in the browser you want to check. It reads the same values any website can read: user agent, languages, time zone, screen, fonts, Canvas and WebGL, then shows your IP address and the addresses WebRTC reveals. The fingerprint is calculated in your browser. Nothing is saved, and the page sets no cookies."
updated: "2026-12-05"
---

## What does this check show?

It shows what a website can learn about your browser without asking you:

- the fingerprint: user agent, languages, time zone, screen, fonts, Canvas and WebGL hashes, processor cores and memory;
- the network: your public IP address, its country and its time zone;
- WebRTC: the local and public addresses the browser reveals for direct connections.

Each value comes with a short explanation and a link to a longer article. For the background, read [What is browser fingerprinting?](/blog/what-is-browser-fingerprinting/).

## How do I read the result?

Look for values that disagree with each other, not for a score. A site that inspects visitors compares the same pairs:

| Compare | With | A mismatch suggests |
|---|---|---|
| Browser time zone | Time zone of the IP address | A proxy or a VPN |
| Languages | Country of the IP address | A browser set up in another country |
| WebRTC public address | IP address | The real address is visible behind the proxy |
| WebGL graphics card | Operating system in the user agent | Values edited by hand |
| Fonts | Operating system in the user agent | Values edited by hand |

A consistent result does not mean a site will accept the browser. It means these checks give it no reason to look closer.

## What is a WebRTC leak?

WebRTC lets a browser set up direct audio and video connections. To do that it collects its own network addresses, and a page can read them. If the browser sends pages through a proxy but WebRTC goes around it, the page sees two public addresses: the proxy and the real one. That is a WebRTC leak.

The check lists the addresses WebRTC returned and marks whether the public one matches your IP address. If they differ, limit WebRTC to the proxy route or turn it off in the browser settings. [How to set up a proxy in a browser profile](/blog/proxy-in-browser-profile/) covers this for separate profiles.

## Is anything stored or sent?

The fingerprint values are read and shown in your browser and are not sent anywhere. To show your public IP address, country and time zone, the page makes one request to our server, because a browser cannot see its own public address. Our code does not save the address or write it to a log. To find the public address WebRTC reveals, your browser also asks a public STUN server run by Cloudflare, as it would on any site that tests for this leak. The page sets no cookies and does not keep the result. Close the tab and it is gone.

To show the DNS resolvers your browser uses, the page looks up three random names under our domain, and our name server notes which resolvers asked. It keeps the resolvers' addresses, not yours, for 10 minutes so the page can read them, then deletes them. If your resolvers belong to your internet provider while you use a proxy, read [what a DNS leak is](/blog/what-is-a-dns-leak-in-proxy/).

## Why does my fingerprint matter?

A fingerprint lets a site recognize a browser on a later visit even after cookies are cleared. That is useful against fraud and a problem for privacy. It also matters at work: when you keep separate browser profiles for different clients, shops or test regions, each profile should look like one ordinary, consistent device.

## How do I check a browser profile?

Open this page inside the profile, with its proxy switched on. The result should describe the device the profile is meant to be: the IP address of the proxy, a time zone and languages that fit that address, and no second public address in WebRTC. Check again after changing the proxy.

This page shows what the browser tells every site. To see what it exchanged with one particular site, save a [HAR file](/blog/what-is-a-har-file/) and open it in our [HAR viewer](/tools/har-viewer/).
