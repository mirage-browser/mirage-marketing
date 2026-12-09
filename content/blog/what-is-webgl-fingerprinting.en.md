---
slug: "what-is-webgl-fingerprinting"
title: "What is WebGL fingerprinting and how do sites read your GPU?"
seoTitle: "What is WebGL fingerprinting?"
description: "WebGL fingerprinting reads your graphics card model and renders a hidden 3D scene to identify a browser. How it works and why GPU must match OS and CPU."
answer: "WebGL fingerprinting identifies a browser through its graphics hardware and drivers. A script reads the GPU vendor and renderer strings from the WebGL API, then draws a hidden 3D scene and hashes the pixels. Because drivers and GPUs render differently, the output separates devices and flags hardware mismatches."
updated: "2026-12-06"
published: "2026-12-06"
tags: ["basics", "fingerprint"]
author: "Mirage Browser"
---

## How does WebGL fingerprinting work?

1. A script creates an off-screen canvas and requests a `webgl` or `webgl2` rendering context.
2. It queries the `WEBGL_debug_renderer_info` extension to read the graphics hardware strings.
3. It compiles small vertex and fragment shaders and draws a hidden 3D shape with lighting or gradients.
4. It reads the rendered frame back with `readPixels`, combines it with driver capabilities and hashes the result.

The entire check runs silently in milliseconds without asking the visitor for permission.

## What information can a script read through WebGL?

WebGL exposes both text labels from the graphics stack and measurable differences in 3D math.

| Signal | Where it comes from | What it tells the site |
|---|---|---|
| `UNMASKED_VENDOR_WEBGL` | `WEBGL_debug_renderer_info` extension | GPU or driver layer vendor, such as NVIDIA, Apple or Google ANGLE |
| `UNMASKED_RENDERER_WEBGL` | `WEBGL_debug_renderer_info` extension | Specific GPU model or Direct3D, Metal or OpenGL backend string |
| 3D shader pixel hash | `readPixels()` after drawing triangles | Tiny rounding differences in GPU hardware, drivers and antialiasing |
| Context parameters | `getParameter()` and `getSupportedExtensions()` | Maximum texture size, precision formats, shader limits and extensions |

Devices with the exact same graphics card, driver release, operating system and browser build produce the same values. On its own, WebGL places a visitor inside a hardware group; combined with other signals, it narrows that group down sharply.

## Why must your GPU match your operating system and CPU?

Anti-fraud checks cross-check the graphics string against the rest of the profile because real hardware only ships in valid combinations.

- An Apple M-series or Metal renderer cannot appear on a profile whose user agent claims Windows.
- A Direct3D 11 ANGLE string only belongs on Windows, never on macOS or Linux.
- A discrete desktop GPU paired with two processor threads or a mobile screen size looks fabricated.
- A software renderer such as SwiftShader or llvmpipe often points to a headless server or virtual machine.

When the graphics card contradicts the operating system, processor cores or screen, the profile stands out even if the WebGL hash itself looks realistic.

## How is WebGL different from canvas fingerprinting?

Canvas fingerprinting uses the 2D context to draw text and flat shapes, so it depends heavily on installed fonts and system text smoothing. WebGL uses the 3D pipeline, exposing GPU vendor strings, shader precision and hardware-level triangle rasterization. Both are normally collected together; see [What is canvas fingerprinting?](/blog/what-is-canvas-fingerprinting/) for how the 2D test works.

## What do browsers do about WebGL fingerprinting?

Privacy-focused browsers handle WebGL in two main ways. Some disable `WEBGL_debug_renderer_info` or return a generic software or masked renderer string, which hides the exact GPU model but places the browser into a smaller privacy group. Others keep standard GPU reporting while standardizing high-precision parameters.

In a browser profile, simply changing the GPU name string is not enough: the rendered 3D pixels, shader limits and system fonts still have to agree with the operating system and hardware the profile presents.

## How can I check my WebGL values?

Open our free check at [/check/](/check/) inside any browser or profile. It displays the WebGL vendor, renderer and rendered hash alongside your user agent, operating system and canvas hash, all locally in the browser without storing anything.

## Where do these facts come from?

- [WEBGL_debug_renderer_info, MDN Web Docs](https://developer.mozilla.org/en-US/docs/Web/API/WEBGL_debug_renderer_info)
- [WebGLRenderingContext: readPixels() method, MDN Web Docs](https://developer.mozilla.org/en-US/docs/Web/API/WebGLRenderingContext/readPixels)
- [WebGL 1.0 Specification, Khronos Group](https://registry.khronos.org/webgl/specs/latest/1.0/)
- [Mitigating Browser Fingerprinting in Web Specifications, W3C](https://www.w3.org/TR/fingerprinting-guidance/)
