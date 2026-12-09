---
slug: "what-is-font-fingerprinting"
title: "¿Cómo detectan los sitios tu SO por las fuentes instaladas?"
description: "Los sitios prueban fuentes instaladas midiendo cajas de texto y revelan tu sistema operativo. Cómo funciona la huella de fuentes y por qué importa."
answer: "Los sitios detectan las fuentes instaladas pidiendo al navegador que dibuje una cadena de prueba con cada fuente candidata y midiendo su caja. Como Windows, macOS y Linux incluyen familias distintas por defecto, las dimensiones exactas del texto revelan el sistema operativo real incluso si las cabeceras declaran otro."
updated: "2026-12-06"
published: "2026-12-06"
tags: ["basics", "fingerprint"]
author: "Mirage Browser"
---

## ¿Cómo mide las fuentes instaladas la huella de fuentes?

Los navegadores no ofrecen una API sencilla que devuelva la lista completa de fuentes del equipo. En su lugar, los scripts de huella digital detectan fuentes de forma indirecta midiendo el respaldo de texto.

1. Un script elige una familia genérica base como `monospace`, `sans-serif` o `serif` y registra el ancho y el alto de una cadena de prueba como `mmmmmmmmmmlli`.
2. Después coloca el nombre de una fuente candidata delante del respaldo genérico, por ejemplo `'Segoe UI', sans-serif`.
3. Vuelve a medir la caja usando propiedades del DOM como `offsetWidth` y `offsetHeight`, o en memoria con `CanvasRenderingContext2D.measureText()`.
4. Si las dimensiones difieren de las del respaldo base, la fuente candidata está instalada en el sistema.

Al repetir esta comprobación con decenas o cientos de nombres, el script construye una máscara exacta de fuentes instaladas en pocos milisegundos.

## ¿Qué fuentes predeterminadas delatan tu sistema operativo?

Cada sistema operativo de escritorio incluye un conjunto propio de fuentes de sistema e interfaz. Comprobar unas pocas separa al instante las principales plataformas.

| Sistema operativo | Fuentes preinstaladas características |
|---|---|
| Windows | `Segoe UI`, `Calibri`, `Cambria`, `Consolas`, `Tahoma`, `Microsoft YaHei` |
| macOS | `Helvetica Neue`, `Menlo`, `Lucida Grande`, `Apple Color Emoji`, `San Francisco` (`-apple-system`) |
| Linux | `DejaVu Sans`, `Liberation Sans`, `Ubuntu`, `Noto Sans`, `FreeSans` |

Las métricas también dependen del rasterizador de texto de la plataforma —DirectWrite en Windows, Core Text en macOS y FreeType en Linux—, así que incluso fuentes compartidas como Arial o Times New Roman suelen medir distinto entre sistemas.

## ¿Por qué las fuentes deben coincidir con el User-Agent?

Los sistemas antifraude comparan la lista de fuentes detectadas con el sistema operativo indicado en las cabeceras `User-Agent` y `Sec-CH-UA-Platform`.

Si un navegador afirma ejecutarse en Windows 11 mientras `Segoe UI` y `Calibri` no coinciden y `Helvetica Neue` o `DejaVu Sans` sí resuelven, el script ve una contradicción al momento. Cambiar las cabeceras de texto sin alinear la lista de fuentes es una de las formas más rápidas de revelar que el SO declarado no es el real.

## ¿Las fuentes adicionales instaladas por el usuario hacen único un navegador?

Sí. Más allá del sistema base, las aplicaciones instaladas añaden sus propias fuentes: Microsoft Office, Adobe Creative Cloud, herramientas de diseño, entornos de desarrollo o paquetes de idioma regionales. Una combinación poco común de fuentes de terceros reduce el navegador a un grupo mucho más pequeño, sobre todo junto con el tamaño de pantalla y las señales gráficas.

## ¿Cómo gestionan las listas de fuentes los navegadores y los perfiles?

Los navegadores con protección integrada contra el rastreo suelen limitar la enumeración a fuentes estándar del sistema y ocultan las instaladas por el usuario para que los visitantes se parezcan más. En perfiles separados de navegador, el conjunto de fuentes debe encajar con el sistema asignado al perfil: uno de Windows debe exponer fuentes de Windows y uno de macOS, fuentes de macOS, sin filtrar las del equipo anfitrión ni devolver una lista vacía.

## ¿Cómo puedo ver qué fuentes expone mi navegador?

Abre nuestra comprobación gratuita en [/check/](/check/) para revisar la lista de fuentes que revela tu navegador junto con el user agent, el renderizador WebGL y el hash de canvas. Todo se ejecuta dentro de tu navegador y no se guarda nada.

## ¿De dónde salen estos datos?

- [Método CanvasRenderingContext2D: measureText(), MDN Web Docs](https://developer.mozilla.org/en-US/docs/Web/API/CanvasRenderingContext2D/measureText)
- [Propiedad HTMLElement: offsetWidth, MDN Web Docs](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/offsetWidth)
- [Mitigating Browser Fingerprinting in Web Specifications, W3C](https://www.w3.org/TR/fingerprinting-guidance/)
