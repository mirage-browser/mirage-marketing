---
slug: "browser-automation-without-code"
title: "Grabador, bloques, código o agente de IA: ¿qué automatización de navegador usar?"
seoTitle: "Grabador, bloques, código o agente IA: qué automatizar"
description: "Cuatro formas de automatizar una tarea en el navegador sin contratar a un desarrollador, para qué sirve cada una, dónde falla cada una y cómo pasar de una a otra sin empezar de cero."
answer: "Graba la tarea una vez si es corta y siempre igual. Usa bloques cuando necesite variables, esperas y condiciones. Pasa a código cuando necesite tus datos, reintentos y cientos de ejecuciones. Usa un agente de IA cuando la tarea cambie cada vez y se pueda describir con palabras, bajo límites que aprueba una persona."
updated: "2026-12-05"
published: "2026-12-05"
tags: ["automation", "no-code", "basics"]
author: "Mirage Browser"
---

## ¿Cuáles son las cuatro opciones?

| Enfoque | Bueno para | Falla cuando |
|---|---|---|
| Grabador | Pasos cortos e idénticos | Cambia el diseño de la página o los pasos se ramifican |
| Bloques | Variables, esperas, condiciones, un CSV de entradas | La lógica supera una pantalla de pasos |
| Código | Datos de tus sistemas, reintentos, escala | Nadie del equipo puede mantenerlo |
| Agente de IA | Tareas distintas cada vez | La tarea exige resultados exactos y repetibles |

No son rivales. La mayoría de los equipos usan dos o tres para trabajos distintos.

## ¿Por qué se rompen los scripts grabados?

Un grabador apunta cómo encontró cada elemento. Si usó una posición o una ruta CSS larga, un pequeño rediseño lo rompe. Los grabadores que prefieren un rol y un nombre visible, como "el botón llamado Find", duran mucho más. El propio generador de pruebas de Playwright funciona así, y también los escenarios de Mirage: un clic grabado se convierte en un paso que busca primero un rol y un nombre.

## ¿Cuándo ganan los bloques a una grabación?

Cuando la misma tarea se ejecuta con entradas distintas. Un escenario con la variable `order` y una tabla de datos con números de pedido se ejecuta una vez por fila:

```json
{ "type": "fill", "target": { "label": "Order number" }, "value": "{{order}}" }
```

Las esperas importan tanto como los clics. Un paso que espera una URL o un elemento es lo que impide que el flujo haga clic antes de que la página esté lista.

## ¿Cuándo toca pasar a código?

Cuando necesitas leer de una base de datos, llamar a tu propia API, reintentar con esperas crecientes o ejecutar en muchas máquinas. Cambiar no debería significar empezar de cero: una buena herramienta exporta los bloques como código. En Mirage **Exportar** escribe el escenario como Playwright para TypeScript o Python, con la misma búsqueda de elementos y entrada humanizada, así que un desarrollador continúa donde se quedaron los bloques.

## ¿Dónde encaja un agente de IA?

Donde los pasos no se pueden escribir de antemano: "busca la factura del mes pasado en la web de cada proveedor y descárgala". Un agente lee la página y decide. Esa flexibilidad también es el riesgo: una página puede contener instrucciones dirigidas al agente. Dale un perfil separado, dominios permitidos y aprobación para pagos y credenciales, y lee su diario.

## ¿Puedo programar cualquiera de ellas?

Sí. Un escenario puede repetirse cada N minutos o en los días de la semana que elijas mientras la app está abierta. Para un servidor sin escritorio, usa el ejecutor headless. Los fallos pueden ir a un webhook o a Telegram, para que un flujo roto no falle en silencio durante una semana.

Empieza aquí: [escenarios sin código](/features/no-code-scenarios/), [SDK de automatización](/features/automation-sdk/) y [agentes de IA](/features/ai-agents-mcp/).

## ¿De dónde salen estos datos?

- [Test generator, Playwright docs](https://playwright.dev/docs/codegen)
- [LLM01:2025 Prompt Injection, OWASP GenAI Security Project](https://genai.owasp.org/llmrisk/llm01-prompt-injection/)
