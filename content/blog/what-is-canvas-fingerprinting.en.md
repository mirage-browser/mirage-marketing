---
slug: "what-is-canvas-fingerprinting"
title: "What is canvas fingerprinting?"
seoTitle: "Canvas fingerprinting: how it works and how to check yours"
description: "Canvas fingerprinting recognizes a browser by how it draws a hidden picture. How it works, what sites use it for, how to check your own browser, and its limits."
answer: "Canvas fingerprinting recognizes a browser by how it draws a hidden picture. A script draws text and shapes on a canvas element, reads the pixels back and turns them into a hash. Graphics hardware, drivers, fonts and the operating system change the pixels, so the hash often differs between devices and usually repeats on the same one."
updated: "2027-01-02"
published: "2026-12-05"
tags: ["basics", "fingerprint"]
author: "Mirage Browser"
---

## How does canvas fingerprinting work?

The canvas element lets a page draw with JavaScript: charts, games, photo editors. The same element can be read back pixel by pixel, and that is all the method needs.

1. A script creates a canvas that is never shown on the page.
2. It draws a line of text, often with an emoji, and a few coloured shapes.
3. It reads the picture back as data, usually with `toDataURL()`, sometimes with `getImageData()`.
4. It turns the data into a short hash. The hash is the canvas fingerprint.

In code it is a few lines:

```js
function draw() {
  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d");
  ctx.font = "16px Arial";
  ctx.fillStyle = "#069";
  ctx.fillText("How do you draw this? 😃", 4, 20);
  return canvas.toDataURL();
}
```

Keaton Mowery and Hovav Shacham of the University of California, San Diego described the method in 2012. They noted that it takes a fraction of a second and that nothing on the screen gives it away. Most browsers ask for no permission.

## Why do two devices draw the same picture differently?

The page sends the same instructions, but each computer carries them out with its own parts. The differences are too small to see and large enough to measure.

| What differs | Why it changes the pixels |
|---|---|
| Graphics card and driver | Edge smoothing and colour blending are computed differently |
| Operating system | Each system has its own text rendering and its own emoji |
| Installed fonts | A missing font is replaced with another, and the text changes shape |
| Browser engine and version | Drawing code changes between engines and releases |

Fonts and the graphics card can also be measured on their own: see [font fingerprinting](/blog/what-is-font-fingerprinting/) and [WebGL fingerprinting](/blog/what-is-webgl-fingerprinting/).

## What do sites use canvas fingerprinting for?

Two things: to recognize a visitor without cookies, and to tell people from scripts.

The widest recent count comes from a study presented at the ACM Internet Measurement Conference in 2025. Its authors opened home pages in May 2025 and found canvases that could serve as a fingerprint on 12.7% of 16,276 popular sites and on 9.9% of 17,260 less popular ones. Login pages were not checked, so the real share may be higher.

- **Security.** The study names fraud detection, ad fraud and bot detection services among the users. They look for a browser that returns after clearing cookies, or for one that draws unlike the browser it claims to be.
- **Tracking and advertising.** On the popular sites, 45% of the test pictures came from scripts that are on at least one public list of ads and trackers.

You cannot tell the purpose from the picture itself. The same script can serve both.

## Is a canvas hash unique to me?

Usually not. It sorts browsers into groups, and the size of your group depends on how common your setup is.

- In the 2012 experiment, 294 participants produced 116 different results.
- In a 2016 study of 118,934 browser fingerprints from the AmIUnique site, there were 8,375 different canvas values, and 5,533 of them were seen only once.

So an ordinary laptop shares its hash with others, while a rare mix of system, driver and fonts may stand alone. Sites add the screen, languages, time zone and more, and [the whole set](/blog/what-is-browser-fingerprinting/) narrows the group much further.

## How do I check my own canvas fingerprint?

1. Open our free [browser check](/check/). It draws a test picture in your browser and shows its hash. Nothing is saved.
2. Reload the page. The same hash means that your browser draws the same way each time.
3. Close the browser, open it again and compare. A new hash after a restart means that the browser adds noise for each session.
4. Repeat in a private window. If the hash differs there, the protection works only in private windows.

