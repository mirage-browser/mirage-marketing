---
slug: "how-browser-window-synchronizer-works"
title: "¿Cómo funciona un sincronizador de ventanas: clics del SO o núcleo del navegador?"
seoTitle: "Sincronizador de ventanas: clics del SO o núcleo"
description: "Compara clonar clics del SO y sincronizar en el núcleo: saltos de diseño, pausas aleatorias, texto distinto por ventana y pausa ante error."
answer: "Los sincronizadores del SO clonan coordenadas de ratón y teclas, por lo que fallan si las ventanas se solapan, desplazan distinto o cambia el diseño. Un sincronizador en el núcleo reproduce acciones sobre el DOM sin depender de la posición, añade pausas aleatorias, escribe texto distinto en cada ventana y pausa si falta un elemento."
published: "2026-12-09"
updated: "2026-12-09"
tags: ["engine", "choosing"]
author: "Mirage Browser"
---

## ¿En qué se diferencia clonar clics del SO de sincronizar en el núcleo?

Todo sincronizador te deja trabajar en una ventana principal mientras varias ventanas seguidoras repiten tus acciones. La diferencia está en cómo viajan esas acciones:

| Enfoque | Cómo se repiten las acciones | ¿Depende de la posición de ventana? |
|---|---|---|
| Clonación de coordenadas del SO | Captura coordenadas `(x, y)` del ratón y eventos globales de teclado | Sí, exige ventanas visibles y alineadas |
| Sincronización en el núcleo del navegador | Envía acciones de DOM y página dentro del propio motor | No, las ventanas pueden solaparse o estar en otro monitor |

Como clonar clics del sistema no sabe nada sobre elementos web, trata cada ventana del navegador como un rectángulo mudo de píxeles. Sincronizar en el núcleo entiende clics, escritura, desplazamiento, páginas abiertas y pestañas dentro de cada perfil.

## ¿Por qué los sincronizadores de coordenadas fallan en páginas reales?

Clonar coordenadas asume que cada ventana dibuja el mismo píxel en el mismo desplazamiento y en el mismo milisegundo. En sitios reales, las pequeñas diferencias se acumulan enseguida:

- **Ventanas solapadas o minimizadas** impiden que los eventos de ratón del sistema lleguen a la ventana destino o envían el clic a lo que haya encima.
- **Distinta resolución o escala DPI** desplaza las coordenadas decenas de píxeles entre pantallas.
- **Saltos de diseño adaptable y anuncios lentos** empujan botones hacia abajo en un perfil mientras la ventana principal ya terminó de cargar.
- **Desfase de desplazamiento** deja a las ventanas seguidoras algo por encima o por debajo de un botón y manda los clics a márgenes vacíos o enlaces vecinos.

Cuando un sincronizador del SO falla un botón, no tiene forma de saberlo: sigue haciendo clic en el sitio equivocado durante todo el flujo.

## ¿Cómo apunta el núcleo del navegador a elementos en lugar de píxeles?

Dentro del núcleo del navegador, cada acción en la ventana principal corresponde a un elemento del Document Object Model (DOM), un desplazamiento, escritura en un campo activo o un evento de pestaña. Las ventanas seguidoras resuelven el objetivo equivalente en su propia página sin depender de coordenadas de pantalla.

En Mirage eliges una ventana **Principal** y marcas en **Ventanas** las que siguen. Puedes ordenarlas en **Cuadrícula** o **Cascada** para que el mismo ancho de ventana mantenga un desplazamiento uniforme, o dejarlas apiladas en cualquier parte. Incluso puedes mezclar perfiles Firefox y Chrome en la misma sesión.

## ¿Por qué importan las pausas aleatorias y las pausas automáticas ante error?

Dos salvaguardas evitan que las sesiones sincronizadas parezcan robóticas o corrompan páginas:

1. **Rango de pausa aleatoria.** Antes de repetir cada acción, cada ventana seguidora espera un retardo aleatorio dentro del rango fijado, para que diez perfiles no pulsen el mismo botón en el mismo milisegundo.
2. **Pausar en lugar de adivinar.** Si una ventana no encuentra el elemento, falla al abrir una pestaña, un diálogo espera respuesta o el navegador rechaza la acción, esa ventana se pausa y muestra el motivo. Luego puedes elegir **Reintentar**, **Omitir paso**, **Reanudar** o **Excluir** sin frenar al resto del lote.

En Mirage, la pausa automática cuando una ventana no puede seguir no se puede desactivar: ninguna ventana hace clic a ciegas.

## ¿Cómo se introduce un texto distinto en cada ventana?

Clonar pulsaciones del sistema escribe exactamente los mismos caracteres en todas las ventanas. La sincronización en el núcleo permite variar la escritura cuando un formulario pide datos únicos por perfil, como nombres, direcciones o búsquedas distintas.

Con **Texto para las ventanas**, haces clic en un campo de la ventana principal, pegas una lista de líneas (una por ventana seguidora) y pulsas **Escribir el grupo 1**. Cada ventana recibe su propia cadena dentro del campo elegido.

## ¿Cuándo usar un sincronizador en vez de bloques sin código o código?

El sincronizador está hecho para trabajo manual interactivo que ejecutas ahora mismo en unas cuantas ventanas abiertas. Cuando una rutina se repite con horario diario, depende de ramas condicionales o corre en un servidor headless, pasa a bloques o código Playwright — consulta [Sincronizador de Mirage](/features/synchronizer/) y [Grabador, bloques, código o agente de IA](/blog/browser-automation-without-code/).

## ¿De dónde salen estos datos?

- [Document Object Model (DOM), MDN Web Docs](https://developer.mozilla.org/en-US/docs/Web/API/Document_Object_Model)
- [Evento click en Element, MDN Web Docs](https://developer.mozilla.org/en-US/docs/Web/API/Element/click_event)
- [Actionability checks, documentación de Playwright](https://playwright.dev/docs/actionability)
- [Especificación WebDriver, W3C](https://www.w3.org/TR/webdriver2/)
