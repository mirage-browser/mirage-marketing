---
slug: "residential-vs-datacenter-proxies"
title: "Proxy residencial, móvel ou de data center: qual eu preciso?"
description: "Proxies residenciais, móveis e de data center diferem em quem é dono do endereço de saída. O que isso muda em velocidade, preço e na forma como os sites tratam a visita, e como escolher."
answer: "Os três tipos diferem em quem é dono do endereço de saída. Um proxy de data center sai de um provedor de hospedagem: rápido, barato e fácil de reconhecer. Um proxy residencial sai de um provedor de internet doméstico e parece uma casa comum. Um proxy móvel sai da rede de uma operadora, onde muitos assinantes dividem um endereço."
updated: "2026-12-05"
published: "2026-12-05"
tags: ["basics", "proxy"]
author: "Mirage Browser"
---

## O que exatamente muda entre eles?

O site vê uma coisa: o endereço IP de saída. Registros públicos dizem a qual rede cada endereço pertence, então o site sabe se a visita vem de uma empresa de hospedagem, de um provedor doméstico ou de uma operadora móvel.

| | Data center | Residencial | Móvel |
|---|---|---|---|
| O endereço de saída pertence a | Provedor de hospedagem | Provedor de internet doméstico | Operadora móvel |
| Velocidade e estabilidade | As mais altas | Dependem da linha doméstica | Variam com a rede celular |
| Preço | O mais baixo | Mais alto, muitas vezes por gigabyte | O mais alto |
| Endereço dividido com outros | Depende do plano | Muitas vezes rotaciona entre usuários | Muitos assinantes atrás de um endereço |
| Como o site interpreta | Um servidor, não uma pessoa em casa | Uma casa comum | Um usuário de celular comum |

Os preços mudam com frequência e variam entre provedores, então compare as ofertas atuais você mesmo.

## HTTP ou SOCKS5 é um quarto tipo?

Não. HTTP e SOCKS5 são protocolos: a forma como o navegador conversa com o proxy. Qualquer um dos três tipos de endereço pode ser oferecido em qualquer um dos protocolos. O SOCKS5 leva qualquer conexão TCP, tem um modo para UDP e pode resolver nomes de sites do lado do proxy, o que mantém as consultas DNS longe do seu próprio provedor.

## Quando um proxy de data center basta?

Quando o tipo de endereço não importa para o site: verificar como suas próprias páginas carregam de outra região, acessar páginas públicas que não filtram endereços de hospedagem, ferramentas internas, carga que precisa de velocidade.

## Quando preciso de um proxy residencial ou móvel?

Quando você precisa ver um site como um visitante comum daquele lugar o vê. Lojas, plataformas de anúncios e serviços de streaming muitas vezes mostram a endereços de hospedagem outra página, um desafio ou nada. QA de preços regionais e prévias de anúncios é o caso típico, veja [QA e testes geográficos](/use-cases/qa-geo-testing/).

Um endereço móvel é dividido por muitos assinantes ao mesmo tempo, por isso os sites têm cuidado ao restringi-lo. Ele também é o mais lento e o mais caro dos três.

## O que perguntar a um provedor de proxy?

- De onde vêm os endereços, e as pessoas cujas conexões são usadas concordaram com isso? Redes residenciais montadas sem consentimento são um problema legal e ético para você também.
- O endereço é [estático ou rotativo](/blog/static-vs-rotating-proxies/), e com que frequência?
- O endereço é dedicado a você ou compartilhado?
- Quais protocolos e qual autenticação são suportados?
- O que os termos proíbem?

Depois confira as respostas você mesmo. [Cinco testes de qualidade do proxy](/blog/how-to-test-proxy-quality/) mostram a latência, a estabilidade do endereço e o tipo de rede a que ele pertence de fato.

## Só o proxy decide como o site me vê?

Não. O endereço é um sinal. O navegador acrescenta outros: fuso horário, idiomas, endereços do WebRTC e o resto da impressão digital. Um endereço de um país com o fuso horário de outro é uma contradição. Depois de configurar o proxy, abra [/check/](/check/) e compare os valores. Os passos estão em [Como configurar um proxy em um perfil de navegador](/blog/proxy-in-browser-profile/).

## O Mirage vende proxies?

Não. Você traz um proxy de qualquer provedor e o atribui a um perfil. O Mirage verifica se o proxy funciona, mostra por onde ele sai e preenche o fuso horário e o idioma do perfil a partir desse local.

## De onde vêm esses fatos?

- [RFC 1928: SOCKS Protocol Version 5](https://www.rfc-editor.org/rfc/rfc1928.html)
- [Proxy server, MDN Web Docs glossary](https://developer.mozilla.org/en-US/docs/Glossary/Proxy_server)
- [RFC 8828: WebRTC IP Address Handling Requirements](https://www.rfc-editor.org/rfc/rfc8828.html)
