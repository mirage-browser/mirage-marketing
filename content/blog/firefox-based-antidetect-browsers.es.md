---
slug: "firefox-based-antidetect-browsers"
title: "¿Qué navegadores antidetect se basan en Firefox?"
seoTitle: "Navegadores antidetect con Firefox: versiones, planes y API"
description: "Cinco productos que hoy permiten crear perfiles Firefox, por versión, plan gratuito y API, y dos que dejaron Firefox. Comprobado en diciembre de 2026."
answer: "A 26 de diciembre de 2026, AdsPower, AliasMode, BitBrowser, Kameleo y MoreLogin permiten crear perfiles basados en Firefox. AliasMode, BitBrowser, Kameleo y MoreLogin indican Firefox y API en su plan gratuito. Multilogin y Donut Browser ya no ofrecen Firefox para perfiles nuevos. Mirage se construye sobre Firefox, pero aún no ha salido."
updated: "2026-12-26"
published: "2026-12-26"
tags: ["choosing", "engine"]
author: "Mirage Browser"
---

## ¿En qué productos puedo crear hoy un perfil Firefox?

Hacemos Mirage, así que lee esto como la lista de un fabricante y comprueba las páginas enlazadas. Todo lo que decimos de los demás viene de sus propias páginas, consultadas el 26 de diciembre de 2026. No instalamos los productos. El orden es alfabético, y el nuestro va al final porque aún no ha salido.

| Navegador | Versión de Firefox que indica | Firefox en el plan gratuito | API en el plan gratuito | Funciona en |
|---|---|---|---|---|
| AdsPower | 159 en Windows y macOS | La tabla de precios no lo deja claro | No | Windows, macOS, Linux |
| AliasMode | 159 | Sí, perfiles sin límite | Sí | Windows, macOS, Linux |
| BitBrowser | No la indica | Sí, 10 | Sí | Windows, macOS |
| Kameleo | 162 | Sí, 2 navegadores a la vez, 300 minutos al mes | Sí | Windows, macOS, Docker |
| MoreLogin | No la indica | Sí, 2 perfiles | Sí | Windows, macOS, Linux |
| Mirage | Aún no ha salido | Previsto | Prevista | Primero macOS y Linux |

La lista no es completa. Hay productos más pequeños que también ofrecen Firefox, y algunos solo lo mencionan en un plan de pago.

## ¿Qué navegadores antidetect han dejado Firefox?

Dos cambios de este año sorprenden a quien sigue análisis antiguos:

- **Multilogin.** Desde la versión 12.19, del 1 de diciembre de 2026, ya no se pueden crear ni clonar perfiles Stealthfox, los basados en Firefox. Los perfiles nuevos funcionan con su navegador basado en Chromium.
- **Donut Browser.** Su registro de cambios pone fin a la compatibilidad con Camoufox, su motor Firefox, en la versión 0.28.0, del 8 de julio de 2026. Ahora el proyecto menciona un solo motor, un fork de Chromium.

GoLogin, Dolphin Anty, Octo Browser e Incogniton describen sus navegadores como basados en Chromium. La página de Nstbrowser menciona Firefox, pero su guía dice que los perfiles solo funcionan con su núcleo Chrome.

## ¿Por qué querría un núcleo Firefox?

- **Es otro grupo.** La mayoría de los productos antidetect funciona sobre Chromium. Un perfil Firefox no comparte el motor con ellos.
- **No hay Client Hints.** Firefox no envía cabeceras `Sec-CH-UA`, así que hay un conjunto de valores menos que mantener coherente. Más en [User-Agent Client Hints](/blog/user-agent-vs-client-hints/).
- **El motor es abierto.** El fabricante puede cambiar valores en el código del propio navegador. Pregunta si lo hace ahí o con scripts en la página: la [diferencia importa](/blog/engine-level-fingerprint-spoofing/).
- **Pruebas sitios.** Una prueba en Firefox encuentra fallos que ningún navegador Chromium muestra.

Firefox no hace invisible a nadie. Lo usa menos gente que Chrome, así que en algunos sitios un visitante con Firefox llama más la atención.

## ¿Cuándo es mejor Chromium?

Cuando tu trabajo depende de extensiones de Chrome, de Puppeteer o de un sitio que se prueba sobre todo en Chrome. AdsPower, AliasMode, BitBrowser, Kameleo y MoreLogin ofrecen los dos motores, así que puedes decidir perfil por perfil. La comparación completa está en [Núcleo Firefox o Chromium](/blog/firefox-vs-chromium-core/).

## ¿Cómo automatizo un perfil Firefox?

No con el Chrome DevTools Protocol, que usa la mayoría de los ejemplos ya hechos. Cada fabricante documenta su propia vía:

