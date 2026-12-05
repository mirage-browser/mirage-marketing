---
slug: "verify-webhook-signature"
title: "¿Cómo verifico la firma de un webhook?"
description: "Por qué quien recibe webhooks debe comprobar una firma HMAC, cómo funciona la comprobación paso a paso, los errores que la hacen fallar y ejemplos en TypeScript, Python y n8n."
answer: "Recalcula el HMAC de la petición con tu secreto compartido y compáralo con la cabecera de la firma en tiempo constante. Usa el cuerpo bruto tal como llegó, no un JSON interpretado y serializado de nuevo. Rechaza las peticiones con una marca de tiempo demasiado antigua e ignora un id de evento ya procesado, porque el emisor reintenta."
updated: "2026-12-05"
published: "2026-12-05"
tags: ["automation", "webhooks", "security"]
author: "Mirage Browser"
---

## ¿Por qué comprobar una firma?

La dirección de un webhook es solo una URL. Cualquiera que la conozca puede enviarle algo. Sin comprobación, un evento falso de "el perfil se cerró" o "el escenario terminó bien" puede disparar lo que haga tu flujo a continuación. La firma demuestra que la petición viene de quien tiene el secreto y que el cuerpo no cambió por el camino.

## ¿Cómo funciona una firma HMAC?

HMAC combina una clave secreta con una función hash, como SHA-256, para producir un código para un mensaje. El emisor lo calcula sobre el mensaje y lo envía en una cabecera. El receptor, que tiene el mismo secreto, lo calcula otra vez. Si coinciden, el mensaje es auténtico. El secreto nunca viaja con la petición.

La mayoría de los servicios firman más que el cuerpo. Mirage firma la marca de tiempo, un punto y el cuerpo bruto, y envía `t=` y `v1=` en la cabecera `mirage-signature`. Incluir la hora impide que un atacante repita más tarde una petición antigua.

## ¿Cuáles son los pasos?

1. Lee el cuerpo bruto de la petición como bytes, antes de interpretar el JSON.
2. Separa la cabecera en marca de tiempo y firma.
3. Rechaza la petición si la marca de tiempo está lejos de la hora actual, por ejemplo más de cinco minutos.
4. Calcula el HMAC-SHA256 de `timestamp + "." + body` con tu secreto.
5. Compáralo con la firma usando una comparación en tiempo constante.
6. Solo entonces interpreta el JSON y actúa.

## ¿Cómo queda en código?

Con el SDK de Mirage los pasos son una sola llamada:

```ts
import { verifyWebhook } from "@mirage-browser/sdk";

const event = verifyWebhook(process.env.MIRAGE_WEBHOOK_SECRET!, rawBody, req.headers["mirage-signature"]);
```

```python
from mirage_sdk import verify_webhook

event = verify_webhook(os.environ["MIRAGE_WEBHOOK_SECRET"], request.body, request.headers["mirage-signature"])
```

Las dos lanzan un error si la firma es incorrecta o demasiado antigua.

## ¿Por qué sigue fallando mi comprobación?

| Error | Solución |
|---|---|
| Cuerpo interpretado y serializado de nuevo | Cambian los espacios y el orden de las claves, así que calcula el hash de los bytes brutos |
| Secreto con un salto de línea al final | Recorta el valor al cargarlo |
| Comparación simple con `==` | Funciona, pero filtra tiempos; usa una comparación en tiempo constante |
| El reloj del servidor va mal | Sincroniza la hora con NTP |

En n8n, activa *Raw Body* en el nodo Webhook, calcula el HMAC con un nodo Crypto y compáralo en un nodo IF.

## ¿Y los reintentos?

Un emisor que no recibe una respuesta 2xx vuelve a enviar el mismo evento. Mirage reintenta durante un día aproximadamente con el mismo `id`. Responde rápido, haz el trabajo lento después y guarda una lista de ids procesados para que un reintento no ejecute tu flujo dos veces.

Lista de eventos y configuración: [webhooks](/features/webhooks/) y [bot de Telegram](/features/telegram-bot/).

## ¿De dónde salen estos datos?

- [RFC 2104: HMAC, Keyed-Hashing for Message Authentication](https://www.rfc-editor.org/rfc/rfc2104)
- [Webhook node, n8n docs](https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.webhook)
