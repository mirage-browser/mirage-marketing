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
| `profiles.countCookies(id)` | Сколько в профиле cookies, и ничего больше о них (`cookies:count`) |
| `profiles.recordings(id, { limit })`, `profiles.recordingEvents(id, recordingId)`, `profiles.recordingStatus(id)` | [Записи](/docs/ru/guides/recordings/) без содержимого страниц (`recordings:read`) |
| `profiles.setRecording(id, enabled)` | Включить или выключить запись профиля (`recordings:write`) |
| `folders.list()`, `tags.list()` | Папки и теги с их id |
| `profiles.start(id, { headless, automation, sendOnce })` | Запуск; с `automation` в ответе одноразовый `wsEndpoint` |
| `profiles.stop(id)` | Остановка |
| `profiles.connect(id, { headless, sendOnce })` | Запустить при необходимости и подключить Playwright (Firefox или Chromium, по профилю): `{ browser, context, profile }` |
| `profiles.openUrls(id, urls)` | Открыть 1–50 ссылок (http(s) или `about:blank`) в новых вкладках запущенного профиля: `{ opened }`. Сначала проверяются [правила сайтов](/docs/ru/automation/scenarios/#правила-сайтов) |
| `profiles.setStorage(id, "cloud" \| "local", workspaceId)` | Сделать профиль облачным (личное или командное пространство) или снова локальным |
| `profiles.mark(id, text)` | Поставить отметку с заметкой в [записи](/docs/ru/guides/recordings/) профиля |
| `proxies.list`, `get`, `create`, `import`, `update`, `delete`, `check`, `changeIp` | Менеджер прокси |
| `extensions.list`, `get`, `search`, `add`, `setAutoUpdate`, `update`, `delete`, `install(id, profileIds)`, `uninstall(id, profileIds)`, `ofProfile(profileId)` | [Библиотека расширений](/docs/ru/guides/extensions-cookies/) |

### Менять только прочитанное

Пока работает ваш скрипт, человек может править тот же профиль в приложении. `profiles.get`, `update` и методы сценариев, расписаний и шаблонов возвращают `revision`. Верните её вместе с правкой, и правка пройдёт, только если с тех пор объект никто не менял:

```ts
const profile = await mirage.profiles.get(id);
await mirage.profiles.update(id, { notes: "проверен", expectedRevision: profile.revision });
```

Иначе придёт `MirageApiError` со статусом 409 и `problem.reason` `revision_changed`, и ничего не поменяется: прочитайте объект заново и решите ещё раз. `revision` профиля учитывает его настройки, теги и расширения, поэтому сначала читайте профиль, а потом их. `expectedRevision` принимают также `replace` и `delete` сценариев, расписаний и шаблонов, `library.update` и `library.rollback`; `extensions.install` и `uninstall` принимают `expectedRevisions` со значением для каждого профиля. В Python это `expected_revision` и `expected_revisions`. Старая версия Mirage такой вызов отклонит.

### Узнать о данных профиля, не забирая их

Скрипту наблюдения не нужно право выгружать cookies или видеть страницы. Дайте его ключу только `cookies:count` и `recordings:read`:

```ts
const { features } = await mirage.info(); // у старой версии Mirage здесь нет "cookie-count" и "recordings"
const sessions = await mirage.profiles.countCookies(id);
const [latest] = await mirage.profiles.recordings(id, { limit: 1 });
const events = latest ? await mirage.profiles.recordingEvents(id, latest.id) : [];
```

`0` значит, что cookies нет. Если их не удалось прочитать, придёт ошибка: 503 с `problem.reason` `cookies_unreadable` или `cookies_not_here`, если облачный профиль ни разу не открывали на этом устройстве, и 409, пока браузер запускается или закрывается. У запущенного браузера считаются и сеансовые cookies, которые он удаляет при закрытии. Облачный профиль считается таким, каким его последний раз открывали на этом устройстве.

У записи есть состояние, начало, конец, размер и число событий. У события — время, вид, например `page`, `error`, `captcha` или `sign-in`, и сколько таких было подряд. Адреса, тексты и снимки не передаются никогда. `setRecording` отвечает, записывается ли профиль теперь: правило команды или шаблон профиля могут оставить запись включённой.

### Сценарии

С правами из группы «Сценарии» SDK запускает [сценарии](/docs/ru/automation/scenarios/), в том числе на сервере без приложения. Сначала прочитайте, [чем это отличается от приложения](/docs/ru/automation/scenarios/#из-скрипта-или-на-сервере).

```ts
const scenario = await mirage.scenarios.create({
  format: "mirage.scenario",
  version: 1,
  name: "Проверить цену",
  steps: [
    { type: "open", url: "https://shop.example/item" },
    { type: "extract", target: { css: ".price" }, into: "price" },
  ],
});
const batch = await mirage.scenarios.runMany(scenario.id, [profile!.id]); // ответ сразу, работа идёт дальше
console.log((await mirage.scenarios.batches.get(batch.id)).items); // состояние каждого профиля
await mirage.scenarios.schedules.create({
  scenarioId: scenario.id,
  profileIds: [profile!.id],
  when: { kind: "daily", time: "09:00", days: [1, 2, 3, 4, 5] },
});
```

| Метод | Что делает |
|---|---|
| `scenarios.list()`, `get(id)`, `create(scenario)`, `replace(id, scenario)`, `delete(id)` | Сохранённые сценарии |
| `scenarios.run(id, profileId, { variables, headless })` | Запуск на одном профиле |
| `scenarios.runMany(id, profileIds, { concurrency, variables, headless })` | Запуск на многих профилях: на всех или ни на одном |
| `scenarios.runs.list({ scenarioId, profileId, limit })`, `get(id)`, `stop(id)` | Запуски; в `get` есть журнал и переменные |
| `scenarios.batches.list()`, `get(id)`, `stop(id)` | Запуски на многих профилях с состоянием каждого |
| `scenarios.schedules.list()`, `create(schedule)`, `replace(id, schedule)`, `delete(id)` | Расписания; `enabled: false` ставит на паузу |
| `scenarios.library.catalog()`, `installed()`, `install(packId, version)` | [Каталог Mirage](/docs/ru/automation/scenarios/#установить-из-каталога) и то, что из него установлено |
| `scenarios.library.previewUpdate(id, version?)`, `update(id, previewId)`, `rollback(id, { from, to })` | Обновить установленный сценарий после просмотра изменений и вернуться назад |

### Допуск для ключа под присмотром

Ключ, созданный [под присмотром](/docs/ru/automation/scenarios/#ключ-под-присмотром), запускает сценарии, только пока ваша программа держит допуск открытым, и только те версии, которые вы назвали:

```ts
const { features } = await mirage.info(); // у старой версии Mirage здесь нет "supervised-scenarios"
await mirage.scenarios.permit.hold(120); // открыт на 120 секунд; вызовите снова, пока они не вышли
const run = await mirage.scenarios.run(scenario.id, profile.id, {
  approved: {
    scenarioRevision: scenario.revision,
    profileRevisions: { [profile.id]: profile.revision },
  },
});
await mirage.scenarios.permit.close(); // запуск остановится после текущего шага
```

`permit.get()` отвечает, открыт ли допуск и до какого времени. `runMany` и `schedules.create` тоже принимают `approved`, с ревизией каждого профиля. Отказ в запуске приходит как `MirageApiError` с `problem.reason` `permit_closed`, `scenario_changed`, `profile_changed` или `step_not_allowed`; расписание, которое не запустилось, называет ту же причину в `hold`. В Python это `scenarios.permit.hold(120)` и `approved={"scenarioRevision": ..., "profileRevisions": {...}}`. Любой другой ключ с `approved` получит отказ, и допуска у него нет.

### Шаблоны профилей

[Шаблон](/docs/ru/guides/profiles/#шаблоны) задаёт, с чем создаются новые профили. Чтобы читать шаблоны, нужно право `templates:read`, чтобы менять — `templates:write`; ключ должен быть без ограничения по профилям.

```ts
const template = await mirage.templates.create({
  name: "Немецкие магазины",
  config: { os: "windows", proxy: { kind: "pool", tag: "de" }, settings: { locale: "de-DE" } },
});
await mirage.profiles.create({ name: "Shop 1", templateId: template.id });
```

Остальное делают `templates.list()`, `get(id)`, `replace(id, template)` и `delete(id)`. Созданные раньше профили не меняются. Если шаблону нужен прокси, а его нет (удалён или ни у одного нет такого тега), профиль не создаётся: в ошибке будет причина `template_proxy_missing`.

### Запрос, который нельзя отправить дважды

Если сайт закрывает соединение без ответа, Firefox отправляет тот же запрос снова, до 10 раз, в том числе форму или вызов API. Тогда пост, заказ или платёж может дойти до сайта больше одного раза. Для скрипта, который отправляет такое, запускайте профиль с `sendOnce: true` (в Python `send_once=True`): каждый запрос уходит один раз, а страница видит ошибку сети вместо тихого повтора. Прежде чем пробовать снова, проверьте на сайте, прошло ли действие.

- Параметр действует на все запросы и на все повторы Firefox. Обычная страница тоже может один раз не загрузиться: после долгой паузы или когда сервер просит повторить запрос через другое соединение (ответ 421). Загрузите её снова.
- Он действует от запуска до остановки. Если профиль уже работает без него, запуск отвечает `conflict`: остановите профиль и запустите снова.
- Он только для профилей Firefox (Camoufox). Профиль Chrome отвечает на него `validation_failed`.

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

Методы повторяют TypeScript SDK в snake_case: `profiles.create(name, os=, folder_id=, tag_ids=)`, `profiles.update(id, name=, notes=, status=, proxy_id=, folder_id=, tag_ids=, settings=)`, `profiles.settings(id)`, `profiles.import_cookies(id, text)`, `profiles.export_cookies(id, format=)`, `profiles.count_cookies(id)`, `profiles.recordings(id, limit=)`, `profiles.recording_events(id, recording_id)`, `profiles.recording_status(id)`, `profiles.set_recording(id, enabled)`, `profiles.delete(id)`, `profiles.open_urls(id, urls)`, `profiles.set_storage(id, storage, workspace_id=)`, `profiles.mark(id, text)`, `proxies.import_list(text, ...)`, `proxies.change_ip(id)`, `scenarios.run(id, profile_id, variables=, headless=)`, `scenarios.run_many(id, profile_ids, concurrency=)`, `scenarios.runs.get(id)`, `scenarios.batches.get(id)`, `scenarios.schedules.create(scenario_id, profile_ids, when)`, `scenarios.library.preview_update(id, version=)`, `scenarios.library.rollback(id, from_version, to_version)`, `templates.create(name, config)`. Ответы — словари с типами `TypedDict`.

## Правила сайтов и ваш скрипт

Mirage не проверяет robots.txt для того, что делает в профиле ваш код на Playwright, Puppeteer или Selenium: `page.goto` откроет любой адрес. За правила сайтов, с которыми работает скрипт, отвечаете вы, так сказано в [правилах использования](/legal/aup/). [Правила сайтов](/docs/ru/automation/scenarios/#правила-сайтов) Mirage проверяет для того, что открывает сама: сценариев, расписаний, ИИ-агентов и `profiles.openUrls`. ИИ-агенту, который работает вместе с вами, она только сообщает, что говорят правила: страница всё равно откроется.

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

`scroll` ждёт ответа браузера на каждый поворот колеса не больше 5 секунд и возвращает `false` (`False`), если ответа не было: Chromium теряет поворот, который пришёлся на смену страницы, и тогда страница могла прокрутиться меньше. Для одного обычного поворота с тем же сроком есть `turnWheel(page, 600)`, в Python `turn_wheel(page, 600)` или `await async_turn_wheel(page, 600)`.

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

В профиле команды, которая запретила экспорт, скрипт работает, но cookies не получает: `context.cookies()`, `storageState()`, трассы и запись HAR в Playwright и чтение cookies через CDP отвечают отказом с названием правила, а в заголовках нет `Cookie` и `Set-Cookie`. Владельца и администраторов это не касается.

## Chrome-профили: Puppeteer, Selenium и CDP

Профиль на ядре Chrome отвечает на запуск с `automation.browser: "chromium"` и ещё двумя адресами. `profiles.connect` сам выбирает клиент Chromium из Playwright; другим инструментам нужны эти поля:

| Поле | Для чего | Примечание |
|---|---|---|
| `wsEndpoint` | Playwright `chromium.connect` | Минорная версия Playwright должна совпадать с `playwrightVersion` |
| `cdpEndpoint` | Puppeteer `browserWSEndpoint`, Playwright `connectOverCDP`, другие CDP-клиенты | Любая версия: Mirage проверяет версию протокола браузера, а не клиента |
| `debuggerAddress` | Selenium ChromeDriver `debuggerAddress` | Только при запуске с `debugger: true`; `<случайное имя>.localhost:<порт>`, пока жива сессия; передавайте как есть |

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
- Порт отладки открывается только при запуске с `debugger: true` (`debugger=True` в Python). Ключа он не требует: его заменяет случайное имя в `debuggerAddress`, а запросы по любому другому имени, в том числе `127.0.0.1`, порт отклоняет. Кто знает адрес, тот управляет профилем, пока жива сессия, поэтому не пишите его в журналы и никому не передавайте. ChromeDriver находит `*.localhost` сам; программа, которая спрашивает имя у операционной системы, может его не найти, для неё есть `cdpEndpoint`. Он закрывается, когда профиль останавливается, через 10 секунд после ухода последнего клиента или сразу, когда сессию забрал `wsEndpoint` или `cdpEndpoint`.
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
