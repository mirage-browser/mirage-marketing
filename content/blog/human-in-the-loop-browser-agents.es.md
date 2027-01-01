---
slug: "human-in-the-loop-browser-agents"
title: "¿Cómo diseñar controles human-in-the-loop para agentes de navegador?"
seoTitle: "Controles human-in-the-loop para agentes de navegador"
description: "Cómo crear controles human-in-the-loop para un agente de navegador: dominios permitidos, clases de acción, modo protegido, pausa de 1 s y Telegram."
answer: "Un agente de IA en el navegador te ayuda a probar tu propio producto. En Mirage Browser decides qué sitios puede visitar el agente y qué acciones requieren tu aprobación. Pídele una captura de pantalla y compara lo que aparece en la página con el resultado esperado."
updated: "2026-12-22"
published: "2026-12-07"
tags: ["ai-agents", "mcp", "security"]
author: "Mirage Browser"
---

Cambia las reglas en la [demostración de políticas de Mirage Browser](/#agent-policy) para ver qué pasos simulados se permiten, cuáles esperan tu aprobación y cuáles se bloquean.

## ¿Por qué los controles human-in-the-loop deben estar fuera del modelo?

Un modelo de lenguaje lee tus instrucciones y el texto de las páginas web en el mismo contexto. OWASP clasifica tanto la inyección de prompts (LLM01) como la autonomía excesiva (LLM06) entre los principales riesgos en aplicaciones con LLM: si un texto no fiable de la página pide al modelo pulsar un botón de pago o entregar acceso, la redacción del prompt por sí sola no es un límite de seguridad fiable.

En Mirage Browser, el texto de la página llega al agente marcado como no fiable, mientras que la aplicación de reglas ocurre dentro del servidor MCP del propio navegador. Las políticas deciden qué se ejecuta antes de completar un clic, navegación o petición de página. Para la base de amenazas, consulta [¿Cómo doy un navegador a un agente de IA sin darle todo?](/blog/ai-agent-browser-safety/).

## ¿Cómo reducen el impacto las listas de dominios y plantillas?

Cada perfil que el agente pueda tocar recibe su propia política; los perfiles sin política siguen cerrados. Partir de una plantilla (**Prudente**, **Solo lectura** o **Acceso total**) copia sus reglas únicamente en ese perfil, de modo que endurecer una tarea nunca relaja otra.

1. Enumera solo los sitios necesarios para la tarea en **Dominios permitidos**, uno por línea: patrones con comodín como `*.example.com` incluyen subdominios.
2. Configura **Otros dominios** para preguntar o denegar, evitando que un enlace suelto o una redirección lleven al agente a otro sitio.
3. Deja activado **Preguntar antes de sitios nuevos**: un sitio ajeno a la tarea espera tu permiso, y los bancos y servicios de salud conocidos quedan cerrados si no están en la lista.
4. Añade topes de sesión en **Acciones por minuto**, **Sesión, minutos** y **Pestañas** para que un bucle errático se detenga solo.

## ¿Qué clases de acción deben permitir, preguntar o denegar?

No toda acción merece una interrupción. La navegación rutinaria dentro de un sitio permitido debe fluir, mientras que los pasos irreversibles o sensibles se detienen en un límite. Mirage divide las acciones arriesgadas del navegador en nueve clases, cada una fijada en **Permitir**, **Preguntar** o **Denegar**:

| Clase de acción | Valor típico (Prudente) | Regla recomendada en producción |
|---|---|---|
| Pago | Preguntar | Preguntar (nunca autopermitir) |
| Credenciales | Preguntar | Preguntar (nunca autopermitir) |
| Concesiones de acceso y autorización de apps | Preguntar | Preguntar |
| Envío de mensajes | Preguntar | Preguntar, o denegar en tareas de lectura |
| Exportación de sesión | Preguntar | Denegar salvo necesidad explícita |
| Descargas | Permitir | Permitir en dominios de confianza, si no preguntar |
| Subidas y borrado | Denegar | Denegar por defecto; preguntar solo si hace falta |

Cuando las acciones de bajo riesgo fluyen sin avisos constantes, las personas sí prestan atención cuando aparece una tarjeta de confirmación.

## ¿Qué detecta el modo protegido que las reglas de clics pasan por alto?

Un agente engañado por una página no siempre necesita un clic sospechoso: puede hacer que el propio JavaScript de la página envíe directamente una petición `POST`, `PUT` o `DELETE`. Las comprobaciones a nivel de clic no verían qué cambia esa petición.

Con el **modo protegido** activado mientras hay un agente conectado, Mirage retiene cada petición de la página que cambia estado (cualquiera distinta de `GET`) y muestra una tarjeta con el método HTTP, el host, la ruta sin IDs y el nombre de la operación. En plataformas de anuncios y redes sociales conocidas, las peticiones de lectura pasan con normalidad mientras que acciones como lanzar una campaña o subir un presupuesto quedan siempre retenidas. Si un endpoint seguro se dispara a menudo, *Permitir siempre esta solicitud* lo guarda en **Solicitudes permitidas** del perfil, lista que puedes vaciar en cualquier momento.

## ¿Cómo evitar la fatiga de aprobaciones sin frenar el trabajo real?

La fatiga de aprobaciones aparece cuando cada paso menor abre un diálogo: la persona responde por inercia sin leer. Mirage separa las pausas rutinarias de los umbrales críticos en **Agentes › Aprobaciones**:

- Cada tarjeta indica la **acción**, el **sitio** y el **objetivo declarado por el agente**. Pulsa `A` para permitir o `D` para rechazar con una nota que llega directo al agente.
- Para pasos repetidos de bajo riesgo, *Permitir estos pasos durante 10 min* deja terminar la ejecución sin interrupciones continuas.
- Para **pagos, credenciales y concesiones de acceso** no hay pase de 10 minutos: cada acción se confirma una a una **manteniendo pulsado el botón durante un segundo**, forzando una pausa deliberada.
- Cualquier solicitud sin respuesta **caduca y se rechaza automáticamente tras 15 minutos** (un equipo puede fijar de 1 a 60), cerrando en modo seguro si te alejas del equipo.

## ¿Cómo cierran el ciclo las alertas de Telegram y el diario?

No tienes que vigilar la ventana de escritorio mientras trabaja un agente. Conecta un [bot de Telegram](/features/telegram-bot/) para recibir avisos de pasos en espera en el móvil: cada alerta incluye el botón **Rechazar**, y activar **Permitir pasos de agentes desde Telegram** añade **Allow once** (exigiendo nombres de sitio y perfil en los mensajes para verificar qué apruebas). Pagos, cambios de credenciales, concesiones de acceso y otros pasos que se confirman uno por uno nunca se aprueban desde Telegram; para eso debes abrir Mirage.

En **Agentes › Registro** puedes ver qué herramientas usó el agente y la decisión sobre cada llamada, incluidas las que se bloquearon. Para revisar qué apareció en pantalla, activa la [grabación de la sesión](/features/session-recordings/) en el perfil de prueba antes de empezar. Consulta cómo configurar la conexión en [agentes de IA y MCP](/features/ai-agents-mcp/).

## ¿De dónde salen estos datos?

- [LLM01:2025 Prompt Injection, OWASP GenAI Security Project](https://genai.owasp.org/llmrisk/llm01-prompt-injection/)
- [LLM06:2025 Excessive Agency, OWASP GenAI Security Project](https://genai.owasp.org/llmrisk/llm06-excessive-agency/)
- [Architecture, especificación Model Context Protocol](https://modelcontextprotocol.io/specification/latest/architecture)
