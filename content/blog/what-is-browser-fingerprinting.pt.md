---
slug: "what-is-browser-fingerprinting"
title: "O que é a impressão digital do navegador?"
description: "A impressão digital do navegador identifica um navegador pelos seus parâmetros técnicos em vez de cookies. O que entra nela, quem a usa e o que você pode fazer."
answer: "A impressão digital do navegador é uma forma de reconhecer um navegador sem cookies. Um site lê detalhes técnicos que o navegador revela, como tamanho da tela, fontes, placa de vídeo, idioma e fuso horário, e os combina num identificador. A combinação costuma ser única o bastante para reconhecer o mesmo navegador numa visita seguinte, mesmo após limpar os cookies."
updated: "2026-12-05"
published: "2026-12-05"
tags: ["basics", "fingerprint"]
author: "Mirage Browser"
---

## O que entra numa impressão digital?

| Sinal | O que o site descobre |
|---|---|
| User agent e client hints | Navegador, versão, sistema operacional |
| Tela | Resolução, profundidade de cor, densidade de pixels |
| Idioma e fuso horário | Onde o usuário provavelmente está |
| Fontes | Quais fontes estão instaladas |
| Canvas e WebGL | Como esse sistema gráfico desenha uma imagem de teste, e o modelo da GPU |
| Áudio | Como o sistema de áudio processa um sinal de teste |
| Hardware | Número de núcleos da CPU, quantidade de memória |
| Rede | Endereço IP, e endereços locais se o WebRTC os revelar |

Nenhum desses sinais identifica um navegador sozinho. Juntos, muitas vezes identificam, porque poucas pessoas têm exatamente o mesmo conjunto. A conexão deixa seus próprios vestígios antes de qualquer script rodar: como o navegador abre o [TLS](/blog/what-is-tls-and-ja4-fingerprinting/) e quais [configurações de HTTP/2 e HTTP/3](/blog/http2-and-http3-fingerprinting/) envia.

## Quem usa impressões digitais?

Bancos e lojas as usam contra fraude: um login de um navegador nunca visto é conferido com mais cuidado. A proteção contra bots as usa para separar pessoas de scripts. Redes de anúncios as usam para reconhecer visitantes quando os cookies são bloqueados, algo a que reguladores de privacidade e fabricantes de navegadores resistem.

## É o mesmo que rastreamento por cookies?

Não. Um cookie fica guardado no seu dispositivo, e você pode vê-lo e apagá-lo. Uma impressão digital é calculada a partir do que o navegador revela, nada fica guardado do seu lado, e limpar os cookies não a muda.

## Como vejo minha própria impressão digital?

Abra uma página de teste que mostre o que seu navegador revela. Cover Your Tracks, da Electronic Frontier Foundation, é uma das conhecidas. Nossa verificação gratuita em [/check/](/check/) mostra os mesmos sinais com uma explicação de cada um e não guarda o resultado. Para separar uma contradição real de uma raridade inofensiva, veja [como ler uma verificação de impressão digital](/blog/how-to-read-browser-fingerprint-check/).

## Como os navegadores se defendem?

Firefox e Safari limitam alguns sinais, e o Tor Browser faz todos os seus usuários parecerem iguais. Essas defesas reduzem a unicidade. Não dão a você várias identidades separadas.

## O que um navegador antidetect faz com isso?

Ele dá a cada perfil um conjunto próprio e coerente de sinais, para que dois perfis num computador pareçam dois navegadores comuns. A parte difícil é a coerência: GPU, fontes, tela e fuso horário informados precisam combinar entre si e com o proxy. Uma incoerência já é um sinal. Mais em [O que é um navegador antidetect?](/blog/what-is-an-antidetect-browser/).

## De onde vêm esses fatos?

- [Fingerprinting, glossário do MDN Web Docs](https://developer.mozilla.org/en-US/docs/Glossary/Fingerprinting)
- [Mitigating Browser Fingerprinting in Web Specifications, W3C](https://www.w3.org/TR/fingerprinting-guidance/)
- [Cover Your Tracks, Electronic Frontier Foundation](https://coveryourtracks.eff.org/)
