---
slug: "playwright-vs-puppeteer-vs-selenium-profiles"
title: "Playwright, Puppeteer или Selenium для постоянных профилей?"
description: "Сравнение Playwright, Puppeteer и Selenium при подключении к постоянным профилям браузера через Local API вместо запуска чистых временных папок."
answer: "Выбирайте Playwright для TypeScript или Python, автоожиданий и работы с профилями Firefox и Chromium. Puppeteer подходит для готовых CDP-скриптов под Chromium, а Selenium — для команд с тестами WebDriver через debuggerAddress. Во всех случаях профиль сначала запускает менеджер через Local API, а скрипт подключается к открытому контексту."
updated: "2026-12-08"
published: "2026-12-08"
tags: ["automation", "playwright"]
author: "Mirage Browser"
---

## Зачем подключаться к открытому профилю вместо запуска чистого браузера?

Вызов `launch()` в Playwright, Puppeteer или Selenium запускает новый браузер из пустой временной папки. В таком запуске нет сохранённых cookies, `localStorage`, расширений и настроенного прокси, если скрипт не создаст их с нуля.

Для изолированных модульных тестов на тестовом стенде это удобно. Но при проверке долгих сессий — сценариев вернувшегося пользователя, локализованных витрин или авторизованных кабинетов — собирать состояние заново каждый раз долго и ненадёжно. Обратный порядок решает задачу: менеджер профилей сам запускает браузер с нужным прокси, часовым поясом и хранилищем, а скрипт автоматизации подключается к нему по адресу из Local API.

## Как Playwright, Puppeteer и Selenium работают с профилями?

| | Playwright | Puppeteer | Selenium |
|---|---|---|---|
| Языки | TypeScript, JavaScript, Python, Java, .NET | TypeScript, JavaScript | Python, Java, JS, C#, Ruby |
| Ядро Mirage Firefox | Да (`connect`) | Нет | Нет |
| Ядро Mirage Chrome (в разработке) | Да (`connect` и `connectOverCDP`) | Да (`connect` по CDP) | Да (`debuggerAddress`) |
| Автоожидания элементов | Встроены (`getByRole`, `locator`) | Ручные ожидания или locator API | Явный `WebDriverWait` |
| Сохранение cookies при подключении | Да, через `browser.contexts()[0]` | Да, в существующем контексте | Да, в активной сессии |

Playwright — основной выбор, когда нужен единый API для профилей и на Firefox, и на Chromium. Puppeteer удобен командам на JavaScript с готовыми CDP-скриптами под Chromium, а Selenium выручает компании с большой базой тестов WebDriver на Java, Python или C#.

## Как выглядит подключение в каждом инструменте?

В [SDK для автоматизации Mirage](/features/automation-sdk/) подключение Playwright занимает один вызов: SDK сам запускает профиль, сверяет минорную версию Playwright и возвращает готовый контекст:

```ts
import { Mirage } from "@mirage-browser/sdk";

const mirage = new Mirage();
const profile = await mirage.profiles.find("Staging EU");
const { browser, context } = await mirage.profiles.connect(profile!.id);
const page = context.pages()[0] ?? (await context.newPage());
await page.goto("https://example.com");
await browser.close(); // отключает клиент, но оставляет профиль открытым
```

Для профилей на базе Chrome метод `mirage.profiles.start(id, { automation: true, debugger: true })` возвращает адреса сразу для Puppeteer и Selenium:

```ts
import puppeteer from "puppeteer-core";

const { automation } = await mirage.profiles.start(profile!.id, { automation: true });
const browser = await puppeteer.connect({
  browserWSEndpoint: automation.cdpEndpoint,
  defaultViewport: null,
});
```

На Python с Selenium:

```python
from selenium import webdriver

endpoint = mirage.profiles.start(profile["id"], automation=True, debugger=True)["automation"]
options = webdriver.ChromeOptions()
options.debugger_address = endpoint["debuggerAddress"]
driver = webdriver.Chrome(options=options)
driver.get("https://example.com")
```

Обратите внимание на `defaultViewport: null` в Puppeteer: без этого параметра клиент принудительно задаёт размер окна 800×600 по CDP, что конфликтует с параметрами самого профиля.

## Какие ошибки ломают постоянный профиль при подключении?

- **Вызов `browser.newContext()` в Playwright**: создаёт чистый изолированный контекст без cookies и IndexedDB профиля. Всегда используйте контекст от SDK или `browser.contexts()[0]`.
- **Несовпадение минорной версии Playwright**: протокол Playwright меняется между минорными релизами. Mirage показывает нужную версию, а команда `mirage playwright install` устанавливает совместимый пакет.
- **Путаница между отключением и остановкой**: вызов `browser.close()` при подключении разрывает только WebSocket, но браузер остаётся открытым; для остановки профиля вызывайте `mirage.profiles.stop()`.
- **Подмена параметров профиля через CDP**: команды изменения `User-Agent`, геолокации, часового пояса или прокси конфликтуют с сетевыми настройками профиля. В профилях Chrome Mirage такие вызовы отклоняет.

Подробнее про разницу между `connect` и `connectOverCDP` читайте в статье [как подключить Playwright к профилю браузера](/blog/connect-playwright-to-browser-profile/).

## Когда стоит выбрать именно Playwright вместо Puppeteer или Selenium?

1. **Вы используете профили Firefox или хотите гибкость по ядрам**: только Playwright работает и с ядром Firefox (Camoucat, ранее Camoufox), и с будущим ядром Chrome в Mirage. Если этот браузер нужен только в скрипте, сравните [Camoufox и обычный Playwright](/blog/camoufox-alternatives/).
2. **Нужно меньше нестабильных ожиданий**: встроенные проверки готовности элемента в Playwright сами ждут, пока кнопка станет видимой и кликабельной.
3. **Важна быстрая отладка**: инспектор и Trace Viewer в Playwright экономят время на разборе сложных сценариев.

Puppeteer или Selenium имеет смысл оставлять там, где уже есть большой рабочий код под Chromium и переписывать все селекторы нецелесообразно — достаточно перенести запуск на управляемые профили с изолированными прокси.

## Откуда эти факты?

- [BrowserType: connect и connectOverCDP, документация Playwright](https://playwright.dev/docs/api/class-browsertype)
- [Документация API connect, Puppeteer](https://pptr.dev/api/puppeteer.puppeteernode.connect)
- [Документация Selenium WebDriver](https://www.selenium.dev/documentation/webdriver/)
- [Документация Chrome DevTools Protocol](https://chromedevtools.github.io/devtools-protocol/)
