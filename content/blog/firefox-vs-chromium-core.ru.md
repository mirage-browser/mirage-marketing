---
slug: "firefox-vs-chromium-core"
title: "Firefox на Chromium или нет? Чем отличаются движки?"
seoTitle: "Firefox на Chromium или нет? Нет, у него свой движок Gecko"
description: "Firefox сделан не на Chromium: у него свой движок Gecko от Mozilla. На Chromium работают Chrome, Edge, Opera и Brave, а Safari на WebKit. Таблица и отличия."
answer: "Нет, Firefox не основан на Chromium. Он работает на Gecko, собственном движке Mozilla, а Chrome, Edge, Opera и Brave сделаны на Chromium с движком Blink. На практике отличаются расширения и инструменты автоматизации, а сайты чаще тестируют в Chrome. В антидетект-браузере выбирайте ядро по инструментам, без которых не можете работать."
updated: "2026-12-26"
published: "2026-12-05"
tags: ["basics", "engine"]
author: "Mirage Browser"
---

## Что такое Chromium?

Chromium — открытый проект браузера от Google и основа Chrome. Его можно запускать и как отдельный браузер; Chrome добавляет к нему медиакодеки, сервисы, привязанные к аккаунту Google, и автоматические обновления. На Chromium сделаны также Edge, Opera, Brave, Vivaldi и Samsung Internet.

## На каком движке работает Firefox?

Firefox рисует страницы движком Gecko, а их скрипты выполняет SpiderMonkey. Оба разрабатывает Mozilla. В Chromium страницы рисует Blink, а скрипты выполняет V8. В справке Mozilla прямо сказано, что Firefox не основан на Chromium и остаётся одним из последних крупных браузеров, о которых это можно сказать.

На iPhone и iPad всё иначе: и Firefox, и Chrome, и остальные браузеры показывают там страницы через WebKit, движок Apple.

## Какие браузеры сделаны на Chromium, а какие нет?

| Браузер | Движок | На базе Chromium? |
|---|---|---|
| Chrome, Edge, Opera, Brave | Blink | Да |
| Firefox, Tor Browser | Gecko | Нет |
| Safari | WebKit | Нет |

Сам Blink когда-то отделился от части WebKit, поэтому у Chromium и Safari общий предок. Gecko к этой линии не относится.

## Чем Firefox и Chromium отличаются на практике?

| | Браузеры на Chromium | Firefox |
|---|---|---|
| Движок JavaScript | V8 | SpiderMonkey |
| Доля на всех устройствах, ноябрь 2026 | У одного Chrome около 70% | Около 2,5% |
| Расширения | Chrome Web Store | Дополнения Firefox |
| Автоматизация | Playwright, Puppeteer, Selenium | Selenium, Puppeteer через WebDriver BiDi, Playwright со своей сборкой |
| Новая мажорная версия | Chrome: каждые две недели с сентября 2026 | Каждые две недели с сентября 2026 |

В обычной работе движок почти незаметен. Разница видна, когда расширение есть только для одного браузера, когда скрипт рассчитан на Chrome DevTools Protocol или когда страницу проверили только в Chrome. Подробнее о протоколах: [CDP и WebDriver BiDi](/blog/cdp-vs-webdriver-bidi/).

## Что лучше, Firefox или Chromium?

Однозначно лучшего нет:

- **Браузер на Chromium** нужен, если вы зависите от расширений из Chrome Web Store, от скриптов на Chrome DevTools Protocol или хотите тот же движок, что у большинства посетителей вашего сайта.
- **Firefox** подойдёт, если вам нужен браузер, который не зависит от движка Google.
- **Держите оба**, если делаете или тестируете сайты: страница, которая работает в Blink, может сломаться в Gecko.

## Ядро Firefox или Chromium в антидетект-браузере: что выбрать?

Антидетект-браузер поставляет изменённую сборку одного из движков, и от неё зависит, какой отпечаток профиль может честно предъявить. Поэтому выбирайте по тому, от чего зависит ваша работа:

