---
title: Open Source in Mirage Browser
version: 0.1.1
updated: 2026-12-22
status: draft
---

# Open Source in Mirage Browser

Mirage Browser is built on open-source software. This page says which components are open source, under which licences, and where to get their source code.

## The browser core

A Firefox profile runs in the Mirage Browser Firefox core: [Camoufox](https://github.com/daijro/camoufox), a fork of Mozilla Firefox, with our changes. Firefox, Camoufox and our changes to them are licensed under the [Mozilla Public License 2.0](https://www.mozilla.org/MPL/2.0/).

Firefox profiles use the OpenH264 Video Codec provided by Cisco Systems, Inc. for H.264 video calls. It is not part of the core or the app: the app downloads it from Cisco to your device. Its licence is in `THIRD_PARTY_NOTICES.txt`, and you can turn it off for a profile on its `about:addons` page, under Plugins.

A Chrome profile, once that browser is offered, runs in the Mirage Browser Chrome core: [Camouwolf](https://github.com/CamouBrowser/camouwolf), a fork of Chromium, with our changes. Chromium and Camouwolf are licensed under the BSD 3-Clause licence; Chromium's components keep their own licences, listed at `chrome://credits` in a Chrome profile window.

For every core version we publish a source archive next to the core download. It contains the upstream commit the core is built from, all our patches and JavaScript changes, the build scripts and the licence texts. The link to the archive of the core you have installed is in the app under **Settings → About**. The archives of released versions are listed below.

| Core version | Source archive |
|---|---|
| — | No core version has been released yet. |

The fonts that ship with the core are free fonts. Each one is listed with its licence in `fonts/FONT-LICENSES.txt` inside the core. Fonts whose licence does not allow redistribution are removed from the core.

## The app

The Mirage Browser app is proprietary software. It includes open-source components (Electron, Chromium, React, Playwright and others) under their own licences. The full list with every licence text is in the app under **Settings → About → Third-party licences**, and in the file `THIRD_PARTY_NOTICES.txt` installed with the app.

IP geolocation in the app uses the DB-IP Lite databases by [DB-IP](https://db-ip.com), licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

## SDK and CLI

The Mirage Browser SDKs for TypeScript (`@mirage-browser/sdk` on npm) and Python (`mirage-browser-sdk` on PyPI) and the command-line tool (`@mirage-browser/cli`) are licensed under the MIT License, so you can use them in your own scripts and products.

## Questions

Write to {{contact_email}} if a source archive is missing or you need the source of a component in another form.
