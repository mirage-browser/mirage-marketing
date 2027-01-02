---
slug: "playwright-vs-puppeteer-vs-selenium-profiles"
title: "¿Playwright, Puppeteer o Selenium para perfiles persistentes?"
description: "Compara Playwright, Puppeteer y Selenium al conectar con perfiles persistentes por Local API en lugar de abrir carpetas temporales vacías."
answer: "Elige Playwright para TypeScript o Python, esperas automáticas y perfiles Firefox y Chromium. Usa Puppeteer si ya tienes scripts CDP en Chromium, o Selenium si tu equipo mantiene suites WebDriver con debuggerAddress. En todo caso, inicia el perfil vía Local API y conecta el cliente a su contexto existente."
updated: "2026-12-08"
published: "2026-12-08"
tags: ["automation", "playwright"]
author: "Mirage Browser"
---

## ¿Por qué conectarse a un perfil en marcha en vez de lanzar un navegador nuevo?

Llamar a `launch()` en Playwright, Puppeteer o Selenium arranca un navegador limpio desde un directorio temporal. Cada ejecución empieza sin cookies, `localStorage`, extensiones ni proxy guardado, salvo que tu script construya ese estado desde cero.

Para pruebas unitarias aisladas en un entorno de staging, un navegador en blanco es ideal. Para sesiones duraderas —como comprobar flujos de usuarios recurrentes, tiendas localizadas o paneles autenticados— reconstruir el estado en cada ejecución es lento y frágil. Invertir el orden lo resuelve: el gestor de perfiles inicia el navegador con su proxy, zona horaria y almacenamiento ya cargados, y el cliente de automatización se conecta mediante la dirección devuelta por la Local API.

## ¿Cómo se comparan Playwright, Puppeteer y Selenium con perfiles?

| | Playwright | Puppeteer | Selenium |
|---|---|---|---|
| Lenguajes | TypeScript, JavaScript, Python, Java, .NET | TypeScript, JavaScript | Python, Java, JS, C#, Ruby |
| Núcleo Mirage Firefox | Sí (`connect`) | No | No |
| Núcleo Mirage Chrome (en desarrollo) | Sí (`connect` o `connectOverCDP`) | Sí (`connect` vía CDP) | Sí (`debuggerAddress`) |
| Localizadores con espera automática | Integrados (`getByRole`, `locator`) | Esperas manuales o locator API | `WebDriverWait` explícito |
| Conectar conserva cookies | Sí, vía `browser.contexts()[0]` | Sí, en el contexto existente | Sí, se conecta a la sesión activa |

Playwright es la opción principal cuando quieres una única API para perfiles tanto de Firefox como de Chromium. Puppeteer encaja con equipos de JavaScript que mantienen scripts CDP en Chromium, mientras que Selenium tiene sentido para organizaciones con grandes suites WebDriver en Java, Python o C#.

## ¿Cómo se ve la conexión en cada herramienta?

Con el [SDK de automatización de Mirage](/features/automation-sdk/), Playwright se conecta en una sola llamada porque el SDK inicia el perfil, comprueba la versión menor compatible y enlaza con el contexto existente del perfil:

```ts
import { Mirage } from "@mirage-browser/sdk";

const mirage = new Mirage();
const profile = await mirage.profiles.find("Staging EU");
const { browser, context } = await mirage.profiles.connect(profile!.id);
const page = context.pages()[0] ?? (await context.newPage());
await page.goto("https://example.com");
await browser.close(); // desconecta el cliente, deja el perfil abierto
```

Para perfiles basados en Chrome, `mirage.profiles.start(id, { automation: true, debugger: true })` devuelve direcciones que funcionan directamente con Puppeteer y Selenium:

```ts
import puppeteer from "puppeteer-core";

const { automation } = await mirage.profiles.start(profile!.id, { automation: true });
const browser = await puppeteer.connect({
  browserWSEndpoint: automation.cdpEndpoint,
  defaultViewport: null,
});
```

Con Selenium en Python:

```python
from selenium import webdriver

endpoint = mirage.profiles.start(profile["id"], automation=True, debugger=True)["automation"]
options = webdriver.ChromeOptions()
options.debugger_address = endpoint["debuggerAddress"]
driver = webdriver.Chrome(options=options)
driver.get("https://example.com")
```

Fíjate en `defaultViewport: null` en Puppeteer. Sin ese parámetro, Puppeteer fuerza por CDP un viewport de 800×600 que choca con las dimensiones propias de la ventana del perfil.

## ¿Qué errores rompen un perfil persistente al conectarse?

- **Llamar a `browser.newContext()` en Playwright**: crea un contexto nuevo y vacío, tipo incógnito, sin las cookies ni el IndexedDB del perfil. Reutiliza siempre el contexto devuelto por el SDK o `browser.contexts()[0]`.
- **Desajuste de versión menor de Playwright**: el protocolo de Playwright cambia entre versiones menores. Mirage muestra la versión exacta que espera el núcleo, y `mirage playwright install` instala el paquete compatible.
- **Confundir desconectar con detener**: en Playwright, `browser.close()` sobre una sesión conectada cierra la conexión WebSocket mientras el perfil sigue ejecutándose; detén el perfil explícitamente con `mirage.profiles.stop()` al terminar.
- **Sobrescribir la identidad por CDP**: los comandos que reescriben `User-Agent`, geolocalización, zona horaria o proxy desde el script chocan con la salida de red del perfil. Mirage bloquea esas anulaciones en los perfiles de Chrome.

Para profundizar en la diferencia entre `connect` y `connectOverCDP`, consulta [cómo conectar Playwright a un perfil de navegador](/blog/connect-playwright-to-browser-profile/).

## ¿Cuándo elegir Playwright frente a Puppeteer o Selenium?

1. **Usas perfiles de Firefox o quieres flexibilidad de motor**: solo Playwright funciona tanto con el núcleo Firefox (Camoucat, antes Camoufox) de Mirage como con el futuro núcleo Chrome. Si solo necesitas ese navegador en un script, compara [Camoufox y Playwright normal](/blog/camoufox-alternatives/).
2. **Quieres menos esperas inestables**: las comprobaciones de acción de Playwright esperan a que los elementos sean visibles, estables y clicables antes de pulsar.
3. **Necesitas trazas y codegen integrados**: el inspector y el Trace Viewer de Playwright reducen el tiempo de depuración en flujos complejos.

Elige Puppeteer o Selenium sobre todo cuando ya tengas código funcional bajo Chromium y quieras trasladarlo a perfiles gestionados con proxies aislados sin reescribir cada selector.

## ¿De dónde salen estos datos?

- [BrowserType: connect y connectOverCDP, documentación de Playwright](https://playwright.dev/docs/api/class-browsertype)
- [Documentación de la API connect, Puppeteer](https://pptr.dev/api/puppeteer.puppeteernode.connect)
- [Documentación de Selenium WebDriver](https://www.selenium.dev/documentation/webdriver/)
- [Documentación de Chrome DevTools Protocol](https://chromedevtools.github.io/devtools-protocol/)
