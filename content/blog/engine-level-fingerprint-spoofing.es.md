---
slug: "engine-level-fingerprint-spoofing"
title: "¿Cómo cambia la huella un navegador antidetect: con scripts o con parches del motor?"
seoTitle: "Cambiar la huella: ¿scripts o parches del motor?"
description: "Dos formas de dar otra huella a un perfil de navegador: scripts inyectados en la página o cambios dentro del motor del navegador. Por qué los scripts dejan rastro y cómo lo hace Mirage en sus dos núcleos."
answer: "Hay dos formas. Un script inyectado en cada página sobrescribe lo que informa el navegador, pero la página a menudo nota la sustitución. Los cambios compilados en el motor hacen que el navegador informe otros valores de forma nativa, sin código extra en la página. Mirage sigue el segundo camino en su núcleo Firefox y construye igual el Chromium."
updated: "2026-12-05"
published: "2026-12-05"
tags: ["engine", "fingerprint"]
author: "Mirage Browser"
---

## ¿Qué significa «cambiar la huella»?

Con JavaScript un sitio averigua mucho del navegador: el user agent, el tamaño de pantalla, los idiomas, la zona horaria, las fuentes, la tarjeta gráfica detrás de WebGL, cómo se dibujan canvas y el audio. Juntos, esos valores forman la huella, más en [¿Qué es la huella digital del navegador?](/blog/what-is-browser-fingerprinting/). Un navegador antidetect da a cada perfil su propio conjunto de valores para que dos perfiles parezcan dos ordenadores distintos. La cuestión es dónde se cambian los valores.

## ¿Cómo funciona la inyección de scripts?

El navegador sigue siendo un Chrome o Firefox normal. Antes de que se ejecute cualquier script de la página, una extensión o una herramienta de automatización añade su propio script. Ese script reemplaza propiedades como `navigator.platform` o `screen.width` y envuelve funciones como `toDataURL` de canvas para que devuelvan otros resultados.

Es rápido de construir y funciona con cualquier navegador estándar, por eso lo usan muchas herramientas y plugins stealth sencillos.

## ¿Por qué una página nota los scripts inyectados?

Porque JavaScript permite a una página examinar JavaScript. Algunos ejemplos de lo que comprueban los scripts de detección:

- Una función reemplazada puede verse distinta de una nativa, por ejemplo en lo que devuelve `Function.prototype.toString` o en sus propiedades.
- Un valor sobrescrito en la página principal suele quedar sin cambiar en un web worker o un iframe, donde el script inyectado no se ejecutó.
- Los valores que se miden en lugar de leerse, como la disposición del texto o lo que tarda una operación, no siguen al valor sobrescrito.

Proyectos abiertos como CreepJS cuentan estas contradicciones como «mentiras». Una mentira detectada pesa más que cualquier valor poco común, porque los navegadores normales no tienen ninguna.

## ¿En qué se diferencian los parches del motor?

Los valores se cambian en el código fuente del motor del navegador, en C++, y el navegador se compila con esos cambios. Cuando una página pregunta el tamaño de pantalla, el motor responde con el valor del perfil por su camino normal. No hay envoltorio que examinar, y los workers e iframes reciben la misma respuesta que la página principal, porque preguntan al mismo motor.

El coste recae en el proveedor: hay que compilar el navegador desde el código fuente y llevar los cambios a cada nueva versión del motor.

## ¿Cómo lo hace Mirage?

- **Núcleo Firefox.** Basado en Camoucat (antes Camoufox), un fork de Firefox de código abierto que cambia los valores de la huella en C++. Los valores del perfil se entregan al navegador al arrancar. Mirage no inyecta scripts en las páginas para cambiar la huella. Quien programa también puede usar ese proyecto directamente, como biblioteca: mira [Camoufox y sus alternativas](/blog/camoufox-alternatives/).
- **Núcleo Chromium.** Se construye igual, sobre un fork de Chromium de código abierto que cambia los valores en C++ y los recibe al arrancar. Está en desarrollo y todavía no se ofrece en la aplicación. Su estado está en [núcleos del navegador](/features/browser-cores/).
- **Las mismas reglas para ambos.** Cada perfil recibe un dispositivo completo grabado de un ordenador real, por defecto con el mismo sistema operativo que tu ordenador. La zona horaria, el idioma y la ubicación siguen al proxy. Cómo funcionan estas reglas está en [huellas del navegador](/features/browser-fingerprints/).

## ¿Un cambio en el motor hace invisible al perfil?

No. Elimina un tipo de contradicciones, nada más. Algunos valores los produce tu propio hardware: los gráficos los dibuja tu tarjeta gráfica y un sitio puede medir lo rápido que es tu ordenador. Un perfil que declara una máquina muy distinta sigue contradiciendo lo que muestra el hardware, por eso Mirage usa por defecto el sistema operativo de tu ordenador. El comportamiento, la reputación de la IP y el historial de la cuenta quedan fuera del navegador. Qué significa esto en un Mac o en un equipo con Linux está en [perfiles aislados en macOS y Linux](/blog/isolated-browser-profiles-macos-linux/).

## ¿Cómo veo lo que ve un sitio?

1. Abre el perfil y entra en nuestra [comprobación del navegador](/check/). Muestra los valores que una página puede leer y explica cada uno.
2. En Mirage, ejecuta **Autocomprobación** desde el menú del perfil. **Comprobar dentro del navegador** inicia el perfil y confirma que el motor aplica de verdad los valores del perfil.
3. Compara el resultado con algunas páginas de prueba públicas, como CreepJS, y busca contradicciones en lugar de una sola «puntuación».

## ¿De dónde salen estos datos?

- [Proyecto Camoucat](https://camoubrowser.com/)
- [CreepJS, prueba de huella de código abierto](https://github.com/abrahamjuliot/creepjs)
- [Function.prototype.toString(), MDN Web Docs](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Function/toString)
- [Web Workers API, MDN Web Docs](https://developer.mozilla.org/en-US/docs/Web/API/Web_Workers_API)
