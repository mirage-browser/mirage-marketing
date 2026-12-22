---
slug: "how-to-test-proxy-quality"
title: "Como testar um proxy antes de iniciar um perfil de navegador?"
description: "Como testar um proxy antes do uso: meça latência, estabilidade do IP de saída, tipo de ASN, local GeoIP, vazamentos de DNS e WebRTC e trocas de IP."
answer: "Antes de abrir um perfil de navegador, teste cinco pontos pelo próprio proxy: latência de resposta, estabilidade do IP de saída em requisições seguidas, tipo de rede ASN, país e cidade GeoIP diante do fuso horário e vazamentos de DNS ou WebRTC. O Mirage verifica isso na importação."
updated: "2026-12-08"
published: "2026-12-08"
tags: ["proxy", "how-to"]
author: "Mirage Browser"
---

## Quais cinco testes separam um proxy saudável de um arriscado?

Um proxy que apenas responde a um handshake TCP ainda pode quebrar uma sessão com latência alta, rotação inesperada de IP ou geolocalização divergente. Rodar cinco checagens antes de abrir os sites de trabalho pega quase todos os problemas antes da hora:

| Teste | O que você mede | Sinal de alerta |
|---|---|---|
| Latência | Tempo de resposta de ida e volta pelo proxy | Atrasos de vários segundos ou timeouts |
| Estabilidade do IP de saída | Se requisições repetidas devolvem o mesmo IP | O endereço muda no meio do teste em um endpoint supostamente estático |
| ASN e tipo de IP | Quem detém o bloco de IP nos registros | ASN de hospedagem vendido como residencial ou móvel |
| GeoIP e fuso horário | País e cidade contra o fuso e idioma do perfil | Saída em outro país ou fuso da cidade errado |
| Vazamentos de DNS e WebRTC | Quais resolvedores DNS e candidatos ICE aparecem | IP residencial real, DNS do provedor ou IPv6 direto visíveis |

## Como verificar a titularidade do ASN e a classificação do endereço?

Todo endereço IP público pertence a um Sistema Autônomo (AS) registrado nos registros regionais de internet (ARIN, RIPE, APNIC, LACNIC, AFRINIC). Os sites consultam bases comerciais de inteligência IP para classificar cada ASN como hospedagem/data center, provedor residencial ou operadora móvel.

Ao testar um proxy recém-comprado, confira a organização do ASN e o tipo de uso do IP de saída em vez de confiar apenas no rótulo do vendedor. Um proxy vendido como «residencial» que sai de um ASN de nuvem se comporta como proxy de data center em lojas e plataformas de anúncios mais rígidas.

## Por que testar a estabilidade do IP de saída em várias requisições?

Uma única chamada `curl` mostra apenas um retrato instantâneo. Execute de três a cinco requisições seguidas com alguns segundos de intervalo pelo endpoint do proxy:

- Se o IP de saída mudar a cada requisição, você tem um pool rotativo por pedido — inadequado para sessões autenticadas.
- Se algumas requisições passarem e outras derem timeout ou retornarem `502`/`407`, o gateway está sobrecarregado ou suas credenciais/lista de IP estão mal configuradas.

## Como conferir a precisão do GeoIP e o alinhamento de sinais?

Diferentes provedores de GeoIP às vezes discordam sobre a cidade ou região de uma sub-rede recém-reatribuída. Antes de começar em um perfil regional, confirme o país e a cidade de saída apontados pelo verificador e confira se o fuso horário IANA e o `Accept-Language` do perfil combinam com essa região.

Quando o perfil abrir, acesse [/check/](/check/) dentro dele. Confirme que o IP HTTP visível, os candidatos WebRTC, o fuso horário e a lista de idiomas apontam para o país do proxy sem expor seu provedor local.

## Como o Mirage testa proxies e alerta sobre mudanças no IP de saída?

No [gerenciador de proxies do Mirage](/features/proxy-manager/), colar uma lista e clicar em **Verificar** consulta serviços públicos de IP estritamente através de cada proxy e resolve país, cidade e tipo de rede (residencial, móvel ou data center) contra uma base GeoIP local. Cada proxy recebe um estado claro — **Funcionando**, **Lento**, **Não funciona** ou **IP alterado** — junto com a latência medida.

Na abertura do perfil, o Mirage testa o proxy atribuído automaticamente, tenta mais uma vez se não houver resposta e aciona o link de troca de IP em proxies móveis se configurado — interrompendo o início em vez de usar sua conexão real se o proxy seguir morto. Ativar a coluna **Último IP de saída** na tabela de perfis também exibe um ícone de aviso sempre que um proxy passar a sair de um IP diferente da execução anterior.

## De onde vêm esses fatos?

- [RFC 9110: HTTP Semantics](https://www.rfc-editor.org/rfc/rfc9110.html)
- [RFC 1928: SOCKS Protocol Version 5](https://www.rfc-editor.org/rfc/rfc1928.html)
- [Proxy server, glossário do MDN Web Docs](https://developer.mozilla.org/en-US/docs/Glossary/Proxy_server)
