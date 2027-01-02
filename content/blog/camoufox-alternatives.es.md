---
slug: "camoufox-alternatives"
title: "Camoufox (ahora Camoucat) y sus alternativas: ¿biblioteca o gestor de perfiles?"
seoTitle: "Camoufox (ahora Camoucat) y sus alternativas"
description: "Camoufox ahora se llama Camoucat. En qué se diferencia de Playwright, Patchright, nodriver y CloakBrowser, y cómo usarlo con MCP y Docker."
answer: "Camoufox, llamado Camoucat desde diciembre de 2026, es una versión abierta de Firefox que controlas desde Python o Node.js. Si un solo desarrollador ejecuta scripts, basta con él o con una biblioteca para Chromium como Patchright o nodriver. Usa un gestor de perfiles cuando haya personas que inician sesión a mano, comparten perfiles o limitan a un agente de IA."
updated: "2027-01-02"
published: "2026-12-24"
tags: ["automation", "playwright", "choosing"]
author: "Mirage Browser"
---

## Camoucat o Camoufox: ¿cuál es la diferencia?

Solo el nombre. El 8 de diciembre de 2026 el proyecto anunció que Mozilla se había opuesto al nombre y al logotipo del zorro, así que Camoufox pasa a ser Camoucat. El navegador, el autor y la licencia son los mismos. En la práctica:

- `pip install camoufox` ahora instala `camoucat`, y `import camoufox` sigue funcionando con un aviso. Usa `camoucat` en el código nuevo.
- En npm, `camoufox` está marcado como obsoleto y remite a `camoucat`.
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

## Camoufox o Playwright: ¿cuál necesito?

No son rivales. Playwright es una biblioteca que controla un navegador. Camoucat es un navegador, y lo controlas con Playwright. La pregunta de verdad es qué navegador debe abrir tu script. Las versiones son del 2 de enero de 2027.

| | Playwright con sus propios navegadores | Camoucat |
|---|---|---|
| Qué obtienes | Una biblioteca y un ejecutor de pruebas | Una versión de Firefox y un lanzador que devuelve un navegador de Playwright |
| Motores | Chromium, Firefox, WebKit | Firefox |
| Datos del dispositivo que lee la página | Los de tu ordenador, más lo que emules | Un conjunto coherente nuevo en cada inicio |
| Lenguajes | JavaScript, TypeScript, Python, Java, .NET | Python y Node.js |
| Versión | 1.66 | El lanzador pide un Playwright anterior a 1.63; el navegador se basa en Firefox 159, y el propio Firefox ya va por la 162 |

Usa Playwright normal para probar tu propio sitio: tienes tres motores y la versión más nueva. Usa Camoucat cuando el script deba ver la página como la vería un usuario de Firefox en otro dispositivo. El cambio da poco trabajo, porque páginas, localizadores y clics siguen igual. Solo cambia el inicio.

Playwright tampoco abre el Firefox que tienes instalado. Su documentación dice que necesita una versión propia, modificada. Para Chromium, los equivalentes más cercanos a Camoucat están en la tabla de abajo.

## ¿Qué alternativas abiertas hay?

Los cuatro proyectos de abajo son bibliotecas: tú escribes el código y el código es dueño del navegador. Los datos vienen de las páginas de cada proyecto, consultadas el 2 de enero de 2027.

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

Sí. Desde finales de diciembre de 2026 el paquete npm `camoucat` tiene un servidor propio, y hay dos de la comunidad:

| Servidor | Cómo funciona | Última versión que vimos |
|---|---|---|
| `camoucat mcp` | Del propio proyecto. Abre el navegador él mismo, un dispositivo nuevo por sesión, y puede pasarte la ventana | 30 de diciembre de 2026 |
| `camoufox-mcp-server` | Abre el navegador él mismo, sesiones cortas y aisladas | 19 de diciembre de 2026 |
| `camofox-mcp` | Habla con un servidor `camofox-browser` aparte, guarda perfiles | 6 de noviembre de 2026 |

Hace falta Node.js 20 o posterior. Descarga el navegador una vez y luego añade el servidor a Claude Code:

```sh
npx -y camoucat fetch
claude mcp add camoucat -- npx -y camoucat mcp
```

Los otros dos son de terceros, así que lee el código o fija una versión antes de acercar uno a una cuenta importante. Si el servidor escucha en un puerto de red, ponle una clave de API y deja el puerto en localhost.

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

Mirage es de estos. Abre perfiles sobre un núcleo basado en Firefox, da a los scripts una conexión de Playwright mediante el [SDK](/features/automation-sdk/) y a los agentes acceso mediante su propio [servidor MCP](/features/ai-agents-mcp/). Ahora sigue en desarrollo y no se puede descargar, así que para una tarea de esta semana elige una biblioteca o un [producto con trayectoria](/compare/). Lo que ya está hecho aparece en el [resumen de diciembre de 2026](/changelog/2026-12/).

## ¿De dónde salen estos datos?

- [Camoufox is becoming Camoucat, blog de CamouBrowser](https://camoubrowser.com/blog/2026-12-08-camoufox-is-becoming-camoucat/)
- [Repositorio y licencias de Camoucat](https://github.com/daijro/camoucat)
- [Virtual display, documentación de Camoucat](https://camoubrowser.com/python/virtual-display/)
- [Patchright para Python, PyPI](https://pypi.org/project/patchright/)
- [nodriver, PyPI](https://pypi.org/project/nodriver/)
- [CloakBrowser, PyPI](https://pypi.org/project/cloakbrowser/)
- [camoufox-mcp-server, npm](https://www.npmjs.com/package/camoufox-mcp-server)
- [camofox-mcp, npm](https://www.npmjs.com/package/camofox-mcp)
- [Servidor MCP, documentación del lanzador de Camoucat](https://github.com/CamouBrowser/camoucore/blob/main/typescript/core/docs/mcp.md)
- [Navegadores, documentación de Playwright](https://playwright.dev/docs/browsers)
- [Camoucore, requisitos del lanzador, PyPI](https://pypi.org/project/camoucore/)
- [Notas de versión de Firefox](https://www.firefox.com/en-US/firefox/notes/)
