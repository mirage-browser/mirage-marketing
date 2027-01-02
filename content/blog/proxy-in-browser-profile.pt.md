---
slug: "proxy-in-browser-profile"
title: "Como configurar um proxy em um perfil de navegador"
description: "Como dar a cada perfil de navegador seu próprio proxy: tipos de proxy, formatos para colar, como verificar o local de saída e como evitar vazamentos de WebRTC e DNS."
answer: "Para configurar um proxy em um perfil de navegador, adicione-o ao gerenciador de proxies, verifique se funciona e por onde sai, e atribua-o ao perfil. O perfil passa a enviar todo o tráfego por esse proxy, e o fuso horário e o idioma seguem o local de saída. No Mirage a senha do proxy nunca chega ao navegador."
updated: "2026-12-05"
published: "2026-12-05"
tags: ["how-to", "proxy"]
author: "Mirage Browser"
---

## Qual tipo de proxy eu preciso?

| Tipo | O que é | Uso típico |
|---|---|---|
| HTTP ou HTTPS | Encaminha o tráfego web | Navegação em geral |
| SOCKS5 | Encaminha qualquer tráfego TCP, pode levar o DNS | Quando você quer que o DNS também passe pelo proxy |
| Residencial | Endereço de saída de um provedor de internet doméstico | Parecer um visitante doméstico comum |
| Móvel | Endereço de saída de uma operadora móvel, muitas vezes com link de troca de IP | Parecer um visitante de rede móvel |
| Data center | Endereço de saída de um provedor de hospedagem | Velocidade e preço, quando o tipo de endereço não importa |

Os dois primeiros são protocolos, os três últimos dizem a quem pertence o endereço de saída. O Mirage não vende proxies. Você traz os seus, de qualquer provedor.

## Como adiciono um proxy?

1. Abra **Proxies** e escolha **Colar uma lista**. Um proxy por linha, em qualquer destes formatos: `host:port`, `host:port:user:pass`, `user:pass@host:port` ou com esquema, como `socks5://user:pass@host:port`.
2. Clique em **Verificar**. O Mirage mede a latência e mostra o IP de saída, o país, a cidade e o tipo.
3. Abra o perfil e escolha o proxy. Um proxy pode servir a vários perfis, mas um proxy separado por perfil os mantém desvinculados.

O link de troca de IP de um proxy móvel vai entre colchetes no fim da linha.

## Como sei que o proxy realmente funciona?

Veja o estado depois da verificação: **Funcionando**, **Lento**, **Não funciona** ou **IP alterado**. Depois inicie o perfil e abra uma página que mostre seu IP, por exemplo nossa verificação gratuita em [/check/](/check/). O endereço e o país devem ser os do proxy, não os seus. Um proxy que funciona ainda pode ser ruim: [como testar a qualidade do proxy](/blog/how-to-test-proxy-quality/) trata de velocidade, troca de endereço e tipo de rede.

## O que são vazamentos de WebRTC e DNS?

O WebRTC é a tecnologia do navegador para chamadas. Para conectar dois participantes, ele pode revelar endereços locais e públicos por fora do proxy. Um vazamento de DNS acontece quando o navegador resolve nomes de sites pelo seu próprio provedor em vez do proxy, e assim o provedor vê quais sites você abre.

No Mirage cada perfil fala com um relay local dentro do aplicativo, e o relay se conecta ao seu proxy. O WebRTC é enviado pelo proxy ou desligado para o perfil.

## Por que o fuso horário e o idioma devem combinar com o proxy?

O site compara o que a rede diz com o que o navegador diz. Um IP no Brasil com fuso horário europeu é uma contradição que os sistemas antifraude percebem. O Mirage preenche o fuso horário, o idioma e as coordenadas do perfil a partir da saída do proxy. Você pode defini-los à mão se tiver um motivo.

## E se o proxy cair?

Um perfil com proxy morto não deve iniciar pela sua conexão real. O Mirage verifica o proxy na inicialização, tenta mais uma vez e, para um proxy móvel com link de troca de IP, chama o link e verifica a nova saída. Se o proxy continuar morto, a inicialização para e diz o motivo.

## De onde vêm esses fatos?

- [WebRTC API, MDN Web Docs](https://developer.mozilla.org/en-US/docs/Web/API/WebRTC_API)
- [Proxy server, MDN Web Docs glossary](https://developer.mozilla.org/en-US/docs/Glossary/Proxy_server)
