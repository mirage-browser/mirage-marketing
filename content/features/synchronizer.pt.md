---
slug: "synchronizer"
title: "Como repetir as mesmas ações em muitas janelas do navegador ao mesmo tempo?"
seoTitle: "Repetir ações em muitas janelas do navegador"
description: "O sincronizador do Mirage repete cliques, digitação, rolagem, páginas e abas de uma janela de perfil em muitas outras, com pausas aleatórias e parada quando uma janela não consegue acompanhar."
answer: "Use o sincronizador do Mirage. Inicie vários perfis, escolha uma janela líder e trabalhe nela: cliques, digitação, rolagem, páginas e abas se repetem nas outras. Ele age dentro do núcleo do navegador, sem mover o mouse, então as janelas ficam onde quiser. Cada janela espera uma pausa aleatória, e a que não encontra um elemento para em vez de adivinhar."
updated: "2026-12-22"
order: 5
demo: "sync"
---

## O que o sincronizador repete?

Cliques, digitação, rolagem, páginas abertas e abas. Perfis Firefox e Chrome podem ser misturados numa sessão. Como a repetição acontece dentro do núcleo do navegador, as janelas não precisam estar na frente nem no mesmo lugar da tela.

## Como inicio uma sessão?

1. Inicie dois ou mais perfis.
2. Abra **Sincronizador**, marque os perfis em **Janelas** e escolha a janela **Líder**.
3. Se quiser, organize as janelas: **Grade** ou **Cascata** no monitor escolhido, depois **Organizar**. Janelas do mesmo tamanho repetem a rolagem com mais precisão.
4. Em **Repetição**, defina o intervalo de pausa. Cada janela espera uma pausa aleatória nesse intervalo antes de cada ação, para não agirem no mesmo instante.
5. Pressione **Iniciar a sincronização** e trabalhe na janela líder.

Um pequeno painel mostra a janela líder, o número de ações e as janelas que esperam, com **Pausar todas as janelas**, **Mostrar janelas** e **Parar**.

## E se uma janela não conseguir acompanhar?

Ela pausa em vez de clicar ao acaso. Isso não pode ser desligado. A janela diz por que espera: o elemento não foi encontrado, uma aba não abriu, um diálogo precisa de resposta ou o navegador recusou a ação. Para cada janela em espera você escolhe **Tentar novamente**, **Pular passo**, **Continuar** ou **Excluir da sincronização**.

## Qual é a precisão quando as janelas são diferentes?

Medimos isso na nossa própria página de teste com 12 botões: seis cliques em cada uma de sete situações, em um par de perfis Firefox e em um par de perfis Chrome. Para comparar, verificamos o que há nas mesmas coordenadas da outra janela no momento do clique.

| A outra janela | Mirage | Mesmas coordenadas |
|---|---|---|
| Mostra a mesma página | botão certo, 12 de 12 | botão certo, 10 de 12 |
| Tem uma página mais estreita | botão certo, 12 de 12 | botão certo, 2 de 12 |
| Está rolada para outro ponto | botão certo, 12 de 12 | espaço vazio, 12 de 12 |
| Desenha os botões com atraso | botão certo, 12 de 12 | espaço vazio, 12 de 12 |
| Tem outra aba na frente | botão certo, 12 de 12 | espaço vazio, 12 de 12 |
| Tem um banner sobre os botões | em pausa, 12 de 12 | o banner, 12 de 12 |
| Não tem essa aba | em pausa, 12 de 12 | lugar errado, 10 de 12 |

O Mirage não fez nenhum clique errado. É um teste pequeno e só de cliques: 22 de dezembro de 2026, Linux, perfis Firefox 159 e Chrome 158, uma página escrita por nós. Não medimos outros produtos e ainda não fizemos o teste no Windows nem no macOS.

## O que ele não repete?

- Clique direito: o menu de contexto abre só na janela líder.
- Arrastar e soltar.
- Envio de arquivos: escolha o arquivo em cada janela.
- Nos perfis Chrome, cliques e digitação dentro de um quadro de outro site, como um formulário de pagamento incorporado ou um captcha.

Se o Firefox lidera e uma janela do Chrome segue, o clique repetido leva o teclado para a janela do Chrome. Em uma sessão mista, use um perfil Chrome como líder.

## Como digito um texto diferente em cada janela?

Use **Texto para as janelas**:

1. Clique num campo de texto na janela líder.
2. Preencha um texto para cada janela em **Por janela**, ou dê uma lista com um texto por linha e escolha **Na ordem das janelas** ou **Aleatório**. **Números aleatórios** cria um número para cada janela.
3. Pressione **Digitar o grupo 1**. **Grupos de texto** deixa prontos os textos do próximo campo, e **Digitar em todas** envia um mesmo texto a todas as janelas.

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
