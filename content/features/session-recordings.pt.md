---
slug: "session-recordings"
title: "Como descobrir o que aconteceu num perfil de navegador?"
description: "O Mirage grava páginas, requisições de rede, erros e a tela de um perfil, marca momentos com um atalho, mapeia a API do site e transforma uma gravação em cenário. As gravações ficam criptografadas no seu computador."
answer: "Ligue a gravação de um perfil no Mirage. Ele guarda páginas abertas, requisições de rede, erros, diálogos e capturas de tela, seja uma pessoa, um script ou um agente de IA trabalhando. Marque momentos estranhos com um atalho, reveja a linha do tempo, exporte HAR ou transforme a gravação em cenário. As gravações ficam criptografadas no seu computador."
updated: "2026-12-05"
order: 16
demo: "recording"
---

## Quando uma gravação é útil?

- Uma conta foi restringida e você quer ver o que aconteceu antes.
- Um script ou um agente de IA fez algo inesperado.
- Você precisa mostrar um problema a um desenvolvedor ou ao suporte.
- Você quer saber quais requisições a página de um site envia.

## Como ligo a gravação?

1. Abra **Gravações** e use **Adicionar um perfil…** em **Gravar ao iniciar**. **Adicionar um modelo…** grava todo perfil criado a partir de um modelo.
2. Trabalhe normalmente. O perfil mostra **Gravando**.
3. Pressione **Ctrl+Shift+M** (**Cmd+Shift+M** no macOS) para marcar um momento. Uma captura de tela é salva com a marca.

Senhas e números de cartão são mascarados, e cada gravação é criptografada com a chave deste dispositivo: só abre no computador que a fez.

## O que há no player?

| Aba | Mostra |
|---|---|
| Momentos | Prováveis pontos de virada, cada um com o porquê de importar |
| Requisições, Conexões | Requisições de rede e WebSockets, filtrados por endereço, método ou status |
| Atividade da página | Mensagens do console, erros e diálogos |
| Captura de tela, Reprodução da página | O que estava na tela; o replay reconstrói uma página a partir da marcação gravada |
| Agente | Os passos de um agente de IA, quando um trabalhou no perfil |
| API | Endpoints que a página chamou, agrupados e comparados entre gravações |

## O que é o mapa da API?

As requisições são agrupadas em endpoints por método, host e caminho, com ids trocados por `{id}`, `{uuid}` e `{token}`. Cada endpoint lista suas chamadas, status, parâmetros e campos JSON. Credenciais aparecem por nome e tipo, nunca pelo valor. **Comparar com a gravação** mostra quais endpoints surgiram, sumiram ou mudaram. **Salvar HAR** grava [HAR 1.2](/blog/what-is-a-har-file/) para o DevTools, com cookies e tokens ocultos, a menos que você os marque. **Salvar Markdown** grava o mapa como texto, por exemplo para um agente de IA.

## Posso seguir uma lista de verificação durante a gravação?

Sim. Carregue de um arquivo JSON os eventos que você quer marcar num site, depois pressione **Início** e **Fim** conforme cada um acontece:

```json
{
  "programId": "my-shop",
  "version": 1,
  "title": "Checkout",
  "steps": [
    { "stepId": "sign-in", "title": "Sign in" },
    { "stepId": "add-to-cart", "title": "Add to cart" },
    { "stepId": "pay", "title": "Pay" }
  ]
}
```

## Uma gravação pode virar automação?

**Criar um cenário** transforma páginas em passos `open` e `waitUrl`, cliques em `click` e texto digitado em passos `fill` com variáveis. Senhas nunca são levadas junto. As abas **TypeScript** e **Python** mostram os mesmos passos como código Playwright. Veja [cenários sem código](/features/no-code-scenarios/).

## Por quanto tempo as gravações são mantidas?

Por quantos dias você definir, ou até você apagá-las. Guia completo: [gravações](/docs/guides/recordings/).
