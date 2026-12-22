---
slug: "browser-automation-without-code"
title: "Gravador, blocos, código ou agente de IA: qual automação de navegador usar?"
seoTitle: "Gravador, blocos, código ou agente IA: qual automação?"
description: "Quatro formas de automatizar uma tarefa no navegador sem contratar um desenvolvedor, para que cada uma serve, onde cada uma quebra e como passar de uma para a outra sem começar do zero."
answer: "Grave a tarefa uma vez se ela for curta e sempre igual. Use blocos quando ela precisar de variáveis, esperas e condições. Passe para código quando precisar dos seus dados, de novas tentativas e de centenas de execuções. Use um agente de IA quando a tarefa mudar a cada vez e couber em palavras, sob limites aprovados por uma pessoa."
updated: "2026-12-05"
published: "2026-12-05"
tags: ["automation", "no-code", "basics"]
author: "Mirage Browser"
---

## Quais são as quatro opções?

| Abordagem | Boa para | Quebra quando |
|---|---|---|
| Gravador | Passos curtos e idênticos | O layout da página muda ou os passos se ramificam |
| Blocos | Variáveis, esperas, condições, um CSV de entradas | A lógica passa de uma tela de passos |
| Código | Dados dos seus sistemas, novas tentativas, escala | Ninguém na equipe consegue mantê-lo |
| Agente de IA | Tarefas diferentes a cada vez | A tarefa exige resultados exatos e repetíveis |

Elas não são rivais. A maioria das equipes usa duas ou três para trabalhos diferentes.

## Por que scripts gravados quebram?

Um gravador anota como encontrou cada elemento. Se usou uma posição ou um caminho CSS longo, um pequeno redesenho o quebra. Gravadores que preferem um papel e um nome visível, como "o botão chamado Find", duram muito mais. O próprio gerador de testes do Playwright funciona assim, e os cenários do Mirage também: um clique gravado vira um passo que procura primeiro um papel e um nome.

## Quando os blocos superam uma gravação?

Quando a mesma tarefa roda com entradas diferentes. Um cenário com a variável `order` e uma tabela de dados com números de pedido roda uma vez por linha:

```json
{ "type": "fill", "target": { "label": "Order number" }, "value": "{{order}}" }
```

As esperas importam tanto quanto os cliques. Um passo que espera uma URL ou um elemento é o que impede o fluxo de clicar antes de a página estar pronta.

## Quando é hora de código?

Quando você precisa ler de um banco de dados, chamar sua própria API, repetir com intervalo crescente ou rodar em muitas máquinas. Mudar não deveria significar recomeçar: uma boa ferramenta exporta os blocos como código. No Mirage **Exportar** escreve o cenário como Playwright para TypeScript ou Python, com a mesma busca de elementos e entrada humanizada, e um desenvolvedor continua de onde os blocos pararam.

## Onde entra um agente de IA?

Onde os passos não podem ser escritos de antemão: "encontre a fatura do mês passado no site de cada fornecedor e baixe-a". Um agente lê a página e decide. Essa flexibilidade também é o risco: uma página pode conter instruções dirigidas ao agente. Dê a ele um perfil separado, domínios permitidos e aprovação para pagamentos e credenciais, e leia o diário dele.

## Posso agendar qualquer uma delas?

Sim. Um cenário pode se repetir a cada N minutos ou em dias da semana escolhidos enquanto o app está aberto. Para um servidor sem desktop, use o executor headless. As falhas podem ir para um webhook ou para o Telegram, para que um fluxo quebrado não falhe em silêncio por uma semana.

Comece aqui: [cenários sem código](/features/no-code-scenarios/), [SDK de automação](/features/automation-sdk/) e [agentes de IA](/features/ai-agents-mcp/).

## De onde vêm esses fatos?

- [Test generator, Playwright docs](https://playwright.dev/docs/codegen)
- [LLM01:2025 Prompt Injection, OWASP GenAI Security Project](https://genai.owasp.org/llmrisk/llm01-prompt-injection/)
