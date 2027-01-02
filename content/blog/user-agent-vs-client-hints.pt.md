---
slug: "user-agent-vs-client-hints"
title: "O que são User-Agent Client Hints e quais navegadores os enviam?"
seoTitle: "User-Agent Client Hints no Chrome, Firefox e Safari"
description: "Quais navegadores enviam Client Hints, todos os cabeçalhos Sec-CH-UA em uma tabela, a API JavaScript com alternativa e por que divergências chamam atenção."
answer: "User-Agent Client Hints são os cabeçalhos Sec-CH-UA e o objeto navigator.userAgentData, que informam ao site o navegador, a versão e o sistema. Chrome, Edge, Opera e Samsung Internet os enviam; Firefox e Safari, não. Três vão em toda requisição, os outros só quando o site pede. A string User-Agent continua, mas reduzida nos navegadores Chromium."
updated: "2026-12-26"
published: "2026-12-06"
tags: ["basics", "fingerprint"]
author: "Mirage Browser"
---

## Quais navegadores aceitam Client Hints?

Só os baseados em Chromium. Conferido em 26 de dezembro de 2026 nas tabelas de compatibilidade citadas no fim:

| Navegador | Cabeçalhos `Sec-CH-UA` e `navigator.userAgentData` | Desde a versão |
|---|---|---|
| Chrome, computador e Android | Sim | 90 |
| Edge | Sim | 90 |
| Opera | Sim | 76 |
| Samsung Internet | Sim | 15, segundo o Can I use |
| Firefox, computador e Android | Não | |
| Safari, macOS e iOS | Não | |

Por isso um site não pode depender só dos hints. Quem visita com Firefox ou Safari envia o cabeçalho `User-Agent` e nada mais sobre esse assunto.

## Qual é a diferença entre User-Agent e Client Hints?

Os dois dizem ao servidor qual navegador e qual sistema abriram a página. A diferença está em quanto contam sem que ninguém pergunte.

| | `User-Agent` | User-Agent Client Hints |
|---|---|---|
| Em HTTP | Um único texto em cada requisição | Cabeçalhos separados que começam com `Sec-CH-UA` |
| Em JavaScript | `navigator.userAgent`, `navigator.platform` | `navigator.userAgentData` |
| Detalhes como o modelo do celular | Ficavam no texto; os navegadores Chromium os retiraram | Enviados só quando o site pede |
| Como ler | Analisar um texto | Ler um campo pelo nome |
| Onde funciona | Em todos os navegadores | Em navegadores Chromium, por HTTPS |

## Quais hints são enviados por padrão?

Três. A especificação os chama de baixa entropia, porque cada um diz pouco sobre uma pessoa. O resto precisa ser pedido.

| Cabeçalho | O que informa | Envio |
|---|---|---|
| `Sec-CH-UA` | Marcas do navegador e versão principal | Por padrão |
| `Sec-CH-UA-Mobile` | `?1` em aparelho móvel, `?0` nos demais | Por padrão |
| `Sec-CH-UA-Platform` | Sistema operacional, por exemplo `"Windows"` | Por padrão |
| `Sec-CH-UA-Platform-Version` | Versão do sistema | Sob pedido |
| `Sec-CH-UA-Full-Version-List` | Versão completa de cada marca | Sob pedido |
| `Sec-CH-UA-Model` | Modelo do aparelho, sobretudo em celulares | Sob pedido |
| `Sec-CH-UA-Arch`, `Sec-CH-UA-Bitness` | Arquitetura do processador e 32 ou 64 bits | Sob pedido |
| `Sec-CH-UA-WoW64` | Navegador de 32 bits em Windows de 64 bits | Sob pedido |
| `Sec-CH-UA-Form-Factors` | Computador, celular, tablet e outros tipos de aparelho | Sob pedido |

O `Sec-CH-UA-Full-Version` ainda existe, mas a especificação o marca como obsoleto e indica a lista.

A lista de marcas traz também uma entrada estranha, algo como `"Not?A_Brand"`. Ela está ali de propósito: marcas inventadas em ordem variável impedem que os sites comparem um texto fixo. Procure a marca de que precisa em vez de comparar o valor inteiro.

## Como o servidor pede mais hints?

Responda com um cabeçalho `Accept-CH` que liste o que você precisa:

```http
Accept-CH: Sec-CH-UA-Platform-Version, Sec-CH-UA-Full-Version-List
```

O navegador acrescenta esses cabeçalhos às próximas requisições ao seu site, não à que já enviou. Três pontos importantes:

