---
slug: "browser-cores"
title: "Perfis Firefox ou Chrome no Mirage: qual núcleo escolher?"
description: "Os perfis do Mirage rodam num núcleo baseado no Firefox, construído sobre o Camoufox, e um núcleo baseado no Chrome está sendo liberado. O que cada núcleo suporta e como escolher."
answer: "Os perfis do Mirage rodam num núcleo baseado no Firefox, construído sobre o projeto aberto Camoufox. Um núcleo baseado no Chrome está sendo liberado computador a computador: quando aparece, o campo Browser permite escolhê-lo para novos perfis. Escolha Chrome para extensões do Chrome, Puppeteer ou Selenium; escolha Firefox para um motor diferente do que a maioria do seu nicho usa."
updated: "2026-12-05"
order: 4
demo: "none"
---

## Quais núcleos o Mirage tem?

| | Núcleo baseado no Firefox | Núcleo baseado no Chrome |
|---|---|---|
| Status | Padrão para todo perfil | Liberado aos poucos, aparece no campo Browser quando oferecido |
| Base | Camoufox, um projeto de código aberto | Chromium |
| Extensões | Complementos do Firefox | Extensões do Chrome |
| Playwright | Sim | Sim |
| Puppeteer, Selenium, CDP direto | Não | Sim |
| Agentes de IA, sincronizador, cenários | Sim | Sim |

## Como escolho o núcleo de um perfil?

1. Abra **New profile**, um modelo ou **Create several…**.
2. Escolha Firefox ou Chrome no campo **Browser**. Sem escolha, o perfil é Firefox ou segue o modelo.
3. O primeiro perfil Chrome baixa o núcleo Chrome em segundo plano. O rodapé e **Settings › Updates and core** mostram o progresso.

O núcleo não pode ser trocado depois que o perfil é criado. Uma impressão digital pertence a um motor: um perfil que diz ser Chrome rodando sobre Firefox se contradiz.

## Quando o Firefox é a melhor escolha?

- Seus scripts usam só Playwright.
- Você quer um motor diferente do que a maioria das pessoas do seu nicho usa.
- Você precisa de mudanças profundas no navegador publicadas abertamente: o Camoufox publica seus patches.

## Quando o Chrome é a melhor escolha?

- Seu trabalho depende de extensões do Chrome.
- Você tem scripts Puppeteer ou Selenium e não quer reescrevê-los.
- Um site com que você trabalha é testado principalmente no Chrome.

## Como os scripts se conectam a cada núcleo?

O [SDK](/features/automation-sdk/) escolhe sozinho o cliente Playwright certo:

```ts
const { browser, context } = await mirage.profiles.connect(profile.id); // Firefox or Chromium
```

Um perfil Chrome também devolve um endereço CDP para o Puppeteer e um endereço de depuração para o Selenium:

```ts
const { automation } = await mirage.profiles.start(profile.id, { automation: true });
const browser = await puppeteer.connect({ browserWSEndpoint: automation.cdpEndpoint, defaultViewport: null });
```

Comandos que mudariam a impressão digital ou o proxy do perfil, como trocar o user agent ou definir um proxy via CDP, são recusados com uma mensagem. O resto do script continua.

## Como os núcleos são atualizados?

O núcleo é atualizado separadamente do app, em segundo plano. Um perfil aberto pela última vez com um núcleo mais novo pede que você atualize antes de abrir, para que seus dados nunca sejam lidos por um navegador mais antigo.

Mais contexto: [Núcleo Firefox ou Chromium num navegador antidetect](/blog/firefox-vs-chromium-core/).
