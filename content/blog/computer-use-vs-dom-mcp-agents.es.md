---
slug: "computer-use-vs-dom-mcp-agents"
title: "¿Computer Use por capturas o herramientas MCP por DOM para agentes?"
seoTitle: "Computer Use vs MCP por DOM para agentes de navegador"
description: "Compara Computer Use por capturas y MCP por DOM: latencia, coste de tokens, saltos de diseño, inyección de prompts y cuándo combinar ambos."
answer: "Las herramientas MCP basadas en DOM son más rápidas, baratas y fiables en la mayoría de tareas web, porque el agente lee elementos estructurados y llama a click o fill por referencia sin adivinar píxeles x/y. Deja Computer Use o capturas para gráficos canvas, mapas y revisión visual."
published: "2026-12-07"
updated: "2026-12-07"
tags: ["ai-agents", "mcp"]
author: "Mirage Browser"
---

## ¿En qué se diferencian Computer Use y las herramientas MCP por DOM?

Ambos enfoques permiten que un modelo de IA maneje una página web, pero le dan ojos y manos muy distintos. Un bucle de Computer Use toma una captura de la pantalla, envía la imagen a un modelo de visión y le pide predecir coordenadas `(x, y)` y pulsaciones de teclas. Un servidor MCP basado en DOM expone herramientas estructuradas como `snapshot`, `extract`, `click`, `fill` y `select_option` que leen directamente el Document Object Model y el árbol de accesibilidad del navegador.

| Dimensión | Computer Use por capturas | Herramientas MCP por DOM |
|---|---|---|
| Qué lee el modelo | Píxeles del viewport o escritorio | Árbol de accesibilidad, roles, texto y refs |
| Cómo actúa el modelo | Clics `(x, y)` y teclado global | `click`, `fill`, `select_option` sobre el elemento |
| Carga típica por turno | Imagen PNG de alta resolución | Texto estructurado compacto |
| Alcance entre aplicaciones | Todo el escritorio sin límites extra | Acotado al perfil y los dominios permitidos |

En la práctica, los flujos en el navegador rara vez necesitan adivinar el cursor a nivel de sistema cuando el propio navegador ya conoce cada botón, etiqueta y campo de formulario de la página.

## ¿Por qué divergen tanto la latencia y el coste en tokens?

Un bucle por capturas paga un impuesto de imagen en cada paso. Incluso un solo formulario de cinco campos puede llevar diez turnos o más cuando el modelo tiene que capturar imagen, pulsar una casilla, capturar otra para confirmar el foco, escribir texto, hacer scroll y volver a capturar. Cada PNG añade miles de tokens de visión y cientos de milisegundos de codificación e inferencia.

Herramientas MCP estructuradas como `snapshot` y `extract` envían solo el texto y la estructura interactiva que el agente necesita. Una llamada `snapshot` suele sacar todos los enlaces, entradas y botones visibles con una fracción de los tokens, y `wait_for` deja que el navegador espere a que aparezca el texto en lugar de sondear con capturas repetidas.

## ¿Cómo afectan los saltos de diseño a los clics por coordenadas?

Las páginas web se mueven mientras cargan y cambian entre equipos:

- Banners de cookies, widgets de chat o anuncios tardíos empujan botones entre 40 y 120 píxeles justo antes de que caiga el clic.
- Los diseños responsivos reorganizan barras de herramientas entre anchos de portátil y escritorio.
- Los factores de escala del SO (1x frente a 2x HiDPI) desalinean las coordenadas en píxeles si el agente y el viewport discrepan en la escala.

Como las herramientas MCP por DOM resuelven un elemento en el árbol vivo del navegador en el instante en que corren `click` o `fill`, un banner desplazado o una ventana redimensionada no mandan el clic al vacío.

## ¿Cómo funciona la inyección de prompts en ambos enfoques?

Pasar de píxeles a DOM —o de DOM a píxeles— no elimina la inyección de prompts. Solo cambia dónde se esconden las instrucciones no fiables:

1. **En instantáneas de DOM y accesibilidad**, un texto hostil puede ocultarse en elementos fuera de pantalla, atributos `aria-label`, comentarios ocultos o bloques de bajo contraste que una persona jamás notaría.
2. **En capturas de Computer Use**, los atacantes dibujan diálogos falsos del sistema, avisos engañosos de «Haz clic en Permitir para continuar» o instrucciones dentro de imágenes que burlan filtros solo de texto.

Como los modelos de lenguaje no separan de forma fiable instrucciones y datos de la página, la defensa debe vivir fuera del modelo. Mirage marca el texto de la página como contenido no fiable y aplica políticas de perfil en el propio servidor MCP: dominios permitidos, aprobaciones para pagos y credenciales, límites y modo protegido para peticiones que cambian estado.

## ¿Cuándo debe un agente de navegador seguir tomando una captura?

La inspección visual sigue importando cuando el DOM no cuenta toda la historia:

- Gráficos, diagramas y paneles dibujados dentro de un elemento `<canvas>`.
- Mapas interactivos, pizarras de diseño o lienzos arrastrables sin etiquetas accesibles.
- Fallos visuales como texto superpuesto, CSS roto o botones recortados.

El patrón fiable es DOM primero con respaldo visual: ejecuta navegación, lectura y formularios mediante herramientas MCP estructuradas (`snapshot`, `extract`, `click`, `fill`), y llama a `screenshot` solo cuando un elemento carece de marcado semántico o necesitas verificar cómo se ve la página. Consulta [¿Qué es MCP?](/blog/what-is-mcp/) y [agentes de IA y MCP](/features/ai-agents-mcp/) para ver cómo implementa Mirage estas herramientas.

## ¿De dónde salen estos datos?

- [Tools, especificación Model Context Protocol](https://modelcontextprotocol.io/specification/latest/server/tools)
- [Accessibility tree, glosario de MDN Web Docs](https://developer.mozilla.org/en-US/docs/Glossary/Accessibility_tree)
- [LLM01:2025 Prompt Injection, OWASP GenAI Security Project](https://genai.owasp.org/llmrisk/llm01-prompt-injection/)
