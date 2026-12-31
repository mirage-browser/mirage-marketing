---
title: Open source licenses
description: Third-party components in Mirage Browser and where to find their license texts.
---

Mirage Browser is built with open source software. Every component keeps its own license.

- **JavaScript packages** bundled into the app, such as React, Zod and i18next, are listed with their full license texts in `THIRD_PARTY_NOTICES.txt` inside the app. The list is generated during the build, and the build fails if a package's license is not on our allow list.
- **Electron and Chromium** license texts are installed next to the app as `LICENSE.electron.txt` and `LICENSES.chromium.html`.
- **The browser core** is based on [Camoucat](https://github.com/daijro/camoucat) (formerly Camoufox) and [Mozilla Firefox](https://hg.mozilla.org/mozilla-unified), under the Mozilla Public License 2.0. Open `about:license` in a Firefox profile window to read the full texts. For every core version a source archive with our changes is published next to the core download; its link is under **Settings › About**.
- **OpenH264 Video Codec provided by Cisco Systems, Inc.** The app downloads it from Cisco after it installs the Firefox core; Firefox profiles use it for H.264 video calls. Cisco's full licence is in `THIRD_PARTY_NOTICES.txt`. To turn it off for a profile, open `about:addons` in its window, then `Plugins`, and restart the profile.
- **Widevine by Google.** It is not part of Mirage Browser: a Firefox profile downloads it from Google when a site asks for protected video, under Google's own terms. See [Protected video](/docs/guides/profiles/#protected-video-drm).
- **The Chrome core**, once it is offered, is based on [Camouwolf](https://github.com/CamouBrowser/camouwolf) and [Chromium](https://www.chromium.org/), under the BSD 3-Clause license and the licenses of Chromium's components. Open `chrome://credits` in a Chrome profile window to read them.

We do not use components under licenses that would require us to publish the source code of the whole app, such as GPL or AGPL.
