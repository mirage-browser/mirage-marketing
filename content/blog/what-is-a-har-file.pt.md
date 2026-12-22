---
slug: "what-is-a-har-file"
title: "O que é um arquivo HAR e o que há dentro dele?"
description: "Um arquivo HAR registra cada requisição que uma página fez: endereços, cabeçalhos, tempos e muitas vezes cookies e tokens. Como lê-lo, o que esconder antes de compartilhar e como obtê-lo de um perfil de navegador."
answer: "Um arquivo HAR, de HTTP Archive, é um registro em JSON de cada requisição de rede que uma página fez: endereço, método, cabeçalhos, status, tempos e muitas vezes o corpo da resposta. Desenvolvedores e equipes de suporte o usam para ver por que uma página está lenta ou quebrada. Ele pode conter cookies e tokens, então limpe-o antes de compartilhar."
updated: "2026-12-05"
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

## Para que ele serve?

| Pergunta | Onde olhar |
|---|---|
| Por que a página está lenta? | `time` e `timings` de cada entry |
| Qual requisição falhou? | `response.status` 4xx e 5xx |
| O que a API do site devolve? | URL da requisição e conteúdo da resposta |
| A requisição foi para onde devia? | O host de cada URL |

## Por que é arriscado compartilhar um arquivo HAR?

Ele registra cabeçalhos, e os cabeçalhos levam `Cookie` e `Authorization`. Quem tiver esses valores pode agir como você no site até a sessão terminar. As respostas podem conter dados pessoais. Várias equipes de suporte pedem arquivos HAR e alertam exatamente sobre isso. Antes de enviar um:

1. Remova os cabeçalhos `Cookie`, `Set-Cookie` e `Authorization`.
2. Remova tokens das URLs e dos corpos das requisições.
3. Deixe só as entries de que a pergunta trata.

## Como obtenho um a partir de um perfil de navegador?

Nas DevTools abra o painel Network, reproduza o problema e exporte. No Mirage você não precisa reproduzi-lo: se o perfil foi gravado, abra a gravação, vá à aba **API** e clique em **Salvar HAR**. Cookies e tokens ficam ocultos, a menos que você os marque, e as credenciais aparecem por nome e tipo, nunca pelo valor.

## O que é um mapa de API?

Um arquivo HAR é uma lista plana. Agrupá-lo por método, host e caminho, trocando ids por marcadores como `{id}`, transforma centenas de entries numa lista curta de endpoints com seus parâmetros e campos. Comparar dois mapas assim mostra o que mudou num site de ontem para hoje. O Mirage monta esse mapa a partir de cada gravação e pode salvá-lo em Markdown para um agente de IA.

Mais: [gravações de sessão](/features/session-recordings/).

## De onde vêm esses fatos?

- [HTTP Archive (HAR) format, W3C draft](https://w3c.github.io/web-performance/specs/HAR/Overview.html)
- [HAR (file format), Wikipedia](https://en.wikipedia.org/wiki/HAR_(file_format))
