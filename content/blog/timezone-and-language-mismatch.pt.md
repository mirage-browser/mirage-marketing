---
slug: "timezone-and-language-mismatch"
title: "Por que fuso horário, idioma do navegador e IP devem bater?"
description: "Sites comparam a localização do IP com Intl.DateTimeFormat, getTimezoneOffset, Accept-Language e navigator.languages. Por que divergências se destacam."
answer: "Sites comparam o país e a região do seu IP com o relógio e os idiomas informados pelo navegador. Se um proxy sai na Alemanha enquanto Intl.DateTimeFormat, getTimezoneOffset ou Accept-Language apontam para outro país ou deslocamento, sistemas antifraude sinalizam a contradição na hora."
updated: "2026-12-06"
published: "2026-12-06"
tags: ["basics", "fingerprint", "proxy"]
author: "Mirage Browser"
---

## Como os sites leem o fuso horário do seu navegador?

Qualquer página pode ler seu fuso horário local com duas chamadas padrão de JavaScript, sem pedir permissão:

- `Intl.DateTimeFormat().resolvedOptions().timeZone` devolve a zona IANA nomeada, como `Europe/Berlin` ou `America/New_York`.
- `Date.prototype.getTimezoneOffset()` devolve a diferença em minutos entre UTC e a hora local — negativa para zonas a leste de UTC (por exemplo, `-120` para UTC+2) e positiva a oeste.

Ambos os valores devem concordar entre si e também com a saída de rede.

## Como os sites leem suas configurações de idioma?

Os idiomas chegam por dois canais separados que os sites comparam entre si:

| Canal | Onde é lido | Como aparece uma divergência |
|---|---|---|
| `Accept-Language` | Cabeçalho HTTP enviado ao servidor | IP do proxy está no Japão, enquanto o HTTP pede apenas `en-US` ou `pt-BR` |
| `navigator.languages` | Array de idiomas preferidos em JavaScript | Cabeçalho HTTP diz `de-DE`, enquanto `navigator.languages` ainda lista `en-GB` |
| Padrões de localidade `Intl` | Formatação de números, datas e moedas | Datas usam `MM/DD/YYYY` em um perfil que declara localidade europeia |

Um perfil coerente mantém o cabeçalho `Accept-Language`, `navigator.languages` e `navigator.language` alinhados à região do proxy.

## Como os sites associam seu endereço IP a um fuso horário?

Quando uma requisição chega ao servidor, o site consulta o IP público em bases de geolocalização como MaxMind GeoIP ou IP2Location. Essas bases mapeiam a faixa de IP para um país, cidade e fuso horário IANA esperado.

Se o seu IP sai em Varsóvia (`Europe/Warsaw`) enquanto o navegador informa `America/Chicago` ou `Asia/Tokyo`, o servidor vê na hora que a localização de rede e o relógio do dispositivo discordam.

## Por que casos de horário de verão causam falhas silenciosas?

Igualar apenas o deslocamento UTC em horas não basta, pois regiões mudam os relógios em datas diferentes — ou não adotam horário de verão (DST).

- Duas zonas podem ter o mesmo fuso no inverno, como `America/New_York` e `America/Bogota` em UTC-5, e divergir em uma hora no verão quando Nova York muda para UTC-4 e Bogotá segue em UTC-5.
- Zonas do Hemisfério Sul como `America/Sao_Paulo` ou `Australia/Sydney` mudam em sentido oposto à Europa e América do Norte, ou deixaram de mudar em certos anos.
- Uma ferramenta que troca `getTimezoneOffset()` por um número fixo sem regras completas de transição IANA costuma deixar `Intl.DateTimeFormat().resolvedOptions().timeZone` na zona errada ou errar nas datas de transição.

Usar a zona IANA real da saída do proxy garante que tanto o nome da zona quanto os ajustes sazonais de DST permaneçam corretos o ano inteiro.

## Como um perfil de navegador deve alinhar IP, fuso horário e idioma?

Defina o fuso horário e a lista de idiomas do perfil a partir do local de saída do proxy, em vez de deixar padrões do computador ou digitar valores aleatórios. No Mirage, atribuir um proxy preenche fuso horário, idiomas e coordenadas automaticamente pela checagem do IP de saída, e avisa se valores manuais contradizem o proxy. Veja [Como configurar um proxy em um perfil de navegador](/blog/proxy-in-browser-profile/) ou confira uma sessão ativa em [/check/](/check/).

## De onde vêm esses fatos?

- [Intl.DateTimeFormat.prototype.resolvedOptions(), MDN Web Docs](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/DateTimeFormat/resolvedOptions)
- [Date.prototype.getTimezoneOffset(), MDN Web Docs](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/getTimezoneOffset)
- [Cabeçalho Accept-Language, MDN Web Docs](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Accept-Language)
- [RFC 9110: HTTP Semantics, IETF](https://www.rfc-editor.org/rfc/rfc9110.html)
