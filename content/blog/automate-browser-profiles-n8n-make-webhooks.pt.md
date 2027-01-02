---
slug: "automate-browser-profiles-n8n-make-webhooks"
title: "Como automatizar perfis com n8n, Make e webhooks?"
description: "Conecte webhooks de perfis Mirage ao n8n e Make, valide o cabeçalho HMAC mirage-signature, filtre reenvios por id e acione a Local API ou a CLI."
answer: "Configure um webhook do Mirage apontando para o nó Webhook no n8n ou Custom webhook no Make para reagir em tempo real a eventos de perfis, proxy, aprovações de agente e cenários. Valide mirage-signature no corpo bruto, ignore reenvios de 24 horas pelo id e chame a Local API ou CLI."
updated: "2026-12-08"
published: "2026-12-08"
tags: ["automation", "webhooks", "how-to"]
author: "Mirage Browser"
---

## Como os webhooks transformam a atividade dos perfis em fluxos?

Consultar a Local API a cada poucos segundos para checar se um cenário terminou ou se um proxy caiu desperdiça recursos e atrasa alertas. Os [webhooks do Mirage](/features/webhooks/) invertem o fluxo: o app envia uma requisição `POST` HTTPS ou HTTP local no momento em que o evento ocorre.

No n8n, um nó **Webhook** recebe esse payload e o encaminha ao Slack, Telegram, Google Planilhas ou a um nó HTTP Request. No Make, um módulo **Custom webhook** inicia o cenário na hora. Quando o n8n roda na mesma máquina que o Mirage, uma URL local como `http://localhost:5678/webhook/mirage` funciona sem expor sua estação à internet.

## Quais eventos podem disparar um cenário no n8n ou Make?

| Evento | Gatilho | Automação prática |
|---|---|---|
| `profile.started`, `profile.stopped` | Perfil abre ou fecha | Registrar duração da sessão ou iniciar limpeza pós-execução |
| `profile.crashed` | Processo do navegador encerra de repente | Alertar operador e marcar a execução para análise |
| `profile.proxy_failed` | Perfil em execução perde conectividade do proxy | Postar alerta ou trocar para proxy reserva via CLI/SDK |
| `agent.approval_requested` | Agente de IA pausa aguardando confirmação | Notificar o revisor de plantão com os dados de aprovação |
| `scenario.succeeded`, `scenario.failed` | Cenário sem código conclui ou falha | Gravar status no Airtable ou enfileirar o próximo passo |

Webhooks de equipe enviados pelo servidor do Mirage cobrem eventos do workspace, como mudanças de membros e retenções de perfil, mesmo com apps de desktop fechados — embora carreguem IDs em vez de nomes descriptografados e exijam endpoints públicos `https://`.

## Como verificar `mirage-signature` antes de agir sobre um evento?

Como qualquer pessoa que descubra a URL de um webhook pode enviar JSON forjado para ela, o receptor precisa validar o cabeçalho `mirage-signature` antes de mexer em perfis ou bancos de dados. O Mirage formata o cabeçalho como `t=<unix_timestamp>,v1=<hex_hmac>`, calculado como HMAC-SHA256 de `timestamp + "." + rawBody` usando o seu segredo de webhook.

- **Em receptores TypeScript ou Python**: chame `verifyWebhook` de `@mirage-browser/sdk` ou `mirage_sdk` com os bytes brutos da requisição. Ele verifica o HMAC e uma janela de 5 minutos para o timestamp.
- **No n8n**: ative **Raw Body** no nó Webhook, calcule HMAC-SHA256 de `t + "." + rawBody` em um nó Crypto e compare o digest hexadecimal em um nó IF antes de rodar os próximos nós.

Nunca serialize novamente um JSON já interpretado antes de calcular o hash — espaços ou reordenação de chaves quebram a verificação da assinatura. Veja [como verificar a assinatura de um webhook](/blog/verify-webhook-signature/) para exemplos passo a passo.

## Como lidar com reenvios e entregas duplicadas com segurança?

O Mirage espera uma resposta HTTP `2xx` em até 10 segundos. Se o endpoint estourar o tempo ou devolver erro, o Mirage tenta entregar de novo com o mesmo `id` de evento em intervalos crescentes (10 segundos, 30 segundos, 2 minutos em diante) por cerca de 24 horas enquanto o app permanecer aberto.

1. Responda `200 OK` logo após validar a assinatura e enfileirar o trabalho.
2. Guarde cada `id` processado (por exemplo, nos dados estáticos do n8n, Redis ou Make Data Store) e descarte qualquer `id` repetido que chegue durante a janela de reenvio.

## Como os webhooks se combinam com a Local API e a CLI?

Webhooks avisam seu fluxo sobre o que aconteceu; o [SDK de automação](/features/automation-sdk/) e a CLI permitem que ele responda. Um ciclo típico combina ambos:

```sh
# Disparado quando chega um webhook profile.proxy_failed para um ID de perfil
mirage proxies check "$PROXY_ID" --json
mirage profiles update "$PROFILE_ID" --proxy "$BACKUP_PROXY_ID"
```

Quando o n8n roda junto do Mirage no mesmo desktop ou runner, um nó **Execute Command** pode chamar comandos da CLI `mirage`, ou um nó **Requisição HTTP** pode chamar a Local API em `127.0.0.1` com uma chave de API restrita para que um proxy com falha ou um cenário concluído disparem a próxima ação automaticamente.

O que funciona hoje em n8n, Make e Zapier, passo a passo, está no [guia de conectores](/docs/automation/connectors/).

## De onde vêm esses fatos?

- [Documentação do nó Webhook, n8n](https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.webhook/)
- [Documentação de webhooks, Make](https://www.make.com/en/help/tools/webhooks)
- [RFC 2104: HMAC, Keyed-Hashing for Message Authentication](https://www.rfc-editor.org/rfc/rfc2104)
