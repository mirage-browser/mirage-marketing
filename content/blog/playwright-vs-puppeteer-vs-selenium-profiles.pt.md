---
slug: "playwright-vs-puppeteer-vs-selenium-profiles"
title: "Playwright, Puppeteer ou Selenium para perfis persistentes?"
description: "Compare Playwright, Puppeteer e Selenium ao conectar a perfis persistentes via Local API em vez de iniciar diretórios temporários vazios."
answer: "Escolha o Playwright para TypeScript ou Python, esperas automáticas e perfis Firefox e Chromium. Use o Puppeteer em fluxos CDP já prontos no Chromium, ou o Selenium se sua equipe mantém suítes WebDriver com debuggerAddress. Sempre inicie o perfil via Local API primeiro e conecte ao contexto existente."
updated: "2026-12-08"
published: "2026-12-08"
tags: ["automation", "playwright"]
author: "Mirage Browser"
---

## Por que conectar a um perfil aberto em vez de iniciar um navegador limpo?

Chamar `launch()` no Playwright, Puppeteer ou Selenium inicia um navegador limpo a partir de um diretório temporário. Toda execução começa sem cookies, `localStorage`, extensões ou proxy salvo, a menos que o script reconstrua esse estado do zero.

Para testes unitários isolados em ambiente de staging, um navegador em branco é ideal. Para sessões duradouras — como validar fluxos de usuário recorrente, lojas localizadas ou painéis autenticados — recriar o estado a cada execução é lento e frágil. Inverter a ordem resolve o problema: o gerenciador de perfis inicia o navegador com proxy, fuso horário e armazenamento já carregados, e o cliente de automação se conecta pelo endereço devolvido pela Local API.

## Como Playwright, Puppeteer e Selenium se comparam com perfis?

| | Playwright | Puppeteer | Selenium |
|---|---|---|---|
| Linguagens | TypeScript, JavaScript, Python, Java, .NET | TypeScript, JavaScript | Python, Java, JS, C#, Ruby |
| Núcleo Mirage Firefox | Sim (`connect`) | Não | Não |
| Núcleo Mirage Chrome (em desenvolvimento) | Sim (`connect` ou `connectOverCDP`) | Sim (`connect` via CDP) | Sim (`debuggerAddress`) |
| Seletores com espera automática | Integrados (`getByRole`, `locator`) | Esperas manuais ou locator API | `WebDriverWait` explícito |
| Conectar preserva cookies | Sim, via `browser.contexts()[0]` | Sim, no contexto existente | Sim, conecta à sessão ativa |

O Playwright é a escolha principal quando você quer uma única API para perfis Firefox e Chromium. O Puppeteer atende equipes de JavaScript com scripts CDP antigos no Chromium, enquanto o Selenium faz sentido para organizações com grandes suítes WebDriver em Java, Python ou C#.

## Como fica a conexão em cada ferramenta?

Com o [SDK de automação do Mirage](/features/automation-sdk/), o Playwright se conecta em uma chamada porque o SDK inicia o perfil, verifica a versão menor compatível e vincula ao contexto existente do perfil:

```ts
import { Mirage } from "@mirage-browser/sdk";

const mirage = new Mirage();
const profile = await mirage.profiles.find("Staging EU");
const { browser, context } = await mirage.profiles.connect(profile!.id);
const page = context.pages()[0] ?? (await context.newPage());
await page.goto("https://example.com");
await browser.close(); // desconecta o cliente, deixa o perfil aberto
```

Para perfis baseados no Chrome, `mirage.profiles.start(id, { automation: true, debugger: true })` devolve endpoints que funcionam direto com Puppeteer e Selenium:

```ts
import puppeteer from "puppeteer-core";

const { automation } = await mirage.profiles.start(profile!.id, { automation: true });
const browser = await puppeteer.connect({
  browserWSEndpoint: automation.cdpEndpoint,
  defaultViewport: null,
});
```

Com Selenium em Python:

```python
from selenium import webdriver

endpoint = mirage.profiles.start(profile["id"], automation=True, debugger=True)["automation"]
options = webdriver.ChromeOptions()
options.debugger_address = endpoint["debuggerAddress"]
driver = webdriver.Chrome(options=options)
driver.get("https://example.com")
```

Repare em `defaultViewport: null` no Puppeteer. Sem essa opção, o Puppeteer força via CDP um viewport de 800×600 que entra em conflito com as dimensões de janela do próprio perfil.

## Quais erros quebram um perfil persistente ao conectar?

- **Chamar `browser.newContext()` no Playwright**: cria um contexto novo e vazio, estilo anônimo, sem os cookies ou IndexedDB salvos no perfil. Reutilize sempre o contexto devolvido pelo SDK ou `browser.contexts()[0]`.
- **Versão menor do Playwright incompatível**: o protocolo do Playwright muda entre versões menores. O Mirage exibe a versão exata esperada pelo núcleo, e `mirage playwright install` instala o pacote compatível.
- **Confundir desconectar com parar**: no Playwright, `browser.close()` em uma sessão conectada fecha a conexão WebSocket enquanto o navegador do perfil continua aberto; encerre o perfil explicitamente com `mirage.profiles.stop()` ao terminar.
- **Sobrescrever a identidade via CDP**: comandos que reescrevem `User-Agent`, geolocalização, fuso horário ou proxy pelo script conflitam com a saída de rede do perfil. O Mirage bloqueia essas substituições nos perfis Chrome.

Para um passo a passo detalhado de `connect` vs `connectOverCDP`, veja [como conectar o Playwright a um perfil de navegador](/blog/connect-playwright-to-browser-profile/).

## Quando escolher o Playwright em vez do Puppeteer ou Selenium?

1. **Você usa perfis Firefox ou quer flexibilidade de motor**: só o Playwright roda tanto no núcleo Firefox (Camoucat, antes Camoufox) do Mirage quanto no futuro núcleo Chrome. Se você só precisa desse navegador num script, compare [o Camoufox e o Playwright comum](/blog/camoufox-alternatives/).
2. **Você quer menos esperas instáveis**: as checagens de acionabilidade do Playwright aguardam o elemento ficar visível, estável e habilitado antes de clicar.
3. **Você precisa de rastreamento e codegen integrados**: o inspetor e o Trace Viewer do Playwright reduzem o tempo de depuração em fluxos complexos.

Escolha Puppeteer ou Selenium principalmente quando você já tem código funcional em Chromium e quer migrá-lo para perfis gerenciados com proxies isolados sem reescrever todos os seletores.

## De onde vêm esses fatos?

- [BrowserType: connect e connectOverCDP, documentação do Playwright](https://playwright.dev/docs/api/class-browsertype)
- [Documentação da API connect, Puppeteer](https://pptr.dev/api/puppeteer.puppeteernode.connect)
- [Documentação do Selenium WebDriver](https://www.selenium.dev/documentation/webdriver/)
- [Documentação do Chrome DevTools Protocol](https://chromedevtools.github.io/devtools-protocol/)
