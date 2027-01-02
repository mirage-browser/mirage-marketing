---
slug: "automate-browser-profiles-n8n-make-webhooks"
title: "¿Cómo automatizar perfiles con n8n, Make y webhooks?"
description: "Conecta webhooks de perfiles Mirage a n8n y Make, verifica la cabecera HMAC mirage-signature, filtra reintentos por id y llama a la Local API o CLI."
answer: "Configura un webhook de Mirage hacia tu nodo Webhook de n8n o Custom webhook de Make para reaccionar al instante a eventos de perfiles, proxy, aprobaciones del agente y escenarios. Verifica mirage-signature sobre el cuerpo bruto, deduplica reintentos de 24 horas por id y llama luego a la Local API o CLI."
updated: "2026-12-08"
published: "2026-12-08"
tags: ["automation", "webhooks", "how-to"]
author: "Mirage Browser"
---

## ¿Cómo convierten los webhooks la actividad de los perfiles en flujos?

Consultar la Local API cada pocos segundos para comprobar si un escenario terminó o si cayó un proxy desperdicia recursos y retrasa las alertas. Los [webhooks de Mirage](/features/webhooks/) invierten el flujo: la app envía una petición `POST` por HTTPS o HTTP local en cuanto ocurre un evento.

En n8n, un nodo **Webhook** recibe esa carga útil y la envía a Slack, Telegram, Google Sheets o un nodo HTTP Request. En Make, un módulo **Custom webhook** inicia un escenario de inmediato. Cuando n8n corre en la misma máquina que Mirage, una URL local como `http://localhost:5678/webhook/mirage` funciona sin exponer tu equipo a internet.

## ¿Qué eventos pueden disparar un escenario en n8n o Make?

| Evento | Disparador | Automatización práctica |
|---|---|---|
| `profile.started`, `profile.stopped` | El perfil se abre o se cierra | Registrar duración de sesión o iniciar limpieza posterior |
| `profile.crashed` | El proceso del navegador se cierra de golpe | Avisar a un operador y marcar la ejecución para revisión |
| `profile.proxy_failed` | Un perfil en marcha pierde conexión proxy | Enviar alerta o cambiar a un proxy de respaldo vía CLI/SDK |
| `agent.approval_requested` | Un agente de IA pausa esperando confirmación | Notificar al revisor de turno con los datos de aprobación |
| `scenario.succeeded`, `scenario.failed` | Un escenario sin código termina o falla | Escribir el estado en Airtable o encolar el paso siguiente |

Los webhooks de equipo enviados desde el servidor de Mirage cubren eventos del espacio de trabajo —como cambios de miembros y retenciones de perfiles— incluso con las apps de escritorio cerradas, aunque llevan IDs en lugar de nombres descifrados y exigen endpoints públicos `https://`.

## ¿Cómo verificas `mirage-signature` antes de actuar sobre un evento?

Como cualquiera que descubra la URL de un webhook puede enviarle JSON falsificado, el receptor debe verificar la cabecera `mirage-signature` antes de tocar perfiles o bases de datos. Mirage da formato a la cabecera como `t=<unix_timestamp>,v1=<hex_hmac>`, calculado como HMAC-SHA256 de `timestamp + "." + rawBody` usando tu secreto del webhook.

- **En receptores TypeScript o Python**: llama a `verifyWebhook` de `@mirage-browser/sdk` o `mirage_sdk` con los bytes sin analizar de la petición. Comprueba tanto el HMAC como una ventana temporal de 5 minutos.
- **En n8n**: activa **Raw Body** en el nodo Webhook, calcula HMAC-SHA256 de `t + "." + rawBody` en un nodo Crypto y compara el digest hexadecimal en un nodo IF antes de ejecutar los nodos siguientes.

Nunca vuelvas a serializar JSON ya interpretado antes de aplicar el hash: los espacios o el reordenamiento de claves rompen la verificación de firma. Consulta [cómo verificar la firma de un webhook](/blog/verify-webhook-signature/) para ver ejemplos paso a paso.

## ¿Cómo gestionas reintentos y entregas duplicadas con seguridad?

Mirage espera una respuesta HTTP `2xx` en menos de 10 segundos. Si tu endpoint agota el tiempo o devuelve error, Mirage reintenta la entrega con el mismo `id` de evento usando esperas crecientes (10 segundos, 30 segundos, 2 minutos en adelante) durante unas 24 horas mientras la app siga abierta.

1. Devuelve `200 OK` justo después de verificar la firma y encolar la tarea.
2. Guarda cada `id` procesado (por ejemplo, en datos estáticos de n8n, Redis o un Data Store de Make) y descarta cualquier `id` duplicado que llegue en una ventana de reintento.

## ¿Cómo se combinan los webhooks con la Local API y la CLI?

Los webhooks cuentan a tu flujo qué ha pasado; el [SDK de automatización](/features/automation-sdk/) y la CLI le permiten responder. Un bucle habitual combina ambos:

```sh
# Se dispara cuando llega un webhook profile.proxy_failed para un ID de perfil
mirage proxies check "$PROXY_ID" --json
mirage profiles update "$PROFILE_ID" --proxy "$BACKUP_PROXY_ID"
```

Cuando n8n corre junto a Mirage en el mismo equipo o runner, un nodo **Execute Command** puede invocar comandos de la CLI `mirage`, o un nodo **Solicitud HTTP** puede llamar a la Local API en `127.0.0.1` con una clave API acotada para que un proxy caído o un escenario completado activen la siguiente acción automáticamente.

Qué funciona hoy en n8n, Make y Zapier, paso a paso, está en la [guía de conectores](/docs/automation/connectors/).

## ¿De dónde salen estos datos?

- [Documentación del nodo Webhook, n8n](https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.webhook/)
- [Documentación de webhooks, Make](https://www.make.com/en/help/tools/webhooks)
- [RFC 2104: HMAC, Keyed-Hashing for Message Authentication](https://www.rfc-editor.org/rfc/rfc2104)
