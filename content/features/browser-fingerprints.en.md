---
slug: "browser-fingerprints"
title: "How does Mirage keep a profile's fingerprint consistent?"
description: "Mirage gives each profile a device recorded from a real computer, warns about values that contradict each other and checks inside the browser that the profile looks the way it should."
answer: "Mirage gives every profile a whole device recorded from a real computer, so screen, graphics, fonts and hardware fit each other instead of being random. Time zone, language and coordinates follow the proxy. The editor warns about contradictions, and a self-check opens the profile and confirms what a site actually sees."
updated: "2026-12-05"
order: 2
demo: "fingerprint"
---

## Where does a profile's fingerprint come from?

From a real device. Mirage keeps recordings of real computers and gives each profile one of them, for the OS you choose. The screen, CPU threads, graphics card, fonts and media devices therefore belong together. You do not edit them one by one: **Generate new** picks another device.

Changing the device means a site sees a different computer. Accounts tied to the old one may ask you to sign in or confirm it is you.

## Why does consistency matter more than randomness?

Sites compare values with each other. A random but rare combination stands out more than an ordinary one, and a contradiction is a signal in itself. The editor warns about cases like these:

| Contradiction | Why a site notices |
|---|---|
| Time zone of another country than the proxy's | The clock does not fit the network |
| Coordinates far from the proxy exit | Location and IP disagree |
| Portrait screen on a desktop OS | Desktops rarely have one |
| OS that differs from this computer's | Fonts, emoji and graphics are still drawn by this computer |

**Fix: back to auto** resets a value that contradicts the rest.

## Can I set values by hand?

Yes, under **Advanced**: your own time zone, language and coordinates win over the proxy. **Manual device values** lets you set the screen, CPU threads, media devices, canvas, WebGL, Do Not Track and Global Privacy Control. Each value is marked safe, with care or risky, so you know what you are changing. **Next launch parameters** lists exactly what the browser core receives.

## How do I check what a site sees?

1. Open a profile's menu and choose **Self-check**. It shows IP and place, platform and screen, WebRTC, and every inconsistency with an explanation.
2. Choose **Check inside the browser**. Mirage starts the profile in the background and opens a local check page. It confirms that the browser really applies the profile's values, that WebRTC does not reveal this computer's address, and it shows whether canvas, audio and WebGL draw differently than at the last check.
3. Look at the **Consistency** column on the Profiles page: it sums up the last self-check of each profile.

The check page runs on your computer and sends nothing out. To compare with what any website sees, open our public [browser check](/check/) inside the profile.

## What about WebRTC?

WebRTC is either sent **Through the proxy**, so sites see the proxy's address, or turned **Off**. Your real address does not reach the page either way. Background is in [What is a WebRTC leak?](/blog/what-is-a-webrtc-leak/).

## Does the fingerprint stay the same between launches?

Mostly. The device, screen, fonts, graphics card, languages and the rest are stored with the profile and are the same at every launch. Canvas on the Firefox core is the exception: like Firefox's own fingerprinting protection, it changes a few pixels, the same for a site within one session and different after the next launch. Under **Manual device values** you can turn this off, and canvas is then drawn by your computer as it is. More in [What is canvas fingerprinting?](/blog/what-is-canvas-fingerprinting/).

## What can a fingerprint not hide?

Behaviour, payment details and account history. A consistent device keeps two profiles from looking like one computer. It does not change the rules of the sites you use.
