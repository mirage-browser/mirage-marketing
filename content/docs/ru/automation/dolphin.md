---
title: Перенос скрипта из Dolphin Anty
description: Как за пять минут запустить с Mirage скрипт, написанный для локального API Dolphin Anty, и что в нём меняется.
---

Mirage умеет отвечать на эндпоинты Dolphin Anty, через которые скрипты управляют профилями, их cookies и прокси. Запросы в скрипте остаются прежними: меняются адрес, токен и одна строка подключения Playwright.

## 1. Включите совместимость

В Mirage откройте **Автоматизация**:

1. В **API-ключах** создайте ключ для **Скриптов и SDK** с правами *Видеть профили* и *Запускать и останавливать профили*. Скопируйте его: он показывается один раз.
2. Включите **Совместимость с Dolphin Anty**. Она слушает `127.0.0.1:3001`, тот же порт, что у Dolphin. Если Dolphin работает на этом же компьютере, выберите другой порт и сохраните.

Подключиться могут только программы на этом компьютере. Страницы в браузере обратиться к нему не могут, как и к Local API.

## 2. Измените скрипт

| В скрипте для Dolphin | С Mirage |
|---|---|
| `POST http://localhost:3001/v1.0/auth/login-with-token` с токеном Dolphin | тот же запрос с ключом Mirage |
| id профилей из `https://dolphin-anty-api.com/browser_profiles` | `GET http://localhost:3001/browser_profiles` (те же `page`, `limit`, `query`) |
| `GET /v1.0/browser_profiles/{id}/start?automation=1` | без изменений; ответ содержит `automation.port` и `automation.wsEndpoint` |
| `GET /v1.0/browser_profiles/{id}/stop` | без изменений |
| `POST https://dolphin-anty-api.com/browser_profiles` с `name`, `platform`, `notes` | `POST http://localhost:3001/browser_profiles`; в ответе `browserProfileId` |
| `DELETE https://dolphin-anty-api.com/browser_profiles/{id}` | `DELETE http://localhost:3001/browser_profiles/{id}` (в корзину) |
| `GET`, `POST https://dolphin-anty-api.com/proxy`, `PATCH`, `DELETE …/proxy/{id}` | то же на `http://localhost:3001/proxy`; JSON или форма, как в Dolphin |
| `POST http://localhost:3001/v1.0/cookies/import` с `cookies` и `profileId` | без изменений |
| `GET https://sync.dolphin-anty-api.com/?actionType=getCookies&browserProfileId={id}` | `GET http://localhost:3001/?actionType=getCookies&browserProfileId={id}` |
| `chromium.connectOverCDP(\`ws://127.0.0.1:${port}${wsEndpoint}\`)` | без изменений для Chrome-профиля; `firefox.connect(…)` для Firefox-профиля |

В ответе на запуск есть `automation.browser` — ядро, на котором работает профиль:

- `chromium` (Chrome-профили): `automation.wsEndpoint` — адрес CDP, поэтому `chromium.connectOverCDP`, `puppeteer.connect({ browserWSEndpoint })` и другие CDP-клиенты работают как с Dolphin, с любой версией Playwright или Puppeteer. `automation.debuggerAddress` (только с `&debugger=1` в адресе запуска) нужен для Selenium (см. [SDK](/docs/ru/automation/sdk/#chrome-профили-puppeteer-selenium-и-cdp)).
- `firefox` (Firefox-профили): `automation.wsEndpoint` — адрес Playwright. Подключайтесь через `firefox.connect`; минорная версия вашего Playwright должна совпадать с `automation.playwrightVersion`.

`automation.wsUrl` в обоих случаях — адрес целиком.

```js
const base = "http://localhost:3001";
await fetch(`${base}/v1.0/auth/login-with-token`, {
  method: "POST",
  headers: { "content-type": "application/json" },
  body: JSON.stringify({ token: process.env.MIRAGE_API_KEY }),
});
const { data } = await (await fetch(`${base}/browser_profiles?query=Shop`)).json();
const { automation } = await (await fetch(`${base}/v1.0/browser_profiles/${data[0].id}/start?automation=1`)).json();
const browser = await firefox.connect(`ws://127.0.0.1:${automation.port}${automation.wsEndpoint}`);
const page = browser.contexts()[0].pages()[0] ?? (await browser.contexts()[0].newPage());
await page.goto("https://example.com");
await browser.close(); // отключает скрипт, профиль продолжает работать
await fetch(`${base}/v1.0/browser_profiles/${data[0].id}/stop`);
```

## Что отличается

- id профилей — это id Mirage (строки), а не числа.
- В списке те же поля страниц, что у Dolphin (`data`, `current_page`, `last_page`, `per_page`, `total`). У профиля есть `id`, `name`, `notes`, `tags`, `status`, `proxy` и `running`.
- Создание берёт `name`, `platform` (`windows`, `macos`, `linux`) и `notes`. Поля отпечатка Dolphin не используются: Mirage даёт каждому профилю реальное устройство этой платформы. Для создания и удаления нужен ключ с правом *Создавать и менять профили*; запущенный профиль не удаляется.
- Прокси: в списке те же поля страниц и `query`. Создание и изменение берут `type`, `host`, `port`, `login`, `password`, `name` и `changeIpUrl`; ответ — `{ "success": true, "data": <прокси> }`. Пароль и ссылку смены IP Mirage не отдаёт никогда: вместо них у прокси `hasPassword` и `hasChangeIpUrl`. `socks4` не поддерживается; зато в Mirage есть `https`, `ssh` и VPN. Для чтения прокси нужен ключ с правом *Видеть прокси*, для изменения — *Менять прокси* у ключа без ограничения профилями. Прокси профиля с политикой агента меняется только в Mirage: скрипт получает `403`.
- Cookies: импорт заменяет cookie с тем же доменом, путём и именем и оставляет остальные; `getCookies` отвечает `{ "success": true, "data": [...] }` в формате Dolphin (EditThisCookie). Для обоих нужно право *Создавать и менять профили*. Cookies профиля с политикой агента и любой ключ агента отклоняются с `403`, как в Local API.
- `export-cookies` (файлы в «Загрузки»), Cookie Robot, local storage, отпечатки и прочие эндпоинты Dolphin отвечают `501` с `"success": false` и ссылкой сюда. Вместо них — `getCookies`, [Local API Mirage](/docs/reference/local-api/) или SDK.
- Puppeteer и Selenium работают только с Chrome-профилями. Для Firefox-профиля используйте Playwright.
- Отпечаток и прокси профиля остаются за Mirage: CDP-команды, которые их меняют (`Emulation.setUserAgentOverride`, `Browser.setProxy` и подобные), отклоняются с понятным сообщением, а остальной скрипт продолжает работать.
- Вместо входа можно передавать `Authorization: Bearer <ключ>` в каждом запросе.
