---
slug: "cdp-vs-webdriver-bidi"
title: "CDP vs WebDriver BiDi: ¿cómo automatizan Firefox y Chromium?"
description: "En qué se diferencian Chrome DevTools Protocol y W3C WebDriver BiDi, y por qué Playwright, Puppeteer y Selenium actúan distinto en Firefox y Chromium."
answer: "Chrome DevTools Protocol es el protocolo de depuración de Chromium, mientras que W3C WebDriver BiDi es un estándar compatible con Firefox y Chromium. Playwright soporta Firefox con su propio protocolo y Chromium con ambos; Puppeteer por CDP y Selenium debuggerAddress apuntan solo a Chromium."
updated: "2026-12-08"
published: "2026-12-08"
tags: ["automation", "engine"]
author: "Mirage Browser"
---

## ¿Cuál es la diferencia entre CDP y WebDriver BiDi?

Ambos protocolos abren una conexión WebSocket persistente con el navegador para que los scripts controlen páginas y reciban eventos en vivo como peticiones de red, mensajes de consola y cambios en el DOM. La diferencia está en quién mantiene el protocolo y qué motores lo soportan.

| | Chrome DevTools Protocol (CDP) | W3C WebDriver BiDi |
|---|---|---|
| Estándar | Proyecto Chromium, versionado por lanzamiento | Especificación W3C entre fabricantes |
| Soporte de navegadores | Chromium y navegadores basados en él | Firefox (Gecko) y Chromium |
| Estabilidad | Dominios rápidos; los métodos experimentales cambian a menudo | Especificación versionada enfocada a la paridad |
| Usuarios principales | DevTools, Puppeteer, Playwright `connectOverCDP` | Clientes WebDriver, Selenium BiDi, Puppeteer moderno |

CDP nació como el protocolo interno de Chrome DevTools. Al exponer directamente las entrañas de Blink y V8, las nuevas funciones aparecen allí primero, aunque dominios y parámetros cambian entre versiones de Chromium. WebDriver BiDi combina el modelo clásico de W3C WebDriver con eventos bidireccionales por WebSocket para ejecutar un mismo script en Firefox y Chromium sin rodeos por navegador.

## ¿Por qué Firefox y Chromium gestionan la automatización de forma distinta?

Chromium incluye CDP de forma nativa en el motor y mantiene además soporte de WebDriver BiDi mediante ChromeDriver o flags del navegador. Firefox usa el motor Gecko, que no implementa CDP; en su lugar, Mozilla integra WebDriver clásico y WebDriver BiDi directamente en Firefox.

En Mirage, esa frontera de motor define cómo se conecta cada script. El núcleo actual de Mirage se basa en Firefox y está construido sobre Camoucat (antes Camoufox), mientras un núcleo basado en Chrome está en desarrollo. Puedes comparar cómo afecta cada motor a extensiones y scripts en [núcleos del navegador](/features/browser-cores/).

## ¿Por qué Playwright soporta Firefox mientras las herramientas CDP apuntan a Chromium?

Playwright no depende de CDP puro para el control multinavegador. El equipo de Playwright mantiene compilaciones parcheadas de Firefox y WebKit junto a Chromium y se comunica mediante su propio protocolo RPC con `browserType.connect()`. Por eso Playwright funciona igual de bien con perfiles de Firefox y Chromium.

Playwright también ofrece `chromium.connectOverCDP()`, que habla CDP directo con una instancia de Chromium. Ese punto de conexión solo vale para Chromium y da menos garantías que su protocolo nativo.

Puppeteer solo hablaba CDP en sus inicios, lo que lo ataba a Chromium. El Puppeteer moderno sumó soporte de WebDriver BiDi para Firefox y Chrome, pero los scripts existentes que se conectan con `browserWSEndpoint` en gestores de perfiles suelen esperar una dirección WebSocket CDP en Chromium. Selenium sigue una división parecida: `debuggerAddress` conecta ChromeDriver a un Chromium activo por CDP, mientras los eventos bidireccionales multinavegador usan WebDriver BiDi.

## ¿Cómo afecta la elección de protocolo a los perfiles persistentes?

Lanzar un navegador limpio desde un ejecutor de pruebas crea una carpeta temporal nueva con parámetros por defecto. Con perfiles persistentes, el gestor abre primero el perfil con sus cookies, proxy y configuración de dispositivo guardados y luego entrega una dirección de conexión al script.

Con el [SDK de automatización](/features/automation-sdk/), Mirage elige automáticamente el cliente de Playwright correcto para el núcleo del perfil:

```ts
import { Mirage } from "@mirage-browser/sdk";

const mirage = new Mirage();
const profile = await mirage.profiles.find("QA Germany");
const { browser, context } = await mirage.profiles.connect(profile!.id);
const page = context.pages()[0] ?? (await context.newPage());
await page.goto("https://example.com");
await browser.close(); // desconecta sin cerrar el perfil
```

En perfiles basados en Chrome, Mirage también devuelve un endpoint CDP para Puppeteer y una `debuggerAddress` para Selenium. Los perfiles en Firefox solo aceptan Playwright. Para patrones de conexión y coincidencia de versiones, consulta [¿Cómo conecto Playwright a un perfil de navegador antidetect?](/blog/connect-playwright-to-browser-profile/).

## ¿Qué comandos de protocolo rompen la coherencia del perfil?

Protocolos de bajo nivel como CDP permiten a un script sobrescribir en mitad de la sesión el user agent, el tamaño de ventana, la geolocalización, la zona horaria o el proxy. En un perfil persistente, cambiar esos datos por protocolo crea una discordancia entre lo que reporta JavaScript, lo que llevan las cabeceras HTTP y lo que muestra la salida del proxy en la red.

Mirage evita esa fractura en los perfiles de Chrome rechazando comandos de protocolo que alteren la identidad o el proxy mientras deja continuar con normalidad el resto del script.

## ¿Cómo decidir en qué stack estandarizar?

1. Elige **Playwright (`connect`)** si quieres una única API para perfiles Firefox y Chromium con esperas automáticas y localizadores integrados.
2. Mantén **Puppeteer (`connect`)** o **Selenium (`debuggerAddress`)** solo en flujos Chromium donde migrar código existente no compense.
3. Sigue de cerca **W3C WebDriver BiDi** si tu equipo depende de Selenium y necesita eventos de red o consola sin atarse a llamadas CDP de un solo fabricante.

## ¿De dónde salen estos datos?

- [Especificación W3C WebDriver BiDi](https://w3c.github.io/webdriver-bidi/)
- [Documentación de Chrome DevTools Protocol](https://chromedevtools.github.io/devtools-protocol/)
- [API BrowserType, documentación de Playwright](https://playwright.dev/docs/api/class-browsertype)
- [Soporte WebDriver BiDi, documentación de Puppeteer](https://pptr.dev/webdriver-bidi)
