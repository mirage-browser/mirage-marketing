---
slug: "camoufox-alternatives"
title: "Camoufox (ahora Camoucat) y sus alternativas: ¿biblioteca o gestor de perfiles?"
seoTitle: "Camoufox (ahora Camoucat) y sus alternativas"
description: "Camoufox pasó a llamarse Camoucat en diciembre de 2026. Qué hace, en qué se diferencia de Patchright, nodriver y CloakBrowser, y cómo usarlo con MCP y Docker."
answer: "Camoufox, llamado Camoucat desde diciembre de 2026, es una versión abierta de Firefox que controlas desde Python o Node.js. Si un solo desarrollador ejecuta scripts, basta con él o con una biblioteca para Chromium como Patchright o nodriver. Usa un gestor de perfiles cuando haya personas que inician sesión a mano, comparten perfiles o limitan a un agente de IA."
updated: "2026-12-24"
published: "2026-12-24"
tags: ["automation", "playwright", "choosing"]
author: "Mirage Browser"
---

## ¿Qué ha pasado con Camoufox?

Tiene un nombre nuevo. El 8 de diciembre de 2026 el proyecto anunció que Mozilla se había opuesto al nombre y al logotipo del zorro, así que Camoufox pasa a ser Camoucat. El navegador, el autor y la licencia son los mismos. En la práctica:

- `pip install camoufox` ahora instala `camoucat`, y `import camoufox` sigue funcionando con un aviso. Usa `camoucat` en el código nuevo.
- La documentación se ha mudado de camoufox.com a camoubrowser.com.
- El mismo equipo está mostrando un segundo navegador, Camouwolf, basado en Chromium. Todavía es una versión preliminar.

Una aclaración antes de comparar: hacemos Mirage Browser, y su núcleo basado en Firefox se apoya en este proyecto. Nos conviene que a Camoucat le vaya bien, y lo que vendemos es otra herramienta a su alrededor.

## ¿Qué hace Camoucat?

Es una versión de Firefox para automatizar. En cada inicio elige un conjunto coherente de datos del dispositivo, y el navegador los comunica desde su propio código en C++, no desde un script añadido a la página. Explicamos esa diferencia en [scripts o cambios en el motor](/blog/engine-level-fingerprint-spoofing/). Se controla con la API de Playwright:

```sh
pip install -U "camoucat[geoip]"
camoucat fetch
```

```python
from camoucat.sync_api import Camoucat

with Camoucat(headless=True) as browser:
    page = browser.new_page()
    page.goto("https://example.com")
```

El propio proyecto dice claramente que todavía se le puede reconocer. Eso vale para todas las herramientas de esta página, también para la nuestra.

## ¿Qué alternativas abiertas hay?

Los cuatro proyectos de abajo son bibliotecas: tú escribes el código y el código es dueño del navegador. Los datos vienen de las páginas de cada proyecto, consultadas el 24 de diciembre de 2026.

| Proyecto | Motor | Cómo se controla | Licencia | Qué conviene saber |
|---|---|---|---|---|
| Camoucat | Firefox | API de Playwright, Python y Node.js | MPL-2.0 el navegador, MIT el lanzador | Cambia los valores dentro del motor |
| Patchright | Solo Chromium | Sustituye a Playwright sin tocar el código | Apache-2.0 | Modifica la biblioteca de automatización; sus autores recomiendan Chrome normal sin huella inyectada |
| nodriver | Chromium | API asíncrona propia en Python | AGPL-3.0 | Sucesor de Undetected-Chromedriver, sin WebDriver |
| CloakBrowser | Chromium | Playwright o Puppeteer | MIT el envoltorio | Cada inicio necesita una clave; la gratuita llega por correo |

La licencia importa más de lo que parece. AGPL-3.0 pone condiciones al software que se ofrece por red, así que léela antes de meter nodriver en un producto en la nube.

## ¿Cómo elegir entre ellas?

Empieza por el motor y por el código que ya tienes:

- **Scripts de Playwright, cualquier motor.** Camoucat para Firefox, Patchright para Chromium. Los dos conservan la API de Playwright.
- **Necesitas extensiones de Chrome o CDP.** Camoucat no te sirve: es Firefox. Más en [núcleo Firefox o Chromium](/blog/firefox-vs-chromium-core/).
- **Pruebas tu propio sitio.** Basta con [Playwright](/blog/playwright-vs-puppeteer-vs-selenium-profiles/) normal. Ninguna de estas herramientas aporta nada ahí.

