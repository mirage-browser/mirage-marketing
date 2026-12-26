---
slug: "what-is-a-har-file"
title: "Что такое HAR-файл, как его создать и чем открыть?"
description: "Как сохранить HAR-файл в Chrome, Edge, Firefox и Safari, чем его открыть, что в нём лежит и что удалить, прежде чем отправлять файл в поддержку."
answer: "HAR-файл (HTTP Archive, расширение .har) — это журнал всех сетевых запросов страницы в формате JSON: адрес, метод, заголовки, статус, тайминги и часто тело ответа. Чтобы его получить, откройте вкладку Network в инструментах разработчика, повторите проблему и выгрузите журнал. В нём бывают cookies и токены, которые открывают доступ к аккаунтам, поэтому перед отправкой его нужно очистить."
updated: "2026-12-26"
published: "2026-12-05"
tags: ["basics", "debugging", "recordings"]
author: "Mirage Browser"
---

## Как создать HAR-файл в браузере?

Откройте инструменты разработчика до того, как повторите проблему: браузер записывает запросы, только пока они открыты. Названия кнопок ниже даны на английском, в вашем браузере они могут быть переведены.

### Chrome и Edge

1. Откройте страницу и нажмите `F12`, на Mac — `Option+Command+I`.
2. Перейдите на вкладку **Network** («Сеть»). Если проблема проявляется на нескольких страницах, отметьте **Preserve log**.
3. Обновите страницу и повторите проблему.
4. Нажмите **Export HAR (sanitized)** на панели вверху вкладки.

В такой файл не попадают заголовки `Cookie`, `Set-Cookie` и `Authorization`. Если поддержке нужны и они, сначала включите **Settings > Preferences > Network > Allow to generate HAR with sensitive data**. Затем снова нажмите кнопку экспорта и выберите **Export HAR (with sensitive data)**.

### Firefox

1. Нажмите `F12` и перейдите на вкладку **Network** («Сеть»).
2. В меню настроек вкладки включите **Непрерывные логи** (Persist Logs), чтобы новая страница не стирала список.
3. Обновите страницу и повторите проблему.
4. В том же меню выберите **Сохранить всё как HAR** (Save All as HAR).

### Safari

1. Откройте **Safari > Settings > Advanced** и отметьте **Show features for web developers**: появится меню **Develop**.
2. Выберите **Develop > Show Web Inspector** и перейдите на вкладку **Network**.
3. Отметьте **Preserve Log**, обновите страницу и повторите проблему.
4. Нажмите **Export**.

## Чем открыть HAR-файл?

- **Браузером.** Снова откройте вкладку **Network**. В Chrome и Edge нажмите **Import HAR** или перетащите файл в список запросов. В Firefox пункт **Import HAR** находится в меню настроек вкладки, в Safari есть кнопка **Import**.
- **Текстовым редактором.** Внутри обычный JSON, поэтому подойдёт любой редактор. Ищите `status`: коды от 400 и выше — это запросы с ошибкой.
- **Онлайн-просмотрщиком**, например HAR Analyzer от Google. Загружайте туда только такой файл, который не страшно показать постороннему.

## Как устроен формат HAR?

Объект JSON с полем `log`, где перечислены страницы и запросы — записи (entries):

```json
{
  "log": {
    "version": "1.2",
    "entries": [
      {
        "startedDateTime": "2026-12-05T10:15:02.120Z",
        "time": 182,
        "request": { "method": "GET", "url": "https://shop.example/api/orders/10045", "headers": [] },
        "response": { "status": 200, "content": { "mimeType": "application/json" } }
      }
    ]
  }
}
```

Версия 1.2 — та, которой сегодня обмениваются браузеры и инструменты: её сохраняют и открывают Chrome, Edge, Firefox и Safari.

## Для чего нужен HAR-файл?

| Вопрос | Где смотреть |
|---|---|
| Почему страница медленная? | `time` и `timings` каждой записи |
| Какой запрос упал? | `response.status` с кодами 4xx и 5xx |
| Что возвращает API сайта? | URL запроса и содержимое ответа |
| Ушёл ли запрос куда надо? | Хост каждого URL |

## Почему HAR-файлом опасно делиться?

Полная выгрузка записывает заголовки, а в заголовках есть `Cookie` и `Authorization`. С этими значениями любой может действовать на сайте от вашего имени, пока не кончится сессия. Chrome и Edge по умолчанию эти заголовки убирают. Документация Firefox и Safari такого не обещает, поэтому считайте их файлы полными. Токены бывают ещё в адресах и телах запросов, а в ответах встречаются личные данные. Перед отправкой:

1. Удалите заголовки `Cookie`, `Set-Cookie`, `Authorization` и `Proxy-Authorization`, ключи вроде `X-Api-Key` и списки `cookies`, где повторяются те же значения.
2. Удалите токены и пароли из URL, `queryString`, тел запросов и ответов.
3. Оставьте только записи, которые относятся к вопросу.

Как читать такую запись после сбоя скрипта: [отладка автоматизации с помощью HAR](/blog/debug-browser-automation-with-har-and-recordings/).

## Как получить HAR-файл из профиля браузера?

Шаги выше работают в любом профиле браузера. В Mirage повторять проблему не нужно: если профиль записывался, откройте запись, вкладку **API** и нажмите **Сохранить HAR**. Cookies и токены скрыты, пока вы сами их не отметите, а учётные данные видны по имени и типу, но не по значению.

## Что такое карта API?

HAR-файл — плоский список. Если сгруппировать его по методу, хосту и пути, заменив id на заглушки вроде `{id}`, сотни записей превращаются в короткий список эндпоинтов с параметрами и полями. Сравнение двух таких карт показывает, что изменилось на сайте со вчерашнего дня. Mirage строит такую карту по каждой записи и может сохранить её в Markdown для ИИ-агента.

Ещё: [записи сессий](/features/session-recordings/).

## Откуда эти факты?

- [Справка по вкладке Network, Chrome DevTools](https://developer.chrome.com/docs/devtools/network/reference)
- [Справка по вкладке Network, Microsoft Edge DevTools](https://learn.microsoft.com/en-us/microsoft-edge/devtools/network/reference)
- [Панель сетевого монитора, документация Firefox](https://source.firefox.dev/docs/devtools-user/network_monitor/toolbar/index.html)
- [Вкладка Network, WebKit Web Inspector](https://webkit.org/web-inspector/network-tab/)
- [Как включить Web Inspector, WebKit](https://webkit.org/web-inspector/enabling-web-inspector/)
- [HAR Analyzer, Google Admin Toolbox](https://toolbox.googleapps.com/apps/har_analyzer/)
- [HTTP Archive (HAR) format, черновик W3C](https://w3c.github.io/web-performance/specs/HAR/Overview.html)
- [HAR (file format), Wikipedia](https://en.wikipedia.org/wiki/HAR_(file_format))
