---
title: Check a profile on your own page
description: How to repeat Mirage's self-check on a page you host, what its levels mean, and what such a check cannot tell.
---

Self-check shows what a site sees of a profile. You can repeat the same measurement on a page of your own, without Mirage's code, and compare. This guide explains how, how to read the result, and where such checks stop.

A check like this measures *what is observable*. It does not prove a profile is invisible. A site can use signals no page check sees: your behavior, account history, the reputation of the IP, challenges such as Turnstile or reCAPTCHA. No checker, ours or anyone's, can promise that a site will not link or block a profile.

## Read the self-check

**Self-check** in a profile's menu gives a score from 0 to 100 and a list of findings in groups: **Network**, **Consistency**, **Phone** (phone profiles only), **Fingerprint**, **Depends on the Mirage core**, **Protection of this computer**.

- A problem is a contradiction a site can see, for example WebRTC showing this computer's IP. Each one takes 35 points.
- A warning is a risk, not a contradiction, for example no proxy or a profile OS that differs from this computer's. Each one takes 12 points.
- **Good consistency** is 80 or more, **Fair consistency** is 50–79, **Poor consistency** is below 50.
- Some lines take no points because they are not about the profile. They are a check page that did not open (a failed measurement), a proxy on this computer, the Mirage core's version, and how this computer is protected.

Example: a profile without a proxy, with an OS other than this computer's and a manual screen size scores 100 − 3 × 12 = 64, **Fair consistency**. If the check page also saw this computer's IP in WebRTC, the score would be 64 − 35 = 29, **Poor consistency**.

## Repeat it on your own page

1. Save the page below as `check.html` on a site you control, for example `https://example.com/check.html`. It runs in the page only and sends nothing anywhere.
2. Launch the profile and open that address in it.
3. Open **Self-check** for the same profile and press **Check**.
4. Compare the two. The values in **What a site sees** and on your page should match. The table below says what "match" means.

```html
<!doctype html>
<meta charset="utf-8" />
<title>Profile check</title>
<pre id="out">measuring…</pre>
<script>
  (async () => {
    const gl = document.createElement("canvas").getContext("webgl");
    const dbg = gl && gl.getExtension("WEBGL_debug_renderer_info");
    const worker = await new Promise((done) => {
      const src = "postMessage([navigator.userAgent, navigator.language, Intl.DateTimeFormat().resolvedOptions().timeZone])";
      const w = new Worker(URL.createObjectURL(new Blob([src], { type: "text/javascript" })));
      w.onmessage = (e) => done(e.data);
      setTimeout(() => done(null), 3000);
    });
    const webrtc = await new Promise((done) => {
      const found = [];
      const pc = new RTCPeerConnection({ iceServers: [] });
      pc.createDataChannel("x");
      pc.onicecandidate = (e) => (e.candidate && e.candidate.candidate ? found.push(e.candidate.candidate) : done(found));
      pc.createOffer().then((o) => pc.setLocalDescription(o));
      setTimeout(() => done(found), 3000);
    });
    const canvas = () => {
      const c = document.createElement("canvas");
      const x = c.getContext("2d");
      x.font = "16px serif";
      x.fillText("Mirage check 😀", 2, 20);
      return c.toDataURL();
    };
    document.getElementById("out").textContent = JSON.stringify(
      {
        userAgent: navigator.userAgent,
        platform: navigator.platform,
        language: navigator.language,
        languages: navigator.languages,
        timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone,
        timeZoneOffset: new Date().getTimezoneOffset(),
        screen: [screen.width, screen.height, devicePixelRatio],
        window: [outerWidth, outerHeight],
        threads: navigator.hardwareConcurrency,
        webgl: dbg ? gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL) : null,
        worker,
        webrtc,
        canvasSameTwice: canvas() === canvas(),
        geolocation: (await navigator.permissions.query({ name: "geolocation" })).state,
      },
      null,
      2,
    );
  })();
</script>
```

| On your page | Matches when | Notes |
|---|---|---|
| `userAgent`, `platform` | equal to **Platform and screen** in the self-check, and the same in `worker` | A worker that shows another browser or OS is a contradiction. |
| `language`, `languages` | the profile's language comes first | `navigator.languages` also goes to the server in `Accept-Language`. |
| `timeZone`, `timeZoneOffset` | the profile's time zone; the offset is that zone's offset now | Daylight saving changes the offset, not the zone. |
| `screen`, `window` | the profile's screen; the window fits inside it | The window is smaller than the screen by the taskbar and window frame. |
| `threads` | the device's thread count in the profile | With **Pin to the device's cores** on (Linux and Windows), a page that times workers also finds this many. Expect up to one extra thread per eight from noise. |
| `webgl` | the profile's graphics card | Ends with "or similar" in Firefox profiles, as real Firefox does. |
| `webrtc` | no address of this computer: only `.local` names, or the proxy's address | A local or public address of this computer is a leak. |
| `canvasSameTwice` | `true` | The canvas may change between launches, never within one page. |
| `geolocation` | `prompt` in a new profile | A new profile has not yet answered the site's question. |

To repeat the control example, use a new profile with no proxy, an OS other than this computer's and a manual screen size. The self-check gives 64, Fair. Your page shows the profile's user agent, platform and screen, and `webrtc` holds `.local` names only.

## Where the check stops

- It measures one page in one browser. It says nothing about how a site weighs what it sees.
- Values that are the same across many real devices (a common graphics card, a popular screen) are normal. A shared value is not a leak by itself.
- Public checkers (CreepJS, BrowserScan, Pixelscan and others) change their tests and scores without notice. Mirage uses their results as signals to compare builds over time, not as a pass mark.
- Results from one computer apply to that computer. Graphics, sound devices and fonts differ between machines, so a profile checked on a Mac can show other values on a Windows PC.

See also [Profiles](/docs/guides/profiles/) for the self-check in the app.
