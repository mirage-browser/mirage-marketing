---
slug: "what-is-a-dns-leak-in-proxy"
title: "O que é vazamento de DNS no proxy e como enviar DNS por ele?"
description: "Por que consultas DNS revelam seu provedor e país mesmo atrás de um proxy, a diferença entre socks5 e socks5h, o papel do DoH e como testar fugas."
answer: "Um vazamento de DNS acontece quando o navegador ou o sistema operacional pede ao seu provedor de internet para resolver os domínios em vez de enviá-los pelo proxy. Mesmo com as páginas carregando pelo IP do proxy, o provedor vê cada domínio e o país do DNS pode divergir."
updated: "2026-12-08"
published: "2026-12-08"
tags: ["basics", "proxy"]
author: "Mirage Browser"
---

## Como acontece um vazamento de DNS quando o tráfego HTTP usa proxy?

Antes de buscar uma página web, o navegador precisa do endereço IP do servidor para um domínio como `example.com`. Se a configuração do proxy encaminhar apenas conexões por endereço IP, o navegador pede primeiro ao resolvedor do sistema operacional para consultar o domínio. Essa consulta DNS sai pela porta UDP 53 diretamente para o seu provedor local ou roteador — totalmente por fora do proxy.

Mesmo que o site receba depois a requisição HTTP vinda do IP de saída do proxy, dois problemas continuam:

- Seu provedor local e o administrador da rede ainda veem todo nome de domínio que o perfil abre.
- Páginas de diagnóstico e scripts antifraude que acionam subdomínios únicos registram o IP e o país do resolvedor DNS que buscou o registro, expondo uma divergência com o local do proxy.

## Qual é a diferença entre socks5 e socks5h?

Em ferramentas de linha de comando, bibliotecas e clientes de proxy, aparecem com frequência dois esquemas parecidos: `socks5://` e `socks5h://`. Ambos falam o protocolo SOCKS5 da RFC 1928, mas diferem em onde a resolução DNS acontece:

| Configuração | Quem resolve o domínio | O que sai do seu computador |
|---|---|---|
| `socks5://` | Resolvedor DNS local do sistema ou navegador | Consulta DNS UDP/TCP para o resolvedor local e depois IPv4/IPv6 numérico (`ATYP 0x01` ou `0x04`) ao proxy |
| `socks5h://` | O servidor proxy SOCKS5 | Nome de domínio (`ATYP 0x03`) enviado dentro da conexão com o proxy; o proxy resolve o DNS remotamente |

Proxies HTTP e HTTPS usando `CONNECT` funcionam como `socks5h` por padrão porque o pedido `CONNECT host:port` passa o nome do host ao proxy em vez de exigir uma consulta local antes. Ainda assim, o navegador precisa ser configurado para não pré-resolver domínios localmente (por exemplo, para pré-carregamento ou WebRTC).

## Por que DNS-over-HTTPS às vezes confunde configurações de proxy?

DNS-over-HTTPS (DoH, RFC 8484) encapsula consultas DNS em chamadas HTTPS para um resolvedor como Cloudflare, Google ou o servidor padrão do navegador. Embora o DoH esconda os domínios do seu provedor local, ele pode criar inconsistências com um proxy:

- Se o navegador envia DoH diretamente fora do proxy, o provedor de DoH vê seu IP real e resolve registros de CDN para a sua localização física em vez da região do proxy.
- Se o DoH passa pelo proxy até um resolvedor global fixo, a latência aumenta e o IP do resolvedor pertence a esse terceiro em vez do provedor local do seu proxy.

Para isolamento de perfis, deixar o proxy resolver nomes remotamente — ou garantir que toda chamada DNS do navegador passe estritamente pelo túnel do proxy — mantém a geografia de rede coerente.

## Como vazamentos de DNS se comparam a vazamentos de WebRTC?

Ambos os vazamentos revelam informações fora do IP do proxy, mas acontecem em camadas diferentes do navegador. Vale testar e fechar os dois juntos; veja [O que é um vazamento de WebRTC?](/blog/what-is-a-webrtc-leak/) para a parte de WebRTC.

| Sinal | O que vaza | Como os sites detectam |
|---|---|---|
| Vazamento de DNS | IP, ASN e país do seu resolvedor DNS local, além dos domínios vistos pelo provedor | Sondas de subdomínios únicos que registram qual resolvedor recursivo consultou o servidor autoritativo |
| Vazamento de WebRTC | Seu IP público e endereços locais de interfaces de rede | Coleta de candidatos ICE em JavaScript via `RTCPeerConnection` com um servidor STUN |

## Como verificar se o DNS passa pelo proxy?

Abrir uma página básica de «qual é o meu IP» não basta, porque isso testa apenas a conexão TCP usada pelo HTTP. Para verificar o roteamento de DNS:

1. Abra um teste de vazamentos que inclua verificação estendida de DNS (ele carrega subdomínios aleatórios e mostra quais IPs de resolvedores responderam).
2. Confirme que todo IP de resolvedor DNS listado pertence ao mesmo país ou provedor do seu proxy — nunca ao seu provedor doméstico ou roteador local.
3. Refaça o teste sempre que trocar o protocolo do proxy ou alterar ajustes de DoH no navegador.

## Como um perfil de navegador mantém o DNS dentro do proxy?

No Mirage, cada perfil de navegador se conecta por um relay local embutido no aplicativo em vez de abrir conexões diretas na rede. O relay envia os nomes de domínio ao proxy para que a resolução DNS ocorra remotamente no lado do proxy, e o WebRTC é enviado pelo proxy ou desligado para o perfil. Você pode gerenciar proxies e conferir a saída no [gerenciador de proxies do Mirage](/features/proxy-manager/).

## De onde vêm esses fatos?

- [RFC 1928: SOCKS Protocol Version 5](https://www.rfc-editor.org/rfc/rfc1928.html)
- [RFC 8484: DNS Queries over HTTPS (DoH)](https://www.rfc-editor.org/rfc/rfc8484.html)
- [RFC 9110: HTTP Semantics (método CONNECT)](https://www.rfc-editor.org/rfc/rfc9110.html)
- [Proxy server, glossário do MDN Web Docs](https://developer.mozilla.org/en-US/docs/Glossary/Proxy_server)
