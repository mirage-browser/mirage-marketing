---
slug: "browser-version-in-antidetect"
title: "¿Por qué importa la versión del navegador en un navegador antidetect?"
seoTitle: "Por qué importa la versión del navegador en un antidetect"
description: "Chrome y Firefox publican ahora una nueva versión principal cada dos semanas. Por qué una versión antigua del motor es una señal, por qué la versión que informa un perfil debe coincidir con su motor y cómo lo maneja Mirage."
answer: "Porque la mayoría de los visitantes se actualizan solos, y Chrome y Firefox publican una versión principal cada dos semanas. Un perfil con un motor varias versiones atrás está en un grupo que se reduce, y uno que informa una versión más nueva que su motor se contradice. Mirage informa la versión real y avisa cuando el núcleo se retrasa."
updated: "2026-12-05"
published: "2026-12-05"
tags: ["engine", "updates"]
author: "Mirage Browser"
---

## ¿Con qué frecuencia salen los navegadores ahora?

Cada dos semanas. Chrome pasó a un ciclo de dos semanas con la versión 153 en septiembre de 2026, y Firefox hizo lo mismo ese otoño. La mayoría de la gente recibe cada versión automáticamente en pocos días, así que la cuota de visitantes en una versión antigua cae rápido.

## ¿Por qué una versión antigua es una señal?

Un sitio ve la versión en el user agent y, en navegadores Chromium, en los Client Hints. Un visitante varias versiones atrás no es sospechoso por sí mismo, porque hay quien aplaza las actualizaciones. Pero el grupo es pequeño y se reduce cada dos semanas, y una versión antigua junto con otros valores poco comunes estrecha aún más el círculo. Para un perfil es un motivo más para parecer menos corriente.

## ¿Puede un antidetect simplemente informar una versión más nueva?

Puede, y es peor. Cada versión cambia lo que el motor sabe hacer: nuevas API web, CSS distinto, otro comportamiento de funciones existentes. Una página puede comprobar esas capacidades directamente. Un navegador que dice ser la versión N pero no tiene las capacidades de la versión N muestra una contradicción, y una contradicción pesa más que una versión antigua. La versión informada tiene que ser la versión real del motor.

## ¿Por qué cuesta mantenerse al día?

Un motor antidetect es un navegador con parches. Cada nueva versión upstream obliga a llevar todos los cambios al código nuevo, recompilar el navegador para cada sistema operativo, probarlo y publicarlo. Con un ciclo de dos semanas esto no se detiene, y todo proveedor antidetect va algo por detrás de la versión estable. La pregunta honesta a un proveedor es cuánto retraso lleva y si te lo dice.

## ¿Cómo lo maneja Mirage?

- **Núcleo Firefox.** Informa su versión real de Firefox. El núcleo se actualiza aparte de la aplicación, en segundo plano, así que un núcleo nuevo no espera a una versión de la aplicación.
- **Te avisa del retraso.** El **Autocomprobación** del perfil compara el núcleo con el Firefox estable actual y avisa cuando el núcleo va por detrás. Entre actualizaciones el núcleo puede ir algunas versiones por detrás del Firefox estable, y el self-check lo muestra.
- **Fijar la versión si un sitio falla.** Un perfil puede quedarse en una versión concreta del núcleo si un sitio deja de funcionar con la nueva. Una versión fijada no recibe correcciones de seguridad, así que es una excepción, no una forma de evitar actualizaciones.
- **Núcleo Chromium.** Está en desarrollo y aún no se ofrece. Sigue el mismo principio: la versión que informa es la versión de su motor.

## ¿Cómo compruebo la versión de mi perfil?

1. Abre el perfil y visita nuestra [comprobación del navegador](/check/). Muestra el user agent y la versión que informa el navegador.
2. En Mirage, ejecuta **Autocomprobación** desde el menú del perfil y lee la línea del núcleo.
3. Compara la versión con la versión estable actual de Chrome o Firefox en la página de versiones del fabricante.

## ¿De dónde salen estos datos?

- [Fresher features, faster fixes: the two-week release cycle is here, Chrome for Developers](https://developer.chrome.com/blog/chrome-two-week-start)
- [Firefox's new release cadence and what to expect, blog de Mozilla](https://blog.mozilla.org/sumo/2026/08/19/firefox-new-release-cadence-and-what-to-expect/)
- [User-Agent Client Hints, MDN Web Docs](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Client_hints)
