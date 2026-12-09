---
slug: "what-is-audio-fingerprinting"
title: "O que é a impressão digital AudioContext?"
description: "A impressão digital AudioContext usa a Web Audio API para gerar uma onda silenciosa e calcular o hash das amostras. Como funciona e por que se combina."
answer: "A impressão digital AudioContext reconhece um navegador pelo modo como ele calcula amostras de áudio em memória sem tocar som. Um script cria um OfflineAudioContext, passa uma onda de OscillatorNode por um DynamicsCompressorNode e gera um hash dos floats, que variam entre motores, hardware e SO."
updated: "2026-12-06"
published: "2026-12-06"
tags: ["basics", "fingerprint"]
author: "Mirage Browser"
---

## Como funciona a impressão digital AudioContext?

1. Um script cria um `OfflineAudioContext` com número de canais, comprimento de quadros e taxa de amostragem fixos.
2. Conecta um `OscillatorNode`, como uma onda triangular, a um `DynamicsCompressorNode` que molda o sinal.
3. Executa `startRendering()`, que calcula o buffer de áudio diretamente em memória em vez de enviar aos alto-falantes.
4. Soma ou calcula o hash de amostras selecionadas em ponto flutuante do `AudioBuffer` resultante para gerar a impressão digital de áudio.

Como o `OfflineAudioContext` renderiza mais rápido que o tempo real, todo o teste termina em milissegundos.

## Por que os cálculos de áudio diferem entre dispositivos?

Embora a Web Audio API siga um grafo de sinais padrão, a matemática subjacente não é idêntica bit a bit em todos os ambientes.

| Fonte de variação | Por que a saída muda |
|---|---|
| Ponto flutuante e CPU | Arquiteturas diferentes e instruções SIMD arredondam valores intermediários de forma distinta |
| Motor de áudio do navegador | Chromium, Gecko e WebKit implementam curvas do compressor e reamostragem com código próprio |
| Pilha de áudio do SO | Bibliotecas do sistema e taxas padrão, como 44,1 kHz contra 48 kHz, alteram os cálculos |
| Hardware e drivers de áudio | Propriedades do `AudioContext`, como canais e latência base, refletem o hardware local |

Dois notebooks do mesmo modelo, sistema operacional e versão do navegador costumam produzir exatamente o mesmo hash de áudio.

## A impressão digital de áudio toca algum som ou pede permissão?

Não. O `OfflineAudioContext` processa amostras puramente em memória e nunca acessa os alto-falantes ou fones de ouvido do computador. Como não reproduz som audível nem captura do microfone, os navegadores não exibem pedido de permissão quando um script o executa.

## Por que a impressão digital de áudio é combinada com outros sinais?

Sozinho, um hash de áudio tem baixa unicidade: milhões de máquinas Windows rodando a mesma versão do Chrome compartilham um hash. Seu valor está na consistência e na checagem cruzada.

Scripts combinam o hash de áudio com canvas, WebGL, fontes, concorrência de hardware e fuso horário para confirmar se o motor do navegador e o sistema operacional concordam. Um user agent de Firefox pareado com uma assinatura de áudio do Chromium, ou um perfil Windows gerando assinatura de áudio do macOS, sinaliza incoerência na hora. Veja como essas camadas se encaixam em [impressões digitais do navegador](/features/browser-fingerprints/).

## Como navegadores e perfis se defendem contra o rastreamento de áudio?

Algumas ferramentas de privacidade adicionam pequeno ruído aleatório às amostras de áudio a cada leitura. Isso muda o hash, mas um script identifica ruído aleatório apenas rodando o `OfflineAudioContext` duas vezes seguidas e comparando os dois buffers: um dispositivo real produz números idênticos nas duas vezes.

Um perfil coerente mantém a saída de áudio determinística para uma sessão ou configuração de dispositivo, combinando com o núcleo do navegador e o sistema operacional declarados pelo restante do perfil.

## De onde vêm esses fatos?

- [Web Audio API, MDN Web Docs](https://developer.mozilla.org/en-US/docs/Web/API/Web_Audio_API)
- [OfflineAudioContext, MDN Web Docs](https://developer.mozilla.org/en-US/docs/Web/API/OfflineAudioContext)
- [DynamicsCompressorNode, MDN Web Docs](https://developer.mozilla.org/en-US/docs/Web/API/DynamicsCompressorNode)
- [Especificação Web Audio API, W3C](https://www.w3.org/TR/webaudio/)
