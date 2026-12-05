---
slug: "connect-playwright-to-browser-profile"
title: "Como conectar o Playwright a um perfil de navegador antidetect?"
description: "Três formas de controlar um perfil de navegador com o Playwright: iniciar seu próprio navegador, conectar por CDP ou conectar a um perfil que o app antidetect iniciou. O que cada uma mantém e perde."
answer: "Deixe o app antidetect iniciar o perfil e conecte o Playwright ao navegador em execução, em vez de abrir um novo. O app mantém a impressão digital, o proxy e os cookies; o Playwright só controla as páginas. Use connect para Firefox e Chromium, ou connectOverCDP só para Chromium. Um navegador iniciado pelo script não tem as configurações do perfil."
updated: "2026-12-05"
published: "2026-12-05"
tags: ["automation", "playwright", "how-to"]
author: "Mirage Browser"
---

## Por que não simplesmente iniciar um navegador pelo Playwright?

`chromium.launch()` inicia um navegador limpo com os padrões do Playwright. Ele não tem cookies salvos, não tem proxy a menos que você passe um, e tem uma impressão digital igual para todos os scripts da máquina. Isso serve para testar o seu próprio site. Não é uma identidade separada: dez scripts num computador parecem um computador só.

Um perfil de navegador guarda a identidade: valores do dispositivo, proxy, fuso horário, cookies e armazenamento. Então a ordem se inverte. O app inicia o perfil com tudo configurado, e o script se conecta a ele.

## O que são connect e connectOverCDP?

O Playwright tem duas formas de se conectar a um navegador em execução:

| Método | Motores | Protocolo |
|---|---|---|
| `browserType.connect(wsEndpoint)` | Chromium, Firefox, WebKit | Protocolo próprio do Playwright |
| `chromium.connectOverCDP(endpoint)` | Só Chromium | Chrome DevTools Protocol |

`connect` oferece todos os recursos do Playwright e funciona com um perfil baseado no Firefox. `connectOverCDP` é menos fiel, mas permite que Puppeteer, Selenium e outras ferramentas CDP compartilhem o mesmo navegador.

## Como fica na prática?

1. O app inicia o perfil e devolve um endereço.
2. O script se conecta e usa o contexto existente do perfil, não um novo.
3. Quando o script termina, ele se desconecta. O perfil continua rodando até você pará-lo.

Com o SDK do Mirage os dois primeiros passos são uma chamada:

```ts
import { Mirage } from "@mirage-browser/sdk";

const mirage = new Mirage();
const profile = await mirage.profiles.find("Client A");
const { browser, context } = await mirage.profiles.connect(profile!.id);
const page = context.pages()[0] ?? (await context.newPage());
await page.goto("https://example.com");
await browser.close(); // disconnects, the profile stays open
```

Use `context`, não `browser.newContext()`. Um contexto novo é uma sessão vazia, sem os cookies do perfil.

## Qual versão do Playwright eu preciso?

Aquela para a qual o navegador foi construído. O protocolo do Playwright muda entre versões menores, então um cliente de outra versão menor pode não conectar ou se comportar de forma estranha. O Mirage mostra a versão que o perfil aceita, e `mirage playwright install` a instala.

## O que um script não deve mudar?

Tudo o que define a identidade: o user agent, a emulação de viewport, a geolocalização, a troca de fuso horário ou um proxy definido pelo protocolo. Mudar isso pelo script cria uma diferença entre o que o navegador informa e o que a rede mostra. O Mirage recusa esses comandos em perfis Chrome e deixa o resto do script continuar.

## Como fazer a entrada parecer menos com um script?

O Playwright clica no centro exato de um elemento na hora e digita numa velocidade fixa. Um auxiliar como o `humanize` do Mirage move o cursor numa curva, clica num ponto aleatório perto do meio e varia as pausas da digitação. Ele muda o ritmo, não as regras: os termos do site continuam valendo para o uso automatizado.

Mais sobre a configuração: [SDK de automação](/features/automation-sdk/) e [núcleos do navegador](/features/browser-cores/).

## De onde vêm esses fatos?

- [BrowserType: connect and connectOverCDP, Playwright docs](https://playwright.dev/docs/api/class-browsertype)
- [Test generator, Playwright docs](https://playwright.dev/docs/codegen)
