---
slug: "playwright-vs-puppeteer-vs-selenium-profiles"
title: "Playwright, Puppeteer чи Selenium для постійних профілів?"
description: "Порівняння Playwright, Puppeteer і Selenium під час підключення до постійних профілів браузера через Local API замість запуску чистих тимчасових тек."
answer: "Обирайте Playwright для TypeScript або Python, автоочікувань і профілів Firefox та Chromium. Puppeteer підходить для готових CDP-скриптів на Chromium, а Selenium — для команд із тестами WebDriver через debuggerAddress. У всіх випадках профіль спочатку запускає менеджер через Local API, а скрипт підключається до відкритого контексту."
updated: "2026-12-08"
published: "2026-12-08"
tags: ["automation", "playwright"]
author: "Mirage Browser"
---

## Навіщо підключатися до відкритого профілю замість запуску чистого браузера?

Виклик `launch()` у Playwright, Puppeteer або Selenium запускає новий браузер із порожньої тимчасової теки. У такому запуску немає збережених cookies, `localStorage`, розширень і налаштованого проксі, якщо скрипт не створить їх з нуля.

Для ізольованих модульних тестів на тестовому стенді це зручно. Але під час перевірки тривалих сесій — сценаріїв повторного візиту, локалізованих вітрин чи авторизованих кабінетів — щоразу збирати стан заново довго й ненадійно. Зворотний порядок розв'язує цю проблему: менеджер профілів сам запускає браузер із потрібним проксі, часовим поясом і сховищем, а скрипт автоматизації підключається до нього за адресою з Local API.

## Як Playwright, Puppeteer і Selenium працюють із профілями?

| | Playwright | Puppeteer | Selenium |
|---|---|---|---|
| Мови | TypeScript, JavaScript, Python, Java, .NET | TypeScript, JavaScript | Python, Java, JS, C#, Ruby |
| Ядро Mirage Firefox | Так (`connect`) | Ні | Ні |
| Ядро Mirage Chrome (у розробці) | Так (`connect` і `connectOverCDP`) | Так (`connect` по CDP) | Так (`debuggerAddress`) |
| Автоочікування елементів | Вбудовані (`getByRole`, `locator`) | Ручні очікування або locator API | Явний `WebDriverWait` |
| Збереження cookies під час підключення | Так, через `browser.contexts()[0]` | Так, у наявному контексті | Так, в активній сесії |

Playwright — основний вибір, коли потрібен єдиний API для профілів і на Firefox, і на Chromium. Puppeteer зручний командам на JavaScript із готовими CDP-скриптами під Chromium, а Selenium виручає компанії з великою базою тестів WebDriver на Java, Python чи C#.

## Який вигляд має підключення в кожному інструменті?

У [SDK для автоматизації Mirage](/features/automation-sdk/) підключення Playwright займає один виклик: SDK сам запускає профіль, звіряє мінорну версію Playwright і повертає готовий контекст:

```ts
import { Mirage } from "@mirage-browser/sdk";

const mirage = new Mirage();
const profile = await mirage.profiles.find("Staging EU");
const { browser, context } = await mirage.profiles.connect(profile!.id);
const page = context.pages()[0] ?? (await context.newPage());
await page.goto("https://example.com");
await browser.close(); // відключає клієнт, але залишає профіль відкритим
```

Для профілів на базі Chrome метод `mirage.profiles.start(id, { automation: true, debugger: true })` повертає адреси одразу для Puppeteer і Selenium:

```ts
import puppeteer from "puppeteer-core";

const { automation } = await mirage.profiles.start(profile!.id, { automation: true });
const browser = await puppeteer.connect({
  browserWSEndpoint: automation.cdpEndpoint,
  defaultViewport: null,
});
```

У Python із Selenium:

```python
from selenium import webdriver

endpoint = mirage.profiles.start(profile["id"], automation=True, debugger=True)["automation"]
options = webdriver.ChromeOptions()
options.debugger_address = endpoint["debuggerAddress"]
driver = webdriver.Chrome(options=options)
driver.get("https://example.com")
```

Зверніть увагу на `defaultViewport: null` у Puppeteer: без цього параметра клієнт примусово задає розмір вікна 800×600 по CDP, що конфліктує з параметрами самого профілю.

## Які помилки ламають постійний профіль під час підключення?

- **Виклик `browser.newContext()` у Playwright**: створює чистий ізольований контекст без cookies та IndexedDB профілю. Завжди використовуйте контекст від SDK або `browser.contexts()[0]`.
- **Незбіг мінорної версії Playwright**: протокол Playwright змінюється між мінорними релізами. Mirage показує потрібну версію, а команда `mirage playwright install` встановлює сумісний пакет.
- **Плутанина між відключенням і зупинкою**: виклик `browser.close()` під час підключення розриває лише WebSocket, але браузер лишається відкритим; для зупинки профілю викликайте `mirage.profiles.stop()`.
- **Перезапис параметрів профілю через CDP**: команди зміни `User-Agent`, геолокації, часового поясу або проксі конфліктують із мережевими налаштуваннями профілю. У профілях Chrome Mirage такі виклики відхиляє.

Докладніше про різницю між `connect` і `connectOverCDP` читайте у статті [як підключити Playwright до профілю браузера](/blog/connect-playwright-to-browser-profile/).

## Коли варто обрати саме Playwright замість Puppeteer чи Selenium?

1. **Ви використовуєте профілі Firefox або хочете гнучкість за ядрами**: лише Playwright працює і з ядром Firefox (Camoucat, раніше Camoufox), і з майбутнім ядром Chrome у Mirage. Якщо цей браузер потрібен лише у скрипті, порівняйте [Camoufox і звичайний Playwright](/blog/camoufox-alternatives/).
2. **Потрібно менше нестабільних очікувань**: вбудовані перевірки готовності елемента в Playwright самі чекають, поки кнопка стане видимою і клікабельною.
3. **Важливе швидке налагодження**: інспектор і Trace Viewer у Playwright заощаджують час на розборі складних сценаріїв.

Puppeteer або Selenium варто залишати там, де вже є великий робочий код під Chromium і переписувати всі селектори недоцільно — достатньо перенести запуск на керовані профілі з ізольованими проксі.

## Звідки ці факти?

- [BrowserType: connect і connectOverCDP, документація Playwright](https://playwright.dev/docs/api/class-browsertype)
- [Документація API connect, Puppeteer](https://pptr.dev/api/puppeteer.puppeteernode.connect)
- [Документація Selenium WebDriver](https://www.selenium.dev/documentation/webdriver/)
- [Документація Chrome DevTools Protocol](https://chromedevtools.github.io/devtools-protocol/)
