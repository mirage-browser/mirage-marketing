---
slug: "sandbox-profiles-for-ai-agents"
title: "¿Cómo aislar las cookies y sesiones que usan los agentes de IA?"
description: "Mantén a los agentes de IA fuera de tu navegador principal. Usa perfiles por tarea con cookies, almacenamiento, proxies, sesiones de un uso y MCP."
answer: "Ejecuta cada tarea de un agente de IA en su propio perfil con cookies, almacenamiento, cuenta dedicada y proxy separados, en lugar de tu navegador diario. Deja fuera gestores de contraseñas globales, usa perfiles de un solo uso para lecturas sueltas y aplica políticas MCP."
published: "2026-12-07"
updated: "2026-12-07"
tags: ["ai-agents", "mcp", "security"]
author: "Mirage Browser"
---

## ¿Cuál es el impacto de ejecutar un agente en tu navegador principal?

Tu navegador de cada día ya guarda cookies de sesión activas para el correo personal y del trabajo, paneles en la nube, portales de pago, repositorios Git y un gestor de contraseñas desbloqueado. Como un agente de navegador actúa dentro de cualquier sesión ya abierta, no necesita tu contraseña maestra para leer mensajes privados, cambiar ajustes de recuperación o lanzar una compra. Una instrucción mal interpretada o una inyección de prompts en una página no fiable alcanza cada pestaña y cookie guardada en ese navegador.

## ¿Qué lleva un perfil de agente con mínimo privilegio?

Da a cada flujo de agente su propio perfil de navegador construido con el principio de mínimo privilegio:

| Capa | Navegador diario | Perfil aislado de agente |
|---|---|---|
| Cookies y almacenamiento local | Compartidos entre sitios personales y de trabajo | Solo cookies y almacenamiento de la tarea |
| Cuentas | Inicios de sesión personales y de administrador | Cuenta dedicada limitada al trabajo |
| Gestor de contraseñas | Bóveda global desbloqueada | Ninguna bóveda global de contraseñas conectada |
| Salida de red | Tu IP y ubicación principales | Proxy dedicado acorde a la región de la tarea |
| Extensiones | Complementos cotidianos | Solo lo que el flujo necesita |

En Mirage, los perfiles no comparten nada entre sí salvo que exportes o importes datos explícitamente, y un agente conectado por MCP nunca ve contraseñas guardadas directamente.

## ¿Cuándo elegir un perfil de agente desechable o persistente?

No toda tarea necesita que sus cookies sobrevivan hasta mañana:

- **Usa un perfil de un solo uso (desechable)** para investigación rápida, consultar páginas públicas o abrir enlaces no fiables. Mirage borra el perfil de un solo uso junto con sus cookies, almacenamiento e historial en cuanto lo cierras, así que nada pasa a la siguiente ejecución.
- **Usa un perfil persistente** cuando un agente repite un flujo en un portal que exige una sesión duradera, verificación en dos pasos o preferencias del espacio de trabajo. Mantén cada cliente o proyecto en su propio perfil persistente y activa **Proteger contra eliminación** en perfiles importantes para que un script o llamada accidental no los borre.

## ¿Cómo refuerzan el aislamiento las políticas MCP?

Las cookies separadas impiden que el agente llegue a cuentas fuera del perfil; las políticas impiden que abuse de las cuentas que están dentro del perfil.

En Mirage, **un perfil sin política sigue cerrado para los agentes**: el servidor MCP rechaza abrirlo y las claves de agente reciben `403` desde la Local API. Para cada perfil que un agente pueda usar, configura **Agentes › Políticas**:

- **Dominios permitidos**: enumera hosts exactos o `*.example.com`, y pon **Otros dominios** en preguntar o denegar para que un enlace en la página no lleve al agente a un sitio desconocido.
- **Acciones arriesgadas**: permitir, preguntar o denegar por categoría: pagos, credenciales, envío de mensajes, exportación de sesión, autorización de apps, concesiones de acceso, subidas, descargas y borrado.
- **Modo protegido**: retiene peticiones de la página que cambian estado mientras hay un agente conectado, impidiendo que scripts de la página lancen cambios en silencio sin pasar por reglas de clic.
- **Límites**: topes de acciones por minuto, duración de sesión en minutos y pestañas abiertas.

Consulta [¿Cómo doy un navegador a un agente de IA sin darle todo?](/blog/ai-agent-browser-safety/) y [perfiles de navegador](/features/browser-profiles/) para ver todas las opciones de configuración.

## ¿Cómo configurar limpiamente un perfil separado para agente?

1. Crea un perfil desde una plantilla limpia en Mirage con su propio proxy y cero sesiones personales.
2. Inicia sesión manualmente solo en la cuenta de servicio dedicada que el agente necesita para esa tarea.
3. Abre **Agentes › Políticas** y asigna una política **Prudente** o **Solo lectura** con **Dominios permitidos** explícitos.
4. Vigila la primera ejecución en **Agentes › Aprobaciones** y **Agentes › Registro** antes de confiar en sesiones largas.

## ¿De dónde salen estos datos?

- [LLM06:2025 Excessive Agency, OWASP GenAI Security Project](https://genai.owasp.org/llmrisk/llm06-excessive-agency/)
- [Least privilege, glosario de NIST CSRC](https://csrc.nist.gov/glossary/term/least_privilege)
- [Same-origin policy, MDN Web Docs](https://developer.mozilla.org/en-US/docs/Web/Security/Same-origin_policy)
