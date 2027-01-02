---
slug: "auditing-ai-agent-browser-sessions"
title: "¿Cómo auditar qué hizo un agente de IA en un navegador?"
description: "El chat del modelo omite peticiones de red y llamadas denegadas. Combina un diario MCP con grabaciones cifradas de la caja negra para auditar sesiones."
answer: "No dependas solo del resumen del chat de un agente de IA, porque omite peticiones de red en segundo plano, redirecciones e intentos bloqueados. Combina un diario de llamadas MCP —hora, cliente, perfil, herramienta, argumentos y decisión— con una grabación cifrada de la caja negra con páginas, clics, capturas y HAR."
published: "2026-12-07"
updated: "2026-12-07"
tags: ["ai-agents", "mcp", "security", "recordings"]
author: "Mirage Browser"
---

## ¿Por qué los registros del chat del modelo no bastan para auditar?

Una transcripción del chat solo muestra lo que el modelo de lenguaje decidió invocar y cómo resumió el resultado. Pasa por alto la mayor parte de lo que ocurrió realmente dentro del navegador:

- Peticiones en segundo plano XHR, `fetch` y WebSocket lanzadas por scripts de la página.
- Redirecciones HTTP, errores de API 4xx/5xx y avisos de consola.
- Llamadas a herramientas que el servidor MCP bloqueó o que caducaron esperando aprobación humana, si el modelo siguió adelante.
- Qué se renderizaba de forma visible en pantalla cuando el agente pulsó un botón.

Si una página engañó al modelo con inyección de prompts o una API falló en silencio, el registro del chat rara vez contiene pruebas suficientes para explicar por qué se restringió una cuenta o falló un pedido.

## ¿Qué registra un diario de llamadas MCP?

Una pista de auditoría empieza en la frontera entre el cliente y el navegador. En Mirage, **Agentes › Registro** registra cada llamada a herramienta MCP hecha por cualquier cliente, con independencia de la memoria del modelo:

| Campo | Qué te muestra |
|---|---|
| Marca de tiempo | Orden exacto y ritmo de las llamadas |
| Cliente | Qué host MCP (Claude, Cursor, Codex) envió la petición |
| Perfil | Qué perfil aislado del navegador tocó la llamada |
| Herramienta y argumentos | Acción (`navigate`, `click`, `fill`, `snapshot`) y parámetros objetivo |
| Decisión | Permitida, denegada por política o límite, o caducada sin aprobación |

Las entradas denegadas y caducadas suelen ser la señal más clara en una revisión: muestran si un agente sondeó dominios no permitidos o intentó una acción restringida como exportar una sesión o enviar credenciales.

## ¿Qué añaden las grabaciones cifradas de la caja negra?

El diario MCP responde *qué pidió el agente que hiciera el navegador*. Las grabaciones cifradas de la caja negra responden *qué hicieron realmente la página y la red*.

Cuando la grabación está activada en un perfil o plantilla en Mirage, el reproductor alinea todo en una sola línea de tiempo:

- **Momentos**: puntos de inflexión detectados durante la sesión, más cualquier marca con atajo (`Ctrl+Shift+M` / `Cmd+Shift+M`) con capturas.
- **Solicitudes y Conexiones**: cada petición HTTP y conexión WebSocket, filtrable por host, método o estado de error, con exportación **Guardar HAR** en formato HAR 1.2.
- **Actividad de la página**: mensajes de consola, errores en tiempo de ejecución y diálogos del navegador.
- **Captura de pantalla y Reproducción de la página**: qué apareció en pantalla y una reconstrucción estática del DOM sin scripts.
- **Agente**: los pasos del agente alineados junto a los eventos de la página y la red.

Lee más en [grabaciones de sesión](/features/session-recordings/) y [¿Qué es un archivo HAR?](/blog/what-is-a-har-file/).

## ¿Cómo realizar una revisión tras un incidente paso a paso?

1. Abre **Agentes › Registro**, filtra por el perfil y el rango horario, y revisa primero las decisiones `deny` o `expired`.
2. Abre la grabación correspondiente en **Grabaciones** y salta a la pestaña **Momentos** o **Agente** alrededor de la hora del paso inesperado.
3. Cambia a **Solicitudes**, filtra estados `4xx`/`5xx` o hosts desconocidos y consulta el mapa **API** para ver qué endpoints se llamaron.
4. Exporta un HAR limpio o el mapa **API** en Markdown si los ingenieros necesitan investigar un fallo del backend sin recibir tus cookies.
5. Endurece **Dominios permitidos** o las reglas de acciones arriesgadas en la política del perfil antes de volver a poner al agente a trabajar.

## ¿Cómo se tratan los campos sensibles dentro de las grabaciones?

Las pistas de auditoría no deben crear una segunda fuga de seguridad. En Mirage, las contraseñas y los números de tarjetas bancarias se enmascaran dentro del navegador, y **Ocultar los valores de todos los campos** oculta el resto de campos de formulario cuando está activado. Cada grabación de la caja negra se cifra con la clave del dispositivo local y nunca sale de tu equipo, y **Guardar HAR** oculta las cabeceras `Cookie`, `Set-Cookie` y `Authorization` salvo que marques explícitamente **Con cookies y tokens**.

## ¿De dónde salen estos datos?

- [Guide to Computer Security Log Management, NIST SP 800-92](https://csrc.nist.gov/pubs/sp/800/92/final)
- [HTTP Archive (HAR) format, borrador W3C](https://w3c.github.io/web-performance/specs/HAR/Overview.html)
- [Architecture, especificación Model Context Protocol](https://modelcontextprotocol.io/specification/latest/architecture)
