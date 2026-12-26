---
slug: "import-from-other-browsers"
title: "Как перенести профили и скрипты из Dolphin Anty или AdsPower?"
description: "Mirage переносит профили из Dolphin Anty и AdsPower с прокси, cookies, папками, тегами и заметками, показывает, что изменится, до создания профилей, и запускает скрипты Dolphin Anty почти без правок."
answer: "Откройте перенос в Mirage, выберите Dolphin Anty или AdsPower и дайте файл экспорта AdsPower или API-токен Dolphin. До создания профилей вы видите, сколько их переедет, что изменится и что останется. Переносятся прокси, cookies, папки, теги и заметки, каждый профиль получает новое согласованное устройство, а одна кнопка отменяет перенос."
updated: "2026-12-26"
order: 18
demo: "import"
---

## Как переехать из AdsPower?

1. В AdsPower выделите профили, выберите **Export**, **Excel** и отметьте cookies и колонки прокси.
2. В Mirage откройте **Профили › Перенести из другого антидетект-браузера…**, выберите **AdsPower** и укажите файл. Читаются XLSX, CSV и TXT-шаблон AdsPower.

## Как переехать из Dolphin Anty?

1. В Dolphin Anty откройте личный кабинет, затем **API**, и создайте токен.
2. В Mirage выберите **Dolphin Anty**, вставьте токен и нажмите **Загрузить профили**.

Mirage отправляет токен только в API Dolphin, использует его один раз и не хранит. Cookies в этот API не входят: выгрузите их в Dolphin и перетащите файлы на профили в Mirage.

Multilogin, GoLogin и Octo Browser переносятся так же, по своему токену: смотрите [инструкцию по переезду](/docs/guides/migration/).

## Что переносится, а что нет?

| Переносится | Остаётся |
|---|---|
| Имя, заметки, папка или группа, теги, статус, логин на сайте с паролем | Ключи 2FA не в формате base32 |
| Стартовые страницы | Ротируемые прокси на стороне провайдера, SSH-туннели |
| Прокси с логином, паролем и ссылкой смены IP | Устройства Android и iOS, они становятся настольными |
| Cookies (файл AdsPower или файлы cookies из Dolphin) | Фиксированные часовой пояс или язык, теперь они следуют за прокси |
| ОС профиля | Расширения Chrome, если профиль работает на Firefox |

Предпросмотр подсчитывает каждый пункт, который остаётся, так что ничего не пропадает молча.

## Почему каждый профиль получает новое устройство?

Отпечаток, скопированный с другого движка, противоречил бы ядру Mirage, на котором работает профиль. Поэтому каждый перенесённый профиль получает новое согласованное устройство той же ОС. Сайты могут заметить новый браузер и попросить войти снова. Перенесите сначала несколько профилей, запустите [самопроверку](/features/browser-fingerprints/), проверьте их в аккаунтах и только потом переносите остальные.

## Будут ли работать мои скрипты Dolphin Anty?

В основном да. Включите **Совместимость с Dolphin Anty** в **Автоматизации**: Mirage отвечает на адреса, которыми скрипты показывают, создают, запускают, останавливают и удаляют профили, на родном порту Dolphin. Вы меняете токен и, для профилей на Firefox, строку подключения Playwright:

```js
const base = "http://localhost:3001";
await fetch(`${base}/v1.0/auth/login-with-token`, {
  method: "POST",
  headers: { "content-type": "application/json" },
  body: JSON.stringify({ token: process.env.MIRAGE_API_KEY }),
});
const { data } = await (await fetch(`${base}/browser_profiles?query=Client`)).json();
const { automation } = await (await fetch(`${base}/v1.0/browser_profiles/${data[0].id}/start?automation=1`)).json();
const browser = await firefox.connect(`ws://127.0.0.1:${automation.port}${automation.wsEndpoint}`);
```

Профили на Chrome оставляют `chromium.connectOverCDP` и Puppeteer как были. Остальные адреса Dolphin отвечают `501` со ссылкой на [SDK](/features/automation-sdk/) Mirage.

## Можно ли отменить перенос?

Да. Одна кнопка убирает всё, что создал перенос.

Как сравниваются продукты, с датированными ценами: [Mirage и Dolphin Anty](/compare/mirage-vs-dolphin-anty/), [Mirage и AdsPower](/compare/mirage-vs-adspower/) и пошаговая [инструкция по переезду](/compare/move-from-dolphin-anty-or-adspower/). Полная документация: [перенос](/docs/guides/migration/) и [скрипты из Dolphin Anty](/docs/automation/dolphin/).
