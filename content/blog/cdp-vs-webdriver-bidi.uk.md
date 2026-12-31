---
slug: "cdp-vs-webdriver-bidi"
title: "CDP і WebDriver BiDi: як автоматизуються Firefox і Chromium?"
description: "Чим Chrome DevTools Protocol відрізняється від W3C WebDriver BiDi і як Playwright, Puppeteer та Selenium працюють із профілями Firefox і Chromium."
answer: "Chrome DevTools Protocol — протокол відлагодження лише для Chromium, а W3C WebDriver BiDi — кросбраузерний стандарт для Firefox і Chromium. Playwright працює з Firefox через власний протокол, тоді як Puppeteer через CDP і Selenium через debuggerAddress орієнтовані на Chromium. Для постійних профілів протокол скрипту має збігатися з ядром."
updated: "2026-12-08"
published: "2026-12-08"
tags: ["automation", "engine"]
author: "Mirage Browser"
---

## У чому різниця між CDP і WebDriver BiDi?

Обидва протоколи відкривають постійне з'єднання WebSocket із браузером, щоб скрипти могли керувати сторінками й одразу отримувати події: мережеві запити, повідомлення консолі та зміни DOM. Різниця полягає в тому, хто розвиває стандарт і які рушії його підтримують.

| | Chrome DevTools Protocol (CDP) | W3C WebDriver BiDi |
|---|---|---|
| Стандарт | Проєкт Chromium, версіонується під релізи | Специфікація W3C для різних виробників |
| Підтримка браузерів | Chromium і браузери на його основі | Firefox (Gecko) і Chromium |
| Стабільність | Швидкі домени, експериментальні методи часто змінюються | Версіонований стандарт із фокусом на сумісність |
| Основні клієнти | DevTools, Puppeteer, Playwright `connectOverCDP` | Клієнти WebDriver, Selenium BiDi, сучасний Puppeteer |

CDP починався як внутрішній мережевий протокол для Chrome DevTools. Оскільки він відкриває прямі механізми Blink і V8, нові можливості браузера з'являються там першими, але домени й параметри можуть змінюватися між версіями Chromium. WebDriver BiDi поєднує класичну модель W3C WebDriver із двобічними подіями через WebSocket, щоб команди могли запускати один скрипт у Firefox і Chromium без обхідних костилів.

## Чому Firefox і Chromium автоматизуються по-різному?

Chromium постачає CDP безпосередньо в рушії, а також підтримує WebDriver BiDi через ChromeDriver або прапорці запуску браузера. Firefox працює на рушії Gecko, де немає реалізації CDP: натомість Mozilla вбудовує класичний WebDriver і W3C WebDriver BiDi безпосередньо у Firefox.

У Mirage ця межа між рушіями визначає спосіб підключення скрипту. Поточне ядро Mirage засноване на Firefox і побудоване на Camoucat (раніше Camoufox), а ядро на базі Chrome перебуває в розробці. Порівняти вплив кожного рушія на розширення та скрипти можна на сторінці [ядра браузера](/features/browser-cores/).

## Чому Playwright підтримує Firefox, а інструменти CDP орієнтовані на Chromium?

Playwright не покладається на сирий CDP для кросбраузерного керування. Натомість команда Playwright підтримує патчені збірки Firefox і WebKit поряд із Chromium та спілкується з ними власним RPC-протоколом через `browserType.connect()`. Саме тому один код Playwright стабільно працює з профілями і Firefox, і Chromium.

Playwright також надає `chromium.connectOverCDP()`, який говорить напряму по CDP з екземпляром Chromium. Ця точка підключення працює лише з Chromium і дає менше гарантій, ніж нативний протокол Playwright.

Puppeteer спочатку говорив лише через CDP, що прив'язувало його до Chromium. Сучасний Puppeteer додав підтримку WebDriver BiDi для Firefox і Chrome, проте наявні скрипти, які підключаються через `browserWSEndpoint` у менеджерах профілів, зазвичай очікують саме WebSocket-адресу CDP на Chromium. У Selenium схожий поділ: опція `debuggerAddress` приєднує ChromeDriver до запущеного Chromium через CDP, а кросбраузерні двобічні події використовують WebDriver BiDi.

## Як вибір протоколу впливає на постійні профілі браузера?

Запуск чистого браузера з тест-раннера створює свіжу тимчасову теку зі стандартними параметрами пристрою. Із постійними профілями порядок зворотний: менеджер браузера спочатку запускає профіль зі збереженими cookies, проксі та налаштуваннями пристрою, а потім повертає адресу підключення вашому скрипту.

З [SDK для автоматизації](/features/automation-sdk/) Mirage автоматично обирає потрібний клієнт Playwright під ядро профілю:

```ts
import { Mirage } from "@mirage-browser/sdk";

const mirage = new Mirage();
const profile = await mirage.profiles.find("QA Germany");
const { browser, context } = await mirage.profiles.connect(profile!.id);
const page = context.pages()[0] ?? (await context.newPage());
await page.goto("https://example.com");
await browser.close(); // від'єднує скрипт, залишаючи профіль відкритим
```

На профілях на базі Chrome Mirage також повертає адресу CDP для Puppeteer і `debuggerAddress` для Selenium. Профілі на Firefox приймають лише Playwright. Схеми підключення та збіг версій описано у статті [Як підключити Playwright до профілю антидетект-браузера?](/blog/connect-playwright-to-browser-profile/).

## Які команди протоколу ламають узгодженість профілю?

Низькорівневі протоколи на кшталт CDP дозволяють скрипту прямо посеред сесії перевизначити user agent, метрики вікна, геолокацію, часовий пояс або проксі. У постійному профілі такі зміни створюють розбіжність між тим, що повідомляє JavaScript, що несуть HTTP-заголовки та що показує вихід проксі в мережі.

Mirage захищає Chrome-профілі від такого розсинхрону, блокуючи команди протоколу, які змінюють ідентичність або налаштування проксі, і пропускаючи решту сценарію без збоїв.

## Як визначитися зі стеком автоматизації?

1. Обирайте **Playwright (`connect`)**, якщо потрібен єдиний API для профілів Firefox і Chromium з автоочікуванням і вбудованими локаторами.
2. Залишайте **Puppeteer (`connect`)** або **Selenium (`debuggerAddress`)** лише для проєктів на Chromium, де переписування наявного коду недоцільне.
3. Стежте за **W3C WebDriver BiDi**, якщо ваша команда покладається на Selenium і хоче отримувати події мережі чи консолі без прив'язки до CDP.

## Звідки ці факти?

- [Специфікація W3C WebDriver BiDi](https://w3c.github.io/webdriver-bidi/)
- [Документація Chrome DevTools Protocol](https://chromedevtools.github.io/devtools-protocol/)
- [API BrowserType, документація Playwright](https://playwright.dev/docs/api/class-browsertype)
- [Підтримка WebDriver BiDi, документація Puppeteer](https://pptr.dev/webdriver-bidi)
