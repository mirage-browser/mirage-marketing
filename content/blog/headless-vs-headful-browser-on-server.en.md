---
slug: "headless-vs-headful-browser-on-server"
title: "Headless vs headful on a virtual display: what differs on a server?"
seoTitle: "Headless vs headful on Xvfb: what differs on a server?"
description: "Headless vs windowed browser on Xvfb in Linux and Docker: viewport signals, WebGL rendering, RAM cost, debugging and Mirage's virtual display runner."
answer: "True --headless skips the window and compositor, saving RAM and CPU, while headful mode on Xvfb renders a real browser window in virtual memory. Headless runs can expose HeadlessChrome markers, missing window chrome or software WebGL fallbacks. In Docker, start with Xvfb and switch to --headless only where verified."
published: "2026-12-08"
updated: "2026-12-08"
tags: ["automation", "docker"]
author: "Mirage Browser"
---

## What actually changes between headless and headful on Linux?

A Linux server usually has no physical monitor or desktop session. When you automate a browser there, you choose between two rendering paths:

- **True `--headless`**: the browser starts without creating an X11 or Wayland window, skipping the window manager and display server completely.
- **Headful on a virtual display (Xvfb)**: the browser creates a normal desktop window inside a virtual framebuffer in RAM, so the engine runs its full windowing and compositing pipeline without a physical screen.

From the outside, both run unattended in CI or a container. Inside the browser process, however, window geometry, input focus and graphics initialization behave differently.

## How do window dimensions and chrome signals differ?

Scripts running on a page often compare the inner viewport against the outer browser window. In a real desktop session, toolbars, borders and tab strips add height and width between `innerWidth`/`innerHeight` and `outerWidth`/`outerHeight`.

| Signal | True `--headless` | Headful on Xvfb |
|---|---|---|
| `outerWidth` / `outerHeight` | Often equal to `innerWidth` / `innerHeight` (zero chrome) | Includes virtual window frame and title bar |
| Default User-Agent (unpatched Chromium) | Historically included `HeadlessChrome` unless overridden | Standard desktop User-Agent |
| `screenX` / `screenY` | Frequently fixed at `0, 0` | Reflects window placement on the virtual screen |
| `document.hasFocus()` and visibility | May differ when no window manager manages focus | Behaves like a focused desktop window |

Newer headless modes in Chromium (`--headless=new`) reduced several of those gaps by running more of the standard browser code path, while Firefox `--headless` still skips parts of the desktop widget layer. Running a full window on Xvfb avoids relying on headless-specific widget stubs altogether.

## What happens to WebGL and graphics rendering in containers?

Most Linux servers and Docker containers lack a dedicated GPU. Both `--headless` and Xvfb typically fall back to CPU-based software rendering—such as SwiftShader or Mesa llvmpipe—unless you pass a GPU device into the container.

The difference is how the browser allocates surfaces and shared memory:

- **Shared memory (`/dev/shm`)**: Docker defaults `/dev/shm` to 64 MB, which causes tab crashes on graphics-heavy pages or WebGL canvases in either mode. Set `shm_size: 2gb` in Compose.
- **Compositor path**: Headful mode on Xvfb exercises the normal window compositor and virtual screen color depth (usually 24-bit), whereas `--headless` may use a separate offscreen rasterizer path with subtle differences in font metrics or anti-aliasing.

## How much RAM and CPU does a virtual display cost?

Xvfb itself is lightweight—typically a few tens of megabytes of RAM for a standard virtual screen—plus whatever memory the browser's full window UI and compositor allocate. True `--headless` skips the window chrome and compositor surfaces, trimming roughly 5–15% of per-browser memory and slightly reducing idle CPU when running dozens of short-lived tabs.

If your workload scrapes static JSON endpoints or runs high-volume internal tests where browser UI signals do not matter, `--headless` gives denser packing per host. If you run long-lived stateful profiles on interactive web apps, the extra memory for Xvfb is small compared to the tab processes themselves.

## Which mode is easier to debug when a run fails?

A virtual display makes visual debugging straightforward because there is a real screen buffer to inspect:

- You can attach VNC or capture desktop screenshots of the Xvfb display to see OS dialogs, permission prompts or extension popups that page-level screenshots miss.
- Window focus, drag-and-drop and clipboard events behave closer to a developer's laptop, reducing "works locally, fails in CI" mismatches.

With `--headless`, page-level tracing and HAR logs still work, but diagnosing OS-level popups or window-sizing bugs requires reproducing them locally.

## Which mode does the Mirage headless runner use by default?

The `mirage-headless` Docker image—which ships with the public beta for `linux/amd64` with the Firefox-based core inside—starts profiles with a window on a virtual display inside the container by default. That way, a profile opened on a server matches a desktop window to the site.

You can still pass `--headless` when you want to skip the window and save memory on tasks you have already verified work headless. Connect Playwright, the SDK or the `mirage` CLI to port `35000` inside the same Compose stack with a persistent `/data` volume and `MIRAGE_DEVICE_KEY_FILE`. Full setup: [headless and Docker](/features/headless-docker/) and [how to run browser profiles in Docker](/blog/browser-profiles-in-docker/).

## Where do these facts come from?

- [Browsers, Playwright docs](https://playwright.dev/docs/browsers)
- [Docker, Playwright docs](https://playwright.dev/docs/docker)
- [Services top-level element: shm_size, Docker docs](https://docs.docker.com/reference/compose-file/services/)
- [Window.outerWidth, MDN Web Docs](https://developer.mozilla.org/en-US/docs/Web/API/Window/outerWidth)
