---
slug: "user-agent-vs-client-hints"
title: "User-Agent vs Client Hints: por que discrepâncias aparecem?"
description: "Como a string User-Agent se compara aos Client Hints e navigator.userAgentData, por que o Firefox os omite e por que a troca parcial falha em verificações."
answer: "User-Agent é a string de texto legada enviada em cabeçalhos HTTP e JavaScript, hoje congelada e reduzida nos navegadores modernos. Client Hints dividem esses detalhes em cabeçalhos Sec-CH-UA e navigator.userAgentData no Chromium. Alterar apenas uma camada deixa uma contradição que os sites notam na hora."
updated: "2026-12-06"
published: "2026-12-06"
tags: ["basics", "fingerprint"]
author: "Mirage Browser"
---

## Qual é a diferença entre User-Agent e Client Hints?

Os dois mecanismos informam ao servidor ou script qual navegador e plataforma estão visitando, mas expõem esses fatos de maneiras diferentes.

| Aspecto | `User-Agent` legado | User-Agent Client Hints |
|---|---|---|
| Entrega em HTTP | Um único cabeçalho `User-Agent` em cada requisição | Cabeçalhos estruturados como `Sec-CH-UA`, `Sec-CH-UA-Mobile` e `Sec-CH-UA-Platform` |
| Entrega em JavaScript | `navigator.userAgent` e `navigator.platform` | Objeto `navigator.userAgentData` |
| Campos detalhados | Embutidos passivamente em uma única string | Enviados só quando solicitados via `Accept-CH` ou `getHighEntropyValues()` |
| Exemplos de campos extras | Compilação do SO e modelo em strings antigas | `Sec-CH-UA-Model`, `Sec-CH-UA-Platform-Version`, `Sec-CH-UA-Arch` |

Como os Client Hints separam informações básicas de marca dos valores de alta entropia, como versão exata do SO ou arquitetura, os sites podem inspecionar requisições HTTP e objetos JavaScript ao mesmo tempo.

## Por que os navegadores estão reduzindo a string User-Agent?

Por décadas, o cabeçalho `User-Agent` carregou a versão exata do sistema operacional, arquitetura de CPU e modelo do aparelho em toda requisição. Isso facilitava o rastreamento passivo sem executar uma linha sequer de JavaScript.

Navegadores modernos baseados em Chromium congelam partes do `User-Agent` em formato reduzido — por exemplo, mantendo o Windows em `Windows NT 10.0` ou fixando números menores de versão — e movem detalhes opcionais para solicitações explícitas de Client Hints.

## Como Chromium e Firefox diferem nos Client Hints?

Navegadores baseados em Chromium enviam cabeçalhos `Sec-CH-UA` por padrão e expõem `navigator.userAgentData`. O Firefox intencionalmente não implementa nem `navigator.userAgentData` nem os cabeçalhos `Sec-CH-UA`, pois a Mozilla os considera uma superfície extra de impressão digital.

Isso cria uma checagem direta de motor:

- Se um perfil informa Chrome no `User-Agent`, o site espera que `navigator.userAgentData` e cabeçalhos `Sec-CH-UA` existam.
- Se um perfil informa Firefox, `navigator.userAgentData` precisa ser `undefined` e cabeçalhos `Sec-CH-UA` devem estar ausentes.

Colocar um user agent de Chrome sobre um núcleo Firefox — ou o inverso — quebra essa verificação imediatamente. Veja [Núcleo Firefox ou Chromium em um navegador antidetect: qual escolher?](/blog/firefox-vs-chromium-core/) para saber como os dois núcleos diferem.

## Quais erros acontecem quando apenas uma camada é alterada?

A alteração parcial é um dos sinais mais fáceis para um site detectar:

1. Mudar o cabeçalho HTTP `User-Agent` via proxy ou extensão enquanto `navigator.userAgent` no JavaScript ainda informa o navegador real.
2. Modificar `navigator.userAgent` no JavaScript sem atualizar `Sec-CH-UA-Platform`, `Sec-CH-UA-Model` ou `navigator.userAgentData.platform`.
3. Declarar no `User-Agent` uma versão principal do navegador diferente daquela em `Sec-CH-UA` e `Sec-CH-UA-Full-Version-List`.
4. Deixar `navigator.platform` como `MacIntel` ou `Linux x86_64` enquanto os cabeçalhos declaram Windows.

Cada camada — cabeçalhos HTTP, propriedades JavaScript e comportamento do motor — precisa contar a mesma história.

## Como verificar quais cabeçalhos e hints um site recebe?

Abra nossa verificação gratuita em [/check/](/check/) no navegador ou perfil que deseja conferir. Ela compara os valores de `User-Agent` e `Sec-CH-UA` junto da sua plataforma, fuso horário e dados de WebGL sem salvar nenhuma informação.

## De onde vêm esses fatos?

- [User-Agent Client Hints API, MDN Web Docs](https://developer.mozilla.org/en-US/docs/Web/API/User-Agent_Client_Hints_API)
- [Cabeçalho Sec-CH-UA-Platform, MDN Web Docs](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Sec-CH-UA-Platform)
- [User-Agent Client Hints, WICG Draft Community Group Report](https://wicg.github.io/ua-client-hints/)
