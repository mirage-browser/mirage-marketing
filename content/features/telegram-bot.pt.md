---
slug: "telegram-bot"
title: "Como receber alertas de perfis de navegador no Telegram?"
description: "Conecte seu próprio bot do Telegram ao Mirage para saber quando um perfil trava, um proxy falha, um cenário termina ou um agente de IA espera, e recuse ou permita o passo do agente pelo chat."
answer: "Crie um bot com o BotFather, cole o token no Mirage e pressione Start. O Mirage avisa quando um perfil inicia ou trava, um proxy falha, um cenário termina ou um agente de IA espera uma decisão. Você pode recusar o passo do agente pelo chat. O bot é seu, e o servidor do Mirage nunca vê as mensagens."
updated: "2026-12-05"
order: 12
demo: "telegram"
---

## Como conecto um bot?

1. No Telegram, abra o @BotFather, envie `/newbot`, dê um nome e copie o token.
2. No Mirage, abra **Automação › Integrações**, encontre **Bot do Telegram**, cole o token e pressione **Conectar o bot**.
3. Abra o link que o Mirage mostra e pressione **Start**. O chat aparece em **Chats que recebem mensagens**.

Até cinco chats podem ser vinculados, grupos incluídos. Use um bot separado para cada computador: o Telegram entrega as mensagens de um bot a um único programa.

## O que as mensagens dizem?

Por padrão, só o que aconteceu: "A profile started.", "An agent waits for your decision in Mirage." O Telegram guarda tudo o que um bot envia, então os nomes ficam no seu computador até você ligar **Mostrar nomes nas mensagens**. Capturas de tela e o endereço completo da página nunca são enviados.

## Posso aprovar o passo de um agente de IA pelo chat?

Toda mensagem sobre um passo em espera tem o botão **Recusar**. **Permitir passos de agentes pelo Telegram** acrescenta **Allow once**, e isso exige nomes nas mensagens, para você decidir pelo que vê. Pagamentos, mudanças de credenciais, concessões de acesso e outros passos que o Mirage confirma um a um nunca são permitidos pelo Telegram: para isso, abra o Mirage. Cada decisão vai para o [diário do agente](/features/ai-agents-mcp/) com o nome da pessoa no Telegram.

## Quais eventos posso escolher?

| Evento | Exemplo de mensagem |
|---|---|
| Perfil iniciado ou parado | Um perfil iniciou. |
| Perfil travou | Um perfil travou, com o motivo se os nomes estiverem ligados |
| Proxy falhou | Um perfil perdeu o proxy, com a falha |
| Cenário terminou | Um cenário deu certo ou falhou |
| Agente espera | Um agente espera sua decisão, com Decline |

## Onde o bot roda?

No seu computador, dentro do Mirage, enquanto o app está aberto. O Mirage fala direto com o Telegram. Se o Telegram estiver bloqueado na sua rede, o bot não funciona ali, e os eventos desse período não são enviados depois.

## Como paro o bot?

`/stop` num chat o desvincula. **Desconectar** no Mirage esquece o token e todos os chats; apague o bot no BotFather se não precisar mais dele.

Para eventos nos seus próprios sistemas, use [webhooks](/features/webhooks/). Guia completo: [bot do Telegram](/docs/automation/telegram/).
