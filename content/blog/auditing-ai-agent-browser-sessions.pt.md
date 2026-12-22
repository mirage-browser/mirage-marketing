---
slug: "auditing-ai-agent-browser-sessions"
title: "Como auditar o que um agente de IA fez num navegador?"
description: "O chat do modelo omite requisições de rede e chamadas negadas. Combine um diário MCP com gravações criptografadas da caixa-preta para auditar sessões."
answer: "Não confie só no resumo do chat de um agente de IA, pois ele omite requisições em segundo plano, redirecionamentos e tentativas bloqueadas. Combine um diário de chamadas MCP — hora, cliente, perfil, ferramenta, argumentos e decisão — com uma gravação criptografada da caixa-preta com páginas, cliques, capturas e HAR."
published: "2026-12-07"
updated: "2026-12-07"
tags: ["ai-agents", "mcp", "security", "recordings"]
author: "Mirage Browser"
---

## Por que logs do chat do modelo não bastam para auditoria?

Uma transcrição do chat mostra apenas o que o modelo de linguagem decidiu chamar e como resumiu o resultado. Ela deixa de fora a maior parte do que realmente aconteceu dentro do navegador:

- Requisições em segundo plano XHR, `fetch` e WebSocket disparadas por scripts da página.
- Redirecionamentos HTTP, erros de API 4xx/5xx e avisos do console.
- Chamadas de ferramentas que o servidor MCP bloqueou ou que expiraram esperando aprovação humana, se o modelo simplesmente seguiu em frente.
- O que estava visível na tela quando o agente clicou num botão.

Se uma página enganou o modelo com injeção de prompt ou uma API falhou em silêncio, o log do chat raramente traz provas suficientes para explicar por que uma conta foi limitada ou um pedido deu errado.

## O que um diário de chamadas MCP registra?

Uma trilha de auditoria começa na fronteira entre o cliente e o navegador. No Mirage, **Agentes › Registro** registra toda chamada de ferramenta MCP feita por qualquer cliente, independente da memória do modelo:

| Campo | O que ele mostra |
|---|---|
| Carimbo de data e hora | Ordem exata e ritmo das chamadas |
| Cliente | Qual host MCP (Claude, Cursor, Codex) enviou a requisição |
| Perfil | Qual perfil isolado de navegador a chamada tocou |
| Ferramenta e argumentos | Ação (`navigate`, `click`, `fill`, `snapshot`) e parâmetros-alvo |
| Decisão | Permitida, negada por política ou limite, ou expirada sem aprovação |

Entradas negadas e expiradas costumam ser o sinal mais claro numa revisão: mostram se um agente sondou domínios não permitidos ou tentou uma ação restrita como exportar uma sessão ou enviar credenciais.

## O que as gravações criptografadas da caixa-preta acrescentam?

O diário MCP responde *o que o agente pediu ao navegador para fazer*. Gravações criptografadas da caixa-preta respondem *o que a página e a rede realmente fizeram*.

Quando a gravação está ativada para um perfil ou modelo no Mirage, o player alinha tudo numa única linha do tempo:

- **Momentos**: pontos de virada detectados durante a sessão, além de marcações por atalho (`Ctrl+Shift+M` / `Cmd+Shift+M`) com capturas de tela.
- **Requisições e Conexões**: cada requisição HTTP e conexão WebSocket, filtrável por host, método ou status de erro, com exportação **Salvar HAR** no formato HAR 1.2.
- **Atividade da página**: mensagens do console, erros em tempo de execução e diálogos do navegador.
- **Captura de tela e Reprodução da página**: o que apareceu na tela e uma reconstrução estática do DOM com scripts removidos.
- **Agente**: os passos do agente alinhados logo ao lado dos eventos da página e da rede.

Leia mais em [gravações de sessão](/features/session-recordings/) e [O que é um arquivo HAR?](/blog/what-is-a-har-file/).

## Como conduzir uma revisão pós-incidente passo a passo?

1. Abra **Agentes › Registro**, filtre pelo perfil e intervalo de horário e procure primeiro decisões `deny` ou `expired`.
2. Abra a gravação correspondente em **Gravações** e pule para a aba **Momentos** ou **Agente** por volta do horário do passo inesperado.
3. Mude para **Requisições**, filtre status `4xx`/`5xx` ou hosts desconhecidos e confira o mapa **API** para ver quais endpoints foram chamados.
4. Exporte um HAR limpo ou o mapa **API** em Markdown se engenheiros precisarem investigar uma falha de backend sem receber seus cookies.
5. Aperte **Domínios permitidos** ou as regras de ações arriscadas na política do perfil antes de colocar o agente para trabalhar de novo.

## Como campos sensíveis são tratados dentro das gravações?

Trilhas de auditoria não devem criar um segundo vazamento de segurança. No Mirage, senhas e números de cartão de crédito são mascarados dentro do navegador, e **Ocultar os valores de todos os campos** oculta os demais campos de formulário quando ativado. Cada gravação da caixa-preta é criptografada com a chave do dispositivo local e nunca sai do seu computador, e **Salvar HAR** oculta cabeçalhos `Cookie`, `Set-Cookie` e `Authorization` a menos que você marque explicitamente **Com cookies e tokens**.

## De onde vêm esses fatos?

- [Guide to Computer Security Log Management, NIST SP 800-92](https://csrc.nist.gov/pubs/sp/800/92/final)
- [HTTP Archive (HAR) format, rascunho W3C](https://w3c.github.io/web-performance/specs/HAR/Overview.html)
- [Architecture, especificação Model Context Protocol](https://modelcontextprotocol.io/specification/latest/architecture)