Las pruebas comparativas de estas herramientas caducan en semanas, porque cambian los dos lados. Ejecuta tu propia tarea en dos de ellas antes de decidirte.

## ¿Se puede conectar Camoufox a Claude por MCP?

Sí, con servidores de la comunidad. No encontramos un servidor MCP publicado por el propio proyecto Camoucat. En npm hay dos:

| Servidor | Cómo funciona | Última versión que vimos |
|---|---|---|
| `camoufox-mcp-server` | Abre el navegador él mismo, sesiones cortas y aisladas | 19 de diciembre de 2026 |
| `camofox-mcp` | Habla con un servidor `camofox-browser` aparte, guarda perfiles | 6 de noviembre de 2026 |

En Claude Code, el primero se añade con un comando:

```sh
claude mcp add camoufox -- npx -y camoufox-mcp-server@latest
```

Los dos son de terceros, así que lee el código o fija una versión antes de acercar uno a una cuenta importante. Si el servidor escucha en un puerto de red, ponle una clave de API y deja el puerto en localhost.

## ¿Cómo se ejecuta Camoufox en Docker?

Valen las mismas reglas que para [cualquier navegador en un contenedor](/blog/browser-profiles-in-docker/), más tres puntos propios de este:

1. **Descarga el navegador al construir la imagen.** Ejecuta `camoucat fetch` en el Dockerfile. Si no, se descargará en el primer inicio.
2. **Usa una pantalla virtual.** La documentación del proyecto advierte de que el modo sin ventana se puede notar y recomienda Xvfb. Con `xvfb` instalado, pasa `headless="virtual"`.
3. **Guarda los perfiles en un volumen.** Usa `persistent_context=True` con un `user_data_dir` dentro del volumen. El modo de servidor remoto no ofrece ese tipo de contexto, así que el script debe ejecutarse junto al navegador.

## ¿Cuándo basta con una biblioteca?

- Una sola persona escribe y ejecuta el código.
- Las sesiones son cortas, o el script puede volver a iniciar sesión.
- Nadie necesita abrir la misma sesión a mano.
- Te parece bien encargarte de los proxies, el almacenamiento, las actualizaciones y las copias de seguridad.

En ese caso la biblioteca no cuesta nada y te da todo el control. No necesitas un producto como el nuestro.

## ¿Cuándo encaja mejor un gestor de perfiles?

Cuando lo que cuidas es el perfil y no el script:

| Necesidad | Biblioteca | Gestor de perfiles |
|---|---|---|
| Abrir el perfil a mano y también por script | Lo programas tú | Incluido |
| Un proxy y una huella por perfil durante meses | Los guardas y emparejas tú | Se guardan con el perfil |
| Pasar a un compañero un perfil con la sesión abierta | Copias una carpeta | Compartir con roles |
| Limitar lo que hace un agente de IA | Depende del cliente MCP | Reglas por perfil, según el producto |
| Ver qué pasó la semana pasada | Tus propios registros | Registro o grabaciones, según el producto |

Mirage es de estos. Abre perfiles sobre un núcleo basado en Firefox, da a los scripts una conexión de Playwright mediante el [SDK](/features/automation-sdk/) y a los agentes acceso mediante su propio [servidor MCP](/features/ai-agents-mcp/). Ahora está en beta pública para macOS y Linux y los paquetes del SDK aún no se han publicado, así que para una tarea de esta semana elige una biblioteca o un [producto con trayectoria](/compare/).

## ¿De dónde salen estos datos?

- [Camoufox is becoming Camoucat, blog de CamouBrowser](https://camoubrowser.com/blog/2026-12-08-camoufox-is-becoming-camoucat/)
- [Repositorio y licencias de Camoucat](https://github.com/daijro/camoucat)
- [Virtual display, documentación de Camoucat](https://camoubrowser.com/python/virtual-display/)
- [Patchright para Python, PyPI](https://pypi.org/project/patchright/)
- [nodriver, PyPI](https://pypi.org/project/nodriver/)
- [CloakBrowser, PyPI](https://pypi.org/project/cloakbrowser/)
- [camoufox-mcp-server, npm](https://www.npmjs.com/package/camoufox-mcp-server)
- [camofox-mcp, npm](https://www.npmjs.com/package/camofox-mcp)
