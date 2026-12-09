---
slug: "where-browser-stores-session-cookies-indexeddb"
title: "Где браузер хранит сессию кроме cookies: localStorage и IndexedDB?"
seoTitle: "Где браузер хранит сессию: cookies, localStorage, IndexedDB"
description: "Кроме cookies: localStorage, sessionStorage, IndexedDB, Service Workers, Cache API и OPFS. Почему импорт одного JSON с cookies теряет токены SPA и MFA."
answer: "Современные сайты делят сессию между HTTP cookies (включая HttpOnly), localStorage, sessionStorage, IndexedDB, Service Workers с Cache API и Origin Private File System. Импорт одного JSON-файла cookies не переносит эти хранилища, из-за чего теряются токены SPA или привязка устройства MFA, которые сохраняет полный перенос профиля."
published: "2026-12-08"
updated: "2026-12-08"
tags: ["cookies", "basics"]
author: "Mirage Browser"
---

## Что остаётся в HTTP cookies, а что хранится отдельно?

Классические сайты с серверным рендерингом держали весь вход в одном HTTP cookie, который сервер выдавал через заголовок `Set-Cookie`. Если у cookie стоял флаг `HttpOnly`, скрипты страницы не могли его прочитать, а браузер сам прикреплял его к подходящим запросам.

Современные одностраничные приложения (SPA) и веб-платформы распределяют сессию и доверие к устройству между несколькими изолированными хранилищами браузера в пределах источника (origin):

| Механизм хранения | Какие данные сессии там лежат | Попадает в экспорт JSON/Netscape cookies? |
|---|---|---|
| HTTP Cookies (включая `HttpOnly`) | Идентификаторы сессий, CSRF-токены, серверные cookies входа | Да |
| `localStorage` | JWT-токены доступа и обновления, настройки пользователя, флаги интерфейса | Нет |
| `sessionStorage` | Временные верификаторы OAuth PKCE на вкладку, состояние пошаговых форм | Нет |
| `IndexedDB` | Ключи шифрования, токены Firebase/Cognito, офлайн-базы, записи устройства MFA | Нет |
| Service Workers и Cache API | Офлайн-оболочки, кешированные ответы API, подписки Push API | Нет |
| Origin Private File System (OPFS) | Крупные бинарные данные приложений, базы SQLite на WebAssembly | Нет |

## Как localStorage и sessionStorage удерживают токены?

Оба хранилища относятся к Web Storage API и сохраняют строковые пары ключ-значение для каждого источника (схема + хост + порт):

- **`localStorage`** переживает перезапуски браузера, пока сайт или пользователь не очистят данные. Многие клиенты OAuth2 и SPA-фреймворки записывают туда access- и refresh-токены, идентификаторы рабочего пространства и клиентские метки «запомнить это устройство».
- **`sessionStorage`** живёт только пока открыта конкретная вкладка или окно. Там обычно лежат временные параметры `state` и PKCE во время редиректов входа или несохранённые черновики.

Поскольку эти значения не отправляются автоматически в HTTP-заголовках, ни расширение, читающее `document.cookie`, ни выгрузка базы cookies их не захватывают.

## Что веб-приложения складывают в IndexedDB и OPFS?

Когда веб-приложению нужны структурированные объекты, бинарные блоки или криптографические ключи — например неизвлекаемые объекты `CryptoKey` из Web Crypto API — оно использует `IndexedDB` вместо `localStorage`. Ряд SDK авторизации (включая Firebase Auth и веб-модули привязки устройства) сохраняют refresh-токены и идентификаторы устройства именно в хранилищах объектов IndexedDB.

Для более тяжёлого локального состояния современные приложения также используют **Origin Private File System (OPFS)** — часто вместе с SQLite в WebAssembly для кеширования целых рабочих пространств или переписок прямо внутри каталога профиля. Ничто из этого не умещается в файл Netscape `cookies.txt` или массив JSON с cookies.

## Как Service Workers и Cache API влияют на сессию?

Зарегистрированный Service Worker работает в фоне для конкретного домена, перехватывает сетевые запросы и управляет ресурсами в **Cache API**, а также подписками Push API. Некоторые приложения связывают состояние воркера с кешированными заголовками или очередями запросов, подтверждая, что сессия уже была активна в этом экземпляре браузера. При переносе одних лишь cookies новый профиль остаётся без зарегистрированного воркера и его кеша.

## Почему импорт файла cookies иногда теряет активный вход?

Когда вы экспортируете cookies в JSON, Netscape `cookies.txt` или Base64 — подробнее о них в статье [форматы файлов cookies](/blog/cookie-file-formats/) — переносится только таблица cookies:

1. Вы импортируете `cookies.json` в чистый профиль и открываете сайт.
2. Сервер видит сессионный cookie, **либо** клиентский SPA запускается и ищет свой JWT или токен устройства в `localStorage` / `IndexedDB`.
3. Поскольку в новом профиле эти хранилища пустые, фронтенд считает пользователя неавторизованным, сбрасывает cookie или запрашивает повторный вход и подтверждение MFA.

Файлы cookies по-прежнему удобны для классических сайтов и быстрого импорта через **Ещё › Импорт cookies…** или `mirage cookies import` — смотрите [расширения, cookies и пароли](/features/extensions-cookies-passwords/). Но не стоит ждать, что один файл cookies перенесёт токены из Web Storage или IndexedDB.

## Когда лучше синхронизировать или копировать каталог профиля целиком?

Если аккаунт опирается на токены SPA, привязку устройства в IndexedDB, сохранённые пароли, расширения или длительную сессию MFA, переносите **профиль целиком**, а не отдельные файлы cookies:

- **Между машинами в команде**: используйте сквозную зашифрованную облачную синхронизацию Mirage или зашифрованный экспорт профиля, чтобы вместе переехали cookies, `localStorage`, `IndexedDB`, Service Workers, OPFS и отпечаток устройства.
- **На Linux-сервере или в Docker**: монтируйте постоянный том данных (`mirage-data:/data`) и делайте отдельные резервные копии тома и его ключа устройства, как описано в статье [как запускать профили браузера в Docker](/blog/browser-profiles-in-docker/).

## Откуда эти факты?

- [Web Storage API, MDN Web Docs](https://developer.mozilla.org/en-US/docs/Web/API/Web_Storage_API)
- [IndexedDB API, MDN Web Docs](https://developer.mozilla.org/en-US/docs/Web/API/IndexedDB_API)
- [Service Worker API, MDN Web Docs](https://developer.mozilla.org/en-US/docs/Web/API/Service_Worker_API)
- [Origin private file system, MDN Web Docs](https://developer.mozilla.org/en-US/docs/Web/API/File_System_API/Origin_private_file_system)
