---
slug: "migrating-profiles-between-browser-engines"
title: "¿Qué pasa y qué cambia al migrar perfiles de Chromium a Firefox?"
seoTitle: "Migrar perfiles de navegador de Chromium a Firefox"
description: "Qué se transfiere sin pérdidas al mover perfiles de navegadores Chromium a Firefox, qué debe cambiar y cómo probar extensiones y scripts con seguridad."
answer: "Nombres, carpetas, etiquetas, notas, páginas de inicio, proxies y cookies pasan sin pérdidas de Chromium a un núcleo Firefox. Las huellas de dispositivo, las extensiones de Chrome y los scripts de Puppeteer o Selenium no pasan tal cual: cada perfil recibe un dispositivo coherente para Firefox, complementos Firefox y conexión vía Playwright."
published: "2026-12-09"
updated: "2026-12-26"
tags: ["engine", "choosing"]
author: "Mirage Browser"
---

## ¿Qué se transfiere sin pérdidas entre motores?

La capa operativa que rodea a un perfil es casi independiente del motor. Al mover perfiles desde herramientas basadas en Chromium —como Dolphin Anty o AdsPower— hacia Mirage, los metadatos y la configuración de red se asignan directamente sin volver a introducirlos a mano.

| Elemento | Desde Dolphin Anty | Desde AdsPower |
|---|---|---|
| Nombre del perfil y nota | Pasan | Pasan |
| Organización | Etiquetas y estado | El grupo se convierte en carpeta |
| Sistema operativo | Pasa | Se lee del user agent |
| Páginas de inicio | Pasan | Pasan |
| Proxy, credenciales y enlace de rotación | Pasan | Pasan |
| Cookies | Se exportan aparte y se sueltan encima | Pasan si se marcan al exportar |

Antes de crear nada, la vista previa del importador cuenta todo lo que pasa y señala lo que queda fuera, como proxies rotativos gestionados por el proveedor, túneles SSH o proxies de AdsPower indicados solo por número de lista.

## ¿Por qué no se puede trasladar una huella Chromium a un núcleo Firefox?

La huella del navegador depende de las entrañas del motor que dibuja las páginas y responde a las API de JavaScript. Copiar una firma de hardware y canvas de Chromium sobre un núcleo Firefox produce una contradicción inmediata: por ejemplo, Gecko no expone `navigator.deviceMemory` ni el comportamiento propio de Blink.

Por eso cada perfil migrado recibe un dispositivo nuevo y coherente del mismo sistema operativo de escritorio construido para Firefox. Como los sitios ven otro navegador, algunos servicios pueden pedir que inicies sesión de nuevo o superes una comprobación habitual de acceso. Los perfiles que simulaban Android o iOS pasan a un dispositivo de escritorio Windows cuando el producto solo admite escritorio. Los idiomas y zonas horarias fijos se sustituyen por valores acordes con la salida del proxy.

## ¿Qué ocurre con las extensiones de Chrome, contraseñas y claves 2FA?

Las extensiones de Chrome Web Store no funcionan en Firefox. Se sustituyen por complementos equivalentes de Firefox (archivos `.xpi` o del catálogo Mozilla Add-ons) dentro del nuevo entorno. Si tu flujo depende de una extensión interna de Chrome sin versión para Firefox, mantenlo en Chromium hasta que exista versión Firefox o haya un núcleo Chromium disponible.

Los usuarios y contraseñas de los sitios pasan desde AdsPower y Dolphin Anty, y también la clave 2FA de una exportación de AdsPower cuando es un secreto base32. Mirage los guarda cifrados en tu ordenador. Conserva las demás claves 2FA en tu app de autenticación.

## ¿En qué se diferencian los scripts de Puppeteer y Selenium frente a Playwright?

Los antidetect basados en Chromium exponen el Chrome DevTools Protocol (CDP), que usan Puppeteer, Selenium y Playwright. Un núcleo basado en Firefox no habla CDP de Chromium, así que la automatización se conecta mediante el protocolo de Playwright para Firefox.

| Pila de automatización | ¿Funciona en núcleo Firefox? | Qué cambiar |
|---|---|---|
| Playwright (`firefox.connect`) | Sí | Apuntar al endpoint local de Mirage y su token |
| Llamadas a la API local de Dolphin Anty | En su mayoría | Activar el modo de compatibilidad y cambiar la línea de Playwright |
| Puppeteer o scripts solo CDP | No | Reescribir para Playwright o esperar un núcleo Chromium |
| Selenium | No en núcleo Firefox | Reescribir para Playwright o ejecutar sobre un núcleo Chromium |

Los detalles sobre compatibilidad de endpoints y los pasos de migración están en [Migrar desde Dolphin Anty o AdsPower](/compare/move-from-dolphin-anty-or-adspower/) y [Importar desde otros navegadores](/features/import-from-other-browsers/).

## ¿Cómo debe probar un equipo una migración entre motores?

1. **Elige de cinco a diez perfiles no críticos** que representen tus proxies, tamaños de cookies y sitios habituales.
2. **Importa primero ese lote piloto** dejando intactos los originales en Dolphin Anty o AdsPower para usar ambos navegadores en paralelo.
3. **Ejecuta una autocomprobación** en el perfil nuevo y abre tus paneles de trabajo para confirmar si las cookies se mantienen o si piden volver a iniciar sesión.
4. **Valida los complementos de Firefox y los scripts de Playwright** con ese grupo antes de trasladar cientos de perfiles de producción.
5. **Ten listo el deshacer**: Mirage permite revertir un lote importado entero con un botón si el piloto requiere ajustes.

Para ver las diferencias entre motores antes de cambiar, consulta [¿Núcleo Firefox o Chromium en un navegador antidetect?](/blog/firefox-vs-chromium-core/).

## ¿De dónde salen estos datos?

- [Gecko, glosario de MDN Web Docs](https://developer.mozilla.org/en-US/docs/Glossary/Gecko)
- [Browser Extensions (WebExtensions), documentación de MDN Web Docs](https://developer.mozilla.org/en-US/docs/Mozilla/Add-ons/WebExtensions)
- [Browsers, documentación de Playwright](https://playwright.dev/docs/browsers)
- [Proyecto Camoucat (antes Camoufox)](https://camoubrowser.com/)
