---
slug: "timezone-and-language-mismatch"
title: "Чому часовий пояс, мова браузера та IP-адреса мають збігатися?"
description: "Сайти звіряють геолокацію IP з Intl.DateTimeFormat, getTimezoneOffset, Accept-Language і navigator.languages. Чому невідповідності одразу помітні."
answer: "Сайти порівнюють країну й регіон вашої IP-адреси з часом і мовами, які повідомляє браузер. Якщо проксі виходить у Німеччині, а виклики Intl.DateTimeFormat, getTimezoneOffset або заголовок Accept-Language вказують на іншу країну чи зміщення, антифрод-системи одразу позначають цю суперечність."
updated: "2026-12-06"
published: "2026-12-06"
tags: ["basics", "fingerprint", "proxy"]
author: "Mirage Browser"
---

## Як сайти зчитують часовий пояс браузера?

Будь-яка сторінка може прочитати ваш локальний часовий пояс двома стандартними викликами JavaScript без запиту дозволу:

- `Intl.DateTimeFormat().resolvedOptions().timeZone` повертає іменовану зону IANA, наприклад `Europe/Berlin` або `America/New_York`.
- `Date.prototype.getTimezoneOffset()` повертає різницю у хвилинах між UTC і місцевим часом — від'ємну для зон на схід від UTC (наприклад, `-120` для UTC+2) і додатну на захід від UTC.

Обидва значення мають узгоджуватися одне з одним, а також із точкою виходу мережі.

## Як сайти перевіряють мовні налаштування?

Мови надходять двома окремими каналами, які сайти порівнюють між собою:

| Канал | Звідки зчитується | Як виглядає невідповідність |
|---|---|---|
| `Accept-Language` | HTTP-заголовок запиту до сервера | IP проксі розташований у Японії, а HTTP просить лише `en-US` або `uk-UA` |
| `navigator.languages` | Масив бажаних локалей у JavaScript | HTTP-заголовок передає `de-DE`, а `navigator.languages` усе ще містить `en-GB` |
| Локаль `Intl` за замовчуванням | Форматування чисел, дат і валют | Дати виводяться як `MM/DD/YYYY` у профілі з європейською локаллю |

В узгодженому профілі заголовок `Accept-Language`, масив `navigator.languages` і `navigator.language` відповідають регіону проксі.

## Як сайти зіставляють IP-адресу з часовим поясом?

Коли запит потрапляє на сервер, сайт перевіряє публічну IP-адресу в базах геолокації на кшталт MaxMind GeoIP або IP2Location. Ці бази пов'язують діапазон IP із країною, містом і очікуваним часовим поясом IANA.

Якщо IP виходить у Варшаві (`Europe/Warsaw`), а браузер повідомляє `America/Chicago` або `Asia/Tokyo`, сервер одразу бачить, що мережеве розташування й годинник пристрою не збігаються.

## Чому перехід на літній час спричиняє приховані розбіжності?

Зіставити лише зсув від UTC у годинах недостатньо, бо регіони переводять стрілки в різні дати або взагалі не використовують літній час (DST).

- Дві зони можуть мати однаковий зимовий зсув, як-от `America/New_York` і `America/Bogota` з UTC-5, але влітку розходитися на годину, коли Нью-Йорк переходить на UTC-4, а Богота лишається в UTC-5.
- Зони Південної півкулі, як-от `America/Sao_Paulo` чи `Australia/Sydney`, переводять час інакше, ніж Європа та Північна Америка, або припинили переведення в певні роки.
- Інструмент, який підміняє `getTimezoneOffset()` статичним числом без повних правил переходів IANA, часто залишає в `Intl.DateTimeFormat().resolvedOptions().timeZone` невірну зону або дає хибний зсув у дні весняного й осіннього переведення.

Використання справжньої зони IANA для точки виходу проксі гарантує, що і назва зони, і сезонні зсуви DST залишаються точними цілий рік.

## Як узгодити IP, часовий пояс і мову в профілі браузера?

Задавайте часовий пояс і список мов профілю за точкою виходу його проксі, а не залишайте системні параметри комп'ютера чи випадкові значення. У Mirage призначення проксі автоматично заповнює часовий пояс, мови й координати за перевіркою вихідного IP і попереджає, якщо ручні параметри суперечать проксі. Дивіться [Як налаштувати проксі в профілі браузера](/blog/proxy-in-browser-profile/) або перевірте живу сесію на [/check/](/check/).

## Звідки ці факти?

- [Intl.DateTimeFormat.prototype.resolvedOptions(), MDN Web Docs](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/DateTimeFormat/resolvedOptions)
- [Date.prototype.getTimezoneOffset(), MDN Web Docs](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/getTimezoneOffset)
- [Заголовок Accept-Language, MDN Web Docs](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Accept-Language)
- [RFC 9110: HTTP Semantics, IETF](https://www.rfc-editor.org/rfc/rfc9110.html)
