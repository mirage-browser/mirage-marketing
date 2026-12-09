---
slug: "ipv4-vs-ipv6-proxy-leaks"
title: "Como um vazamento IPv6 expõe seu IP real em proxy IPv4?"
description: "Como redes dual-stack e o Happy Eyeballs enviam tráfego IPv6 fora de um proxy só IPv4, como testar vazamentos IPv6 e como um relay local os fecha."
answer: "Um vazamento IPv6 acontece quando sua rede tem IPv4 e IPv6, seu proxy trata apenas IPv4 e o navegador abre conexões IPv6 diretas fora do proxy. Como pilhas modernas priorizam o IPv6 via Happy Eyeballs, um site dual-stack vê seu prefixo IPv6 residencial real."
updated: "2026-12-08"
published: "2026-12-08"
tags: ["proxy", "debugging"]
author: "Mirage Browser"
---

## Como funciona uma conexão dual-stack?

Muitos provedores residenciais e operadoras móveis agora entregam ao roteador tanto um endereço IPv4 quanto um prefixo global IPv6 `/64` — configuração conhecida como dual-stack. Grandes sites, CDNs e APIs também publicam registros IPv4 (`A`) e IPv6 (`AAAA`) no DNS.

Enquanto isso, grande parte dos proxies comerciais — especialmente residenciais e móveis — escuta apenas em IPv4 ou roteia apenas saída IPv4. Quando seu computador possui uma rota IPv6 ativa que a configuração do proxy não intercepta, o navegador pode alcançar um site dual-stack por IPv6 enquanto envia requisições IPv4 pelo proxy.

## Por que o Happy Eyeballs prefere IPv6 em vez de um proxy IPv4?

Navegadores e sistemas operacionais modernos seguem o Happy Eyeballs (RFC 8305) e regras padrão de seleção de endereço (RFC 6724), dando preferência ao IPv6 sempre que o servidor publica um registro `AAAA`. O cliente inicia uma tentativa IPv6 primeiro e só recorre ao IPv4 se o IPv6 falhar ou atrasar além de um curto temporizador.

Um vazamento IPv6 ocorre sempre que alguma camada permite que essa tentativa IPv6 passe por fora do proxy IPv4:

- **Fallback direto para IPv6**: uma ferramenta de proxy ou regra do sistema intercepta apenas sockets IPv4 ou regras de `127.0.0.1`, deixando rotas IPv6 nativas intactas.
- **Consulta DNS local**: se o navegador resolve registros `AAAA` localmente e vê um destino IPv6 que o proxy não consegue discar, clientes mal configurados abrem um socket IPv6 direto.
- **Candidatos ICE de WebRTC**: mesmo quando o HTTP fica dentro de um proxy IPv4, o WebRTC pode coletar seu endereço IPv6 local ou público da interface e enviá-lo via STUN se não for restringido.

## Como configurações IPv4 e IPv6 do proxy interagem?

| Rede do cliente | Configuração do proxy | O que um site dual-stack vê |
|---|---|---|
| Apenas IPv4 | Proxy IPv4 | Apenas o endereço IPv4 do proxy |
| Dual-stack (IPv4 + IPv6) | Navegador disca IPv6 direto fora de uma regra só IPv4 | Seu endereço IPv6 residencial real (vazamento) |
| Dual-stack (IPv4 + IPv6) | Todo tráfego e DNS do perfil forçados via relay local para proxy IPv4 | Apenas o IPv4 do proxy; IPv6 nunca disca direto |
| Dual-stack (IPv4 + IPv6) | Proxy suporta saída IPv6 nativamente | Endereço de saída IPv6 ou IPv4 do proxy |

## Como testar se sua configuração vaza IPv6?

Uma página simples apenas IPv4 não detecta vazamento IPv6 porque seu domínio publica apenas registro `A`. Para testar corretamente:

1. Inicie seu perfil de navegador com o proxy ativado e abra uma página de teste dual-stack que consulte separadamente domínios só IPv4, só IPv6 e dual-stack.
2. Abra também [/check/](/check/) para conferir lado a lado seu IP visível e candidatos WebRTC — sobre comportamento de vazamento WebRTC, veja [O que é um vazamento de WebRTC?](/blog/what-is-a-webrtc-leak/).
3. Confirme que a sonda IPv6 falha ao tentar sair sem proxy ou resolve estritamente pela saída do próprio proxy, nunca mostrando o prefixo IPv6 do seu provedor.

## Como impedir um vazamento IPv6 em um perfil de navegador?

Não confie em regras parciais de proxy do sistema que interceptam apenas tráfego IPv4. Todo socket — incluindo resolução de nomes e WebRTC — precisa passar estritamente pelo túnel do proxy, com conexões diretas desativadas para o perfil.

No Mirage, cada perfil de navegador conecta-se exclusivamente a um relay local interno dentro do aplicativo em vez de abrir sockets diretos do sistema. Como o navegador nunca fala diretamente com as interfaces de rede do seu provedor, a conexão IPv6 da máquina não consegue vencer a corrida contra um proxy IPv4, e o WebRTC é roteado pelo proxy ou desativado para aquele perfil. Se o sistema operacional ainda vazar IPv6 fora de um cliente externo, desative o IPv6 sem proxy nesse adaptador de rede ou mude para um navegador isolado por relay.

## De onde vêm esses fatos?

- [RFC 8305: Happy Eyeballs Version 2](https://www.rfc-editor.org/rfc/rfc8305.html)
- [RFC 6724: Default Address Selection for Internet Protocol Version 6 (IPv6)](https://www.rfc-editor.org/rfc/rfc6724.html)
- [RFC 8828: WebRTC IP Address Handling Requirements](https://www.rfc-editor.org/rfc/rfc8828.html)
