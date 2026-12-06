---
slug: "automation-sdk"
title: "Как автоматизировать профили браузера через Playwright, Puppeteer или Selenium?"
seoTitle: "Автоматизация профилей: Playwright, Puppeteer, Selenium"
description: "SDK Mirage для TypeScript и Python находит запущенное приложение, запускает профиль и подключает Playwright, Puppeteer или Selenium, с вводом мыши и клавиатуры как у человека."
answer: "Используйте SDK Mirage для TypeScript или Python. Он находит запущенное приложение через Local API, запускает профиль с его отпечатком и прокси и подключает Playwright. Профили на Chrome принимают ещё Puppeteer и Selenium. Помощник humanize ведёт мышь по кривой и печатает с неровными паузами. SDK публикуется вместе с публичной бетой."
updated: "2026-12-05"
order: 9
demo: "sdk"
---

## Как подключить Playwright к профилю?

1. В Mirage откройте **Автоматизация**, включите **Local API** и создайте ключ для *скриптов и SDK* с правами на просмотр, запуск и остановку профилей.
2. Установите SDK и версию Playwright, которую называет приложение.
3. Запустите скрипт с ключом в `MIRAGE_API_KEY`.

```ts
import { Mirage } from "@mirage-browser/sdk";

const mirage = new Mirage(); // reads MIRAGE_API_KEY and finds the app
const profile = await mirage.profiles.find("Client A");
const { browser, context } = await mirage.profiles.connect(profile!.id);
const page = context.pages()[0] ?? (await context.newPage());
await page.goto("https://example.com");
await browser.close(); // the script disconnects, the profile stays open
```

То же на Python:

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

## Как сделать ввод похожим на человеческий?

```ts
import { humanize } from "@mirage-browser/sdk";

const human = humanize(page);
await human.click(page.getByRole("button", { name: "Sign in" }));
await human.type("me@example.com", page.getByLabel("Email"));
await human.scroll(800);
```

Курсор идёт по кривой со скоростью человека, кликает в случайную точку ближе к центру элемента и печатает с более длинными паузами после слов и знаков препинания. `speed` и `seed` настраивают поведение.

## Можно ли оставить скрипты на Puppeteer или Selenium?

С профилями на Chrome можно. Ответ на запуск содержит адрес CDP для Puppeteer и адрес отладчика для Selenium:

```python
from selenium import webdriver

endpoint = mirage.profiles.start(profile["id"], automation=True, debugger=True)["automation"]
options = webdriver.ChromeOptions()
options.debugger_address = endpoint["debuggerAddress"]
driver = webdriver.Chrome(options=options)
driver.get("https://example.com")
```

Профили на Firefox принимают только Playwright. Смотрите [ядра браузера](/features/browser-cores/).

## Что ещё умеет SDK?

| Область | Вызовы |
|---|---|
| Профили | `list`, `iterate`, `find`, `create`, `update`, `delete`, `restore`, `start`, `stop`, `connect` |
| Cookies | `importCookies`, `exportCookies` в JSON, Netscape или Base64 |
| Папки и теги | `folders.list`, `tags.list` |
| Прокси | `list`, `create`, `import`, `check`, `changeIp`, `delete` |
| Вебхуки | `verifyWebhook` проверяет подпись |
| Облако | `MirageCloud` работает с облачными профилями, пока приложение закрыто |

## Безопасно ли держать Local API включённым?

Он слушает только `127.0.0.1`, поэтому другие компьютеры и веб-страницы до него не достают. У каждого ключа свои права, и его можно ограничить выбранными профилями. Отзыв ключа сразу останавливает все скрипты, которые его используют.

## Какое правило про версию Playwright?

Профиль принимает одну минорную версию Playwright, ту, что показывает приложение. SDK проверяет её перед подключением, а `mirage playwright install` ставит нужную.

Полный справочник: [руководство по SDK](/docs/automation/sdk/) и [справочник Local API](/docs/reference/local-api/). Скрипты из Dolphin Anty работают почти без изменений, смотрите [перенос из других браузеров](/features/import-from-other-browsers/).
