---
slug: "automation-sdk"
title: "¿Cómo automatizar perfiles de navegador con Playwright, Puppeteer o Selenium?"
seoTitle: "Automatizar perfiles: Playwright, Puppeteer, Selenium"
description: "El SDK de Mirage para TypeScript y Python encuentra la aplicación en marcha, inicia un perfil y conecta Playwright, Puppeteer o Selenium, con ratón y escritura parecidos a los humanos."
answer: "Usa el SDK de Mirage para TypeScript o Python. Encuentra la aplicación en marcha por su Local API, inicia un perfil con su propia huella y proxy y conecta Playwright. Los perfiles Chrome también aceptan Puppeteer y Selenium. Un ayudante humanize mueve el ratón en curvas y escribe con pausas irregulares. El SDK se publica con la beta pública."
updated: "2026-12-05"
order: 9
demo: "sdk"
---

## ¿Cómo conecto Playwright a un perfil?

1. En Mirage abre **Automatización**, activa la **Local API** y crea una clave para *Scripts y SDK* con *Ver perfiles* y *Iniciar y detener perfiles*.
2. Instala el SDK y la versión de Playwright que indica la aplicación.
3. Ejecuta tu script con la clave en `MIRAGE_API_KEY`.

```ts
import { Mirage } from "@mirage-browser/sdk";

const mirage = new Mirage(); // reads MIRAGE_API_KEY and finds the app
const profile = await mirage.profiles.find("Client A");
const { browser, context } = await mirage.profiles.connect(profile!.id);
const page = context.pages()[0] ?? (await context.newPage());
await page.goto("https://example.com");
await browser.close(); // the script disconnects, the profile stays open
```

Lo mismo en Python:

```python
from playwright.sync_api import sync_playwright
from mirage_sdk import Mirage

mirage = Mirage()
profile = mirage.profiles.find("Client A")
with sync_playwright() as pw:
    session = mirage.profiles.connect(profile["id"], pw)
    page = session.context.new_page()
    page.goto("https://example.com")
    session.browser.close()
```

## ¿Cómo hago que la entrada parezca humana?

```ts
import { humanize } from "@mirage-browser/sdk";

const human = humanize(page);
await human.click(page.getByRole("button", { name: "Sign in" }));
await human.type("me@example.com", page.getByLabel("Email"));
await human.scroll(800);
```

El cursor se mueve por una trayectoria curva a la velocidad de una persona, hace clic en un punto aleatorio cerca del centro del elemento y escribe con pausas más largas después de palabras y signos de puntuación. `speed` y `seed` lo ajustan.

## ¿Puedo conservar mis scripts de Puppeteer o Selenium?

Con perfiles Chrome, sí. La respuesta de inicio trae una dirección CDP para Puppeteer y una dirección de depuración para Selenium:

```python
from selenium import webdriver

endpoint = mirage.profiles.start(profile["id"], automation=True, debugger=True)["automation"]
options = webdriver.ChromeOptions()
options.debugger_address = endpoint["debuggerAddress"]
driver = webdriver.Chrome(options=options)
driver.get("https://example.com")
```

Los perfiles Firefox solo aceptan Playwright. Mira [núcleos de navegador](/features/browser-cores/).

## ¿Qué más puede hacer el SDK?

| Área | Llamadas |
|---|---|
| Perfiles | `list`, `iterate`, `find`, `create`, `update`, `delete`, `restore`, `start`, `stop`, `connect` |
| Cookies | `importCookies`, `exportCookies` en JSON, Netscape o Base64 |
| Carpetas y etiquetas | `folders.list`, `tags.list` |
| Proxies | `list`, `create`, `import`, `check`, `changeIp`, `delete` |
| Webhooks | `verifyWebhook` comprueba una firma |
| Nube | `MirageCloud` trabaja con perfiles en la nube mientras la aplicación está cerrada |

## ¿Es seguro dejar la Local API activada?

Solo escucha en `127.0.0.1`, así que otros equipos y páginas web no pueden alcanzarla. Cada clave tiene sus propios permisos y puede limitarse a perfiles elegidos. **Revocar** detiene de golpe todos los scripts que usan una clave.

## ¿Cuál es la regla de versión de Playwright?

Un perfil acepta una versión menor de Playwright, la que muestra la aplicación. El SDK lo comprueba antes de conectar, y `mirage playwright install` instala la correcta.

Referencia completa: [guía del SDK](/docs/automation/sdk/) y [referencia de la Local API](/docs/reference/local-api/). Los scripts de Dolphin Anty pueden funcionar casi sin cambios, mira [importación desde otros navegadores](/features/import-from-other-browsers/).
