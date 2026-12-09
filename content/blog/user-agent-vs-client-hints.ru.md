---
slug: "user-agent-vs-client-hints"
title: "User-Agent и Client Hints: в чём разница и почему заметен конфликт?"
seoTitle: "User-Agent и Client Hints: в чём разница и конфликт?"
description: "Чем строка User-Agent отличается от заголовков Client Hints и navigator.userAgentData, почему их нет в Firefox и к чему приводит неполная подмена."
answer: "User-Agent это устаревшая текстовая строка в заголовках HTTP и JavaScript, которую современные браузеры сокращают и замораживают. Client Hints в Chromium передают те же сведения в виде отдельных заголовков Sec-CH-UA и объекта navigator.userAgentData. Подмена только одного слоя создаёт явное противоречие, которое сайты сразу замечают."
updated: "2026-12-06"
published: "2026-12-06"
tags: ["basics", "fingerprint"]
author: "Mirage Browser"
---

## В чём разница между User-Agent и Client Hints?

Оба механизма сообщают серверу и скриптам, какой браузер и какая система открыли страницу, но устроены по-разному.

| Параметр | Обычный `User-Agent` | User-Agent Client Hints |
|---|---|---|
| Передача в HTTP | Одна текстовая строка `User-Agent` в каждом запросе | Набор заголовков: `Sec-CH-UA`, `Sec-CH-UA-Mobile`, `Sec-CH-UA-Platform` |
| Доступ в JavaScript | `navigator.userAgent` и `navigator.platform` | Объект `navigator.userAgentData` |
| Подробные поля | Передаются пассивно в одной строке | Отдаются только по запросу через `Accept-CH` или `getHighEntropyValues()` |
| Дополнительные данные | Сборка ОС и модель в старых строках | `Sec-CH-UA-Model`, `Sec-CH-UA-Platform-Version`, `Sec-CH-UA-Arch` |

Поскольку Client Hints делят данные на базовые и подробные, сайты могут одновременно проверять и сетевые заголовки, и свойства JavaScript.

## Зачем браузеры сокращают строку User-Agent?

Долгое время заголовок `User-Agent` передавал точную версию ОС, разрядность процессора и модель устройства в каждом сетевом запросе. Это позволяло пассивно различать устройства даже без запуска скриптов.

Современные браузеры на базе Chromium замораживают часть `User-Agent` в сокращённом виде — например, фиксируя версию Windows на `Windows NT 10.0` — и убирают детали вроде модели устройства в отдельные заголовки Client Hints.

## Как Chromium и Firefox ведут себя с Client Hints?

Браузеры на базе Chromium отправляют заголовки `Sec-CH-UA` по умолчанию и поддерживают `navigator.userAgentData`. В Firefox эти заголовки и `navigator.userAgentData` намеренно не реализованы, так как Mozilla считает их дополнительным каналом для снятия отпечатка.

Из-за этого возникает чёткая проверка движка:

- Если в `User-Agent` указан Chrome, сайт ожидает увидеть `navigator.userAgentData` и заголовки `Sec-CH-UA`.
- Если в `User-Agent` указан Firefox, значение `navigator.userAgentData` должно быть `undefined`, а заголовков `Sec-CH-UA` быть не должно.

Строка Chrome поверх движка Firefox — или наоборот — сразу выдаёт несоответствие. Подробнее о различиях ядер читайте в статье [Ядро Firefox или Chromium в антидетект-браузере: что выбрать?](/blog/firefox-vs-chromium-core/).

## Какие ошибки возникают при подмене только одного слоя?

Частичная подмена легко выявляется при сверке заголовков и свойств браузера:

1. Изменение HTTP-заголовка `User-Agent` через прокси или расширение, пока `navigator.userAgent` в JavaScript показывает настоящий браузер.
2. Подмена `navigator.userAgent` в скриптах без обновления `Sec-CH-UA-Platform`, `Sec-CH-UA-Model` и `navigator.userAgentData.platform`.
3. Разные основные версии браузера в строке `User-Agent` и в `Sec-CH-UA` или `Sec-CH-UA-Full-Version-List`.
4. Несовпадение `navigator.platform` (например, `MacIntel` или `Linux x86_64`) с системой Windows, заявленной в заголовках.

Сетевые заголовки, свойства JavaScript и реальное поведение движка должны совпадать полностью.

## Как проверить свои заголовки и Client Hints?

Откройте нашу бесплатную проверку на [/check/](/check/) в нужном браузере или профиле. Она покажет `User-Agent` и `Sec-CH-UA` рядом с платформой, часовым поясом и WebGL и ничего не сохранит.

## Откуда эти факты?

- [User-Agent Client Hints API, MDN Web Docs](https://developer.mozilla.org/en-US/docs/Web/API/User-Agent_Client_Hints_API)
- [Sec-CH-UA-Platform header, MDN Web Docs](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Sec-CH-UA-Platform)
- [User-Agent Client Hints, WICG Draft Community Group Report](https://wicg.github.io/ua-client-hints/)
