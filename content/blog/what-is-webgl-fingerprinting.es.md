---
slug: "what-is-webgl-fingerprinting"
title: "¿Qué es la huella digital WebGL y cómo leen los sitios tu GPU?"
seoTitle: "¿Qué es la huella digital WebGL?"
description: "La huella WebGL lee tu tarjeta gráfica y dibuja una escena 3D oculta para identificar el navegador. Cómo funciona y por qué GPU, SO y CPU deben encajar."
answer: "La huella digital WebGL identifica un navegador por su hardware gráfico y sus drivers. Un script lee las cadenas de fabricante y modelo de la GPU mediante la API WebGL, dibuja una escena 3D oculta y calcula un hash de sus píxeles. Como cada GPU y driver calcula la imagen de forma distinta, separa dispositivos y detecta incoherencias."
updated: "2026-12-06"
published: "2026-12-06"
tags: ["basics", "fingerprint"]
author: "Mirage Browser"
---

## ¿Cómo funciona la huella digital WebGL?

1. Un script crea un canvas oculto y solicita un contexto de renderizado `webgl` o `webgl2`.
2. Consulta la extensión `WEBGL_debug_renderer_info` para leer las cadenas del hardware gráfico.
3. Compila pequeños shaders de vértices y fragmentos y dibuja una figura 3D oculta con iluminación o degradados.
4. Lee los píxeles del fotograma con `readPixels`, los combina con las capacidades del driver y calcula el hash.

Toda la comprobación se ejecuta en silencio en milisegundos, sin pedir permiso al visitante.

## ¿Qué información puede leer un script mediante WebGL?

WebGL expone tanto etiquetas de texto de la pila gráfica como diferencias medibles en los cálculos 3D.

| Señal | De dónde sale | Qué indica al sitio |
|---|---|---|
| `UNMASKED_VENDOR_WEBGL` | Extensión `WEBGL_debug_renderer_info` | Fabricante de la GPU o capa de traducción, como NVIDIA, Apple o Google ANGLE |
| `UNMASKED_RENDERER_WEBGL` | Extensión `WEBGL_debug_renderer_info` | Modelo exacto de GPU o cadena del backend Direct3D, Metal u OpenGL |
| Hash de píxeles 3D | `readPixels()` tras dibujar triángulos | Pequeñas diferencias de redondeo en GPU, drivers y suavizado |
| Parámetros del contexto | `getParameter()` y `getSupportedExtensions()` | Tamaño máximo de textura, formatos de precisión, límites de shaders y extensiones |

Los dispositivos con exactamente la misma tarjeta gráfica, versión de driver, sistema operativo y compilación del navegador producen los mismos valores. Por sí solo, WebGL agrupa al visitante por hardware; combinado con otras señales, reduce mucho ese grupo.

## ¿Por qué la GPU debe coincidir con el sistema operativo y la CPU?

Los sistemas antifraude cruzan la cadena gráfica con el resto del perfil porque el hardware real solo existe en combinaciones válidas.

- Un chip Apple serie M o un renderizador Metal no puede aparecer en un perfil cuyo user agent afirma usar Windows.
- Una cadena Direct3D 11 ANGLE solo pertenece a Windows, nunca a macOS ni a Linux.
- Una GPU de escritorio potente junto a dos hilos de procesador o una pantalla móvil parece fabricada.
- Un renderizador por software como SwiftShader o llvmpipe suele apuntar a un servidor sin GPU o a una máquina virtual.

Cuando la tarjeta gráfica contradice al sistema operativo, los núcleos del procesador o la pantalla, el perfil destaca aunque el hash WebGL parezca realista.

## ¿En qué se diferencia WebGL de la huella digital de canvas?

La huella digital de canvas usa el contexto 2D para dibujar texto y formas planas, por lo que depende mucho de las fuentes instaladas y del suavizado de texto del sistema. WebGL emplea el pipeline 3D y expone cadenas del fabricante de la GPU, precisión de shaders y rasterización de triángulos por hardware. Lo habitual es recoger ambas señales juntas; consulta [¿Qué es la huella digital de canvas?](/blog/what-is-canvas-fingerprinting/) para ver cómo funciona la prueba 2D.

## ¿Qué hacen los navegadores con la huella digital WebGL?

Los navegadores centrados en la privacidad tratan WebGL de dos formas principales. Algunos desactivan `WEBGL_debug_renderer_info` o devuelven una cadena genérica o enmascarada, lo que oculta el modelo exacto de GPU pero sitúa al navegador en un grupo de privacidad más reducido. Otros mantienen el reporte estándar de GPU y estandarizan parámetros de alta precisión.

En un perfil de navegador no basta con cambiar el texto con el nombre de la GPU: los píxeles 3D renderizados, los límites de los shaders y las fuentes del sistema deben coincidir con el sistema operativo y el hardware declarados.

## ¿Cómo puedo comprobar mis valores de WebGL?

Abre nuestra comprobación gratuita en [/check/](/check/) desde cualquier navegador o perfil. Muestra el vendor, el renderer y el hash de WebGL junto con tu user agent, sistema operativo y hash de canvas, todo en local en el navegador y sin guardar nada.

## ¿De dónde salen estos datos?

- [WEBGL_debug_renderer_info, MDN Web Docs](https://developer.mozilla.org/en-US/docs/Web/API/WEBGL_debug_renderer_info)
- [Método WebGLRenderingContext: readPixels(), MDN Web Docs](https://developer.mozilla.org/en-US/docs/Web/API/WebGLRenderingContext/readPixels)
- [Especificación WebGL 1.0, Khronos Group](https://registry.khronos.org/webgl/specs/latest/1.0/)
- [Mitigating Browser Fingerprinting in Web Specifications, W3C](https://www.w3.org/TR/fingerprinting-guidance/)
