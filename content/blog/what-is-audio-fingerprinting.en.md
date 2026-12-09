---
slug: "what-is-audio-fingerprinting"
title: "What is AudioContext fingerprinting?"
description: "AudioContext fingerprinting uses the Web Audio API to render a silent waveform and hash its samples. How it works and why it pairs with other signals."
answer: "AudioContext fingerprinting recognizes a browser by how it computes audio samples in memory without playing any sound. A script creates an OfflineAudioContext, feeds a generated wave from an OscillatorNode through a DynamicsCompressorNode, and hashes the floating-point output, which varies slightly across engines, hardware and operating systems."
updated: "2026-12-06"
published: "2026-12-06"
tags: ["basics", "fingerprint"]
author: "Mirage Browser"
---

## How does AudioContext fingerprinting work?

1. A script creates an `OfflineAudioContext` with fixed channel count, frame length and sample rate.
2. It connects an `OscillatorNode`, such as a triangle wave, to a `DynamicsCompressorNode` that shapes the signal.
3. It runs `startRendering()`, which computes the audio buffer directly in memory rather than sending it to speakers.
4. It sums or hashes selected floating-point samples from the resulting `AudioBuffer` into an audio fingerprint.

Because `OfflineAudioContext` renders faster than real time, the whole test finishes in milliseconds.

## Why do audio calculations differ across devices?

Although the Web Audio API follows a standard signal graph, the underlying math is not bit-identical across every environment.

| Source of variation | Why the output shifts |
|---|---|
| Floating-point math and CPU | Different architectures and SIMD instructions round intermediate values slightly differently |
| Browser audio engine | Chromium, Gecko and WebKit implement compressor curves and resampling with their own code |
| Operating system audio stack | OS-level libraries and default sample rates, such as 44.1 kHz versus 48 kHz, alter calculations |
| Audio hardware and drivers | Exposed `AudioContext` properties like channel count and base latency reflect local hardware |

Two laptops with the same model, OS and browser release typically produce the exact same audio hash.

## Does audio fingerprinting play any sound or need permission?

No. `OfflineAudioContext` processes samples purely in memory and never touches the computer's speakers or headphones. Because it neither plays audible sound nor captures from a microphone, browsers do not show a permission prompt when a script runs it.

## Why is an audio fingerprint combined with other signals?

By itself, an audio hash has low uniqueness: millions of Windows machines running the same Chrome version share one hash. Its value comes from consistency and cross-checking.

Scripts combine the audio hash with canvas, WebGL, fonts, hardware concurrency and time zone to confirm that the browser engine and operating system agree. A Firefox user agent paired with a Chromium audio signature, or a Windows profile producing a macOS audio signature, immediately signals an inconsistency. See how these layers fit together in [browser fingerprints](/features/browser-fingerprints/).

## How do browsers and profiles defend against audio tracking?

Some privacy tools add tiny random noise to rendered audio samples on every read. That changes the hash, yet a script can spot random noise simply by running `OfflineAudioContext` twice in a row and comparing the two buffers: a real device produces identical numbers both times.

A consistent profile keeps the audio output deterministic for a given session or device configuration, matching the browser core and operating system declared by the rest of the profile.

## Where do these facts come from?

- [Web Audio API, MDN Web Docs](https://developer.mozilla.org/en-US/docs/Web/API/Web_Audio_API)
- [OfflineAudioContext, MDN Web Docs](https://developer.mozilla.org/en-US/docs/Web/API/OfflineAudioContext)
- [DynamicsCompressorNode, MDN Web Docs](https://developer.mozilla.org/en-US/docs/Web/API/DynamicsCompressorNode)
- [Web Audio API Specification, W3C](https://www.w3.org/TR/webaudio/)
