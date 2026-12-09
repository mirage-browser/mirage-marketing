---
slug: "screen-resolution-and-hardware-signals"
title: "¿Qué señales de pantalla, CPU y memoria lee un sitio web?"
description: "Los sitios leen tamaño de pantalla, densidad de píxeles, núcleos de CPU y memoria vía JavaScript. Qué revela cada dato y cómo comprobarlo."
answer: "Cualquier script en una página web puede leer sin permisos las dimensiones de tu pantalla, el área útil, la densidad de píxeles y los núcleos lógicos de CPU. Los navegadores basados en Chromium también exponen una franja aproximada de RAM mediante navigator.deviceMemory. Por separado son amplios, pero resoluciones raras o combinaciones imposibles destacan enseguida."
updated: "2026-12-06"
published: "2026-12-06"
tags: ["basics", "fingerprint"]
author: "Mirage Browser"
---

## ¿Qué propiedades de pantalla puede leer JavaScript?

Todos los navegadores exponen la geometría del monitor mediante los objetos `screen` y `window` sin pedir permiso al usuario.

| Propiedad | Qué devuelve | Qué deduce un sitio |
|---|---|---|
| `screen.width`, `screen.height` | Tamaño total del monitor en píxeles CSS | Tipo de pantalla y relación de aspecto |
| `screen.availWidth`, `screen.availHeight` | Espacio libre tras las barras del sistema | Presencia y tamaño de la barra de tareas o el dock |
| `window.devicePixelRatio` | Píxeles físicos por cada píxel CSS | Escalado Retina o HiDPI (`1`, `1.25`, `1.5`, `2`) |
| `screen.colorDepth`, `screen.pixelDepth` | Bits por píxel (normalmente `24` o `30`) | Panel estándar frente a pantalla de gama amplia |

Como `availHeight` es menor que `height` cuando hay una barra de tareas de Windows o un dock de macOS en el borde, comparar ambos revela cómo está organizado el escritorio. En un MacBook con relación de píxeles `2`, `screen.width` y `screen.height` devuelven píxeles CSS como `1512` por `982`, no la resolución física del panel.

## ¿Cómo lee un sitio web los núcleos de CPU y la memoria?

Dos propiedades de `navigator` informan de la capacidad de cómputo directamente a los scripts de la página:

- **`navigator.hardwareConcurrency`** devuelve el número de hilos lógicos de CPU disponibles para el navegador, como `4`, `8`, `12` o `16`. Funciona en Chromium, Firefox y Safari.
- **`navigator.deviceMemory`** devuelve una cantidad aproximada de RAM en gigabytes, redondeada a un tramo amplio (`0.25`, `0.5`, `1`, `2`, `4` u `8`) para limitar la precisión.

`navigator.deviceMemory` solo existe en navegadores basados en Chromium; Firefox y Safari la dejan como `undefined`. Si un navegador dice ser Firefox o Safari en su user agent pero devuelve un número en `navigator.deviceMemory`, un script detecta la contradicción al instante.

## ¿Por qué destacan las resoluciones de pantalla poco comunes?

La mayoría de visitantes reales usa un grupo reducido de pantallas de portátil y escritorio: `1920x1080`, `1366x768`, `1440x900`, `2560x1440`, o tamaños Apple Retina con `devicePixelRatio: 2`.

Los valores inusuales reducen el grupo con el que se mezcla un navegador:

- **Tamaños arbitrarios de máquina virtual o ventana**, como `1371x819` o `1840x970`, con los que no viene ningún monitor real.
- **Cero espacio de barras del sistema** en escritorio, cuando `availHeight` iguala a `height` y `availWidth` iguala a `width` aunque un escritorio Windows normal reserva píxeles para la barra de tareas.
- **Orientación vertical en un sistema de escritorio**, como `1080x1920` junto con un user agent de Windows o macOS, algo poco frecuente fuera de monitores secundarios.

## ¿Qué ocurre cuando las señales de hardware se contradicen?

Los sitios no evalúan la pantalla ni la CPU de forma aislada; las comparan con el user agent, la cadena de GPU de WebGL y la plataforma.

- Un user agent de Windows junto a `devicePixelRatio: 2` y `1512x982` parece una pantalla de MacBook bajo una etiqueta de Windows.
- Informar `16` núcleos de CPU junto a `deviceMemory: 2` describe un procesador de estación de trabajo con memoria de teléfono básico.
- Declarar `hardwareConcurrency: 1` o `2` mientras WebGL informa una GPU de escritorio potente contradice las gamas reales de hardware.

Los perfiles realistas mantienen resolución de pantalla, factor de escala, núcleos lógicos, tramo de memoria y GPU alineados con un único equipo real.

## ¿Cómo puedo ver qué informa mi navegador?

Abre nuestra página gratuita [/check/](/check/) para revisar las dimensiones de `screen`, densidad de píxeles, hilos de CPU y memoria junto a tu user agent, GPU WebGL y zona horaria. No se guarda nada y puedes comprobar al momento si los valores encajan.

## ¿De dónde salen estos datos?

- [Interfaz Screen, MDN Web Docs](https://developer.mozilla.org/en-US/docs/Web/API/Screen)
- [Propiedad Window: devicePixelRatio, MDN Web Docs](https://developer.mozilla.org/en-US/docs/Web/API/Window/devicePixelRatio)
- [Propiedad Navigator: hardwareConcurrency, MDN Web Docs](https://developer.mozilla.org/en-US/docs/Web/API/Navigator/hardwareConcurrency)
- [Propiedad Navigator: deviceMemory, MDN Web Docs](https://developer.mozilla.org/en-US/docs/Web/API/Navigator/deviceMemory)
