---
title: SDK для TypeScript и Python
description: Найти запущенное приложение, запустить профиль и подключить к нему Playwright из TypeScript или Python.
---

SDK — обёртка над [Local API](/docs/ru/automation/): находит запущенное приложение, запускает профили и подключает к ним Playwright. Перед началом включите Local API и создайте ключ *для скриптов и SDK* с правами *Видеть профили* и *Запускать и останавливать профили* (см. [Обзор автоматизации](/docs/ru/automation/)).

:::note
SDK и командная строка ещё не опубликованы в npm и PyPI, поэтому команды установки пакеты не найдут. Когда они появятся, об этом скажет раздел «Что нового» на сайте.
:::

## TypeScript

```sh
npm install @mirage-browser/sdk playwright-core@1.63
```

```ts
import { Mirage } from "@mirage-browser/sdk";

const mirage = new Mirage(); // берёт MIRAGE_API_KEY и находит приложение
const profile = await mirage.profiles.find("Shop 1");
const { browser, context } = await mirage.profiles.connect(profile!.id);
const page = context.pages()[0] ?? (await context.newPage());
await page.goto("https://example.com");
await browser.close(); // отключает скрипт, профиль остаётся открытым
await mirage.profiles.stop(profile!.id); // закрывает профиль
```

Запуск с ключом в окружении:

```sh
MIRAGE_API_KEY=mrg_… npx tsx script.ts
```