To see whether your browser changes the picture on every read, paste the `draw()` function above into the developer console and run this:

```js
console.log(draw() === draw());
```

`true` means that two reads on one page agree. `false` means that noise is added each time. Hashes from two different test sites cannot be compared, because each site draws its own picture. What the other rows mean is in [how to read a browser fingerprint check](/blog/how-to-read-browser-fingerprint-check/).

## How do browsers protect you from it?

As their own pages described it on 2 January 2027:

| Browser | What it does |
|---|---|
| Firefox | Adds random data when a site reads a canvas back, in private windows and in the Strict mode of tracking protection. In normal windows it blocks scripts from a list of known fingerprinters |
| Safari | Adds a small amount of noise in Private Browsing. Since version 26 it also keeps known fingerprinting scripts from reading a 2D canvas reliably |
| Brave | Changes the result slightly, with a different value for every site and every session |
| Tor Browser | Blocks image extraction from a canvas and tries to make its users look alike |

Each approach has a price. Blocking can break a photo editor in the page, and the block itself is visible. Noise can slightly change a picture you meant to save.

## Can a site notice the noise?

Often, if the noise is new on every read. A script draws the same picture twice and compares the results. In the 2025 study, 45% of the sites with canvas fingerprinting drew a picture twice. When the two differ, a popular open-source library simply leaves canvas out of the fingerprint.

Noise that stays the same for a whole session passes this test. The study names Firefox as an example. The hash then works for one visit but does not connect it with the next.

## What are the limits of canvas fingerprinting?

- **It names a setup, not a person.** Two identical computers can give one hash.
- **It ages.** An update of the browser, the driver or the system can change the picture.
- **It sees only drawing.** Canvas says nothing about the address or the network. Sites that need this look at the [TLS handshake](/blog/what-is-tls-and-ja4-fingerprinting/) and the [HTTP/2 and HTTP/3 settings](/blog/http2-and-http3-fingerprinting/), which page scripts do not control.
- **It proves little alone.** That is why it is used together with other signals, and why contradictions between them matter more than any single hash.

## What does an antidetect browser do with canvas?

It should keep the picture in line with the rest of the profile: the graphics card that WebGL names, the fonts and the operating system. It also matters where the change is made, because [a script on the page leaves traces](/blog/engine-level-fingerprint-spoofing/) that a change inside the engine does not.

In Mirage, which is still in development, canvas on the Firefox-based core works like Firefox's own protection. A few pixels change, in the same way for a site during one session and differently after the next launch. You can turn this off under **Manual device values**, and then your computer draws the canvas as it is. The other values are on [browser fingerprints](/features/browser-fingerprints/). No setting makes a browser invisible.

## Where do these facts come from?

- [Pixel Perfect: Fingerprinting Canvas in HTML5, Mowery and Shacham, 2012](https://hovav.net/ucsd/dist/canvas.pdf)
- [Canvassing the Fingerprinters, ACM Internet Measurement Conference, 2025](https://cseweb.ucsd.edu/~savage/papers/IMC25Canvas.pdf)
- [Beauty and the Beast: unique browser fingerprints, IEEE Symposium on Security and Privacy, 2016](https://inria.hal.science/hal-01285470v2/document)
- [HTMLCanvasElement: toDataURL() method, MDN Web Docs](https://developer.mozilla.org/en-US/docs/Web/API/HTMLCanvasElement/toDataURL)
- [Firefox's protection against fingerprinting, Mozilla Support](https://support.mozilla.org/en-US/kb/firefox-protection-against-fingerprinting)
- [Private Browsing 2.0, WebKit](https://webkit.org/blog/15697/private-browsing-2-0/)
- [WebKit features in Safari 26.0, WebKit](https://webkit.org/blog/17333/webkit-features-in-safari-26-0/)
- [Fingerprinting defenses 2.0, Brave](https://brave.com/privacy-updates/4-fingerprinting-defenses-2.0/)
- [Fingerprinting protections, Tor Project](https://support.torproject.org/tor-browser/features/fingerprinting-protections/)
