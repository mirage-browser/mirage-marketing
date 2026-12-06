---
slug: "automation-sdk"
title: "Як автоматизувати профілі браузера через Playwright, Puppeteer або Selenium?"
seoTitle: "Автоматизація профілів: Playwright, Puppeteer, Selenium"
description: "SDK Mirage для TypeScript і Python знаходить запущений застосунок, запускає профіль і підключає Playwright, Puppeteer або Selenium, з введенням миші й клавіатури як у людини."
answer: "Використовуйте SDK Mirage для TypeScript або Python. Він знаходить запущений застосунок через Local API, запускає профіль з його відбитком і проксі та підключає Playwright. Профілі на Chrome приймають ще Puppeteer і Selenium. Помічник humanize веде мишу кривою і друкує з нерівними паузами. SDK публікується разом із публічною бетою."
updated: "2026-12-05"
order: 9
demo: "sdk"
---

## Як підключити Playwright до профілю?

1. У Mirage відкрийте **Автоматизація**, увімкніть **Local API** і створіть ключ для *скриптів і SDK* з правами на перегляд, запуск і зупинку профілів.
2. Встановіть SDK і версію Playwright, яку називає застосунок.
3. Запустіть скрипт із ключем у `MIRAGE_API_KEY`.

```ts
import { Mirage } from "@mirage-browser/sdk";

const mirage = new Mirage(); // reads MIRAGE_API_KEY and finds the app
const profile = await mirage.profiles.find("Client A");
const { browser, context } = await mirage.profiles.connect(profile!.id);
const page = context.pages()[0] ?? (await context.newPage());
await page.goto("https://example.com");
await browser.close(); // the script disconnects, the profile stays open
```

Те саме на Python:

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

## Як зробити введення схожим на людське?

```ts
import { humanize } from "@mirage-browser/sdk";

const human = humanize(page);
await human.click(page.getByRole("button", { name: "Sign in" }));
await human.type("me@example.com", page.getByLabel("Email"));
await human.scroll(800);
```

Курсор іде кривою зі швидкістю людини, клікає у випадкову точку ближче до центру елемента і друкує з довшими паузами після слів і розділових знаків. `speed` і `seed` налаштовують поведінку.

## Чи можна лишити скрипти на Puppeteer або Selenium?

З профілями на Chrome можна. Відповідь на запуск містить адресу CDP для Puppeteer і адресу налагоджувача для Selenium:

```python
from selenium import webdriver

endpoint = mirage.profiles.start(profile["id"], automation=True, debugger=True)["automation"]
options = webdriver.ChromeOptions()
options.debugger_address = endpoint["debuggerAddress"]
driver = webdriver.Chrome(options=options)
driver.get("https://example.com")
```

Профілі на Firefox приймають лише Playwright. Дивіться [ядра браузера](/features/browser-cores/).

## Що ще вміє SDK?

| Область | Виклики |
|---|---|
| Профілі | `list`, `iterate`, `find`, `create`, `update`, `delete`, `restore`, `start`, `stop`, `connect` |
| Cookies | `importCookies`, `exportCookies` у JSON, Netscape або Base64 |
| Папки й теги | `folders.list`, `tags.list` |
| Проксі | `list`, `create`, `import`, `check`, `changeIp`, `delete` |
| Вебхуки | `verifyWebhook` перевіряє підпис |
| Хмара | `MirageCloud` працює з хмарними профілями, поки застосунок закритий |

## Чи безпечно тримати Local API увімкненим?

Він слухає лише `127.0.0.1`, тому інші комп'ютери й вебсторінки до нього не дістають. Кожен ключ має свої права, і його можна обмежити вибраними профілями. Відкликання ключа одразу зупиняє всі скрипти, що його використовують.

## Яке правило щодо версії Playwright?

Профіль приймає одну мінорну версію Playwright, ту, що показує застосунок. SDK перевіряє її перед підключенням, а `mirage playwright install` ставить потрібну.

Повний довідник: [посібник з SDK](/docs/automation/sdk/) і [довідник Local API](/docs/reference/local-api/). Скрипти з Dolphin Anty працюють майже без змін, дивіться [перенесення з інших браузерів](/features/import-from-other-browsers/).
