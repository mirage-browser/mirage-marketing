---
slug: "cdp-vs-webdriver-bidi"
title: "CDP и WebDriver BiDi: как устроена автоматизация Firefox и Chromium?"
seoTitle: "CDP и WebDriver BiDi: автоматизация Firefox и Chromium"
description: "Чем Chrome DevTools Protocol отличается от W3C WebDriver BiDi и как Playwright, Puppeteer и Selenium работают с профилями Firefox и Chromium."
answer: "Chrome DevTools Protocol — протокол отладки только для Chromium, а W3C WebDriver BiDi — кросс-браузерный стандарт, который поддерживают и Firefox, и Chromium. Playwright работает с Firefox через собственный протокол, тогда как Puppeteer по CDP и Selenium через debuggerAddress рассчитаны на Chromium. Для постоянных профилей протокол скрипта должен совпадать с ядром."
updated: "2026-12-08"
published: "2026-12-08"
tags: ["automation", "engine"]
author: "Mirage Browser"
---

## В чём разница между CDP и WebDriver BiDi?

Оба протокола открывают постоянное соединение WebSocket с браузером, чтобы скрипт мог управлять страницами и сразу получать события: сетевые запросы, сообщения консоли и изменения DOM. Главное отличие — кто развивает протокол и какие движки его поддерживают.

| | Chrome DevTools Protocol (CDP) | W3C WebDriver BiDi |
|---|---|---|
| Стандарт | Проект Chromium, меняется от версии к версии | Спецификация W3C для разных производителей |
| Поддержка браузеров | Chromium и браузеры на его основе | Firefox (Gecko) и Chromium |
| Стабильность | Быстро развивается, экспериментальные методы меняются | Версионируемый стандарт с акцентом на совместимость |
| Основные клиенты | DevTools, Puppeteer, Playwright `connectOverCDP` | Клиенты WebDriver, Selenium BiDi, современный Puppeteer |

CDP появился как внутренний протокол Chrome DevTools. Он даёт прямой доступ к деталям движков Blink и V8, поэтому новые возможности появляются в нём первыми, но отдельные команды и поля нередко меняются между релизами. WebDriver BiDi объединяет классический W3C WebDriver с двусторонними событиями по WebSocket, позволяя запускать один сценарий и в Firefox, и в Chromium.

## Почему Firefox и Chromium автоматизируются по-разному?

В движок Chromium протокол CDP встроен напрямую, а WebDriver BiDi поддерживается через ChromeDriver и флаги браузера. Firefox работает на движке Gecko, в котором нет полной реализации CDP: вместо этого Mozilla развивает в Firefox нативный классический WebDriver и W3C WebDriver BiDi.

В Mirage эта граница движков определяет способ подключения скриптов. Текущее ядро Mirage основано на Firefox и проекте Camoucat (ранее Camoufox), а ядро на базе Chromium находится в разработке. Подробнее о различиях движков читайте на странице [ядра браузера](/features/browser-cores/).

## Почему Playwright работает с Firefox, а инструменты CDP — с Chromium?

Playwright не опирается на сырой CDP для кросс-браузерной работы. Команда Playwright поддерживает пропатченные сборки Firefox, WebKit и Chromium и общается с ними по собственному протоколу RPC через `browserType.connect()`. Благодаря этому один и тот же код Playwright управляет профилями и на Firefox, и на Chromium.

Для ситуаций, когда нужен именно Chromium, в Playwright есть `chromium.connectOverCDP()`. Этот метод работает только с Chromium и даёт меньше гарантий протокола, чем нативный `connect()`.

Puppeteer изначально строился вокруг CDP и был привязан к Chromium. Позже в Puppeteer добавили поддержку WebDriver BiDi для Firefox и Chrome, но существующие скрипты подключения через `browserWSEndpoint` в менеджерах профилей обычно ожидают именно адрес CDP в Chromium. Похожая картина в Selenium: опция `debuggerAddress` подключает ChromeDriver к запущенному Chromium по CDP, а кросс-браузерные двусторонние события приходят через WebDriver BiDi.

## Как выбор протокола влияет на постоянные профили браузера?

Когда тест-раннер запускает чистый браузер с нуля, он создаёт пустой временный каталог со стандартными параметрами устройства. При работе с постоянными профилями порядок обратный: менеджер запускает профиль с сохранёнными cookies, прокси и настройками устройства, а скрипту передаёт адрес подключения.

С помощью [SDK для автоматизации](/features/automation-sdk/) Mirage сам подбирает нужный клиент Playwright под ядро профиля:

```ts
import { Mirage } from "@mirage-browser/sdk";

const mirage = new Mirage();
const profile = await mirage.profiles.find("QA Germany");
const { browser, context } = await mirage.profiles.connect(profile!.id);
const page = context.pages()[0] ?? (await context.newPage());
await page.goto("https://example.com");
await browser.close(); // отключает скрипт, но оставляет профиль открытым
```

Для профилей на базе Chrome Mirage также возвращает адрес CDP для Puppeteer и `debuggerAddress` для Selenium. Профили на Firefox принимают только Playwright. Подробнее о схеме подключения и совпадении версий рассказано в статье [как подключить Playwright к профилю браузера](/blog/connect-playwright-to-browser-profile/).

## Какие команды протокола ломают согласованность профиля?

Низкоуровневые протоколы вроде CDP позволяют скрипту прямо посреди сессии переопределить `User-Agent`, размеры окна, геолокацию, часовой пояс или прокси. В постоянном профиле такие подмены создают расхождение между тем, что возвращает JavaScript, что уходит в HTTP-заголовках и что видно на выходе прокси.

В профилях Chrome Mirage блокирует команды протокола, меняющие параметры личности или прокси, и спокойно пропускает остальной сценарий дальше.

## Как выбрать стек автоматизации под свои задачи?

1. Выбирайте **Playwright (`connect`)**, если нужен единый API для профилей Firefox и Chromium с автоожиданиями и удобными локаторами.
2. Оставляйте **Puppeteer (`connect`)** или **Selenium (`debuggerAddress`)** только для проектов на Chromium, где переписывать готовые тесты невыгодно.
3. Следите за **W3C WebDriver BiDi**, если ваша команда уже использует Selenium и хочет получать события сети и консоли без привязки к CDP.

## Откуда эти факты?

- [Спецификация W3C WebDriver BiDi](https://w3c.github.io/webdriver-bidi/)
- [Документация Chrome DevTools Protocol](https://chromedevtools.github.io/devtools-protocol/)
- [API BrowserType, документация Playwright](https://playwright.dev/docs/api/class-browsertype)
- [Поддержка WebDriver BiDi, документация Puppeteer](https://pptr.dev/webdriver-bidi)
