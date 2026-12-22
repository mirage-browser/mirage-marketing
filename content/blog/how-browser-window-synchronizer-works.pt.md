---
slug: "how-browser-window-synchronizer-works"
title: "Como funciona um sincronizador de janelas: cliques do SO ou núcleo?"
seoTitle: "Sincronizador de janelas: cliques do SO ou núcleo?"
description: "Compare clonar cliques do SO e sincronizar no núcleo do navegador: desvios de layout, pausas aleatórias, texto diferente por janela e pausa em erro."
answer: "Sincronizadores no nível do SO clonam coordenadas do mouse e teclas, quebrando quando janelas se sobrepõem, rolam diferente ou o layout muda. Sincronizadores no núcleo do navegador repetem ações sobre o DOM sem depender da posição, adicionam pausas aleatórias, digitam texto distinto por janela e pausam quando um elemento falta."
published: "2026-12-09"
updated: "2026-12-09"
tags: ["engine", "choosing"]
author: "Mirage Browser"
---

## Qual é a diferença entre clonar cliques do SO e sincronizar no núcleo?

Todo sincronizador permite trabalhar em uma janela líder enquanto várias janelas seguidoras repetem suas ações. A divisão está em como essas ações trafegam:

| Abordagem | Como as ações são repetidas | Depende da posição da janela? |
|---|---|---|
| Clonagem de coordenadas do SO | Captura coordenadas `(x, y)` do mouse e eventos globais de teclado | Sim, exige janelas visíveis e alinhadas |
| Sincronização no núcleo do navegador | Envia ações de DOM e página dentro do próprio motor | Não, janelas podem se sobrepor ou ficar em outro monitor |

Como a clonagem de cliques do sistema nada sabe sobre elementos web, ela trata cada janela do navegador como um retângulo mudo de pixels. A sincronização no núcleo entende cliques, digitação, rolagem, páginas abertas e abas dentro de cada perfil.

## Por que sincronizadores por coordenadas do SO falham em páginas reais?

A clonagem de coordenadas supõe que cada janela renderiza o mesmo pixel na mesma posição e no mesmo milissegundo. Em sites reais, pequenas diferenças se acumulam rápido:

- **Janelas sobrepostas ou minimizadas** impedem que eventos do mouse cheguem à janela certa ou enviam o clique ao que estiver por cima.
- **Resoluções ou escalas DPI diferentes** deslocam coordenadas em dezenas de pixels entre monitores.
- **Mudanças de layout responsivo e anúncios lentos** empurram botões para baixo em um perfil enquanto a janela líder já carregou.
- **Desvio de rolagem** deixa janelas seguidoras um pouco acima ou abaixo de um botão, mandando cliques para margens vazias ou links vizinhos.

Quando um sincronizador do SO erra um botão, ele não tem como notar e segue clicando no ponto errado até o fim do fluxo.

## Como o núcleo do navegador mira elementos em vez de pixels?

Dentro do núcleo do navegador, cada ação na janela líder mapeia para um elemento no Document Object Model (DOM), uma rolagem, digitação em um campo focado ou um evento de aba. As janelas seguidoras localizam o alvo equivalente na própria página sem depender de coordenadas de tela.

No Mirage, você escolhe uma janela **Líder** e marca em **Janelas** as que vão acompanhar. Pode organizá-las em **Grade** ou **Cascata** para que a mesma largura mantenha a rolagem uniforme, ou deixá-las empilhadas em qualquer canto. Perfis Firefox e Chrome podem até participar da mesma sessão.

## Por que pausas aleatórias e pausas automáticas em erro importam?

Duas proteções evitam que sessões sincronizadas pareçam robóticas ou corrompam páginas:

1. **Intervalo de pausa aleatória.** Antes de repetir cada ação, cada janela seguidora espera um atraso aleatório dentro do intervalo definido, para que dez perfis não cliquem no mesmo botão no mesmo milissegundo.
2. **Pausar em vez de adivinhar.** Se uma janela não encontra o elemento, falha ao abrir uma aba, um diálogo aguarda resposta ou o navegador recusa a ação, essa janela pausa e mostra o motivo. Você escolhe **Tentar novamente**, **Pular passo**, **Continuar** ou **Excluir da sincronização** sem interromper o resto do lote.

No Mirage, a pausa automática quando uma janela não consegue acompanhar não pode ser desligada — nenhuma janela clica às cegas.

## Como digitar um texto diferente em cada janela?

A clonagem de teclado do SO digita exatamente os mesmos caracteres em todas as janelas. A sincronização no núcleo quebra a digitação idêntica quando um formulário pede dados únicos por perfil — como nomes, endereços ou termos de busca diferentes.

Com **Texto para as janelas**, você clica em um campo na janela líder, cola uma lista de linhas (uma por janela seguidora) e pressiona **Digitar o grupo 1**. Cada janela recebe sua própria string no campo mirado.

## Quando usar um sincronizador em vez de blocos sem código ou código?

Um sincronizador serve para trabalho manual interativo que você está fazendo agora em algumas janelas abertas. Quando uma rotina roda por agenda diária, depende de desvios condicionais ou executa em servidor headless, migre para blocos ou código Playwright — veja [Sincronizador do Mirage](/features/synchronizer/) e [Gravador, blocos, código ou agente de IA](/blog/browser-automation-without-code/).

## De onde vêm esses fatos?

- [Document Object Model (DOM), MDN Web Docs](https://developer.mozilla.org/en-US/docs/Web/API/Document_Object_Model)
- [Evento click em Element, MDN Web Docs](https://developer.mozilla.org/en-US/docs/Web/API/Element/click_event)
- [Actionability checks, documentação do Playwright](https://playwright.dev/docs/actionability)
- [Especificação WebDriver, W3C](https://www.w3.org/TR/webdriver2/)
