---
slug: "antidetect-browser-firefox-and-chromium"
title: "¿Por qué un navegador antidetect necesita un núcleo Firefox y uno Chromium?"
seoTitle: "Por qué un antidetect necesita Firefox y Chromium"
description: "Por qué Mirage se construye alrededor de dos motores de navegador, qué se mantiene igual para un perfil en cualquiera de ellos, qué cambia y en qué punto está hoy el núcleo Chromium."
answer: "Porque el trabajo es distinto. Las extensiones de Chrome, Puppeteer, Selenium y los sitios probados sobre todo en Chrome necesitan Chromium. Quien usa Playwright o quiere un motor distinto al de su nicho tiene Firefox. Hoy los perfiles de Mirage funcionan en un núcleo Firefox; el núcleo Chromium se construye con los mismos principios y aún no se ofrece."
updated: "2026-12-05"
published: "2026-12-05"
tags: ["engine", "choosing"]
author: "Mirage Browser"
---

## ¿Por qué no un solo motor?

Cada motor cierra algunas puertas. Un navegador basado en Chromium ejecuta extensiones de Chrome y habla el Chrome DevTools Protocol, así que Puppeteer, Selenium y la mayoría de los scripts existentes funcionan con él. Un navegador basado en Firefox se puede modificar a fondo desde el código abierto y se distingue de la multitud de navegadores Chromium. Un producto con un solo motor pide renunciar a una de estas cosas. Hay una tabla comparativa en [¿Núcleo Firefox o Chromium en un navegador antidetect?](/blog/firefox-vs-chromium-core/). Consulta qué productos ofrecen Firefox hoy en [navegadores antidetect basados en Firefox](/blog/firefox-based-antidetect-browsers/).

## ¿Qué es igual en ambos núcleos de Mirage?

El modelo de perfil no depende del motor:

- **Cambios dentro del motor.** Los valores de la huella se cambian en el código C++ del navegador y se entregan al arrancar, no los sobrescriben scripts en la página. Por qué importa está en [¿Cómo cambia la huella un navegador antidetect?](/blog/engine-level-fingerprint-spoofing/).
- **Un dispositivo completo, no valores al azar.** Un perfil recibe un dispositivo grabado de un ordenador real, y dos de tus perfiles nunca reciben el mismo dispositivo con las mismas fuentes y voces.
- **El sistema de tu ordenador por defecto.** Las fuentes, los emoji y los gráficos los dibuja tu ordenador, así que un perfil de otro sistema es posible, pero el editor avisa.
- **La red decide el lugar.** La zona horaria, el idioma y las coordenadas siguen a la salida del proxy, y WebRTC va por el proxy o está desactivado.
- **Las mismas herramientas.** Proxies, cookies, el SDK, los agentes de IA, el sincronizador y los escenarios funcionan con un perfil en cualquier núcleo.

## ¿En qué se diferencian?

| | Núcleo basado en Firefox | Núcleo basado en Chromium |
|---|---|---|
| Se presenta como | Firefox | Un navegador Chromium |
| Extensiones | Complementos de Firefox | Extensiones de Chrome |
| Automatización | Playwright | Playwright, Puppeteer, Selenium, CDP |
| Estado en Mirage | Listo, por defecto en cada perfil | En desarrollo, aún no se ofrece |

El motor se elige al crear el perfil y no se puede cambiar después. Una huella pertenece a su motor: un perfil que dice ser Chrome mientras funciona con el interior de Firefox se contradice.

## ¿En qué punto está hoy el núcleo Chromium?

Con honestidad: no está publicado. La aplicación está lista para él: perfiles, arranque, proxies, grabaciones, el agente y las conexiones de Puppeteer están hechos para ambos motores. El núcleo en sí tiene que compilarse desde el código fuente con nuestros cambios y superar las pruebas en Linux, Windows y macOS. Hasta entonces, todos los perfiles de Mirage funcionan con Firefox, y un flujo que no puede prescindir de extensiones de Chrome o de Puppeteer necesita por ahora un producto basado en Chromium. Lo que ya está hecho aparece en el [resumen de diciembre de 2026](/changelog/2026-12/).

Cuando se publique, el campo **Navegador** de **Nuevo perfil** ofrecerá Chrome, y el primer perfil Chrome descargará el núcleo en segundo plano.

## ¿Qué núcleo elijo cuando estén los dos?

1. Haz una lista de las extensiones y herramientas de automatización sin las que no puedes trabajar. Extensiones de Chrome o Puppeteer significan Chromium.
2. Comprueba cómo se comportan en cada motor los sitios con los que trabajas.
3. Prefiere el motor que usa la mayor parte de tu público, salvo que tengas un motivo para distinguirte.
4. Crea unos pocos perfiles en el nuevo motor y úsalos una semana antes de mover todo.

## ¿Puedo pasar un perfil de un núcleo a otro?

No. Pasarlo cambiaría toda la huella de golpe, y los sitios verían otro navegador en la misma cuenta. Crea un perfil nuevo en el otro motor e inicia sesión allí. Qué se conserva cuando un perfil cambia de motor, y qué no, está en [migrar perfiles entre motores de navegador](/blog/migrating-profiles-between-browser-engines/).

## ¿De dónde salen estos datos?

- [Proyecto Camoucat (antes Camoufox)](https://camoubrowser.com/)
- [The Chromium Projects](https://www.chromium.org/Home/)
- [Chrome DevTools Protocol](https://chromedevtools.github.io/devtools-protocol/)
- [Gecko, glosario de MDN Web Docs](https://developer.mozilla.org/en-US/docs/Glossary/Gecko)
