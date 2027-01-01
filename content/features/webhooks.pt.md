---
slug: "webhooks"
title: "Como enviar eventos de perfis de navegador para n8n, Make ou Zapier?"
seoTitle: "Eventos de perfis de navegador para n8n, Make ou Zapier"
description: "Os webhooks do Mirage enviam eventos de perfis, proxies, agentes de IA e cenários para n8n, Make, Zapier ou o seu servidor, assinados com HMAC e reenviados por um dia."
answer: "Adicione um webhook no Mirage e cole o endereço do n8n, Make, Zapier ou do seu servidor. O Mirage envia um evento JSON assinado quando um perfil inicia, para ou trava, um proxy falha, um agente de IA espera aprovação ou um cenário termina. Eventos sem resposta são reenviados por cerca de um dia, e o SDK confere as assinaturas."
updated: "2026-12-05"
order: 11
demo: "webhooks"
---

## Quais eventos posso receber?

| Evento | Quando |
|---|---|
| `profile.started`, `profile.stopped`, `profile.crashed` | Um perfil abriu, fechou ou o navegador dele travou |
| `profile.proxy_failed` | Um perfil em execução não conseguiu conectar pelo proxy |
| `agent.approval_requested` | Um agente de IA espera a sua decisão |
| `scenario.succeeded`, `scenario.failed` | Uma execução de cenário terminou |
| `webhook.test` | Você pressionou **Enviar um teste** |

Webhooks de equipe, enviados pelo servidor do Mirage mesmo com todos os apps fechados, acrescentam entrada e saída de membros, pastas e reservas de perfis.

## Como adiciono um?

1. Abra **Automação › Integrações**, encontre **Webhooks** e escolha **Adicionar webhook**.
2. Cole o endereço: um nó Webhook no n8n, um Custom webhook no Make, Catch Hook no Zapier, ou o seu servidor. `http://localhost:5678/webhook/…` para um n8n na mesma máquina também funciona.
3. Escolha os eventos e copie o segredo. Ele é mostrado uma vez.
4. Pressione **Enviar um teste** e veja **Entregas recentes**.

## Como é um evento?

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

O cabeçalho `mirage-signature` contém `t=` e `v1=`: HMAC-SHA256 da hora, um ponto e o corpo bruto.

## Como confiro a assinatura?

```ts
import { verifyWebhook } from "@mirage-browser/sdk";

const event = verifyWebhook(process.env.MIRAGE_WEBHOOK_SECRET!, rawBody, req.headers["mirage-signature"]);
```

```python
from mirage_sdk import verify_webhook

event = verify_webhook(os.environ["MIRAGE_WEBHOOK_SECRET"], request.body, request.headers["mirage-signature"])
```

Confira o corpo bruto como chegou. No n8n, ligue *Raw Body* no nó Webhook e compare com um nó Crypto.

## E se o meu receptor estiver fora do ar?

Responda com qualquer código 2xx em até 10 segundos. Senão o Mirage envia o mesmo evento de novo, com o mesmo `id`, depois de 10 segundos, 30 segundos, 2 minutos e assim por diante, por cerca de 24 horas enquanto o app estiver aberto. Descarte um `id` que você já viu.

## O que posso construir com isso?

- Postar no chat da equipe quando o perfil de um cliente perde o proxy.
- Registrar cada falha de cenário numa planilha.
- Iniciar a próxima etapa de um pipeline quando um aquecimento termina.
- Chamar uma pessoa quando um agente de IA espera aprovação.

Para mensagens direto no celular, sem servidor, use o [bot do Telegram](/features/telegram-bot/). Referência completa: [guia de webhooks](/docs/automation/webhooks/).