- Se a primeira resposta depende de um hint, repita-o em `Critical-CH`. O navegador refaz a requisição na hora, o que custa mais uma ida e volta.
- Cada `Accept-CH` substitui a lista anterior, então envie o conjunto completo em todas as páginas.
- Outros domínios na sua página recebem só os três hints padrão até você delegar os demais com `Permissions-Policy`.

## Como funciona a API Client Hints em JavaScript?

Os campos básicos estão disponíveis de imediato. Os detalhados chegam por uma promise. Mantenha sempre um caminho para navegadores sem essa API. Rode o exemplo em um módulo ou em uma função assíncrona:

```js
if (navigator.userAgentData) {
  const { brands, mobile, platform } = navigator.userAgentData;
  const details = await navigator.userAgentData.getHighEntropyValues([
    "platformVersion",
    "fullVersionList",
    "model",
  ]);
  console.log(platform, mobile, brands, details.platformVersion);
} else {
  // Firefox, Safari ou uma página sem HTTPS
  console.log(navigator.userAgent);
}
```

Se você só quer saber se um recurso funciona, teste o recurso. Nem os hints nem o texto antigo respondem bem a essa pergunta.

## Por que os navegadores Chromium reduzem a string User-Agent?

Durante anos o texto levou a versão exata do sistema e o modelo do celular em cada requisição, o que facilitava o rastreamento passivo. Agora os navegadores Chromium põem valores fixos nesses lugares:

| Parte | O que a string reduzida mostra |
|---|---|
| Versão do navegador | Só a principal, por exemplo `Chrome/143.0.0.0` |
| Windows | `Windows NT 10.0; Win64; x64`, também no Windows 11 |
| macOS | `Intel Mac OS X 10_15_7`, seja qual for a versão real |
| Android | `Android 10; K` no lugar da versão e do modelo |

Para distinguir o Windows 11 do Windows 10, o site precisa pedir `Sec-CH-UA-Platform-Version`.

## Por que as divergências entre os dois chamam atenção?

Porque o site lê os mesmos dados em vários lugares e compara. A primeira checagem é a do motor:

- Quem se apresenta como Chrome deve ter `navigator.userAgentData` e enviar `Sec-CH-UA` por HTTPS.
- Quem se apresenta como Firefox não deve ter nenhum dos dois. Ali o objeto é `undefined`.

Um texto de Chrome sobre um núcleo Firefox, ou o contrário, falha na hora. A diferença entre os dois está em [Núcleo Firefox ou Chromium](/blog/firefox-vs-chromium-core/).

As outras divergências surgem quando se muda uma camada e se esquecem as demais:

1. Uma extensão ou um proxy reescreve o cabeçalho `User-Agent`, enquanto `navigator.userAgent` ainda informa o navegador real.
2. Um script muda `navigator.userAgent`, mas `Sec-CH-UA-Platform` e `navigator.userAgentData.platform` mantêm o sistema antigo.
3. A versão principal no texto difere da que aparece em `Sec-CH-UA`.
4. `navigator.platform` diz `MacIntel` e os cabeçalhos dizem Windows.

Cabeçalhos, valores em JavaScript e o comportamento do motor precisam contar a mesma história. Por isso [valores coerentes são melhores que aleatórios](/blog/fingerprint-consistency-vs-randomization/). A conexão também faz parte dela: o [handshake TLS](/blog/what-is-tls-and-ja4-fingerprinting/) e as [configurações de HTTP/2](/blog/http2-and-http3-fingerprinting/) diferem entre motores, e nenhum cabeçalho os altera.

## Como vejo quais hints o meu navegador envia?

Abra a nossa [verificação de navegador](/check/) gratuita no navegador ou perfil que quer examinar. Ela mostra o `User-Agent` ao lado dos hints, do sistema, do fuso horário e do WebGL, e não guarda nada. No Chrome também dá para abrir as ferramentas do desenvolvedor e ver os cabeçalhos de qualquer página na aba Network.

## De onde vêm esses fatos?

- [User-Agent Client Hints, especificação do WICG](https://wicg.github.io/ua-client-hints/)
- [User-Agent Client Hints API, MDN Web Docs](https://developer.mozilla.org/en-US/docs/Web/API/User-Agent_Client_Hints_API)
- [Redução do User-Agent, MDN Web Docs](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/User-agent_reduction)
- [Compatibilidade dos Client Hints, Can I use](https://caniuse.com/wf-ua-client-hints)
- [Migração para User-Agent Client Hints, web.dev](https://web.dev/articles/migrate-to-ua-ch)
