---
slug: "what-is-a-har-file"
title: "O que é um arquivo HAR, como criar e como abrir?"
description: "Como salvar um arquivo HAR no Chrome, Edge, Firefox e Safari, como abri-lo, o que há dentro dele e o que remover antes de enviá-lo ao suporte."
answer: "Um arquivo HAR (HTTP Archive, extensão .har) é um registro em JSON das requisições de rede de uma página: endereço, método, cabeçalhos, status, tempos e muitas vezes a resposta. Para obtê-lo, abra a aba Network das ferramentas de desenvolvedor, repita o problema e exporte. Ele pode conter cookies e tokens que dão acesso a contas: limpe-o antes de compartilhar."
updated: "2026-12-26"
published: "2026-12-05"
tags: ["basics", "debugging", "recordings"]
author: "Mirage Browser"
---

## Como crio um arquivo HAR no navegador?

Abra as ferramentas de desenvolvedor antes de repetir o problema: o navegador só registra requisições enquanto elas estão abertas. Os nomes dos botões estão em inglês; no seu navegador eles podem estar traduzidos.

### Chrome e Edge

1. Abra a página e pressione `F12`, ou `Option+Command+I` no Mac.
2. Vá à aba **Rede** (Network). Marque **Preserve log** se o problema passa por várias páginas.
3. Recarregue a página e repita o problema.
4. Clique em **Export HAR (sanitized)** na barra no topo da aba.

Essa exportação deixa de fora os cabeçalhos `Cookie`, `Set-Cookie` e `Authorization`. Se o suporte precisar deles, ative antes **Settings > Preferences > Network > Allow to generate HAR with sensitive data**. Depois clique de novo no botão de exportar e escolha **Export HAR (with sensitive data)**.

### Firefox

1. Pressione `F12` e vá à aba **Rede** (Network).
2. No menu de configurações da aba, ative **Persistir logs** (Persist Logs) para que uma página nova não limpe a lista.
3. Recarregue a página e repita o problema.
4. No mesmo menu, escolha **Salvar tudo como HAR** (Save All as HAR).

### Safari

1. Abra **Safari > Settings > Advanced** e marque **Show features for web developers**: o menu **Develop** aparecerá.
2. Escolha **Develop > Show Web Inspector** e vá à aba **Rede** (Network).
3. Marque **Preserve Log**, recarregue a página e repita o problema.
4. Clique em **Export**.

## Como abro um arquivo HAR?

- **No navegador.** Abra de novo a aba **Rede** (Network). No Chrome e no Edge, clique em **Import HAR** ou arraste o arquivo para a lista de requisições. O Firefox tem **Import HAR** no menu de configurações da aba, e o Safari tem **Import**.
- **Num editor de texto.** O arquivo é JSON, então qualquer editor o mostra. Procure `status`: os códigos de 400 para cima são requisições que falharam.
- **Num visualizador online**, como o HAR Analyzer do Google. Envie só um arquivo que você mostraria a um desconhecido.

## Como é o formato HAR?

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

A versão 1.2 é a que navegadores e ferramentas trocam hoje: Chrome, Edge, Firefox e Safari conseguem salvá-la e abri-la.

## Para que serve um arquivo HAR?

| Pergunta | Onde olhar |
|---|---|
| Por que a página está lenta? | `time` e `timings` de cada entry |
| Qual requisição falhou? | `response.status` 4xx e 5xx |
| O que a API do site devolve? | URL da requisição e conteúdo da resposta |
| A requisição foi para onde devia? | O host de cada URL |

## Por que é arriscado compartilhar um arquivo HAR?

Uma exportação completa registra cabeçalhos, e os cabeçalhos levam `Cookie` e `Authorization`. Quem tiver esses valores pode agir como você no site até a sessão terminar. O Chrome e o Edge deixam esses cabeçalhos de fora por padrão. A documentação do Firefox e do Safari não promete nada parecido, então trate os arquivos deles como completos. Também pode haver tokens nos endereços e nos corpos das requisições, e as respostas podem conter dados pessoais. Antes de enviar um arquivo:

1. Remova os cabeçalhos `Cookie`, `Set-Cookie`, `Authorization` e `Proxy-Authorization`, chaves como `X-Api-Key` e as listas `cookies`, que repetem os mesmos valores.
2. Remova tokens e senhas das URLs, de `queryString` e dos corpos de requisições e respostas.
3. Deixe só as entries de que a pergunta trata.

Como ler o registro quando um script falha: [depurar automação com HAR](/blog/debug-browser-automation-with-har-and-recordings/).

## Como obter um arquivo HAR de um perfil de navegador?

Os passos acima funcionam em qualquer perfil de navegador. No Mirage você não precisa repetir o problema: se o perfil foi gravado, abra a gravação, vá à aba **API** e clique em **Salvar HAR**. Cookies e tokens ficam ocultos, a menos que você os marque, e as credenciais aparecem por nome e tipo, nunca pelo valor.

## O que é um mapa de API?

Um arquivo HAR é uma lista plana. Agrupá-lo por método, host e caminho, trocando ids por marcadores como `{id}`, transforma centenas de entries numa lista curta de endpoints com seus parâmetros e campos. Comparar dois mapas assim mostra o que mudou num site de ontem para hoje. O Mirage monta esse mapa a partir de cada gravação e pode salvá-lo em Markdown para um agente de IA.

Mais: [gravações de sessão](/features/session-recordings/).

## De onde vêm esses fatos?

- [Referência do painel Network, Chrome DevTools](https://developer.chrome.com/docs/devtools/network/reference)
- [Referência da ferramenta Network, Microsoft Edge DevTools](https://learn.microsoft.com/en-us/microsoft-edge/devtools/network/reference)
- [Barra do monitor de rede, documentação do Firefox](https://source.firefox.dev/docs/devtools-user/network_monitor/toolbar/index.html)
- [Aba Network, WebKit Web Inspector](https://webkit.org/web-inspector/network-tab/)
- [Como ativar o Web Inspector, WebKit](https://webkit.org/web-inspector/enabling-web-inspector/)
- [HAR Analyzer, Google Admin Toolbox](https://toolbox.googleapps.com/apps/har_analyzer/)
- [HTTP Archive (HAR) format, W3C draft](https://w3c.github.io/web-performance/specs/HAR/Overview.html)
- [HAR (file format), Wikipedia](https://en.wikipedia.org/wiki/HAR_(file_format))
