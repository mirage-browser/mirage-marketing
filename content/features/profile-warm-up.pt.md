---
slug: "profile-warm-up"
title: "Como aquecer um novo perfil de navegador?"
description: "O aquecimento do Mirage abre uma lista de sites num perfil novo e os lê como uma pessoa: rolagem, pausas, links e banners de cookies, em muitos perfis e com agenda."
answer: "Um perfil novo não tem histórico nem cookies, e os sites o tratam com mais desconfiança. O aquecimento do Mirage abre uma lista de sites no perfil e lê cada um como uma pessoa: rola em quantidades variadas, pausa, move o mouse, segue alguns links e aceita banners de cookies. Rode em muitos perfis e repita todos os dias."
updated: "2026-12-05"
order: 7
demo: "scenario"
---

## O que um aquecimento faz num perfil?

Em cada site ele:

- rola em quantidades variadas com pausas, às vezes voltando para cima;
- move o mouse;
- segue alguns links do mesmo site;
- aceita o banner de cookies, se você permitir.

Links que fazem logout, cancelam inscrição, apagam algo, abrem uma nova aba ou baixam um arquivo nunca são seguidos. Um site que não abre é pulado e a execução continua.

## Como configuro um?

1. Abra **Automação › Cenários** e escolha **Aquecer**.
2. Escolha um **Conjunto de sites** por nicho, como notícias, compras, tecnologia, Europa ou Ucrânia, ou digite **Minha lista**, um site por linha.
3. Defina quanto tempo ficar em cada site (um tempo aleatório entre dois números), **Links por site** e **Aceitar banners de cookies**. O diálogo mostra quanto dura uma execução.
4. Pressione **Criar e escolher perfis**, marque os perfis e quantos rodam ao mesmo tempo.
5. Adicione uma agenda se o aquecimento deve se repetir, por exemplo todos os dias.

## O que há dentro do cenário de aquecimento?

Um [cenário](/features/no-code-scenarios/) comum, construído sobre o passo `browse`. Você pode abri-lo e alterá-lo como qualquer outro:

```json
{
  "format": "mirage.scenario",
  "version": 1,
  "name": "Warm up: news",
  "steps": [
    { "type": "open", "url": "https://news.example" },
    { "type": "browse", "seconds": 40, "maxSeconds": 90, "links": 2, "acceptCookies": true },
    { "type": "open", "url": "https://weather.example" },
    { "type": "browse", "seconds": 30, "maxSeconds": 60, "links": 1, "acceptCookies": true }
  ]
}
```

O `browse` funciona em qualquer cenário, então uma tarefa sua também pode incluir alguns minutos de leitura comum.

## Um aquecimento torna o perfil confiável?

Não, e ninguém pode prometer isso. Ele dá a um perfil novo histórico e cookies comuns, para que pareça menos um navegador que surgiu há um minuto. Os sites também pesam o dispositivo, o endereço, o comportamento e a própria conta. Uma [impressão digital](/features/browser-fingerprints/) coerente e um [proxy](/features/proxy-manager/) adequado importam no mínimo tanto quanto. Tratamos disso em detalhe em [o que o aquecimento de perfil faz de verdade](/blog/what-does-profile-warm-up-do/).

## Posso aquecer perfis a partir de um script?

Sim. Inicie o cenário de aquecimento pelo app com agenda, ou escreva o mesmo padrão de leitura com o [SDK](/features/automation-sdk/) e sua entrada parecida com a humana:

```ts
const human = humanize(page);
await page.goto("https://news.example");
await human.scroll(900);
await human.scroll(-300);
```

## Como sei que uma execução de aquecimento falhou?

Cada execução tem um log em **Execuções recentes**. Um evento `scenario.failed` pode ir para o seu [webhook](/features/webhooks/) ou para o [Telegram](/features/telegram-bot/).
