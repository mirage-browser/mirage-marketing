---
slug: "browser-cores"
title: "Perfiles Firefox o Chrome en Mirage: ¿qué núcleo elegir?"
description: "Los perfiles de Mirage funcionan sobre un núcleo basado en Firefox, construido sobre Camoufox, y se está desplegando un núcleo basado en Chrome. Qué admite cada núcleo y cómo elegir."
answer: "Los perfiles de Mirage funcionan sobre un núcleo basado en Firefox, construido sobre el proyecto abierto Camoufox. Un núcleo basado en Chrome se despliega equipo por equipo: cuando aparece, el campo Browser permite elegirlo para perfiles nuevos. Elige Chrome para extensiones de Chrome, Puppeteer o Selenium; elige Firefox para un motor distinto al que usa la mayoría de tu nicho."
updated: "2026-12-05"
order: 4
demo: "none"
---

## ¿Qué núcleos tiene Mirage?

| | Núcleo basado en Firefox | Núcleo basado en Chrome |
|---|---|---|
| Estado | Predeterminado para todo perfil | Se despliega poco a poco, aparece en el campo Browser cuando se ofrece |
| Base | Camoufox, un proyecto de código abierto | Chromium |
| Extensiones | Complementos de Firefox | Extensiones de Chrome |
| Playwright | Sí | Sí |
| Puppeteer, Selenium, CDP directo | No | Sí |
| Agentes de IA, sincronizador, escenarios | Sí | Sí |

## ¿Cómo elijo el núcleo de un perfil?

1. Abre **New profile**, una plantilla o **Create several…**.
2. Elige Firefox o Chrome en el campo **Browser**. Sin elección, el perfil es Firefox o sigue a su plantilla.
3. El primer perfil Chrome descarga el núcleo Chrome en segundo plano. El pie de la ventana y **Settings › Updates and core** muestran el progreso.

El núcleo no se puede cambiar después de crear el perfil. Una huella digital pertenece a un motor: un perfil que dice ser Chrome mientras funciona sobre Firefox se contradice.

## ¿Cuándo es Firefox la mejor opción?

- Tus scripts usan solo Playwright.
- Quieres un motor distinto al que usa la mayoría de la gente de tu nicho.
- Necesitas cambios profundos en el navegador publicados abiertamente: Camoufox publica sus parches.

## ¿Cuándo es Chrome la mejor opción?

- Tu trabajo depende de extensiones de Chrome.
- Tienes scripts de Puppeteer o Selenium y no quieres reescribirlos.
- Un sitio con el que trabajas se prueba sobre todo en Chrome.

## ¿Cómo se conectan los scripts a cada núcleo?

El [SDK](/features/automation-sdk/) elige solo el cliente de Playwright adecuado:

```ts
const { browser, context } = await mirage.profiles.connect(profile.id); // Firefox or Chromium
```

Un perfil Chrome también devuelve una dirección CDP para Puppeteer y una dirección de depuración para Selenium:

```ts
const { automation } = await mirage.profiles.start(profile.id, { automation: true });
const browser = await puppeteer.connect({ browserWSEndpoint: automation.cdpEndpoint, defaultViewport: null });
```

Los comandos que cambiarían la huella o el proxy del perfil, como sustituir el user agent o fijar un proxy por CDP, se rechazan con un mensaje. El resto del script sigue.

## ¿Cómo se actualizan los núcleos?

El núcleo se actualiza aparte de la aplicación, en segundo plano. Un perfil abierto por última vez con un núcleo más nuevo pide actualizar antes de abrirse, para que sus datos nunca los lea un navegador más antiguo.

Más contexto: [Núcleo Firefox o Chromium en un navegador antidetect](/blog/firefox-vs-chromium-core/).
