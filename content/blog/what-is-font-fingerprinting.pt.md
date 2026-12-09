---
slug: "what-is-font-fingerprinting"
title: "Como os sites detectam seu SO pelas fontes instaladas?"
description: "Sites testam fontes instaladas medindo caixas de texto, revelando seu sistema operacional. Como funciona a impressão digital de fontes e por que importa."
answer: "Sites detectam fontes instaladas pedindo ao navegador que exiba uma string de teste em cada fonte candidata e medindo sua caixa delimitadora. Como Windows, macOS e Linux trazem famílias padrão diferentes, as dimensões exatas do texto revelam o sistema operacional real mesmo quando cabeçalhos declaram outro."
updated: "2026-12-06"
published: "2026-12-06"
tags: ["basics", "fingerprint"]
author: "Mirage Browser"
---

## Como a impressão digital de fontes mede as fontes instaladas?

Navegadores não oferecem uma API simples que devolva a lista completa de todas as fontes do computador. Em vez disso, scripts detectam fontes indiretamente medindo o fallback de texto.

1. Um script escolhe uma família genérica base, como `monospace`, `sans-serif` ou `serif`, e registra a largura e a altura de uma string de teste como `mmmmmmmmmmlli`.
2. Em seguida aplica o nome de uma fonte candidata antes do fallback genérico, por exemplo `'Segoe UI', sans-serif`.
3. Mede a caixa novamente usando propriedades do DOM como `offsetWidth` e `offsetHeight`, ou em memória com `CanvasRenderingContext2D.measureText()`.
4. Se as dimensões diferirem do fallback base, a fonte candidata está instalada no sistema.

Repetindo essa checagem em dezenas ou centenas de nomes, o script monta uma máscara exata das fontes instaladas em poucos milissegundos.

## Quais fontes padrão entregam o seu sistema operacional?

Cada sistema operacional de desktop vem com um conjunto próprio de fontes de sistema e interface. Testar algumas delas separa imediatamente as principais plataformas.

| Sistema operacional | Fontes pré-instaladas características |
|---|---|
| Windows | `Segoe UI`, `Calibri`, `Cambria`, `Consolas`, `Tahoma`, `Microsoft YaHei` |
| macOS | `Helvetica Neue`, `Menlo`, `Lucida Grande`, `Apple Color Emoji`, `San Francisco` (`-apple-system`) |
| Linux | `DejaVu Sans`, `Liberation Sans`, `Ubuntu`, `Noto Sans`, `FreeSans` |

As métricas também dependem do rasterizador de texto da plataforma — DirectWrite no Windows, Core Text no macOS e FreeType no Linux —, então até fontes comuns como Arial ou Times New Roman costumam medir diferente entre sistemas.

## Por que as fontes precisam combinar com o User-Agent?

Sistemas antifraude comparam a lista de fontes detectadas com o sistema operacional informado nos cabeçalhos `User-Agent` e `Sec-CH-UA-Platform`.

Se um navegador afirma rodar em Windows 11 enquanto `Segoe UI` e `Calibri` falham e `Helvetica Neue` ou `DejaVu Sans` resolvem sem erro, o script vê a contradição na hora. Trocar cabeçalhos de texto sem alinhar a lista de fontes é uma das formas mais rápidas de revelar que o SO declarado não é o sistema real.

## Fontes extras instaladas pelo usuário podem tornar o navegador único?

Sim. Além do sistema operacional básico, aplicativos instalados adicionam fontes próprias: Microsoft Office, Adobe Creative Cloud, ferramentas de design, suítes de desenvolvimento ou pacotes regionais de idioma. Uma combinação rara de fontes de terceiros reduz o navegador a um grupo bem menor, especialmente junto com o tamanho da tela e sinais gráficos.

## Como navegadores e perfis lidam com listas de fontes?

Navegadores com proteção contra rastreamento costumam restringir a enumeração às fontes padrão do sistema, ocultando famílias instaladas pelo usuário para os visitantes parecerem mais parecidos. Em perfis separados de navegador, o conjunto de fontes ainda precisa combinar com o sistema operacional atribuído ao perfil: um perfil Windows deve expor fontes do Windows e um perfil macOS deve expor fontes do macOS, sem vazar as fontes da máquina anfitriã nem devolver uma lista vazia.

## Como posso ver quais fontes meu navegador expõe?

Abra nossa verificação gratuita em [/check/](/check/) para inspecionar a lista de fontes que seu navegador revela junto ao user agent, renderizador WebGL e hash de canvas. Tudo roda dentro do navegador e nada é salvo.

## De onde vêm esses fatos?

- [Método CanvasRenderingContext2D: measureText(), MDN Web Docs](https://developer.mozilla.org/en-US/docs/Web/API/CanvasRenderingContext2D/measureText)
- [Propriedade HTMLElement: offsetWidth, MDN Web Docs](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/offsetWidth)
- [Mitigating Browser Fingerprinting in Web Specifications, W3C](https://www.w3.org/TR/fingerprinting-guidance/)