1. Выпишите расширения и инструменты автоматизации, без которых не можете работать.
2. Проверьте, что сайты, с которыми вы работаете, нормально ведут себя в этом движке.
3. Решите, нужны ли вам новые профили на этом движке на годы вперёд, и проверьте, что вендор их по-прежнему создаёт.
4. Поработайте неделю на нескольких профилях, прежде чем переносить всё.

Зачем продукту нужны оба: [ядра Firefox и Chromium в Mirage](/blog/antidetect-browser-firefox-and-chromium/).

## Должно ли ядро совпадать с отпечатком?

Да. Профиль, который называет себя Chrome, а работает на внутренностях Firefox, противоречит сам себе, и скрипты замечают разницу в поведении движка. Ядро на базе Firefox должно представляться как Firefox, а ядро на базе Chromium — как браузер на Chromium.

## Мешает ли редкость браузера?

Может мешать. Firefox используют реже, поэтому профиль Firefox стоит в меньшей толпе. Это не недостаток, пока профиль выглядит как обычный пользователь Firefox со шрифтами, экраном и графикой, подходящими его операционной системе. Некоторые сайты тестируют в основном в Chrome, и изредка страница работает в Firefox хуже.

## Какие ядра используют антидетект-продукты?

Большинство работает на ядре на базе Chromium. Немногие предлагают ещё и ядро на базе Firefox. Multilogin с версии 12.19 перестал создавать новые профили на базе Firefox. Ядро каждого продукта с источниками указано в нашем [сравнении](/compare/).

## Что использует Mirage?

Первое ядро Mirage сделано на базе Firefox из открытого проекта [Camoucat, ранее Camoufox](/blog/camoufox-alternatives/). Ядро на базе Chromium в разработке и пока не предлагается: когда оно выйдет, при создании профиля можно будет выбрать Firefox или Chrome. Обычный Firefox работает и с Selenium, и с Puppeteer, но ядро Mirage на базе Firefox поддерживает только Playwright. Пока ядро на Chromium не вышло, для работы с расширениями Chrome, Puppeteer или Selenium нужен продукт на базе Chromium. Смотрите [ядра браузера](/features/browser-cores/).

## Откуда эти факты?

- [Вопросы и ответы о Firefox, Mozilla](https://www.firefox.com/en-US/more/faq/)
- [Gecko, глоссарий MDN Web Docs](https://developer.mozilla.org/en-US/docs/Glossary/Gecko)
- [Blink, глоссарий MDN Web Docs](https://developer.mozilla.org/en-US/docs/Glossary/Blink)
- [Что такое Chromium и Chrome, Chrome for Developers](https://developer.chrome.com/docs/web-platform/chrome-chromium)
- [Движки браузеров на iOS, блог Mozilla](https://blog.mozilla.org/en/mozilla/internet-policy/apple-ios-browser-engine-rules/)
- [О Tor Browser, Tor Project](https://support.torproject.org/tor-browser/getting-started/about-tor-browser/)
- [Доли браузеров в мире, StatCounter](https://gs.statcounter.com/browser-market-share)
- [Поддержка WebDriver BiDi, документация Puppeteer](https://pptr.dev/webdriver-bidi)
- [Браузеры, документация Playwright](https://playwright.dev/docs/browsers)
- [Firefox, документация Selenium](https://www.selenium.dev/documentation/webdriver/browsers/firefox/)
- [Новый график выпусков Firefox, блог Mozilla](https://blog.mozilla.org/sumo/2026/08/19/firefox-new-release-cadence-and-what-to-expect/)
- [Двухнедельный цикл выпусков Chrome, Chrome for Developers](https://developer.chrome.com/blog/chrome-two-week-start)
- [Проект Camoucat](https://camoubrowser.com/)
- [Заметки к выпускам Multilogin](https://multilogin.com/release-notes/)
