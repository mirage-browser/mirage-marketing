---
slug: "telegram-bot"
title: "¿Cómo recibir alertas de perfiles de navegador en Telegram?"
description: "Conecta tu propio bot de Telegram a Mirage para saber cuándo un perfil falla, un proxy cae, termina un escenario o un agente de IA espera, y rechaza o permite el paso del agente desde el chat."
answer: "Crea un bot con BotFather, pega su token en Mirage y pulsa Start. Mirage te escribe cuando un perfil arranca o falla, un proxy cae, termina un escenario o un agente de IA espera una decisión. Puedes rechazar el paso del agente desde el chat. El bot es tuyo y el servidor de Mirage nunca ve los mensajes."
updated: "2026-12-05"
order: 12
demo: "telegram"
---

## ¿Cómo conecto un bot?

1. En Telegram abre @BotFather, envía `/newbot`, ponle un nombre y copia el token.
2. En Mirage abre **Automatización › Integraciones**, busca **Bot de Telegram**, pega el token y pulsa **Conectar el bot**.
3. Abre el enlace que muestra Mirage y pulsa **Start**. El chat aparece en **Chats que reciben mensajes**.

Se pueden vincular hasta cinco chats, grupos incluidos. Usa un bot distinto para cada equipo: Telegram entrega los mensajes de un bot a un solo programa.

## ¿Qué dicen los mensajes?

Por defecto solo lo que pasó: "A profile started.", "An agent waits for your decision in Mirage." Telegram guarda todo lo que envía un bot, así que los nombres se quedan en tu equipo hasta que activas **Mostrar nombres en los mensajes**. Nunca se envían capturas de pantalla ni la dirección completa de la página.

## ¿Puedo aprobar el paso de un agente de IA desde el chat?

Cada mensaje sobre un paso en espera tiene un botón **Rechazar**. **Permitir pasos de agentes desde Telegram** añade **Allow once**, y exige nombres en los mensajes, para que decidas por lo que ves. Los pagos, los cambios de credenciales, las concesiones de acceso y otros pasos que Mirage confirma uno por uno nunca se permiten desde Telegram: para eso, abre Mirage. Cada decisión queda en el [diario del agente](/features/ai-agents-mcp/) con el nombre de Telegram de la persona.

## ¿Qué eventos puedo elegir?

| Evento | Mensaje de ejemplo |
|---|---|
| Perfil iniciado o detenido | Un perfil se inició. |
| Perfil falló | Un perfil falló, con el motivo si los nombres están activados |
| Proxy caído | Un perfil perdió su proxy, con el fallo |
| Escenario terminado | Un escenario salió bien o falló |
| Agente en espera | Un agente espera tu decisión, con Decline |

## ¿Dónde funciona el bot?

En tu equipo, dentro de Mirage, mientras la aplicación está abierta. Mirage habla directamente con Telegram. Si Telegram está bloqueado en tu red, el bot no funciona allí, y los eventos de ese tiempo no se envían después.

## ¿Cómo lo detengo?

`/stop` en un chat lo desvincula. **Desconectar** en Mirage olvida el token y todos los chats; borra el bot en BotFather si ya no lo necesitas.

Para eventos en tus propios sistemas, usa [webhooks](/features/webhooks/). Guía completa: [bot de Telegram](/docs/automation/telegram/).
