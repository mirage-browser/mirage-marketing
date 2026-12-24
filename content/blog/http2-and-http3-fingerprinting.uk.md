---
slug: "http2-and-http3-fingerprinting"
title: "Що таке відбиток HTTP/2 та HTTP/3 (QUIC)?"
description: "Відбиток HTTP/2 та HTTP/3 аналізує кадри SETTINGS, WINDOW_UPDATE, порядок псевдозаголовків і параметри QUIC. Як сервери бачать рушій браузера."
answer: "Відбитки HTTP/2 та HTTP/3 визначають браузер або скрипт за тим, як він відкриває мультиплексоване з'єднання. Сервери перевіряють кадр SETTINGS в HTTP/2, розмір WINDOW_UPDATE і порядок псевдозаголовків, або транспортні параметри QUIC в HTTP/3, оскільки кожен рушій браузера та HTTP-бібліотека має власні типові значення."
updated: "2026-12-06"
published: "2026-12-06"
tags: ["engine", "fingerprint"]
author: "Mirage Browser"
---

## Які сигнали HTTP/2 викривають клієнт?

Щойно завершується TLS і ALPN узгоджує `h2`, клієнт одразу надсилає преамбулу з'єднання HTTP/2 та керівні кадри ще до завершення першого запиту. Пасивний відбиток HTTP/2, уперше описаний у дослідженні Akamai на Black Hat 2017 року, аналізує чотири елементи цього стартового обміну:

- **Порядок і значення кадра `SETTINGS`**: параметри на кшталт `HEADER_TABLE_SIZE`, `ENABLE_PUSH`, `MAX_CONCURRENT_STREAMS`, `INITIAL_WINDOW_SIZE`, `MAX_FRAME_SIZE` та `MAX_HEADER_LIST_SIZE` різняться і набором, і числовими значеннями в Chrome, Firefox, Safari та HTTP-клієнтах.
- **Приріст `WINDOW_UPDATE`**: початкове збільшення вікна керування потоком одразу після `SETTINGS` (наприклад, `15663105` у десктопному Chrome проти `12517377` у Firefox).
- **Кадри `PRIORITY`**: старіші або окремі реалізації надсилають явні дерева залежностей потоків, тоді як інші пропускають їх або використовують розширювані пріоритети RFC 9218.
- **Порядок псевдозаголовків**: послідовність `:method`, `:authority`, `:scheme` та `:path` у кадрах `HEADERS`.

## Чому порядок псевдозаголовків важливий?

У HTTP/2 та HTTP/3 метод, хост, схема й шлях кодуються як псевдозаголовки, а не звичайний текстовий рядок запиту. Різні рушії браузерів передають їх у жорстко заданому порядку:

| Рушій | Порядок псевдозаголовків |
|---|---|
| Chromium (Chrome, Edge) | `:method`, `:authority`, `:scheme`, `:path` |
| Gecko (Firefox) | `:method`, `:path`, `:authority`, `:scheme` |
| WebKit (Safari) | `:method`, `:scheme`, `:path`, `:authority` |

Якщо профіль надсилає заголовок `User-Agent` від Chrome, але кадр HTTP/2 приходить із порядком Firefox `:method, :path, :authority, :scheme` та його `INITIAL_WINDOW_SIZE`, сервер бачить розбіжність із першого ж запиту.

## Як працює відбиток HTTP/3 та QUIC?

HTTP/3 замінює TCP і TLS-поверх-TCP на QUIC поверх UDP. Замість окремого TCP-рукостискання пакет клієнта QUIC `Initial` несе зашифрований TLS `ClientHello` разом із транспортними параметрами QUIC з RFC 9000:

- Ліміти керування потоком, як-от `initial_max_data`, `initial_max_stream_data_bidi_local` і `initial_max_streams_bidi`.
- `max_idle_timeout`, `max_udp_payload_size` та `ack_delay_exponent`.
- Додаткові розширення QUIC на зразок `disable_active_migration` або grease-бітів, а також кадр HTTP/3 `SETTINGS` (`QPACK_MAX_TABLE_CAPACITY`, `MAX_FIELD_SECTION_SIZE`) у керівному потоці.

Як і кадри HTTP/2, ці числа надходять безпосередньо зі стеку QUIC кожного рушія браузера (наприклад, `quiche` у Chromium чи `neqo` у Firefox) і не змінюються через JavaScript на сторінці.

## Чи може скрипт або проксі заголовків імітувати стек HTTP/2 чи HTTP/3?

Звичайні HTTP-клієнти — Python `httpx`, Node `undici` або Go `net/http` — жорстко задають власні параметри `SETTINGS`, розміри вікон і кодувальники заголовків. Редагування заголовків запиту чи ін'єкція JavaScript не змінюють структуру кадрів або параметри QUIC. Навіть спеціалізовані бібліотеки імітації копіюють лише статичний знімок і швидко застарівають, бо браузери оновлюються кожні кілька тижнів.

## Навіщо для мережевих відбитків потрібні справжні рушії браузерів?

Запуск справжнього рушія браузера автоматично узгоджує TLS, HTTP/2, HTTP/3 і JavaScript, оскільки всі чотири шари зібрані з однієї кодової бази. У [ядрах браузера Mirage](/features/browser-cores/) профілі Firefox працюють на скомпільованому рушії Firefox (Camoucat, раніше Camoufox), а не на оболонці під виглядом Chrome, а ядро Chromium у розробці використовує власний мережевий стек Chromium. Як узгоджують рівні TLS, HTTP і JS, докладніше описано у статті [Що таке TLS-відбиток (JA3 і JA4)?](/blog/what-is-tls-and-ja4-fingerprinting/).

## Звідки ці факти?

- [RFC 9113: HTTP/2, IETF](https://datatracker.ietf.org/doc/html/rfc9113)
- [RFC 9114: HTTP/3, IETF](https://datatracker.ietf.org/doc/html/rfc9114)
- [RFC 9000: QUIC: мультиплексований і захищений транспорт поверх UDP, IETF](https://datatracker.ietf.org/doc/html/rfc9000)
- [Пасивне зняття відбитків клієнтів HTTP/2, Black Hat Europe 2017](https://www.blackhat.com/docs/eu-17/materials/eu-17-Shuster-Passive-Fingerprinting-Of-HTTP2-Clients-wp.pdf)
