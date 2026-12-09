---
slug: "screen-resolution-and-hardware-signals"
title: "Quais sinais de tela, CPU e memória um site lê via JavaScript?"
description: "Sites leem tamanho da tela, densidade de pixels, núcleos da CPU e memória via JavaScript. O que cada sinal revela e como conferir o seu navegador."
answer: "Qualquer script em uma página web lê sem permissão as dimensões da tela, a área útil, a densidade de pixels e os núcleos lógicos da CPU. Navegadores baseados em Chromium também expõem uma faixa aproximada de RAM via navigator.deviceMemory. Isolados são amplos, mas resoluções raras ou hardware incompatível destacam o perfil do navegador."
updated: "2026-12-06"
published: "2026-12-06"
tags: ["basics", "fingerprint"]
author: "Mirage Browser"
---

## Quais propriedades de tela o JavaScript consegue ler?

Todo navegador expõe a geometria da tela pelos objetos `screen` e `window` sem pedir permissão ao usuário.

| Propriedade | O que retorna | O que o site deduz |
|---|---|---|
| `screen.width`, `screen.height` | Tamanho total do monitor em pixels CSS | Classe do display e proporção de tela |
| `screen.availWidth`, `screen.availHeight` | Espaço livre após os painéis do sistema | Presença e tamanho da barra de tarefas ou dock |
| `window.devicePixelRatio` | Pixels físicos por pixel CSS | Escala Retina ou HiDPI (`1`, `1.25`, `1.5`, `2`) |
| `screen.colorDepth`, `screen.pixelDepth` | Bits por pixel (geralmente `24` ou `30`) | Painel padrão vs. tela de ampla gama de cores |

Como `availHeight` é menor que `height` sempre que há uma barra de tarefas do Windows ou dock do macOS na borda da tela, comparar os dois mostra como a área de trabalho está organizada. Em um MacBook com razão de pixels `2`, `screen.width` e `screen.height` retornam pixels CSS como `1512` por `982`, e não os pixels brutos do painel.

## Como um site lê os núcleos da CPU e a memória?

Duas propriedades em `navigator` informam a capacidade de computação diretamente aos scripts da página:

- **`navigator.hardwareConcurrency`** retorna o número de threads lógicas de CPU disponíveis ao navegador, como `4`, `8`, `12` ou `16`. Tem suporte no Chromium, Firefox e Safari.
- **`navigator.deviceMemory`** retorna um tamanho aproximado de RAM em gigabytes, arredondado para uma faixa grossa (`0.25`, `0.5`, `1`, `2`, `4` ou `8`) para limitar a precisão.

`navigator.deviceMemory` existe apenas em navegadores baseados em Chromium; Firefox e Safari a deixam como `undefined`. Quando um navegador afirma ser Firefox ou Safari no user agent, mas retorna um número em `navigator.deviceMemory`, o script detecta a contradição na hora.

## Por que resoluções de tela raras se destacam?

A maioria dos visitantes reais usa um conjunto pequeno de telas padrão de notebook e desktop: `1920x1080`, `1366x768`, `1440x900`, `2560x1440`, ou tamanhos Apple Retina com `devicePixelRatio: 2`.

Números incomuns reduzem o grupo em que o navegador se mistura:

- **Tamanhos arbitrários de VM ou janelas redimensionadas**, como `1371x819` ou `1840x970`, com os quais nenhum monitor real sai de fábrica.
- **Zero área de sistema** no desktop, quando `availHeight` é igual a `height` e `availWidth` é igual a `width`, embora um desktop Windows comum reserve pixels para a barra de tarefas.
- **Orientação retrato em um sistema desktop**, como `1080x1920` combinada com um user agent de Windows ou macOS, algo raro fora de monitores secundários.

## O que acontece quando os sinais de hardware se contradizem?

Sites não avaliam tela ou hardware isoladamente; eles comparam esses dados com o user agent, a GPU do WebGL e a plataforma.

- Um user agent do Windows com `devicePixelRatio: 2` e `1512x982` parece uma tela de MacBook sob um rótulo de Windows.
- Informar `16` núcleos de CPU junto com `deviceMemory: 2` descreve uma CPU de workstation com memória de celular básico.
- Declarar `hardwareConcurrency: 1` ou `2` enquanto o WebGL mostra uma GPU de desktop potente contradiz categorias reais de hardware.

Perfis realistas mantêm resolução da tela, fator de escala, núcleos lógicos, faixa de memória e GPU alinhados a uma única máquina real.

## Como posso ver o que meu navegador informa?

Abra nossa página gratuita [/check/](/check/) para inspecionar as dimensões de `screen`, densidade de pixels, threads da CPU e memória ao lado do user agent, placa WebGL e fuso horário. Nada fica salvo, e você pode comparar a coerência dos valores na hora.

## De onde vêm esses fatos?

- [Interface Screen, MDN Web Docs](https://developer.mozilla.org/en-US/docs/Web/API/Screen)
- [Propriedade Window: devicePixelRatio, MDN Web Docs](https://developer.mozilla.org/en-US/docs/Web/API/Window/devicePixelRatio)
- [Propriedade Navigator: hardwareConcurrency, MDN Web Docs](https://developer.mozilla.org/en-US/docs/Web/API/Navigator/hardwareConcurrency)
- [Propriedade Navigator: deviceMemory, MDN Web Docs](https://developer.mozilla.org/en-US/docs/Web/API/Navigator/deviceMemory)
