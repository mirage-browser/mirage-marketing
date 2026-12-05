---
slug: "what-is-a-webrtc-leak"
title: "O que é um vazamento de WebRTC?"
description: "Um vazamento de WebRTC mostra a um site seu IP real mesmo quando você usa proxy ou VPN. Como acontece, como testar e como fechá-lo."
answer: "Um vazamento de WebRTC acontece quando uma página descobre seu IP real pelo WebRTC, a tecnologia do navegador para chamadas, embora o resto do tráfego passe por proxy ou VPN. O WebRTC pergunta à rede seus endereços por uma rota separada. Se essa rota não passa pelo proxy, a página vê dois endereços públicos: o do proxy e o seu."
updated: "2026-12-05"
published: "2026-12-05"
tags: ["basics", "webrtc", "proxy"]
author: "Mirage Browser"
---

## Por que o WebRTC sabe meu endereço?

O WebRTC conecta dois navegadores diretamente, para uma chamada ou uma transferência de arquivo. Para achar um caminho que funcione, cada navegador coleta candidatos: endereços pelos quais o outro lado poderia alcançá-lo. Há três tipos.

| Candidato | De onde vem | O que revela |
|---|---|---|
| Host | As interfaces de rede do dispositivo | Endereços locais, ou um nome `.local` aleatório em muitos navegadores atuais |
| Server reflexive | Um servidor STUN diz ao navegador qual endereço ele vê | Seu endereço público |
| Relay | Um servidor TURN repassa o tráfego | O endereço do retransmissor |

Uma página inicia essa coleta com poucas linhas de script e lê o resultado. Não precisa de chamada nem pede permissão.

## Como o endereço passa ao largo do proxy?

Um proxy HTTP leva requisições web. A pergunta a um servidor STUN é um pacote UDP, e por padrão o navegador o envia pela rota normal da rede. A resposta traz o endereço da sua conexão, não o do proxy.

Uma VPN que assume a rota inteira geralmente cobre esse pacote também. Um proxy definido só no navegador muitas vezes não.

## Como testo um vazamento de WebRTC?

Com o proxy ligado, abra uma página que liste os endereços WebRTC ao lado do seu IP. Nossa verificação gratuita em [/check/](/check/) faz isso no seu navegador.

- O endereço público do WebRTC é igual ao IP que a página vê: sem vazamento.
- Há outro endereço público: ele está atrás do proxy, e a página consegue lê-lo.
- Não há nenhum endereço WebRTC: o WebRTC está desligado ou restrito.

## Como fecho o vazamento?

Há três formas, da mais branda à mais rígida.

1. Enviar o WebRTC pelo proxy. O padrão sobre tratamento de endereços IP no WebRTC descreve isso como o modo mais rígido: só a rota do proxy é usada. É preciso um proxy capaz de levar esse tráfego.
2. Limitar o WebRTC à rota padrão e esconder endereços locais. Isso elimina endereços extras, mas não o da rota padrão.
3. Desligar o WebRTC. Chamadas no navegador param de funcionar, e um navegador sem WebRTC nenhum é um pouco incomum.

Qual serve depende de você precisar de chamadas naquele navegador.

## A ausência de endereço WebRTC é um problema?

Às vezes. A maioria dos navegadores tem WebRTC ligado, então um navegador sem ele se destaca. Por isso enviar o WebRTC pelo proxy costuma ser melhor que removê-lo: a página vê um endereço público, e ele bate com o IP.

## Como o Mirage lida com o WebRTC?

Cada perfil do Mirage fala com um retransmissor local dentro do app, e o retransmissor se conecta ao proxy do perfil. O WebRTC ou vai pelo proxy ou fica desligado para o perfil. A configuração do proxy está em [Como configurar um proxy num perfil de navegador](/blog/proxy-in-browser-profile/).

## De onde vêm esses fatos?

- [RFC 8828: WebRTC IP Address Handling Requirements](https://www.rfc-editor.org/rfc/rfc8828.html)
- [WebRTC connectivity, MDN Web Docs](https://developer.mozilla.org/en-US/docs/Web/API/WebRTC_API/Connectivity)
- [RTCIceCandidate, MDN Web Docs](https://developer.mozilla.org/en-US/docs/Web/API/RTCIceCandidate)
