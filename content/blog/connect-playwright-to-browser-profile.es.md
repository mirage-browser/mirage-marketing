---
slug: "connect-playwright-to-browser-profile"
title: "¿Cómo conecto Playwright a un perfil de navegador antidetect?"
description: "Tres formas de controlar un perfil de navegador con Playwright: lanzar tu propio navegador, conectar por CDP o conectar a un perfil que ha iniciado la app antidetect. Qué conserva y qué pierde cada una."
answer: "Deja que la app antidetect inicie el perfil y conecta Playwright al navegador en marcha, en lugar de lanzar uno nuevo. La app conserva la huella, el proxy y las cookies; Playwright solo controla las páginas. Usa connect para Firefox y Chromium, o connectOverCDP solo para Chromium. Un navegador lanzado por tu script no tiene los ajustes del perfil."
updated: "2026-12-05"
published: "2026-12-05"
tags: ["automation", "playwright", "how-to"]
author: "Mirage Browser"
---

## ¿Por qué no lanzar sin más un navegador desde Playwright?

`chromium.launch()` arranca un navegador limpio con los valores por defecto de Playwright. No tiene cookies guardadas, no tiene proxy salvo que le pases uno, y su huella es la misma para todos los scripts del equipo. Sirve para probar tu propio sitio. No es una identidad separada: diez scripts en un ordenador parecen un solo ordenador.

Un perfil de navegador guarda la identidad: valores del dispositivo, proxy, zona horaria, cookies y almacenamiento. Así que el orden se invierte. La app inicia el perfil con todo configurado, y el script se conecta a él.

## ¿Qué son connect y connectOverCDP?

Playwright tiene dos formas de conectarse a un navegador en marcha:

| Método | Motores | Protocolo |
|---|---|---|
| `browserType.connect(wsEndpoint)` | Chromium, Firefox, WebKit | Protocolo propio de Playwright |
| `chromium.connectOverCDP(endpoint)` | Solo Chromium | Chrome DevTools Protocol |

`connect` da todas las funciones de Playwright y funciona con un perfil basado en Firefox. `connectOverCDP` es menos fiel, pero permite que Puppeteer, Selenium y otras herramientas CDP compartan el mismo navegador.

## ¿Cómo se ve en la práctica?

1. La app inicia el perfil y devuelve una dirección.
2. El script se conecta y toma el contexto existente del perfil, no uno nuevo.
3. Cuando el script termina, se desconecta. El perfil sigue abierto hasta que lo detengas.

Con el SDK de Mirage los dos primeros pasos son una sola llamada:

```ts
import { Mirage } from "@mirage-browser/sdk";

const mirage = new Mirage();
const profile = await mirage.profiles.find("Client A");
const { browser, context } = await mirage.profiles.connect(profile!.id);
const page = context.pages()[0] ?? (await context.newPage());
await page.goto("https://example.com");
await browser.close(); // disconnects, the profile stays open
```

Usa `context`, no `browser.newContext()`. Un contexto nuevo es una sesión vacía, sin las cookies del perfil.

## ¿Qué versión de Playwright necesito?

La versión para la que se construyó el navegador. El protocolo de Playwright cambia entre versiones menores, así que un cliente de otra versión menor puede no conectarse o comportarse de forma extraña. Mirage muestra la versión que acepta el perfil, y `mirage playwright install` la instala.

## ¿Qué no debe cambiar un script?

Todo lo que define la identidad: el user agent, la emulación del viewport, la geolocalización, el cambio de zona horaria o un proxy fijado por el protocolo. Cambiarlo desde un script crea una diferencia entre lo que informa el navegador y lo que muestra la red. Mirage rechaza esos comandos en los perfiles de Chrome y deja que el resto del script continúe.

## ¿Cómo hago que la entrada parezca menos un script?

Playwright hace clic en el centro exacto de un elemento al instante y escribe a velocidad fija. Un ayudante como `humanize` de Mirage mueve el cursor por una curva, hace clic en un punto aleatorio cerca del centro y varía las pausas al escribir. Cambia el ritmo, no las reglas: los términos del sitio siguen aplicándose al uso automatizado.

Más sobre la configuración: [SDK de automatización](/features/automation-sdk/) y [núcleos del navegador](/features/browser-cores/).

## ¿De dónde salen estos datos?

- [BrowserType: connect and connectOverCDP, Playwright docs](https://playwright.dev/docs/api/class-browsertype)
- [Test generator, Playwright docs](https://playwright.dev/docs/codegen)