| Navegador | Vía documentada para Firefox |
|---|---|
| AdsPower | Selenium por el puerto Marionette, Firefox 123 o posterior |
| AliasMode | Playwright, `firefox.connect()` con la dirección de su Local API |
| BitBrowser | Scripts por el protocolo BiDi, desde la versión 7.2.1 |
| Kameleo | Playwright, abierto mediante una clase auxiliar de su SDK |
| MoreLogin | No encontramos ejemplo para Firefox; pregunta antes de pagar |

Las diferencias entre los protocolos se explican en [CDP o WebDriver BiDi](/blog/cdp-vs-webdriver-bidi/).

## ¿Cómo elijo entre ellos?

1. **Compara la versión con la actual.** El propio Firefox va por la 162. Un núcleo varias versiones por detrás puede llamar la atención y no tiene las correcciones de seguridad recientes. Mira [por qué importa la versión del navegador](/blog/browser-version-in-antidetect/).
2. **Pregunta cada cuánto se actualiza.** Fíjate en las fechas de las notas de versión, no en la promesa de la portada.
3. **Ejecuta tu propio script** en un perfil Firefox durante la prueba. "API incluida" puede significar solo Chrome.
4. **Pregunta quién puede leer los perfiles en la nube.** Un perfil guarda sesiones abiertas.
5. **Piensa en la salida.** Una huella pertenece a su motor, así que un perfil Firefox no puede convertirse después en uno Chromium. El caso de Multilogin muestra que un motor puede desaparecer.

Si una sola persona escribe el código y nadie abre los perfiles a mano, puede bastar una biblioteca. Las comparamos en [Camoufox y sus alternativas](/blog/camoufox-alternatives/).

## ¿Qué ofrecerá Mirage con Firefox?

Mirage ejecuta todos los perfiles en un núcleo basado en Firefox, construido sobre el proyecto abierto Camoucat, antes llamado Camoufox. Los scripts se conectan con Playwright mediante el [SDK](/features/automation-sdk/), los agentes de IA mediante el [servidor MCP](/features/ai-agents-mcp/) integrado, y los perfiles en la nube van [cifrados de extremo a extremo](/features/cloud-sync/). El plan gratuito previsto tiene {free.profiles}, con la API incluida.

Los límites: Mirage está en desarrollo y no se puede descargar, la alfa cerrada no ha empezado y el núcleo Chromium no está listo. Si necesitas perfiles Firefox esta semana, elige uno de la tabla. Si puedes esperar, apúntate a la lista de espera en la [página de descarga](/download/).

## ¿De dónde salen estos datos?

- [Notas de versión, AdsPower](https://www.adspower.com/release/2026-11-week-4)
- [Precios, AdsPower](https://www.adspower.com/pricing)
- [Local API, Selenium con Firefox, AdsPower](https://localapi-doc-en.adspower.com/docs/K4IsTq)
- [AliasMode Firefox](https://aliasmode.com/firefox/)
- [Local API, AliasMode](https://aliasmode.com/docs/local-api/)
- [Precios, BitBrowser](https://www.bitbrowser.net/price)
- [Versión 7.2.1, BitBrowser](https://www.bitbrowser.net/updatelog/bitbrowser-7.2.1-upgrade-log)
- [Versiones de los núcleos, Kameleo](https://kameleo.io/browser-kernel-releases)
- [Planes, ayuda de Kameleo](https://help.kameleo.io/article/51-subscription-plans-overview)
- [Playwright, documentación de Kameleo](https://developer.kameleo.io/integrations/playwright/)
- [Precios, MoreLogin](https://www.morelogin.com/pricing/)
- [Crear un perfil, ayuda de MoreLogin](https://support.morelogin.com/en/articles/10198892-advanced-create)
- [Notas de versión, Multilogin](https://multilogin.com/release-notes/)
- [Registro de cambios de Donut Browser](https://github.com/donutbrowser/donutbrowser/blob/main/CHANGELOG.md)
- [Orbita, documentación de GoLogin](https://gologin.com/docs/orbita-browser)
- [Guía de perfiles, Dolphin Anty](https://docs.dolphin-anty.com/en/getting-started/guidelines-for-setting-up-a-profile-dolphin-anty)
- [Actualizaciones de Chromium, blog de Octo Browser](https://blog.octobrowser.net/chromium-updates-for-antidetect-multiaccounting-browsers)
- [Registro de cambios de Incogniton](https://docs.incogniton.com/changelog)
- [Crear un perfil, Nstbrowser](https://docs.nstbrowser.io/guide/fingerprint-browser/create.html)
- [Notas de versión, Firefox](https://www.firefox.com/en-US/firefox/notes/)
