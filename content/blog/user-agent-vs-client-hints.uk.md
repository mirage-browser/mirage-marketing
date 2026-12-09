---
slug: "user-agent-vs-client-hints"
title: "User-Agent і Client Hints: у чому різниця й де конфлікт?"
description: "Чим рядок User-Agent відрізняється від Client Hints і navigator.userAgentData, чому їх немає у Firefox і чому часткова підміна одразу помітна."
answer: "User-Agent — це застарілий текстовий рядок у заголовках HTTP та JavaScript, який сучасні браузери скорочують і заморожують. Client Hints у Chromium передають ці дані у структурованих заголовках Sec-CH-UA та об'єкті navigator.userAgentData. Підміна лише одного шару створює суперечність, яку сайти одразу помічають."
updated: "2026-12-06"
published: "2026-12-06"
tags: ["basics", "fingerprint"]
author: "Mirage Browser"
---

## У чому різниця між User-Agent і Client Hints?

Обидва механізми повідомляють серверу та скриптам, який браузер і яка платформа відкрили сторінку, але передають ці відомості по-різному.

| Аспект | Звичайний `User-Agent` | User-Agent Client Hints |
|---|---|---|
| Передача в HTTP | Один заголовок `User-Agent` у кожному запиті | Структуровані заголовки: `Sec-CH-UA`, `Sec-CH-UA-Mobile`, `Sec-CH-UA-Platform` |
| Доступ у JavaScript | `navigator.userAgent` і `navigator.platform` | Об'єкт `navigator.userAgentData` |
| Детальні поля | Вбудовані пасивно в одному рядку | Надсилаються лише за запитом через `Accept-CH` або `getHighEntropyValues()` |
| Приклади додаткових полів | Збірка ОС і модель у старіших рядках | `Sec-CH-UA-Model`, `Sec-CH-UA-Platform-Version`, `Sec-CH-UA-Arch` |

Оскільки Client Hints розділяють базові відомості про бренд і високоентропійні значення на кшталт точної версії ОС чи архітектури, сайти можуть одночасно перевіряти і HTTP-запити, і об'єкти JavaScript.

## Чому браузери скорочують рядок User-Agent?

Десятиліттями заголовок `User-Agent` передавав точний випуск ОС, розрядність процесора та модель пристрою в кожному запиті. Це полегшувало пасивне відстеження без жодного рядка JavaScript.

Сучасні браузери на базі Chromium заморожують частину `User-Agent` у скороченому вигляді — наприклад, фіксують Windows на `Windows NT 10.0` або фіксують мінорні номери версій — і виносять необов'язкові деталі за окремі запити Client Hints.

## Чим відрізняється поведінка Chromium і Firefox щодо Client Hints?

Браузери на базі Chromium надсилають заголовки `Sec-CH-UA` за замовчуванням і відкривають `navigator.userAgentData`. Firefox навмисно не реалізує ані `navigator.userAgentData`, ані заголовки запиту `Sec-CH-UA`, оскільки Mozilla вважає їх додатковою поверхнею для зняття відбитка.

Це створює чітку перевірку рушія:

- Якщо профіль заявляє Chrome у `User-Agent`, сайт очікує побачити `navigator.userAgentData` і заголовки `Sec-CH-UA`.
- Якщо профіль заявляє Firefox, `navigator.userAgentData` має дорівнювати `undefined`, а заголовків `Sec-CH-UA` не повинно бути.

Поставити User-Agent від Chrome на ядро Firefox — або навпаки — означає миттєво провалити перевірку рушія. Докладніше про відмінності читайте у статті [Ядро Firefox чи Chromium в антидетект-браузері: що обрати?](/blog/firefox-vs-chromium-core/).

## Які помилки виникають при підміні лише одного шару?

Часткова підміна — один із найпростіших для виявлення сигналів:

1. Зміна HTTP-заголовка `User-Agent` через проксі чи розширення, тоді як `navigator.userAgent` у JavaScript усе ще повідомляє справжній браузер.
2. Зміна `navigator.userAgent` у JavaScript без оновлення `Sec-CH-UA-Platform`, `Sec-CH-UA-Model` або `navigator.userAgentData.platform`.
3. Різна основна версія браузера в `User-Agent` та в заголовках `Sec-CH-UA` і `Sec-CH-UA-Full-Version-List`.
4. Значення `navigator.platform` на кшталт `MacIntel` або `Linux x86_64`, коли заголовки заявляють Windows.

Кожен шар — HTTP-заголовки, властивості JavaScript і поведінка рушія — має розповідати ту саму історію.

## Як перевірити, які заголовки й підказки отримує сайт?

Відкрийте нашу безкоштовну перевірку на сторінці [/check/](/check/) у браузері або профілі, який хочете перевірити. Вона зіставляє значення `User-Agent` і `Sec-CH-UA` разом із платформою, часовим поясом і даними WebGL, не зберігаючи жодних відомостей.

## Звідки ці факти?

- [User-Agent Client Hints API, MDN Web Docs](https://developer.mozilla.org/en-US/docs/Web/API/User-Agent_Client_Hints_API)
- [Заголовок Sec-CH-UA-Platform, MDN Web Docs](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Sec-CH-UA-Platform)
- [User-Agent Client Hints, WICG Draft Community Group Report](https://wicg.github.io/ua-client-hints/)
