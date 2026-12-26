---
slug: "what-is-a-har-file"
title: "O que é um arquivo HAR, como criar e como abrir?"
description: "Como salvar um arquivo HAR no Chrome, Edge, Firefox e Safari, como abri-lo, o que há dentro dele e o que remover antes de enviá-lo ao suporte."
answer: "Um arquivo HAR, de HTTP Archive, é um registro em JSON de cada requisição de rede que uma página fez: endereço, método, cabeçalhos, status, tempos e muitas vezes o corpo da resposta. Desenvolvedores e equipes de suporte o usam para ver por que uma página está lenta ou quebrada. Ele pode conter cookies e tokens, então limpe-o antes de compartilhar."
updated: "2026-12-26"
published: "2026-12-05"
tags: ["basics", "debugging", "recordings"]
author: "Mirage Browser"
---

## Como é um arquivo HAR?

Um objeto JSON com um `log` que lista as páginas e as requisições, chamadas de entries:

```json
{
  "log": {
    "version": "1.2",
    "entries": [
      {
        "startedDateTime": "2026-12-05T10:15:02.120Z",
        "time": 182,
        "request": { "method": "GET", "url": "https://shop.example/api/orders/10045", "headers": [] },
        "response": { "status": 200, "content": { "mimeType": "application/json" } }
      }
    ]
  }
}
```

A versão 1.2 é a que navegadores e ferramentas trocam hoje. As DevTools do Chrome e do Firefox conseguem salvá-la e abri-la.

## Como crio um arquivo HAR no navegador?

Abra as ferramentas de desenvolvedor antes de repetir o problema: o navegador só registra requisições enquanto elas estão abertas.

### Chrome e Edge

1. Abra a página e pressione `F12`, ou `Option+Command+I` no Mac.
2. Vá à aba **Network** («Rede»). Marque **Preserve log** se o problema passa por várias páginas.
3. Recarregue a página e repita o problema.
4. Clique em **Export HAR (sanitized)** na barra no topo da aba.

Essa exportação deixa de fora os cabeçalhos `Cookie`, `Set-Cookie` e `Authorization`. Se o suporte precisar deles, ative antes **Settings > Preferences > Network > Allow to generate HAR with sensitive data**.

### Firefox

1. Pressione `F12` e vá à aba **Network** («Rede»).
2. No menu de configurações da aba, ative **Persist Logs** para que uma página nova não limpe a lista.
3. Recarregue a página e repita o problema.
4. No mesmo menu, escolha **Save All As HAR**.

### Safari

1. Ative o menu **Develop** nas configurações avançadas do Safari.
2. Escolha **Develop > Show Web Inspector** e vá à aba **Network**.
3. Marque **Preserve Log**, recarregue a página e repita o problema.
4. Clique em **Export**.

## Como abro um arquivo HAR?

- **No navegador.** Abra de novo a aba **Network**. No Chrome e no Edge, clique em **Import HAR** ou arraste o arquivo para a lista de requisições. O Firefox tem **Import HAR** no menu de configurações da aba, e o Safari tem **Import**.
- **Num editor de texto.** O arquivo é JSON, então qualquer editor o mostra. Procure `status`: os códigos de 400 para cima são requisições que falharam.
- **Num visualizador online**, como o HAR Analyzer do Google. Envie só um arquivo que você mostraria a um desconhecido.

## Para que ele serve?

| Pergunta | Onde olhar |
|---|---|
| Por que a página está lenta? | `time` e `timings` de cada entry |
| Qual requisição falhou? | `response.status` 4xx e 5xx |
| O que a API do site devolve? | URL da requisição e conteúdo da resposta |
| A requisição foi para onde devia? | O host de cada URL |

## Por que é arriscado compartilhar um arquivo HAR?

Uma exportação completa registra cabeçalhos, e os cabeçalhos levam `Cookie` e `Authorization`. Quem tiver esses valores pode agir como você no site até a sessão terminar. O Chrome e o Edge deixam esses cabeçalhos de fora por padrão, mas também pode haver tokens nos endereços e nos corpos das requisições, e as respostas podem conter dados pessoais. Antes de enviar um arquivo:

1. Remova os cabeçalhos `Cookie`, `Set-Cookie` e `Authorization`.
2. Remova tokens das URLs e dos corpos das requisições.
3. Deixe só as entries de que a pergunta trata.

## Como obtenho um a partir de um perfil de navegador?

Os passos acima funcionam em qualquer perfil de navegador. No Mirage você não precisa repetir o problema: se o perfil foi gravado, abra a gravação, vá à aba **API** e clique em **Salvar HAR**. Cookies e tokens ficam ocultos, a menos que você os marque, e as credenciais aparecem por nome e tipo, nunca pelo valor.

## O que é um mapa de API?

Um arquivo HAR é uma lista plana. Agrupá-lo por método, host e caminho, trocando ids por marcadores como `{id}`, transforma centenas de entries numa lista curta de endpoints com seus parâmetros e campos. Comparar dois mapas assim mostra o que mudou num site de ontem para hoje. O Mirage monta esse mapa a partir de cada gravação e pode salvá-lo em Markdown para um agente de IA.

Mais: [gravações de sessão](/features/session-recordings/).

## De onde vêm esses fatos?

- [Referência do painel Network, Chrome DevTools](https://developer.chrome.com/docs/devtools/network/reference)
- [Referência da ferramenta Network, Microsoft Edge DevTools](https://learn.microsoft.com/en-us/microsoft-edge/devtools/network/reference)
- [Barra do monitor de rede, documentação do Firefox](https://source.firefox.dev/docs/devtools-user/network_monitor/toolbar/index.html)
- [Aba Network, WebKit Web Inspector](https://webkit.org/web-inspector/network-tab/)
- [HAR Analyzer, Google Admin Toolbox](https://toolbox.googleapps.com/apps/har_analyzer/)
- [HTTP Archive (HAR) format, W3C draft](https://w3c.github.io/web-performance/specs/HAR/Overview.html)
- [HAR (file format), Wikipedia](https://en.wikipedia.org/wiki/HAR_(file_format))
