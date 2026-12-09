---
slug: "timezone-and-language-mismatch"
title: "Почему часовой пояс, язык браузера и IP-адрес должны совпадать?"
description: "Сайты сверяют геолокацию IP с Intl.DateTimeFormat, getTimezoneOffset, Accept-Language и navigator.languages. Почему несовпадения сразу заметны."
answer: "Сайты сравнивают страну и регион вашего IP-адреса со временем и языками, которые сообщает браузер. Если прокси выходит в Германии, а вызовы Intl.DateTimeFormat, getTimezoneOffset или заголовок Accept-Language указывают на другую страну, другое смещение или другой язык, антифрод-системы сразу отмечают такое противоречие."
updated: "2026-12-06"
published: "2026-12-06"
tags: ["basics", "fingerprint", "proxy"]
author: "Mirage Browser"
---

## Как сайты узнают часовой пояс браузера?

Любая страница может прочитать системный часовой пояс двумя стандартными вызовами JavaScript без запроса разрешений:

- `Intl.DateTimeFormat().resolvedOptions().timeZone` возвращает именованную зону IANA, например `Europe/Berlin` или `America/New_York`.
- `Date.prototype.getTimezoneOffset()` возвращает разницу в минутах между UTC и местным временем: отрицательную для зон восточнее UTC (например, `-120` для UTC+2) и положительную западнее.

Оба значения должны согласоваться как друг с другом, так и с точкой выхода сети.

## Как сайты проверяют языковые настройки?

Сведения о языке приходят по двум каналам, которые сайты сверяют между собой:

| Канал | Откуда читается | Как выглядит несовпадение |
|---|---|---|
| `Accept-Language` | HTTP-заголовок каждого запроса к серверу | IP прокси находится в Японии, а заголовок просит только `en-US` или `ru-RU` |
| `navigator.languages` | Массив предпочитаемых языков в JavaScript | Заголовок передаёт `de-DE`, а `navigator.languages` всё ещё содержит `en-GB` |
| Локаль `Intl` | Форматирование дат, чисел и валют | Даты выводятся как `MM/DD/YYYY` при заявленной европейской локали |

В согласованном профиле заголовок `Accept-Language`, массив `navigator.languages` и `navigator.language` соответствуют региону прокси.

## Как сервис связывает IP-адрес с часовым поясом?

Когда запрос доходит до сервера, сайт проверяет публичный IP-адрес по базам геолокации вроде MaxMind GeoIP или IP2Location. Эти базы сопоставляют диапазон IP со страной, городом и ожидаемым часовым поясом IANA.

Если IP выходит в Варшаве (`Europe/Warsaw`), а браузер сообщает `America/Chicago` или `Asia/Tokyo`, сервер сразу видит, что сетевой адрес и часы устройства находятся в разных частях света.

## Почему перевод часов на летнее время вызывает скрытые конфликты?

Подобрать только часовое смещение от UTC недостаточно, потому что разные страны переводят часы в разные даты либо не используют летнее время (DST) вовсе.

- Две зоны могут совпадать зимой — например, `America/New_York` и `America/Bogota` обе имеют UTC-5 — но летом разойтись на час, когда Нью-Йорк переходит на UTC-4, а Богота остаётся в UTC-5.
- Страны Южного полушария вроде `America/Sao_Paulo` или `Australia/Sydney` имеют собственные правила и даты перевода стрелок.
- Подмена `getTimezoneOffset()` фиксированным числом без актуальной таблицы правил IANA часто расходится с `Intl.DateTimeFormat().resolvedOptions().timeZone` или даёт ошибку в дни весеннего и осеннего перехода.

Использование точной зоны IANA для точки выхода прокси гарантирует, что и имя пояса, и сезонное смещение остаются верными весь год.

## Как согласовать IP, часовой пояс и язык в профиле?

Задавайте часовой пояс и языки профиля по точке выхода его прокси, а не оставляйте системные настройки вашего компьютера. В Mirage при выборе прокси часовой пояс, язык и координаты заполняются автоматически после проверки выхода, а при ручном вводе редактор предупредит о противоречии. Подробнее в статье [Как настроить прокси в профиле браузера](/blog/proxy-in-browser-profile/), а проверить текущую сессию можно на [/check/](/check/).

## Откуда эти факты?

- [Intl.DateTimeFormat.prototype.resolvedOptions(), MDN Web Docs](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/DateTimeFormat/resolvedOptions)
- [Date.prototype.getTimezoneOffset(), MDN Web Docs](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/getTimezoneOffset)
- [Accept-Language header, MDN Web Docs](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Accept-Language)
- [RFC 9110: HTTP Semantics, IETF](https://www.rfc-editor.org/rfc/rfc9110.html)
