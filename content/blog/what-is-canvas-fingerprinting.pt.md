---
slug: "what-is-canvas-fingerprinting"
title: "O que é a impressão digital de canvas?"
description: "A impressão digital de canvas reconhece um navegador pelo modo como ele desenha uma imagem de teste oculta. Como o método funciona, por que o resultado muda entre dispositivos e o que os navegadores fazem a respeito."
answer: "A impressão digital de canvas reconhece um navegador pelo modo como ele desenha uma imagem oculta. Um script desenha texto e formas num elemento canvas, lê os pixels de volta e os transforma num hash. Placa de vídeo, drivers, fontes e sistema operacional mudam os pixels, então o hash difere entre dispositivos e se mantém num mesmo dispositivo."
updated: "2026-12-05"
published: "2026-12-05"
tags: ["basics", "fingerprint"]
author: "Mirage Browser"
---

## Como funciona a impressão digital de canvas?

1. Um script cria um elemento canvas que nunca aparece na página.
2. Desenha uma linha de texto, muitas vezes com caracteres incomuns, e algumas formas coloridas.
3. Lê a imagem de volta como dados, geralmente com o método `toDataURL`.
4. Calcula o hash dos dados. O hash é a impressão digital de canvas.

Tudo leva alguns milissegundos e, na maioria dos navegadores, não pede permissão.

## Por que dois dispositivos desenham a mesma imagem de forma diferente?

As diferenças são pequenas demais para ver e grandes o bastante para medir.

| O que difere | Por que muda os pixels |
|---|---|
| Placa de vídeo e driver | Suavização de bordas e mistura de cores são calculadas de forma diferente |
| Sistema operacional | Cada sistema renderiza texto do seu jeito |
| Fontes instaladas | Uma fonte ausente é trocada por outra, e o texto muda de forma |
| Motor e versão do navegador | O código de desenho muda entre motores e versões |

Dispositivos do mesmo modelo com o mesmo software produzem o mesmo hash. Por isso o hash de canvas separa navegadores em grupos, e outros sinais estreitam o grupo.

## Meu hash de canvas é único?

Sozinho, não. Muitas pessoas com o mesmo modelo de notebook e versão de navegador têm o mesmo hash. Ele passa a identificar junto com o resto da impressão digital: tela, fontes, fuso horário, idiomas, WebGL. Mais em [O que é a impressão digital do navegador?](/blog/what-is-browser-fingerprinting/).

## Quem usa e por quê?

Serviços antifraude e de proteção contra bots o usam para notar um navegador que volta depois de limpar os cookies e para identificar ferramentas de automação que desenham diferente de um navegador real. Scripts de anúncios já o usaram para reconhecer visitantes sem cookies, o que fabricantes de navegadores e reguladores de privacidade combatem.

## Como os navegadores se defendem?

Há três abordagens, e cada uma tem um custo.

- Recusar: devolver uma imagem em branco ou perguntar ao usuário antes. A leitura fica bloqueada, e o próprio bloqueio é visível para a página.
- Adicionar ruído: mudar alguns pixels ao acaso a cada leitura. O hash muda toda vez, e um script percebe isso desenhando duas vezes e comparando.
- Deixar todos iguais: desenhar do mesmo jeito para todos os usuários daquele navegador. Só funciona enquanto o grupo de usuários é grande.

## O que um navegador antidetect faz com isso?

Ele dá a cada perfil um resultado de canvas próprio e estável, que combina com o dispositivo descrito no perfil. Estável importa: um dispositivo real devolve o mesmo hash em toda visita, então um hash que muda a cada leitura parece menos comum, não mais. O resultado também precisa bater com a placa de vídeo do WebGL e com o sistema operacional do user agent.

## Como vejo meu hash de canvas?

Abra nossa verificação gratuita em [/check/](/check/). Ela desenha a imagem de teste no seu navegador, mostra o hash e o explica. Nada é guardado.

## De onde vêm esses fatos?

- [HTMLCanvasElement: toDataURL() method, MDN Web Docs](https://developer.mozilla.org/en-US/docs/Web/API/HTMLCanvasElement/toDataURL)
- [Mitigating Browser Fingerprinting in Web Specifications, W3C](https://www.w3.org/TR/fingerprinting-guidance/)
- [Fingerprinting, glossário do MDN Web Docs](https://developer.mozilla.org/en-US/docs/Glossary/Fingerprinting)
