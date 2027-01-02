---
slug: "cdp-vs-webdriver-bidi"
title: "CDP vs WebDriver BiDi: como Firefox e Chromium automatizam?"
description: "Como Chrome DevTools Protocol e W3C WebDriver BiDi diferem, e por que Playwright, Puppeteer e Selenium se comportam diferente em Firefox e Chromium."
answer: "Chrome DevTools Protocol é o protocolo de depuração do Chromium, enquanto o W3C WebDriver BiDi é um padrão suportado por Firefox e Chromium. O Playwright atende ao Firefox por protocolo próprio e ao Chromium por ambos, já Puppeteer via CDP e Selenium debuggerAddress miram apenas Chromium."
updated: "2026-12-08"
published: "2026-12-08"
tags: ["automation", "engine"]
author: "Mirage Browser"
---

## Qual é a diferença entre CDP e WebDriver BiDi?

Ambos os protocolos abrem uma conexão WebSocket persistente com o navegador para que scripts controlem páginas e recebam eventos em tempo real, como requisições de rede, logs do console e mudanças no DOM. A diferença está em quem mantém o protocolo e quais motores o suportam.

| | Chrome DevTools Protocol (CDP) | W3C WebDriver BiDi |
|---|---|---|
| Padrão | Projeto Chromium, versionado por release | Especificação W3C entre fabricantes |
| Suporte de navegadores | Chromium e navegadores baseados nele | Firefox (Gecko) e Chromium |
| Estabilidade | Domínios rápidos, métodos experimentais mudam com frequência | Spec versionada voltada para paridade entre navegadores |
| Usuários principais | DevTools, Puppeteer, Playwright `connectOverCDP` | Clientes WebDriver, Selenium BiDi, Puppeteer moderno |

O CDP surgiu como o protocolo interno do Chrome DevTools. Como expõe diretamente as entranhas do Blink e do V8, novos recursos do navegador chegam lá primeiro, embora domínios e parâmetros mudem entre versões do Chromium. O WebDriver BiDi combina o modelo clássico do W3C WebDriver com eventos bidirecionais via WebSocket para que equipes rodem o mesmo script em Firefox e Chromium sem adaptações por motor.

## Por que Firefox e Chromium lidam com automação de forma diferente?

O Chromium traz o CDP nativamente dentro do motor e também mantém uma implementação de WebDriver BiDi via ChromeDriver ou flags diretas. O Firefox usa o motor Gecko, que não implementa CDP; em vez disso, a Mozilla constrói suporte nativo ao WebDriver clássico e ao WebDriver BiDi diretamente no Firefox.

No Mirage, essa fronteira de motor define como o script se conecta. O núcleo atual do Mirage é baseado no Firefox e construído sobre o Camoucat (antes Camoufox), enquanto um núcleo baseado em Chrome está em desenvolvimento. Você pode comparar como cada motor afeta extensões e scripts na página [núcleos do navegador](/features/browser-cores/).

## Por que o Playwright suporta Firefox enquanto ferramentas CDP miram Chromium?

O Playwright não depende de CDP puro para controle entre navegadores. Em vez disso, a equipe do Playwright mantém builds adaptados de Firefox e WebKit ao lado do Chromium e se comunica pelo próprio protocolo RPC via `browserType.connect()`. É por isso que o Playwright funciona bem com perfis tanto de Firefox quanto de Chromium.

O Playwright também expõe `chromium.connectOverCDP()`, que fala CDP diretamente com uma instância do Chromium. Esse endpoint funciona apenas com Chromium e oferece menos garantias do Playwright do que o protocolo nativo.

O Puppeteer falava apenas CDP originalmente, o que o prendia ao Chromium. O Puppeteer moderno adicionou suporte a WebDriver BiDi para Firefox e Chrome, mas scripts existentes que conectam via `browserWSEndpoint` em gerenciadores de perfis costumam esperar um endereço WebSocket CDP no Chromium. O Selenium segue divisão parecida: sua opção `debuggerAddress` conecta o ChromeDriver a um Chromium em execução via CDP, enquanto eventos bidirecionais entre navegadores usam WebDriver BiDi.

## Como a escolha do protocolo afeta perfis persistentes de navegador?

Abrir um navegador limpo a partir de um executor de testes cria uma pasta temporária nova com parâmetros padrão do dispositivo. Com perfis persistentes, o gerenciador inicia primeiro o perfil com seus cookies, proxy e configuração de dispositivo salvos e depois retorna um endereço de conexão para o seu script.

Com o [SDK de automação](/features/automation-sdk/), o Mirage escolhe automaticamente o cliente Playwright certo para o núcleo do perfil:

```ts
import { Mirage } from "@mirage-browser/sdk";

const mirage = new Mirage();
const profile = await mirage.profiles.find("QA Germany");
const { browser, context } = await mirage.profiles.connect(profile!.id);
const page = context.pages()[0] ?? (await context.newPage());
await page.goto("https://example.com");
await browser.close(); // desconecta sem fechar o perfil
```

Em perfis baseados em Chrome, o Mirage também devolve um endpoint CDP para Puppeteer e um `debuggerAddress` para Selenium. Perfis em Firefox aceitam apenas Playwright. Para padrões de conexão e correspondência de versões, veja [Como conectar o Playwright a um perfil de navegador antidetect?](/blog/connect-playwright-to-browser-profile/).

## Quais comandos de protocolo quebram a consistência do perfil?

Protocolos de baixo nível como o CDP permitem que um script sobrescreva no meio da sessão o user agent, as dimensões de viewport, geolocalização, fuso horário ou proxy. Em um perfil persistente, alterar esses valores pelo protocolo cria divergência entre o que o JavaScript informa, o que os cabeçalhos HTTP levam e o que a saída do proxy mostra na rede.

O Mirage protege contra essa divisão em perfis Chrome recusando comandos de protocolo que alterem identidade ou ajustes de proxy, deixando o restante do script de automação seguir normalmente.

## Como decidir em qual stack padronizar?

1. Escolha **Playwright (`connect`)** se quiser uma única API que funcione em perfis Firefox e Chromium com espera automática e localizadores integrados.
2. Mantenha **Puppeteer (`connect`)** ou **Selenium (`debuggerAddress`)** apenas em fluxos Chromium em que migrar uma base existente não compense.
3. Acompanhe o **W3C WebDriver BiDi** se sua equipe depende do Selenium e quer logs orientados a eventos ou interceptação de rede sem chamadas CDP presas a um fornecedor.

## De onde vêm esses fatos?

- [Especificação W3C WebDriver BiDi](https://w3c.github.io/webdriver-bidi/)
- [Documentação do Chrome DevTools Protocol](https://chromedevtools.github.io/devtools-protocol/)
- [API BrowserType, documentação do Playwright](https://playwright.dev/docs/api/class-browsertype)
- [Suporte WebDriver BiDi, documentação do Puppeteer](https://pptr.dev/webdriver-bidi)
