---
slug: "verify-webhook-signature"
title: "Como verificar a assinatura de um webhook?"
description: "Por que quem recebe webhooks deve conferir uma assinatura HMAC, como a verificação funciona passo a passo, os erros que a fazem falhar e exemplos em TypeScript, Python e n8n."
answer: "Recalcule o HMAC da requisição com o seu segredo compartilhado e compare-o com o cabeçalho da assinatura em tempo constante. Use o corpo bruto exatamente como chegou, não um JSON interpretado e serializado de novo. Rejeite requisições com timestamp antigo demais e ignore um id de evento já processado, porque o remetente reenvia."
updated: "2026-12-05"
published: "2026-12-05"
tags: ["automation", "webhooks", "security"]
author: "Mirage Browser"
---

## Por que conferir uma assinatura?

O endereço de um webhook é só uma URL. Qualquer pessoa que a descubra pode enviar algo para ela. Sem verificação, um evento falso de "perfil travou" ou "cenário concluído" pode disparar o que o seu fluxo fizer em seguida. A assinatura prova que a requisição veio de quem tem o segredo e que o corpo não foi alterado no caminho.

## Como funciona uma assinatura HMAC?

O HMAC combina uma chave secreta com uma função de hash, como SHA-256, para produzir um código para uma mensagem. O remetente o calcula sobre a mensagem e o envia num cabeçalho. O destinatário, que tem o mesmo segredo, o calcula de novo. Se os dois baterem, a mensagem é autêntica. O segredo em si nunca viaja com a requisição.

A maioria dos serviços assina mais do que o corpo. O Mirage assina o timestamp, um ponto e o corpo bruto, e envia `t=` e `v1=` no cabeçalho `mirage-signature`. Incluir a hora impede que um atacante repita uma requisição antiga mais tarde.

## Quais são os passos?

1. Leia o corpo bruto da requisição como bytes, antes de qualquer interpretação do JSON.
2. Separe o cabeçalho em timestamp e assinatura.
3. Rejeite a requisição se o timestamp estiver longe da hora atual, por exemplo mais de cinco minutos.
4. Calcule o HMAC-SHA256 de `timestamp + "." + body` com o seu segredo.
5. Compare com a assinatura usando uma comparação em tempo constante.
6. Só então interprete o JSON e aja.

## Como fica no código?

Com o SDK do Mirage os passos são uma chamada:

```ts
import { verifyWebhook } from "@mirage-browser/sdk";

const event = verifyWebhook(process.env.MIRAGE_WEBHOOK_SECRET!, rawBody, req.headers["mirage-signature"]);
```

```python
from mirage_sdk import verify_webhook

event = verify_webhook(os.environ["MIRAGE_WEBHOOK_SECRET"], request.body, request.headers["mirage-signature"])
```

As duas lançam um erro se a assinatura estiver errada ou antiga demais.

## Por que minha verificação continua falhando?

| Erro | Correção |
|---|---|
| Corpo interpretado e serializado de novo | Espaços e ordem das chaves mudam, então calcule o hash dos bytes brutos |
| Segredo com quebra de linha no final | Remova os espaços ao carregar o valor |
| Comparação simples com `==` | Funciona, mas vaza tempo; use comparação em tempo constante |
| Relógio do servidor errado | Sincronize a hora com NTP |

No n8n, ative *Raw Body* no nó Webhook, depois calcule o HMAC com um nó Crypto e compare num nó IF.

## E os reenvios?

Um remetente que não recebe resposta 2xx envia o mesmo evento de novo. O Mirage reenvia por cerca de um dia com o mesmo `id`. Responda rápido, faça o trabalho lento depois e guarde uma lista dos ids processados para que um reenvio não execute seu fluxo duas vezes.

Lista de eventos e configuração: [webhooks](/features/webhooks/) e [bot do Telegram](/features/telegram-bot/).

## De onde vêm esses fatos?

- [RFC 2104: HMAC, Keyed-Hashing for Message Authentication](https://www.rfc-editor.org/rfc/rfc2104)
- [Webhook node, n8n docs](https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.webhook)
