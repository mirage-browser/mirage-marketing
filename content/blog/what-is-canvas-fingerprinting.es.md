---
slug: "what-is-canvas-fingerprinting"
title: "¿Qué es la huella digital de canvas?"
description: "La huella digital de canvas reconoce un navegador por cómo dibuja una imagen de prueba oculta. Cómo funciona el método, por qué el resultado cambia entre dispositivos y qué hacen los navegadores al respecto."
answer: "La huella digital de canvas reconoce un navegador por cómo dibuja una imagen oculta. Un script dibuja texto y formas en un elemento canvas, lee los píxeles y los convierte en un hash. La tarjeta gráfica, los drivers, las fuentes y el sistema operativo cambian los píxeles, así que el hash difiere entre dispositivos y se mantiene en uno solo."
updated: "2026-12-05"
published: "2026-12-05"
tags: ["basics", "fingerprint"]
author: "Mirage Browser"
---

## ¿Cómo funciona la huella digital de canvas?

1. Un script crea un elemento canvas que nunca se muestra en la página.
2. Dibuja una línea de texto, a menudo con caracteres poco comunes, y algunas formas de colores.
3. Lee la imagen de vuelta como datos, normalmente con el método `toDataURL`.
4. Calcula el hash de los datos. El hash es la huella de canvas.

Todo tarda unos milisegundos y, en la mayoría de navegadores, no pide permiso.

## ¿Por qué dos dispositivos dibujan la misma imagen de forma distinta?

Las diferencias son demasiado pequeñas para verlas y lo bastante grandes para medirlas.

| Qué difiere | Por qué cambia los píxeles |
|---|---|
| Tarjeta gráfica y driver | El suavizado de bordes y la mezcla de colores se calculan de forma distinta |
| Sistema operativo | Cada sistema dibuja el texto a su manera |
| Fuentes instaladas | Una fuente que falta se sustituye por otra, y el texto cambia de forma |
| Motor y versión del navegador | El código de dibujo cambia entre motores y versiones |

Los dispositivos del mismo modelo con el mismo software producen el mismo hash. Por eso el hash de canvas agrupa navegadores, y otras señales estrechan el grupo.

## ¿Mi hash de canvas es único?

Por sí solo, no. Muchas personas con el mismo modelo de portátil y versión de navegador comparten un hash. Se vuelve identificativo junto con el resto de la huella: pantalla, fuentes, zona horaria, idiomas, WebGL. Más en [¿Qué es la huella digital del navegador?](/blog/what-is-browser-fingerprinting/).

## ¿Quién lo usa y por qué?

Los servicios antifraude y de protección contra bots lo usan para notar un navegador que vuelve después de borrar las cookies y para detectar herramientas de automatización que dibujan distinto a un navegador real. Los scripts publicitarios lo han usado para reconocer visitantes sin cookies, algo a lo que se oponen los fabricantes de navegadores y los reguladores de privacidad.

## ¿Cómo se defienden los navegadores?

Hay tres enfoques, y cada uno tiene un coste.

- Negarse: devolver una imagen en blanco o preguntar antes al usuario. La lectura queda bloqueada, y el propio bloqueo es visible para la página.
- Añadir ruido: cambiar algunos píxeles al azar en cada lectura. El hash cambia cada vez, y un script lo detecta dibujando dos veces y comparando.
- Hacer a todos iguales: dibujar igual para todos los usuarios de ese navegador. Solo funciona mientras el grupo de usuarios es grande.

## ¿Qué hace con esto un navegador antidetect?

Da a cada perfil un resultado de canvas propio y estable que encaja con el dispositivo que describe el perfil. Que sea estable importa: un dispositivo real devuelve el mismo hash en cada visita, así que un hash que cambia en cada lectura parece menos corriente, no más. El resultado también debe coincidir con la tarjeta gráfica de WebGL y con el sistema operativo del user agent.

## ¿Cómo veo mi hash de canvas?

Abre nuestra comprobación gratuita en [/check/](/check/). Dibuja la imagen de prueba en tu navegador, muestra el hash y lo explica. No se guarda nada.

## ¿De dónde salen estos datos?

- [HTMLCanvasElement: toDataURL() method, MDN Web Docs](https://developer.mozilla.org/en-US/docs/Web/API/HTMLCanvasElement/toDataURL)
- [Mitigating Browser Fingerprinting in Web Specifications, W3C](https://www.w3.org/TR/fingerprinting-guidance/)
- [Fingerprinting, glosario de MDN Web Docs](https://developer.mozilla.org/en-US/docs/Glossary/Fingerprinting)
