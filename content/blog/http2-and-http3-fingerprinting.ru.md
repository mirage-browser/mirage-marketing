---
slug: "http2-and-http3-fingerprinting"
title: "Что такое HTTP/2 и HTTP/3 (QUIC) fingerprinting?"
description: "Отпечатки HTTP/2 и HTTP/3 строятся по кадрам SETTINGS, WINDOW_UPDATE, порядку псевдозаголовков и параметрам QUIC. Почему важен настоящий движок браузера."
answer: "Отпечатки HTTP/2 и HTTP/3 определяют браузер или скрипт по параметрам сетевого протокола при установке соединения. Серверы проверяют порядок и значения кадра HTTP/2 SETTINGS, размер WINDOW_UPDATE и порядок псевдозаголовков, а в HTTP/3 — транспортные параметры QUIC, которые уникальны для каждого движка и библиотеки."
updated: "2026-12-06"
published: "2026-12-06"
tags: ["engine", "fingerprint"]
author: "Mirage Browser"
---

## Какие сигналы HTTP/2 выдают клиент?

После завершения TLS и согласования протокола `h2` через ALPN клиент сразу отправляет преамбулу HTTP/2 и управляющие кадры ещё до завершения первого запроса. Пассивный отпечаток HTTP/2, описанный исследователями Akamai на Black Hat в 2017 году, анализирует четыре элемента этого обмена:

- **Порядок и значения кадра `SETTINGS`**: параметры вроде `HEADER_TABLE_SIZE`, `ENABLE_PUSH`, `MAX_CONCURRENT_STREAMS`, `INITIAL_WINDOW_SIZE`, `MAX_FRAME_SIZE` и `MAX_HEADER_LIST_SIZE` отличаются по составу и числам у Chrome, Firefox, Safari и HTTP-библиотек.
- **Прирост `WINDOW_UPDATE`**: начальное увеличение окна потока сразу после `SETTINGS` (например, `15663105` в десктопном Chrome против `12517377` в Firefox).
- **Кадры `PRIORITY`**: одни реализации отправляют дерево зависимостей потоков, другие пропускают его или используют схему приоритетов из RFC 9218.
- **Порядок псевдозаголовков**: последовательность `:method`, `:authority`, `:scheme` и `:path` в кадрах `HEADERS`.

## Почему важен порядок псевдозаголовков?

В HTTP/2 и HTTP/3 метод, хост, схема и путь передаются как псевдозаголовки, а не обычной текстовой строкой запроса. Каждый движок браузера отправляет их в жёстко заданном порядке:

| Движок | Порядок псевдозаголовков |
|---|---|
| Chromium (Chrome, Edge) | `:method`, `:authority`, `:scheme`, `:path` |
| Gecko (Firefox) | `:method`, `:path`, `:authority`, `:scheme` |
| WebKit (Safari) | `:method`, `:scheme`, `:path`, `:authority` |

Если профиль передаёт заголовок `User-Agent` от Chrome, но кадр HTTP/2 приходит с порядком `:method, :path, :authority, :scheme` и `INITIAL_WINDOW_SIZE` от Firefox, сервер замечает конфликт с первого же запроса.

## Как работает fingerprinting в HTTP/3 и QUIC?

HTTP/3 переносит транспорт с TCP на протокол QUIC поверх UDP. Начальный пакет QUIC `Initial` передаёт TLS `ClientHello` вместе с транспортными параметрами QUIC, описанными в RFC 9000:

- Лимиты потока: `initial_max_data`, `initial_max_stream_data_bidi_local` и `initial_max_streams_bidi`.
- Таймауты и размеры пакетов: `max_idle_timeout`, `max_udp_payload_size` и `ack_delay_exponent`.
- Флаги вроде `disable_active_migration`, а также кадр `SETTINGS` самого HTTP/3 (`QPACK_MAX_TABLE_CAPACITY`, `MAX_FIELD_SECTION_SIZE`) в управляющем потоке.

Как и кадры HTTP/2, эти числа задаются внутри сетевого стека движка (`quiche` в Chromium или `neqo` в Firefox) и недоступны для изменения из JavaScript на странице.

## Может ли скрипт или подмена заголовков повторить стек HTTP/2 и HTTP/3?

Обычные HTTP-клиенты — Python `httpx`, Node `undici` или Go `net/http` — используют собственные значения `SETTINGS`, размеры окон и кодировщики заголовков. Правка HTTP-заголовков или скрипты на странице не меняют структуру кадров или параметры QUIC. Даже специализированные библиотеки имитации повторяют только статичный снимок и быстро устаревают, пока браузеры выпускают новые версии каждые несколько недель.

## Зачем для сетевых отпечатков нужны настоящие движки браузеров?

Работа на настоящем движке автоматически согласует TLS, HTTP/2, HTTP/3 и JavaScript, потому что все четыре слоя собраны из одного исходного кода. В [ядрах браузера Mirage](/features/browser-cores/) профили Firefox работают на скомпилированном ядре Camoucat (ранее Camoufox), а разрабатываемое ядро Chromium использует собственный стек сети Chromium. Подробнее о связке TLS и JS читайте в статье [Что такое TLS-отпечаток (JA3 и JA4)?](/blog/what-is-tls-and-ja4-fingerprinting/).

## Откуда эти факты?

- [RFC 9113: HTTP/2, IETF](https://datatracker.ietf.org/doc/html/rfc9113)
- [RFC 9114: HTTP/3, IETF](https://datatracker.ietf.org/doc/html/rfc9114)
- [RFC 9000: QUIC: A UDP-Based Multiplexed and Secure Transport, IETF](https://datatracker.ietf.org/doc/html/rfc9000)
- [Passive Fingerprinting of HTTP/2 Clients, Black Hat Europe 2017](https://www.blackhat.com/docs/eu-17/materials/eu-17-Shuster-Passive-Fingerprinting-Of-HTTP2-Clients-wp.pdf)
