---
slug: "synchronizer"
title: "Como repetir as mesmas ações em muitas janelas do navegador ao mesmo tempo?"
seoTitle: "Repetir ações em muitas janelas do navegador"
description: "O sincronizador do Mirage repete cliques, digitação, rolagem, páginas e abas de uma janela de perfil em muitas outras, com pausas aleatórias e parada quando uma janela não consegue acompanhar."
answer: "Use o sincronizador do Mirage. Inicie vários perfis, escolha uma janela líder e trabalhe nela: cliques, digitação, rolagem, páginas e abas se repetem nas outras. Ele age dentro do núcleo do navegador, sem mover o mouse, então as janelas ficam onde quiser. Cada janela espera uma pausa aleatória, e a que não encontra um elemento para em vez de adivinhar."
updated: "2026-12-05"
order: 5
demo: "sync"
---

## O que o sincronizador repete?

Cliques, digitação, rolagem, páginas abertas e abas. Perfis Firefox e Chrome podem ser misturados numa sessão. Como a repetição acontece dentro do núcleo do navegador, as janelas não precisam estar na frente nem no mesmo lugar da tela.

## Como inicio uma sessão?

1. Inicie dois ou mais perfis.
2. Abra **Synchronizer**, marque os perfis em **Windows** e escolha a janela **Leading**.
3. Se quiser, organize as janelas: **Grid** ou **Cascade** no monitor escolhido, depois **Arrange**. Janelas do mesmo tamanho repetem a rolagem com mais precisão.
4. Em **Repeating**, defina o intervalo de pausa. Cada janela espera uma pausa aleatória nesse intervalo antes de cada ação, para não agirem no mesmo instante.
5. Pressione **Start synchronizing** e trabalhe na janela líder.

Um pequeno painel mostra a janela líder, o número de ações e as janelas que esperam, com **Pause all windows**, **Show windows** e **Stop**.

## E se uma janela não conseguir acompanhar?

Ela pausa em vez de clicar ao acaso. Isso não pode ser desligado. A janela diz por que espera: o elemento não foi encontrado, uma aba não abriu, um diálogo precisa de resposta ou o navegador recusou a ação. Para cada janela em espera você escolhe **Retry**, **Skip step**, **Resume** ou **Exclude**.

## Como digito um texto diferente em cada janela?

Use **A different text in every window**:

1. Clique num campo de texto na janela líder.
2. Preencha um texto para cada janela, ou cole várias linhas para preenchê-las em ordem.
3. Pressione **Type**.

É assim que você preenche um formulário com nomes, endereços ou termos de busca diferentes em cada perfil.

## Quando o sincronizador é a ferramenta certa?

| Tarefa | Ferramenta melhor |
|---|---|
| A mesma verificação manual em dez perfis de clientes, hoje | Sincronizador |
| Os mesmos passos todos os dias, com agenda | [Cenários sem código](/features/no-code-scenarios/) |
| Lógica, dados dos seus sistemas, centenas de perfis | [SDK](/features/automation-sdk/) |
| Uma tarefa descrita em palavras | [Agente de IA](/features/ai-agents-mcp/) |

## Quantas janelas posso sincronizar?

Seu plano define quantas janelas podem ser sincronizadas ao mesmo tempo; os limites atuais estão na [página de preços](/pricing/). O passo a passo está no [guia do sincronizador](/docs/guides/synchronizer/).
