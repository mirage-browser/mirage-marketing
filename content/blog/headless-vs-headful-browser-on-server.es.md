---
slug: "headless-vs-headful-browser-on-server"
title: "¿Headless o headful en pantalla virtual: qué cambia en servidor?"
description: "Headless frente a navegador con ventana en Xvfb en Linux y Docker: señales de viewport, WebGL, consumo de RAM, depuración y ejecutor virtual de Mirage."
answer: "El flag --headless omite la ventana y el compositor ahorrando RAM y CPU, mientras que headful sobre Xvfb dibuja una ventana real en memoria virtual. Headless puede exponer marcas HeadlessChrome, cero marco de ventana o WebGL por software. En Docker, empieza con Xvfb y pasa a --headless solo tras verificar."
published: "2026-12-08"
updated: "2026-12-08"
tags: ["automation", "docker"]
author: "Mirage Browser"
---

## ¿Qué cambia realmente entre headless y headful en Linux?

Un servidor Linux no suele tener monitor físico ni sesión de escritorio. Cuando automatizas un navegador allí, eliges entre dos rutas de renderizado:

- **`--headless` real**: el navegador arranca sin crear una ventana X11 o Wayland y omite por completo el gestor de ventanas y el servidor gráfico.
- **Headful sobre una pantalla virtual (Xvfb)**: el navegador crea una ventana de escritorio normal dentro de un framebuffer virtual en RAM, de modo que el motor ejecuta toda su cadena de ventanas y composición sin pantalla física.

Desde fuera, ambos corren de forma desatendida en CI o en un contenedor. Sin embargo, dentro del proceso del navegador la geometría de la ventana, el foco de entrada y la inicialización gráfica se comportan distinto.

## ¿En qué se diferencian el tamaño de ventana y las señales de interfaz?

Los scripts en una página suelen comparar el viewport interior con la ventana exterior del navegador. En una sesión de escritorio real, las barras de herramientas, bordes y pestañas añaden alto y ancho entre `innerWidth`/`innerHeight` y `outerWidth`/`outerHeight`.

| Señal | `--headless` real | Headful en Xvfb |
|---|---|---|
| `outerWidth` / `outerHeight` | A menudo iguales a `innerWidth` / `innerHeight` (sin marco) | Incluyen el marco de la ventana virtual y la barra de título |
| User-Agent por defecto (Chromium sin parchear) | Históricamente incluía `HeadlessChrome` salvo anulación | User-Agent estándar de escritorio |
| `screenX` / `screenY` | Con frecuencia fijados en `0, 0` | Reflejan la posición de la ventana en la pantalla virtual |
| `document.hasFocus()` y visibilidad | Pueden diferir cuando ningún gestor controla el foco | Se comportan como una ventana de escritorio enfocada |

Los modos headless más recientes de Chromium (`--headless=new`) redujeron varias de esas diferencias al ejecutar más código estándar del navegador, mientras que Firefox `--headless` aún omite parte de la capa de widgets de escritorio. Ejecutar una ventana completa en Xvfb evita depender de stubs propios del modo headless.

## ¿Qué ocurre con WebGL y los gráficos en contenedores?

La mayoría de los servidores Linux y contenedores Docker carecen de GPU dedicada. Tanto `--headless` como Xvfb recurren por lo general a renderizado por software en CPU —como SwiftShader o Mesa llvmpipe— salvo que pases una GPU al contenedor.

La diferencia está en cómo el navegador asigna superficies y memoria compartida:

- **Memoria compartida (`/dev/shm`)**: Docker limita `/dev/shm` a 64 MB por defecto, lo que provoca cierres de pestañas en páginas pesadas o lienzos WebGL en ambos modos. Configura `shm_size: 2gb` en Compose.
- **Ruta del compositor**: el modo headful en Xvfb pasa por el compositor de ventanas normal y la profundidad de color de la pantalla virtual (normalmente 24 bits), mientras que `--headless` puede usar otro rasterizador fuera de pantalla con diferencias sutiles en métricas de fuentes o suavizado.

## ¿Cuánta RAM y CPU cuesta una pantalla virtual?

El propio Xvfb es ligero —normalmente unas decenas de megabytes de RAM para una pantalla virtual estándar— más la memoria que asignen la interfaz de ventana y el compositor del navegador. El modo `--headless` real omite el marco de la ventana y las superficies del compositor, ahorrando cerca de un 5–15 % de memoria por navegador y reduciendo ligeramente la CPU en reposo con decenas de pestañas efímeras.

Si tu carga extrae endpoints estáticos o ejecuta pruebas internas masivas donde las señales de ventana no importan, `--headless` permite mayor densidad por host. Si ejecutas perfiles duraderos con estado en aplicaciones web interactivas, la memoria extra de Xvfb es pequeña frente a los propios procesos de las pestañas.

## ¿Qué modo es más fácil de depurar cuando falla una ejecución?

Una pantalla virtual hace directa la depuración visual porque hay un búfer de pantalla real que inspeccionar:

- Puedes conectar VNC o capturar pantallas del escritorio Xvfb para ver diálogos del sistema, avisos de permisos o ventanas de extensiones que las capturas de página pasan por alto.
- El foco de ventana, el arrastrar y soltar y los eventos del portapapeles se comportan más cerca del portátil de desarrollo, reduciendo los casos de «funciona en local, falla en CI».

Con `--headless`, las trazas de página y los registros HAR siguen funcionando, pero diagnosticar ventanas emergentes del sistema o fallos de tamaño requiere reproducirlos en local.

## ¿Qué modo usa por defecto el ejecutor headless de Mirage?

La imagen Docker `mirage-headless` —que acompaña a la beta pública para `linux/amd64` con el núcleo basado en Firefox en su interior— inicia los perfiles por defecto con ventana sobre una pantalla virtual dentro del contenedor. Así, un perfil abierto en servidor presenta una ventana de escritorio normal ante el sitio.

Aun así puedes pasar `--headless` cuando quieras omitir la ventana y ahorrar memoria en tareas que ya verificaste que funcionan sin ella. Conecta Playwright, el SDK o la CLI `mirage` al puerto `35000` dentro del mismo stack de Compose con un volumen `/data` persistente y `MIRAGE_DEVICE_KEY_FILE`. Guía completa: [headless y Docker](/features/headless-docker/) y [cómo ejecutar perfiles de navegador en Docker](/blog/browser-profiles-in-docker/).

## ¿De dónde salen estos datos?

- [Browsers, documentación de Playwright](https://playwright.dev/docs/browsers)
- [Docker, documentación de Playwright](https://playwright.dev/docs/docker)
- [Services top-level element: shm_size, documentación de Docker](https://docs.docker.com/reference/compose-file/services/)
- [Window.outerWidth, MDN Web Docs](https://developer.mozilla.org/en-US/docs/Web/API/Window/outerWidth)
