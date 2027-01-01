---
slug: "webhooks"
title: "¿Cómo enviar eventos de perfiles de navegador a n8n, Make o Zapier?"
seoTitle: "Eventos de perfiles de navegador a n8n, Make o Zapier"
description: "Los webhooks de Mirage envían eventos de perfiles, proxies, agentes de IA y escenarios a n8n, Make, Zapier o tu servidor, firmados con HMAC y reintentados durante un día."
answer: "Añade un webhook en Mirage y pega la dirección de n8n, Make, Zapier o tu propio servidor. Mirage envía un evento JSON firmado cuando un perfil arranca, se detiene o falla, un proxy cae, un agente de IA espera aprobación o termina un escenario. Los eventos sin respuesta se reintentan durante un día, y el SDK comprueba las firmas."
updated: "2026-12-05"
order: 11
demo: "webhooks"
---

## ¿Qué eventos puedo recibir?

| Evento | Cuándo |
|---|---|
| `profile.started`, `profile.stopped`, `profile.crashed` | Un perfil se abrió, se cerró o su navegador falló |
| `profile.proxy_failed` | Un perfil en marcha no pudo conectarse por su proxy |
| `agent.approval_requested` | Un agente de IA espera tu decisión |
| `scenario.succeeded`, `scenario.failed` | Terminó una ejecución de escenario |
| `webhook.test` | Pulsaste **Enviar una prueba** |

Los webhooks de equipo, enviados por el servidor de Mirage aunque todas las aplicaciones estén cerradas, añaden altas y bajas de miembros, carpetas y reservas de perfiles.

## ¿Cómo añado uno?

1. Abre **Automatización › Integraciones**, busca **Webhooks** y elige **Añadir webhook**.
2. Pega la dirección: un nodo Webhook en n8n, un Custom webhook en Make, Catch Hook en Zapier o tu servidor. `http://localhost:5678/webhook/…` para n8n en la misma máquina también funciona.
3. Elige los eventos y copia el secreto. Se muestra una sola vez.
4. Pulsa **Enviar una prueba** y mira **Entregas recientes**.

## ¿Cómo es un evento?

```json
{
  "id": "01938a6e-7f2c-7d10-9a3e-2b8c4e5f6a71",
  "type": "profile.proxy_failed",
  "at": "2026-12-05T10:15:02.120Z",
  "source": "device",
  "data": {
    "profile": { "id": "p_12", "name": "Client A", "status": "Ready", "folder": "Clients", "tags": ["eu"] },
    "issue": "proxy_failed",
    "failure": "timeout",
    "host": "203.0.113.10"
  }
}
```

La cabecera `mirage-signature` contiene `t=` y `v1=`: HMAC-SHA256 de la hora, un punto y el cuerpo en bruto.

## ¿Cómo compruebo la firma?

```ts
import { verifyWebhook } from "@mirage-browser/sdk";

const event = verifyWebhook(process.env.MIRAGE_WEBHOOK_SECRET!, rawBody, req.headers["mirage-signature"]);
```

```python
from mirage_sdk import verify_webhook

event = verify_webhook(os.environ["MIRAGE_WEBHOOK_SECRET"], request.body, request.headers["mirage-signature"])
```

Comprueba el cuerpo en bruto tal como llegó. En n8n activa *Raw Body* en el nodo Webhook y compara con un nodo Crypto.

## ¿Y si mi receptor no responde?

Responde con cualquier código 2xx en 10 segundos. Si no, Mirage envía el mismo evento otra vez, con el mismo `id`, a los 10 segundos, 30 segundos, 2 minutos y así sucesivamente, durante unas 24 horas mientras la aplicación esté abierta. Descarta un `id` que ya hayas visto.

## ¿Qué puedo construir con esto?

- Publicar en el chat del equipo cuando el perfil de un cliente pierde su proxy.
- Anotar cada fallo de escenario en una hoja de cálculo.
- Iniciar el siguiente paso de un pipeline cuando termina un calentamiento.
- Avisar a una persona cuando un agente de IA espera una aprobación.

Para mensajes directos al móvil sin servidor, usa el [bot de Telegram](/features/telegram-bot/). Referencia completa: [guía de webhooks](/docs/automation/webhooks/).
