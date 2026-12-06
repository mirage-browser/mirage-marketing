---
slug: "automation-sdk"
title: "Como automatizar perfis de navegador com Playwright, Puppeteer ou Selenium?"
seoTitle: "Automatizar perfis: Playwright, Puppeteer, Selenium"
description: "O SDK do Mirage para TypeScript e Python encontra o app em execução, inicia um perfil e conecta Playwright, Puppeteer ou Selenium, com mouse e digitação parecidos com os humanos."
answer: "Use o SDK do Mirage para TypeScript ou Python. Ele encontra o app em execução pela Local API, inicia um perfil com impressão digital e proxy próprios e conecta o Playwright. Perfis Chrome também aceitam Puppeteer e Selenium. Um auxiliar humanize move o mouse em trajetórias curvas e digita com pausas irregulares. O SDK é publicado com o beta público."
updated: "2026-12-05"
order: 9
demo: "sdk"
---

## Como conecto o Playwright a um perfil?

1. No Mirage, abra **Automation**, ligue a **Local API** e crie uma chave para *Scripts and SDK* com *See profiles* e *Start and stop profiles*.
2. Instale o SDK e a versão do Playwright que o app indica.
3. Rode seu script com a chave em `MIRAGE_API_KEY`.

```ts
import { Mirage } from "@mirage-browser/sdk";

const mirage = new Mirage(); // reads MIRAGE_API_KEY and finds the app
const profile = await mirage.profiles.find("Client A");
const { browser, context } = await mirage.profiles.connect(profile!.id);
const page = context.pages()[0] ?? (await context.newPage());
await page.goto("https://example.com");
await browser.close(); // the script disconnects, the profile stays open
```

O mesmo em Python:

```python
from playwright.sync_api import sync_playwright
from mirage_sdk import Mirage

mirage = Mirage()
profile = mirage.profiles.find("Client A")
with sync_playwright() as pw:
    session = mirage.profiles.connect(profile["id"], pw)
    page = session.context.new_page()
    page.goto("https://example.com")
    session.browser.close()
```

## Como faço a entrada parecer humana?

```ts
import { humanize } from "@mirage-browser/sdk";

const human = humanize(page);
await human.click(page.getByRole("button", { name: "Sign in" }));
await human.type("me@example.com", page.getByLabel("Email"));
await human.scroll(800);
```

O cursor se move por uma trajetória curva na velocidade de uma pessoa, clica num ponto aleatório perto do meio do elemento e digita com pausas maiores depois de palavras e pontuação. `speed` e `seed` ajustam o comportamento.

## Posso manter meus scripts Puppeteer ou Selenium?

Com perfis Chrome, sim. A resposta de início traz um endereço CDP para o Puppeteer e um endereço de depuração para o Selenium:

```python
from selenium import webdriver

endpoint = mirage.profiles.start(profile["id"], automation=True, debugger=True)["automation"]
options = webdriver.ChromeOptions()
options.debugger_address = endpoint["debuggerAddress"]
driver = webdriver.Chrome(options=options)
driver.get("https://example.com")
```

Perfis Firefox aceitam só Playwright. Veja [núcleos de navegador](/features/browser-cores/).

## O que mais o SDK faz?

| Área | Chamadas |
|---|---|
| Perfis | `list`, `iterate`, `find`, `create`, `update`, `delete`, `restore`, `start`, `stop`, `connect` |
| Cookies | `importCookies`, `exportCookies` em JSON, Netscape ou Base64 |
| Pastas e tags | `folders.list`, `tags.list` |
| Proxies | `list`, `create`, `import`, `check`, `changeIp`, `delete` |
| Webhooks | `verifyWebhook` confere uma assinatura |
| Nuvem | `MirageCloud` trabalha com perfis na nuvem enquanto o app está fechado |

## É seguro deixar a Local API ligada?

Ela escuta apenas em `127.0.0.1`, então outros computadores e páginas da web não a alcançam. Cada chave tem permissões próprias e pode ser limitada a perfis escolhidos. **Revoke** para de uma vez todos os scripts que usam uma chave.

## Qual é a regra de versão do Playwright?

Um perfil aceita uma versão menor do Playwright, a que o app mostra. O SDK confere isso antes de conectar, e `mirage playwright install` instala a versão certa.

Referência completa: [guia do SDK](/docs/automation/sdk/) e [referência da Local API](/docs/reference/local-api/). Scripts do Dolphin Anty podem rodar quase sem mudanças, veja [importação de outros navegadores](/features/import-from-other-browsers/).