| Метод | Что делает |
|---|---|
| `info()` | Версия приложения и права ключа |
| `profiles.list({ q, sort, dir, limit, offset })` | Страница профилей |
| `profiles.iterate({ q, sort, dir, limit })` | Все профили через `for await` |
| `profiles.get(id)`, `profiles.find(name)` | Профиль по id или точному имени |
| `profiles.create({ name, os, coreKind, notes, proxyId, folderId, tagIds, templateId, settings })` | Создать профиль с ОС устройства, браузером (`"camoufox"` для Firefox, `"chromium"` для Chrome), прокси, папкой, тегами и настройками запуска |
| `profiles.update(id, patch)` | Изменить имя, заметки, статус, `proxyId`, `folderId`, весь набор `tagIds` или часть настроек запуска `settings` |
| `profiles.settings(id)` | Настройки запуска: `proxyPool`, `timezone`, `locale`, `geolocation`, `startUrls`, `webrtc`, `deleteProtected` и значения устройства `device`, например `images: "off"` для экономии трафика. В изменении `device` меняет только переданные значения; снять `deleteProtected` нельзя |
| `profiles.list({ scope: "trash" \| "running", folderId, tagId, status })` | Фильтры списка; `folderId: "none"` для профилей вне папок |
| `profiles.delete(id)`, `profiles.restore(id)` | В корзину (30 дней) и обратно; запущенный профиль не удаляется |
| `profiles.importCookies(id, { text, mode })`, `profiles.exportCookies(id, { format, domains })` | Cookies в JSON, Netscape или Base64 |
| `folders.list()`, `tags.list()` | Папки и теги с их id |
| `profiles.start(id, { headless, automation })` | Запуск; с `automation` в ответе одноразовый `wsEndpoint` |
| `profiles.stop(id)` | Остановка |
| `profiles.connect(id, { headless })` | Запустить при необходимости и подключить Playwright (Firefox или Chromium, по профилю): `{ browser, context, profile }` |
| `profiles.openUrls(id, urls)` | Открыть 1–50 ссылок (http(s) или `about:blank`) в новых вкладках запущенного профиля: `{ opened }`. Сначала проверяются [правила сайтов](/docs/ru/automation/scenarios/#правила-сайтов) |
| `profiles.setStorage(id, "cloud" \| "local", workspaceId)` | Сделать профиль облачным (личное или командное пространство) или снова локальным |
| `profiles.mark(id, text)` | Поставить отметку с заметкой в [записи](/docs/ru/guides/recordings/) профиля |
| `proxies.list`, `get`, `create`, `import`, `update`, `delete`, `check`, `changeIp` | Менеджер прокси |
| `extensions.list`, `get`, `search`, `add`, `setAutoUpdate`, `update`, `delete`, `install(id, profileIds)`, `uninstall(id, profileIds)`, `ofProfile(profileId)` | [Библиотека расширений](/docs/ru/guides/extensions-cookies/) |

## Python

Python 3.11 или новее. У самого SDK нет зависимостей, дополнение `playwright` ставит Playwright.

```sh
pip install "mirage-browser-sdk[playwright]"
```

```python
from playwright.sync_api import sync_playwright
from mirage_sdk import Mirage

mirage = Mirage()  # берёт MIRAGE_API_KEY и находит приложение
profile = mirage.profiles.find("Shop 1")
with sync_playwright() as pw:
    session = mirage.profiles.connect(profile["id"], pw)
    page = session.context.new_page()
    page.goto("https://example.com")
    session.browser.close()  # отключает скрипт, профиль остаётся открытым
mirage.profiles.stop(profile["id"])
```

С `async_playwright()` тот же вызов возвращает корутину: `session = await mirage.profiles.connect(profile["id"], pw)`.

Методы повторяют TypeScript SDK в snake_case: `profiles.create(name, os=, folder_id=, tag_ids=)`, `profiles.update(id, name=, notes=, status=, proxy_id=, folder_id=, tag_ids=, settings=)`, `profiles.settings(id)`, `profiles.import_cookies(id, text)`, `profiles.export_cookies(id, format=)`, `profiles.delete(id)`, `profiles.open_urls(id, urls)`, `profiles.set_storage(id, storage, workspace_id=)`, `profiles.mark(id, text)`, `proxies.import_list(text, ...)`, `proxies.change_ip(id)`. Ответы — словари с типами `TypedDict`.

## «Человеческий» ввод

Playwright переносит мышь одним прыжком и печатает все клавиши в одном темпе — антибот-скрипты это замечают. `humanize` ведёт курсор по изогнутой траектории со скоростью человека (дольше к далёким и маленьким целям), кликает в случайную точку ближе к середине элемента, ненадолго удерживает кнопку и печатает с неровными паузами, длиннее после слов и знаков препинания.

```ts
import { humanize } from "@mirage-browser/sdk";

const human = humanize(page); // один на страницу: он помнит, где курсор
await human.click(page.getByRole("button", { name: "Sign in" }));
await human.type("me@example.com", page.getByLabel("Email"));
await human.press("Enter");
await human.scroll(800);
```

```python
from mirage_sdk import Humanizer  # AsyncHumanizer для async_playwright

human = Humanizer(page)
human.click(page.get_by_role("button", name="Sign in"))
human.type("me@example.com", page.get_by_label("Email"))
```

Параметры: `speed` (2 — вдвое быстрее), `seed`, чтобы повторить те же движения, и `typeLimit` (`type_limit`): из текста длиннее этого порога (80 символов по умолчанию) печатаются первые 20 символов, остальное вставляется, как человек вставляет длинный текст. ИИ-агенты, подключённые через MCP, используют этот же ввод для каждого клика и заполнения поля.

## Читать страницу как человек

`browse(page, human, { seconds, maxSeconds, links, acceptCookies })` остаётся на странице `seconds` секунд (или случайное время до `maxSeconds`), прокручивает её на разную длину с паузами, двигает мышь, переходит максимум по `links` ссылкам того же сайта и с `acceptCookies` принимает баннеры cookie. В ответе — пройденные ссылки, число принятых баннеров и прокруток. Прогрев профилей в приложении работает на том же коде. В Python: `browse(page, human, seconds=30, links=2, accept_cookies=True)` или `async_browse` для `async_playwright`.

## Playwright без SDK

Запустите профиль с автоматизацией и подключитесь клиентом Firefox из Playwright: Firefox-профили не говорят по CDP, поэтому `connectOverCDP` для них не подходит. Chrome-профили принимают `chromium.connect` и CDP-клиенты (см. ниже).

```sh
WS=$(mirage profiles start "Shop 1")
```

```ts
import { firefox } from "playwright-core";
const browser = await firefox.connect(process.env.WS!);
const context = browser.contexts()[0]!;
```

Адрес одноразовый и работает только для ключа, который его запросил. Используйте существующий контекст: Mirage не даёт скрипту создать контекст со своим прокси, потому что прокси и отпечаток задаёт профиль.

## Chrome-профили: Puppeteer, Selenium и CDP

Профиль на ядре Chrome отвечает на запуск с `automation.browser: "chromium"` и ещё двумя адресами. `profiles.connect` сам выбирает клиент Chromium из Playwright; другим инструментам нужны эти поля:

| Поле | Для чего | Примечание |
|---|---|---|
| `wsEndpoint` | Playwright `chromium.connect` | Минорная версия Playwright должна совпадать с `playwrightVersion` |
| `cdpEndpoint` | Puppeteer `browserWSEndpoint`, Playwright `connectOverCDP`, другие CDP-клиенты | Любая версия: Mirage проверяет версию протокола браузера, а не клиента |
| `debuggerAddress` | Selenium ChromeDriver `debuggerAddress` | Только при запуске с `debugger: true`; `127.0.0.1:<порт>`, пока жива сессия |

```ts
import puppeteer from "puppeteer-core";

const { automation } = await mirage.profiles.start(profile.id, { automation: true });
const browser = await puppeteer.connect({ browserWSEndpoint: automation!.cdpEndpoint!, defaultViewport: null });
const [page] = await browser.pages();
await page!.goto("https://example.com");
await browser.disconnect(); // профиль остаётся открытым
```

```python
from selenium import webdriver

endpoint = mirage.profiles.start(profile["id"], automation=True, debugger=True)["automation"]
options = webdriver.ChromeOptions()
options.debugger_address = endpoint["debuggerAddress"]
driver = webdriver.Chrome(options=options)  # ChromeDriver для Chrome 158
driver.get("https://example.com")
driver.service.stop()  # отключается, профиль остаётся открытым
```

Передавайте Puppeteer `defaultViewport: null`, чтобы он сохранил размер окна профиля. Полные примеры есть в SDK: `examples/puppeteer.ts` и `examples/selenium_chrome.py`.

Что важно знать:

- Ответ на запуск рассчитан на одного клиента: у `wsEndpoint` и `cdpEndpoint` общий одноразовый токен, его забирает тот адрес, который открыли первым. Для другого клиента запустите профиль ещё раз.
- Порт отладки открывается только при запуске с `debugger: true` (`debugger=True` в Python). Ключа он не требует: любая программа на компьютере, которая его найдёт, управляет профилем, пока жива сессия. Он закрывается, когда профиль останавливается, через 10 секунд после ухода последнего клиента или сразу, когда сессию забрал `wsEndpoint` или `cdpEndpoint`.
- Отпечаток и прокси профиля остаются за Mirage. Команды, которые их меняют (`Emulation.setUserAgentOverride`, `Emulation.setTimezoneOverride`, `Browser.setProxy` и подобные), и сама цель браузера отклоняются с объяснением причины; остальной скрипт продолжает работать. Playwright открывает свои CDP-сессии через цель браузера, поэтому `newCDPSession` и `newBrowserCDPSession` на Chrome-профилях недоступны; Puppeteer и Selenium обходятся без них.
- ИИ-агенты через MCP работают и с Chrome-профилями. Защищённый клик проверяет элемент в изолированном мире страницы, а не внутри ядра браузера, поэтому клик, ушедший во фрейм другого сайта, агент получает как неподтверждённый и смотрит страницу заново.

## Как SDK находит приложение

1. `baseUrl` (`base_url`) в `new Mirage()`.
2. Переменная окружения `MIRAGE_LOCAL_API_URL`. Адрес — `http://127.0.0.1:<порт>` или `unix:/путь/к/local-api.sock`, когда приложение слушает [Unix-сокет](/docs/ru/automation/#unix-сокет-вместо-порта).
3. Файл с адресом, который приложение пишет, пока Local API включён. Если приложение хранит данные в нестандартной папке, задайте `MIRAGE_USER_DATA_DIR`.

Ключ передаётся только в заголовке `Authorization`. Переменные прокси вроде `HTTPS_PROXY` для Local API не используются, так что ключ не покидает компьютер.

## Ошибки

| Ошибка | Когда |
|---|---|
| `MirageApiError` с `code`, `status`, `detail`, `requestId` | Приложение отказало: `not_found`, `forbidden`, `unauthorized`, `automation_limit_reached`… |
| `MirageError` `app_not_running` | Mirage закрыт или Local API выключен |
| `MirageError` `no_api_key` | Нет ключа ни в конструкторе, ни в `MIRAGE_API_KEY` |
| `MirageError` `playwright_missing`, `playwright_version_mismatch` | Поставьте версию из сообщения или выполните `mirage playwright install` |
| `MirageError` `network`, `timeout` | Приложение не ответило |

Сообщая о проблеме, приложите `requestId`: по нему находится строка в журнале приложения.
