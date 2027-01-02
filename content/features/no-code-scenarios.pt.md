---
slug: "no-code-scenarios"
title: "Como automatizar uma tarefa no navegador sem escrever código?"
description: "Cenários do Mirage: monte automação de navegador com blocos ou JSON, grave a partir das suas próprias ações, rode em muitos perfis com agenda e exporte como código Playwright."
answer: "Monte um cenário no Mirage: passos como abrir uma página, preencher um campo, clicar num botão ou ler um valor, feitos com blocos ou gravados do que você faz num perfil. Rode em um perfil ou em muitos, com agenda e entrada parecida com a humana. Um cenário não contém código, então um arquivo recebido não prejudica seu computador."
updated: "2026-12-05"
order: 6
demo: "scenario"
---

## Como monto meu primeiro cenário?

1. Abra **Automação › Cenários** e escolha **Novo cenário**.
2. Adicione passos com **Adicionar passo**: páginas e abas, ações, espera, dados e lógica.
3. Para um passo que age sobre um elemento, escolha como encontrá-lo: papel e nome, rótulo, placeholder, texto, test id ou seletor CSS.
4. Pressione **Executar**, escolha um perfil e preencha as variáveis. **Sem janela (headless)** roda um perfil parado em segundo plano.
5. Abra a execução em **Execuções recentes** para ler o log.

## Como é um arquivo de cenário?

O mesmo cenário também é JSON, que você pode guardar no git ou mandar para um colega:

```json
{
  "format": "mirage.scenario",
  "version": 1,
  "name": "Check order status",
  "variables": { "order": "10045" },
  "steps": [
    { "type": "open", "url": "https://shop.example/orders" },
    { "type": "fill", "target": { "label": "Order number" }, "value": "{{order}}" },
    { "type": "click", "target": { "role": "button", "name": "Find" } },
    { "type": "extract", "target": { "css": ".status" }, "into": "status" },
    { "type": "log", "message": "Order {{order}}: {{status}}" }
  ]
}
```

## Quais passos existem?

| Grupo | Passos |
|---|---|
| Páginas e abas | `open`, `newTab`, `switchTab`, `closeTab`, `back`, `reload`, `browse` |
| Ações | `click`, `fill`, `press`, `select`, `check`, `hover`, `scroll` |
| Espera | `wait`, `waitFor`, `waitUrl` |
| Dados | `extract`, `set`, `http`, `log` |
| Lógica | `if`, `repeat`, `forEach`, `stop` |

As condições combinam `exists`, `visible`, `urlContains`, `equals` e `contains` com `not`, `all` e `any`. Uma **Tabela de dados** importada de CSV alimenta o `forEach`, uma linha por passagem.

## Posso gravar um cenário em vez de montá-lo?

Sim. **Gravar** no cartão **Cenários** abre um perfil; faça a tarefa, pressione **Concluir**, e o Mirage transforma páginas em passos `open` e `waitUrl`, cliques em `click` e texto digitado em passos `fill` com variáveis. Senhas e campos ocultos nunca são gravados. Uma [gravação de sessão](/features/session-recordings/) pode virar cenário do mesmo jeito.

## Como rodo em muitos perfis ou com agenda?

No diálogo **Executar**, marque vários perfis e defina **Ao mesmo tempo**. **Repetir** transforma a execução numa agenda: a cada N minutos, ou em dias da semana escolhidos num horário. O Mirage precisa estar aberto para a agenda disparar. Um [webhook](/features/webhooks/) ou o [bot do Telegram](/features/telegram-bot/) pode avisar quando uma execução falha.

## E se os blocos ficarem pequenos para mim?

**Exportar** transforma um cenário em código Playwright para TypeScript ou Python sobre o [SDK](/features/automation-sdk/), com a mesma busca de elementos e entrada parecida com a humana:

```sh
MIRAGE_API_KEY=mrg_... npx tsx check-order.ts "Client A"
```

A referência completa dos passos está no [guia de cenários](/docs/automation/scenarios/). Para perfis novos, veja [aquecimento de perfis](/features/profile-warm-up/). Antes de rodar em muitos perfis, leia [o que o aquecimento muda e o que não muda](/blog/what-does-profile-warm-up-do/).
