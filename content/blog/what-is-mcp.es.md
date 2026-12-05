---
slug: "what-is-mcp"
title: "¿Qué es MCP y cómo conecta un agente de IA a un navegador?"
description: "El Model Context Protocol en palabras sencillas: hosts, clientes y servidores, qué expone un servidor, por qué el servidor decide lo que puede hacer un agente y cómo un navegador se convierte en servidor MCP."
answer: "MCP, el Model Context Protocol, es un estándar abierto que permite a una aplicación de IA llamar a herramientas de otros programas. La aplicación, como Claude o Cursor, es el host; cada programa con el que habla es un servidor. Si el navegador es servidor MCP, el agente abre páginas, lee y hace clic, y el navegador filtra las llamadas."
updated: "2026-12-05"
published: "2026-12-05"
tags: ["ai-agents", "mcp", "basics"]
author: "Mirage Browser"
---

## ¿Por qué hacía falta MCP?

Antes, cada aplicación de IA escribía su propio conector para cada herramienta. Un plugin de navegador para un asistente no funcionaba en otro. MCP da a ambos lados un solo protocolo: una herramienta escrita una vez como servidor MCP funciona en cualquier host MCP, y un host gana capacidades añadiendo servidores en lugar de código nuevo.

## ¿Quién es quién en MCP?

| Parte | Papel | Ejemplo |
|---|---|---|
| Host | La aplicación de IA que usa la persona; gestiona el consentimiento y el modelo | Claude Desktop, Claude Code, Cursor |
| Cliente | Una conexión dentro del host, una por servidor | La crea el host por ti |
| Servidor | Un programa que expone herramientas, recursos y prompts | Un navegador, una base de datos, un sistema de archivos |

Los mensajes son JSON-RPC. Un servidor local suele ejecutarse como un proceso que inicia el host y se comunica por la entrada y salida estándar; a uno remoto se llega por HTTP.

## ¿Qué expone un servidor?

- **Herramientas**: acciones con argumentos tipados, como `navigate` o `click`. El modelo decide cuándo llamarlas.
- **Recursos**: datos que el host puede leer, como un archivo o una instantánea de la página.
- **Prompts**: instrucciones preparadas que una persona puede elegir.

La especificación también dice que los servidores no deben ver toda la conversación ni verse entre sí: el host pasa a cada servidor solo lo que necesita.

## ¿Quién decide qué puede hacer el agente?

Dos sitios, y los dos importan. El host pregunta a la persona antes de conectar un servidor y puede preguntar antes de las llamadas a herramientas. El servidor decide qué puede hacer cada llamada en su propio terreno. En un navegador la segunda es la comprobación más fuerte, porque solo el navegador sabe qué perfil, sitio y acción toca una llamada. A un modelo lo puede convencer un texto de la página; a la política de un servidor, no.

## ¿Cómo se convierte un navegador en servidor MCP?

La app del navegador arranca en modo MCP cuando el host la lanza y enumera las herramientas del navegador. Con Mirage, una línea en Claude Code:

```sh
claude mcp add mirage -- "/Applications/Mirage Browser.app/Contents/MacOS/Mirage Browser" --mcp
```

Después el agente puede llamar a `list_profiles`, `open_profile`, `navigate`, `snapshot`, `click` y `fill`. Cada llamada se comprueba contra la política del perfil: dominios permitidos, qué acciones arriesgadas esperan a una persona y límites. Los perfiles sin política siguen cerrados para los agentes, y cada llamada queda escrita en un diario.

## ¿Es seguro MCP?

El protocolo transporta llamadas; la seguridad viene de lo que imponen hosts y servidores. Da al agente lo mínimo que necesita, mantén las acciones arriesgadas bajo aprobación y lee el diario. Más en [¿Cómo doy un navegador a un agente de IA sin darle todo?](/blog/ai-agent-browser-safety/) y en la página [agentes de IA y MCP](/features/ai-agents-mcp/).

## ¿De dónde salen estos datos?

- [Architecture, Model Context Protocol specification](https://modelcontextprotocol.io/specification/latest/architecture)
- [LLM01:2025 Prompt Injection, OWASP GenAI Security Project](https://genai.owasp.org/llmrisk/llm01-prompt-injection/)
