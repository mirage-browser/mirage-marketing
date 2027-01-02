---
slug: "http-https-vs-socks5-proxy"
title: "HTTP, HTTPS ou SOCKS5: qual protocolo de proxy escolher?"
description: "Como proxies HTTP, HTTPS e SOCKS5 diferem em túneis CONNECT, criptografia TLS, autenticação, UDP e DNS, e qual protocolo escolher para um perfil."
answer: "Escolha SOCKS5 quando precisar de resolução DNS remota ou tráfego não HTTP, HTTPS para criptografar com TLS o trecho até o proxy e HTTP puro apenas em redes confiáveis. Todos transportam tráfego web, e no Mirage o perfil usa um relay local para que a senha não chegue ao navegador."
updated: "2026-12-08"
published: "2026-12-08"
tags: ["basics", "proxy"]
author: "Mirage Browser"
---

## Como um proxy HTTP tunela tráfego HTTPS?

Um proxy HTTP foi criado originalmente para encaminhar requisições HTTP simples (`GET`, `POST`) até um servidor de destino e devolver a resposta. Como os sites atuais usam HTTPS, o proxy não consegue ler o tráfego TLS criptografado dentro da conexão. Em vez disso, o navegador envia uma requisição `CONNECT` pedindo ao proxy para abrir um túnel TCP bruto até o host e a porta de destino.

Assim que o proxy responde `200 Connection Established`, ele para de interpretar HTTP e repassa os bytes sem inspecioná-los nos dois sentidos. O navegador então executa o [handshake TLS](/blog/what-is-tls-and-ja4-fingerprinting/) diretamente com o site de destino por dentro desse túnel. Requisições HTTP comuns sem `CONNECT` ainda expõem cabeçalhos e URLs ao proxy, enquanto `CONNECT` revela apenas o domínio e a porta de destino.

## O que muda quando o próprio proxy usa HTTPS?

Com um proxy HTTP simples, o trecho entre o seu dispositivo e o servidor proxy não é criptografado. Qualquer observador no Wi-Fi local ou na rede do provedor consegue ler o domínio do pedido `CONNECT` e, se você usar autenticação Basic, até o usuário e a senha codificados em base64.

Um proxy HTTPS envolve esse primeiro salto em TLS. O navegador abre primeiro uma conexão TLS com o servidor proxy, envia as credenciais e o `CONNECT` dentro desse canal criptografado e depois tunela a sessão TLS do site lá dentro. Isso protege seu login do proxy e os domínios visitados contra observadores na rede local, ao custo de um handshake inicial um pouco mais pesado.

## O que o SOCKS5 faz que proxies HTTP e HTTPS não fazem?

O SOCKS5 opera abaixo do HTTP como um relay geral na camada de sessão, definido na RFC 1928. Como não espera cabeçalhos HTTP, ele lida com qualquer fluxo TCP e suporta encaminhamento UDP por meio de `UDP ASSOCIATE`, o que importa para protocolos como WebRTC ou ferramentas próprias.

O SOCKS5 também separa explicitamente os tipos de endereço no handshake:

- **Endereço IPv4 ou IPv6**: o navegador resolve o domínio localmente primeiro e envia o IP numérico ao proxy.
- **Nome de domínio (`ATYP 0x03`)**: o navegador envia o nome do host ao proxy para que o proxy resolva o DNS na própria rede, evitando que seu provedor local veja quais sites você abre.

## Como os três protocolos se comparam lado a lado?

| Recurso | HTTP | HTTPS | SOCKS5 |
|---|---|---|---|
| Escopo de transporte | HTTP e túneis TCP `CONNECT` | HTTP envolvido em TLS e túneis `CONNECT` | Qualquer fluxo TCP mais UDP opcional |
| Trecho até o proxy criptografado | Não | Sim, via TLS | Sem criptografia nativa na RFC 1928 |
| Resolução DNS remota | Sim, via domínio no `CONNECT` | Sim, via domínio no `CONNECT` | Sim, quando configurado para enviar domínios (`socks5h`) |
| Autenticação típica | Cabeçalho `Proxy-Authorization` ou lista de IP | `Proxy-Authorization` sobre TLS ou lista de IP | Usuário e senha (RFC 1929) ou lista de IP |
| Principal limitação | Trecho em texto claro até o proxy, sem UDP | Sem UDP | Trecho em texto claro até o proxy sem wrapper SSH/TLS |

## Como funciona a autenticação em HTTP e SOCKS5?

Proxies HTTP e HTTPS carregam as credenciais no cabeçalho `Proxy-Authorization`, enquanto o SOCKS5 usa uma subnegociação dedicada de usuário e senha (RFC 1929) durante a saudação inicial. Muitos provedores também aceitam liberação por IP para que nenhuma credencial viaje por conexão.

Em navegadores comuns, guardar credenciais do proxy nas configurações ou em extensões cria o risco de expô-las a scripts ou complementos. No Mirage, cada perfil fala apenas com um relay local dentro do aplicativo, e esse relay se autentica no seu servidor HTTP, HTTPS ou SOCKS5. Páginas e extensões dentro do navegador nunca veem o usuário ou a senha do proxy.

## Qual protocolo atribuir a um perfil de navegador?

Para perfis do dia a dia, tanto HTTPS quanto SOCKS5 funcionam bem: escolha HTTPS quando sua rede local não for confiável e você quiser o enlace até o proxy criptografado, ou escolha SOCKS5 quando seu provedor oferecer UDP ou você depender de resolução DNS remota via SOCKS5. Guarde proxies HTTP simples para redes confiáveis ou provedores que só oferecem endpoints HTTP.

Você pode colar proxies em qualquer formato — com ou sem esquema de protocolo — no [gerenciador de proxies do Mirage](/features/proxy-manager/) e verificar a saída antes de iniciar. A configuração passo a passo está em [Como configurar um proxy em um perfil de navegador](/blog/proxy-in-browser-profile/).

## De onde vêm esses fatos?

- [RFC 9110: HTTP Semantics (método CONNECT)](https://www.rfc-editor.org/rfc/rfc9110.html)
- [RFC 1928: SOCKS Protocol Version 5](https://www.rfc-editor.org/rfc/rfc1928.html)
- [RFC 1929: Username/Password Authentication for SOCKS V5](https://www.rfc-editor.org/rfc/rfc1929.html)
- [Proxy server, glossário do MDN Web Docs](https://developer.mozilla.org/en-US/docs/Glossary/Proxy_server)
