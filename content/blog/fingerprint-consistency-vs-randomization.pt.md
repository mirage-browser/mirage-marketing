---
slug: "fingerprint-consistency-vs-randomization"
title: "Coerência ou ruído aleatório: por que randomizar impressões falha?"
seoTitle: "Coerência ou ruído aleatório na impressão digital"
description: "Por que adicionar ruído aleatório ao Canvas, Audio ou hardware destaca o navegador em vez de disfarçá-lo, e por que perfis de máquinas reais vencem."
answer: "Randomizar a impressão digital falha porque scripts testam estabilidade e lógica interna, não apenas unicidade. Desenhar um Canvas duas vezes expõe ruído por leitura, e misturar CPU, RAM e GPU ao acaso cria combinações de hardware que nenhum computador real tem, marcando o navegador como sintético."
updated: "2026-12-06"
published: "2026-12-06"
tags: ["fingerprint", "choosing"]
author: "Mirage Browser"
---

## O que é entropia da impressão digital e por que se misturar importa?

Na impressão digital do navegador, a entropia mede o quanto um sinal estreita o grupo de visitantes. Como mostrou o estudo Panopticlick da Electronic Frontier Foundation, valores comuns têm baixa entropia porque milhões de pessoas os compartilham, enquanto valores raros têm alta entropia.

O objetivo de um perfil de navegador não é parecer estranho nem mudar sem parar; é corresponder a uma máquina comum dentro de uma grande multidão de dispositivos reais. Adicionar ruído aleatório aumenta a entropia em vez de reduzi-la e empurra o navegador para um grupo de um só.

## Por que o ruído por leitura em Canvas e Audio é pego?

Algumas extensões de privacidade e ferramentas simples de alteração randomizam alguns pixels a cada chamada `toDataURL` do Canvas ou somam variação aleatória de ponto flutuante à saída do `AudioContext`.

Scripts de detecção pegam isso em milissegundos:

- O script desenha exatamente a mesma cena oculta de Canvas duas vezes em um único carregamento da página e compara os hashes.
- Em qualquer computador real, dois desenhos idênticos produzem exatamente os mesmos pixels.
- Quando há ruído por leitura, os dois hashes diferem — um sinal garantido de adulteração.

Mais sobre como hashes de Canvas funcionam e por que a estabilidade importa está em [O que é a impressão digital de canvas?](/blog/what-is-canvas-fingerprinting/).

## Como são as combinações impossíveis de hardware?

Geradores aleatórios que escolhem cada campo de forma independente em uma lista montam com frequência dispositivos que não existem no mundo real:

| Contradição | Por que o site nota |
|---|---|
| GPU Apple série M no WebGL sobre Windows | GPUs Apple Silicon existem apenas no macOS |
| `128` núcleos de CPU com `deviceMemory: 2` | Nenhum processador de servidor vem com 2 GB de RAM |
| `navigator.deviceMemory` definido no Firefox | Apenas navegadores Chromium expõem essa API |
| Tela retrato `1080x1920` em sistema desktop | Desktops raramente informam geometria em retrato |
| Fontes de sistema do Windows com user agent de macOS | Listas de fontes pertencem ao sistema operacional real |

Um único par impossível pesa mais do que um tamanho de tela incomum, porque computadores reais nunca o produzem.

## Por que randomizar entre sessões prejudica contas duradouras?

Mesmo a randomização por sessão — dar ao perfil uma ficha de hardware nova a cada abertura — quebra a continuidade. Serviços avaliam se o login de hoje vem do mesmo computador que entrou na semana passada. Se tamanho de tela, renderizador de GPU, hash de áudio e núcleos de CPU mudam a cada abertura, toda visita parece um dispositivo não reconhecido e gera verificações extras.

## Como bancos de perfis de dispositivos reais resolvem isso?

Em vez de jogar dados por campo, um navegador antidetect confiável atribui a cada perfil um retrato coerente gravado de um computador real, onde tela, escala, threads de CPU, GPU, fontes e dispositivos de mídia combinam entre si.

No Mirage, perfis saem de um banco de dispositivos reais que combina por padrão com o sistema do seu computador, enquanto fuso horário, idioma e coordenadas seguem o proxy. Os valores são aplicados dentro do motor compilado em vez de scripts injetados na página — veja [impressões digitais do navegador](/features/browser-fingerprints/) e [Como um navegador antidetect muda a impressão digital: com scripts ou com patches do motor?](/blog/engine-level-fingerprint-spoofing/).

## De onde vêm esses fatos?

- [How Unique Is Your Web Browser?, Electronic Frontier Foundation](https://panopticlick.eff.org/static/browser-uniqueness.pdf)
- [Mitigating Browser Fingerprinting in Web Specifications, W3C](https://www.w3.org/TR/fingerprinting-guidance/)
- [CreepJS, teste aberto de impressão digital](https://github.com/abrahamjuliot/creepjs)
