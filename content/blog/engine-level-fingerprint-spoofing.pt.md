---
slug: "engine-level-fingerprint-spoofing"
title: "Como um navegador antidetect muda a impressão digital: com scripts ou com patches do motor?"
seoTitle: "Mudar a impressão digital: scripts ou patches do motor?"
description: "Duas formas de dar outra impressão digital a um perfil de navegador: scripts injetados na página ou mudanças dentro do motor do navegador. Por que os scripts deixam rastros e como o Mirage faz isso nos seus dois núcleos."
answer: "Há duas formas. Um script injetado em cada página sobrescreve o que o navegador informa, mas a página muitas vezes percebe a própria substituição. Mudanças compiladas no motor fazem o navegador informar outros valores de forma nativa, sem código extra na página. O Mirage segue o segundo caminho no núcleo Firefox e constrói o núcleo Chromium do mesmo jeito."
updated: "2026-12-05"
published: "2026-12-05"
tags: ["engine", "fingerprint"]
author: "Mirage Browser"
---

## O que significa «mudar a impressão digital»?

Com JavaScript um site descobre muito sobre o navegador: o user agent, o tamanho da tela, os idiomas, o fuso horário, as fontes, a placa de vídeo por trás do WebGL, como canvas e áudio são renderizados. Juntos, esses valores formam a impressão digital, veja [O que é a impressão digital do navegador?](/blog/what-is-browser-fingerprinting/). Um navegador antidetect dá a cada perfil seu próprio conjunto de valores, para que dois perfis pareçam dois computadores diferentes. A questão é onde os valores são alterados.

## Como funciona a injeção de scripts?

O navegador continua sendo um Chrome ou Firefox comum. Antes de qualquer script da página rodar, uma extensão ou ferramenta de automação adiciona seu próprio script. Esse script substitui propriedades como `navigator.platform` ou `screen.width` e envolve funções como `toDataURL` do canvas para que retornem outros resultados.

É rápido de construir e funciona com qualquer navegador padrão, por isso muitas ferramentas e plugins stealth simples usam esse método.

## Por que uma página percebe scripts injetados?

Porque o JavaScript permite que a página examine JavaScript. Alguns exemplos do que os scripts de detecção verificam:

- Uma função substituída pode parecer diferente de uma nativa, por exemplo no que `Function.prototype.toString` retorna ou nas suas propriedades.
- Um valor sobrescrito na página principal costuma ficar inalterado num web worker ou iframe, onde o script injetado não rodou.
- Valores medidos, e não lidos, como o layout do texto ou o tempo de uma operação, não acompanham o valor sobrescrito.

Projetos abertos como o CreepJS contam essas contradições como «mentiras». Uma mentira detectada pesa mais do que qualquer valor incomum, porque navegadores comuns não têm nenhuma.

## Em que os patches do motor são diferentes?

Os valores são alterados no código-fonte do motor do navegador, em C++, e o navegador é compilado com essas mudanças. Quando uma página pergunta o tamanho da tela, o motor responde com o valor do perfil pelo caminho normal. Não há invólucro para examinar, e workers e iframes recebem a mesma resposta que a página principal, porque perguntam ao mesmo motor.

O custo fica com o fornecedor: o navegador precisa ser compilado a partir do código-fonte, e as mudanças precisam ser levadas para cada nova versão do motor.

## Como o Mirage faz isso?

- **Núcleo Firefox.** Construído sobre o Camoucat (antes Camoufox), um fork de código aberto do Firefox que altera os valores da impressão digital em C++. Os valores do perfil são entregues ao navegador na inicialização. O Mirage não injeta scripts nas páginas para mudar a impressão digital. Quem programa também pode usar esse projeto direto, como biblioteca: veja [o Camoufox e suas alternativas](/blog/camoufox-alternatives/).
- **Núcleo Chromium.** Construído do mesmo jeito, sobre um fork de código aberto do Chromium que altera os valores em C++ e os recebe na inicialização. Está em desenvolvimento e ainda não é oferecido no aplicativo. O estado está em [núcleos do navegador](/features/browser-cores/).
- **As mesmas regras para os dois.** Cada perfil recebe um dispositivo completo gravado de um computador real, por padrão com o mesmo sistema operacional do seu computador. Fuso horário, idioma e localização seguem o proxy. Como essas regras funcionam está em [impressões digitais do navegador](/features/browser-fingerprints/).

## Uma mudança no motor torna o perfil invisível?

Não. Ela elimina um tipo de contradição, nada mais. Alguns valores vêm do seu próprio hardware: os gráficos são desenhados pela sua placa de vídeo, e um site pode medir o quão rápido é o seu computador. Um perfil que declara uma máquina muito diferente ainda contradiz o que o hardware mostra, por isso o Mirage usa por padrão o sistema operacional do seu computador. Comportamento, reputação do IP e histórico da conta ficam fora do navegador. O que isso significa num Mac ou numa máquina Linux está em [perfis isolados no macOS e no Linux](/blog/isolated-browser-profiles-macos-linux/).

## Como vejo o que um site vê?

1. Abra o perfil e acesse nossa [verificação do navegador](/check/). Ela mostra os valores que uma página pode ler e explica cada um.
2. No Mirage, rode **Autoverificação** no menu do perfil. **Verificação dentro do navegador** inicia o perfil e confirma que o motor realmente aplica os valores do perfil.
3. Compare o resultado com algumas páginas de teste públicas, como o CreepJS, e procure contradições em vez de uma única «nota».

## De onde vêm esses fatos?

- [Projeto Camoucat](https://camoubrowser.com/)
- [CreepJS, teste de impressão digital de código aberto](https://github.com/abrahamjuliot/creepjs)
- [Function.prototype.toString(), MDN Web Docs](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Function/toString)
- [Web Workers API, MDN Web Docs](https://developer.mozilla.org/en-US/docs/Web/API/Web_Workers_API)
