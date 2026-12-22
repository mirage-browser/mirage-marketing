---
slug: "browser-fingerprints"
title: "Como o Mirage mantém a impressão digital de um perfil coerente?"
description: "O Mirage dá a cada perfil um dispositivo gravado de um computador real, avisa sobre valores que se contradizem e verifica dentro do navegador que o perfil aparece como deveria."
answer: "O Mirage dá a cada perfil um dispositivo inteiro gravado de um computador real, então tela, gráficos, fontes e hardware combinam entre si em vez de serem aleatórios. Fuso horário, idioma e coordenadas seguem o proxy. O editor avisa sobre contradições, e uma autoverificação abre o perfil e confirma o que um site realmente vê."
updated: "2026-12-05"
order: 2
demo: "fingerprint"
---

## De onde vem a impressão digital de um perfil?

De um dispositivo real. O Mirage guarda gravações de computadores reais e dá a cada perfil uma delas, para o SO escolhido. Tela, threads de CPU, placa de vídeo, fontes e dispositivos de mídia, portanto, combinam. Você não edita um por um: **Gerar novo** escolhe outro dispositivo.

Trocar o dispositivo significa que o site vê outro computador. Contas ligadas ao antigo podem pedir login de novo ou uma confirmação de que é você.

## Por que coerência importa mais que aleatoriedade?

Sites comparam valores entre si. Uma combinação aleatória mas rara chama mais atenção que uma comum, e uma contradição já é um sinal. O editor avisa sobre casos assim:

| Contradição | Por que o site percebe |
|---|---|
| Fuso horário de outro país que o do proxy | O relógio não combina com a rede |
| Coordenadas longe da saída do proxy | Local e IP discordam |
| Tela em retrato num SO de desktop | Desktops raramente têm uma |
| SO diferente do deste computador | Fontes, emojis e gráficos continuam desenhados por este computador |

**Corrigir: voltar ao automático** redefine um valor que contradiz o resto.

## Posso definir valores manualmente?

Sim, em **Avançado**: seu próprio fuso horário, idioma e coordenadas têm prioridade sobre o proxy. **Valores manuais do dispositivo** permite definir tela, threads de CPU, dispositivos de mídia, canvas, WebGL, Do Not Track e Global Privacy Control. Cada valor é marcado como seguro, com cuidado ou arriscado, para você saber o que está mudando. **Parâmetros do próximo início** lista exatamente o que o núcleo do navegador recebe.

## Como verificar o que um site vê?

1. Abra o menu de um perfil e escolha **Autoverificação**. Ele mostra IP e local, plataforma e tela, WebRTC e cada inconsistência com uma explicação.
2. Escolha **Verificação dentro do navegador**. O Mirage inicia o perfil em segundo plano e abre uma página de verificação local. Ela confirma que o navegador realmente aplica os valores do perfil, que o WebRTC não revela o endereço deste computador e mostra se canvas, áudio e WebGL desenham diferente da última verificação.
3. Veja a coluna **Consistência** na página de perfis: ela resume a última autoverificação de cada perfil.

A página de verificação roda no seu computador e não envia nada. Para comparar com o que qualquer site vê, abra nossa [verificação de navegador](/check/) pública dentro do perfil.

## E o WebRTC?

O WebRTC vai **Pelo proxy**, e os sites veem o endereço do proxy, ou fica desligado. Seu endereço real não chega à página em nenhum dos casos. Contexto em [What is a WebRTC leak?](/blog/what-is-a-webrtc-leak/).

## A impressão digital continua igual entre execuções?

Quase toda. O dispositivo, a tela, as fontes, a placa de vídeo, os idiomas e o resto ficam guardados no perfil e são iguais a cada execução. A exceção é o canvas no núcleo Firefox: como a própria proteção do Firefox contra impressões digitais, ele muda alguns pixels, igual para um site durante uma sessão e diferente após a próxima execução. Em **Valores manuais do dispositivo** você pode desligar isso, e o canvas passa a ser desenhado pelo seu computador como ele é. Mais em [O que é a impressão digital de canvas?](/blog/what-is-canvas-fingerprinting/).

## O que a impressão digital não esconde?

Comportamento, dados de pagamento e histórico da conta. Um dispositivo coerente impede que dois perfis pareçam um só computador. Ele não muda as regras dos sites que você usa.
