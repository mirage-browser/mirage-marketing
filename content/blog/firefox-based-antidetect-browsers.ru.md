---
slug: "firefox-based-antidetect-browsers"
title: "Какие антидетект-браузеры работают на Firefox?"
seoTitle: "Антидетект-браузеры на Firefox: версии, тарифы, API"
description: "Пять продуктов, где сегодня можно создать профиль на Firefox: версия ядра, бесплатный тариф и API. И два, которые от Firefox отказались. Декабрь 2026 года."
answer: "На 26 декабря 2026 года профили на базе Firefox можно создать в AdsPower, AliasMode, BitBrowser, Kameleo и MoreLogin. У AliasMode, BitBrowser, Kameleo и MoreLogin в бесплатном тарифе указаны и Firefox, и API. В Multilogin и Donut Browser новых профилей на Firefox больше нет. Mirage построен на Firefox, но ещё не вышел."
updated: "2026-12-26"
published: "2026-12-26"
tags: ["choosing", "engine"]
author: "Mirage Browser"
---

## Где сегодня можно создать профиль на Firefox?

Мы делаем Mirage, поэтому читайте это как список от производителя и проверяйте страницы по ссылкам. Всё об остальных взято с их собственных страниц 26 декабря 2026 года, сами продукты мы не устанавливали. Порядок алфавитный, а наш продукт последний, потому что ещё не вышел.

| Браузер | Какую версию Firefox называет | Firefox в бесплатном тарифе | API в бесплатном тарифе | Где работает |
|---|---|---|---|---|
| AdsPower | 159 для Windows и macOS | По таблице цен неясно | Нет | Windows, macOS, Linux |
| AliasMode | 159 | Да, профили без лимита | Да | Windows, macOS, Linux |
| BitBrowser | Не указана | Да, 10 | Да | Windows, macOS |
| Kameleo | 162 | Да, 2 браузера одновременно, 300 минут в месяц | Да | Windows, macOS, Docker |
| MoreLogin | Не указана | Да, 2 профиля | Да | Windows, macOS, Linux |
| Mirage | Ещё не вышел | Планируется | Планируется | Сначала macOS и Linux |

Список неполный. Firefox есть и у продуктов поменьше, а некоторые указывают его только в платном тарифе.

## Какие антидетект-браузеры отказались от Firefox?

Две перемены этого года застают врасплох тех, кто читает старые обзоры:

- **Multilogin.** С версии 12.19 от 1 декабря 2026 года нельзя создавать и клонировать профили Stealthfox, то есть профили на базе Firefox. Новые профили работают на браузере на базе Chromium.
- **Donut Browser.** По списку изменений поддержка Camoufox, его ядра на Firefox, закончилась в версии 0.28.0 от 8 июля 2026 года. Теперь проект называет одно ядро, и это форк Chromium.

GoLogin, Dolphin Anty, Octo Browser и Incogniton пишут, что их браузеры построены на Chromium. У Nstbrowser страница продукта упоминает Firefox, но в руководстве сказано, что профили работают только на его ядре Chrome.

## Зачем может понадобиться ядро Firefox?

- **Вы не в общей массе.** Большинство антидетект-браузеров работает на Chromium. У профиля на Firefox движок другой.
- **Нет Client Hints.** Firefox не отправляет заголовки `Sec-CH-UA`, поэтому согласовывать нужно на один набор значений меньше. Подробнее в статье [о Client Hints](/blog/user-agent-vs-client-hints/).
- **Движок открыт.** Производитель может менять значения в коде самого браузера. Спросите, делает ли он это там или скриптами на странице: [разница важна](/blog/engine-level-fingerprint-spoofing/).
- **Вы проверяете сайты.** В Firefox видны ошибки, которых не покажет ни один браузер на Chromium.

Firefox не делает человека незаметным. Им пользуются реже, чем Chrome, поэтому на некоторых сайтах посетитель с Firefox, наоборот, заметнее.

## Когда лучше Chromium?

Когда работа держится на расширениях Chrome, на Puppeteer или на сайте, который проверяют в основном в Chrome. В AdsPower, AliasMode, BitBrowser, Kameleo и MoreLogin есть оба ядра, так что выбирать можно для каждого профиля. Полное сравнение в статье [Ядро Firefox или Chromium](/blog/firefox-vs-chromium-core/).

## Как автоматизировать профиль на Firefox?

Не через Chrome DevTools Protocol, на котором построено большинство готовых примеров. У каждого продукта описан свой способ:

| Браузер | Способ для Firefox из документации |
|---|---|
| AdsPower | Selenium через порт Marionette, Firefox 123 и новее |
| AliasMode | Playwright, `firefox.connect()` с адресом из Local API |
| BitBrowser | Скрипты по протоколу BiDi, с версии 7.2.1 |
| Kameleo | Playwright, запуск через вспомогательный класс SDK |
| MoreLogin | Примера для Firefox мы не нашли, уточните до оплаты |

Чем различаются протоколы, читайте в статье [CDP или WebDriver BiDi](/blog/cdp-vs-webdriver-bidi/).

## Как выбрать между ними?

1. **Сравните версию с текущей.** Сам Firefox уже 162-й. Ядро, которое отстало на несколько версий, может выделяться, и в нём нет свежих исправлений безопасности. Подробнее: [почему важна версия браузера](/blog/browser-version-in-antidetect/).
2. **Узнайте, как часто обновляют ядро.** Смотрите на даты в списке версий, а не на обещание на главной странице.
3. **Запустите свой скрипт** на профиле Firefox в пробный период. «API включён» может значить «только для Chrome».
4. **Спросите, кто может прочитать облачные профили.** В профиле лежат открытые сессии.
5. **Подумайте о выходе.** Отпечаток привязан к движку, поэтому профиль на Firefox нельзя позже превратить в профиль на Chromium. Пример Multilogin показывает, что ядро могут и убрать.

Если код пишет один человек, а руками профили никто не открывает, может хватить библиотеки. Мы сравнили их в статье [Camoufox и альтернативы](/blog/camoufox-alternatives/).

## Что предложит на Firefox Mirage?

Все профили Mirage работают на ядре на базе Firefox, построенном на открытом проекте Camoucat (раньше он назывался Camoufox). Скрипты подключаются через Playwright с помощью [SDK](/features/automation-sdk/), ИИ-агенты через встроенный [MCP-сервер](/features/ai-agents-mcp/), а облачные профили защищены [сквозным шифрованием](/features/cloud-sync/). В бесплатном тарифе запланировано {free.profiles}, API входит.

Теперь об ограничениях. Mirage в разработке, скачать его нельзя, закрытая альфа ещё не началась, а ядро на Chromium не готово. Если профили на Firefox нужны на этой неделе, возьмите продукт из таблицы. Если можете подождать, запишитесь в лист ожидания на [странице загрузки](/download/).

## Откуда эти факты?

- [Список версий AdsPower](https://www.adspower.com/release/2026-11-week-4)
- [Цены AdsPower](https://www.adspower.com/pricing)
- [Local API, Selenium и Firefox, AdsPower](https://localapi-doc-en.adspower.com/docs/K4IsTq)
- [AliasMode Firefox](https://aliasmode.com/firefox/)
- [Local API, AliasMode](https://aliasmode.com/docs/local-api/)
- [Цены BitBrowser](https://www.bitbrowser.net/price)
- [Версия 7.2.1, BitBrowser](https://www.bitbrowser.net/updatelog/bitbrowser-7.2.1-upgrade-log)
- [Версии ядер, Kameleo](https://kameleo.io/browser-kernel-releases)
- [Тарифы, справка Kameleo](https://help.kameleo.io/article/51-subscription-plans-overview)
- [Playwright, документация Kameleo](https://developer.kameleo.io/integrations/playwright/)
- [Цены MoreLogin](https://www.morelogin.com/pricing/)
- [Создание профиля, справка MoreLogin](https://support.morelogin.com/en/articles/10198892-advanced-create)
- [Список версий Multilogin](https://multilogin.com/release-notes/)
- [Список изменений Donut Browser](https://github.com/donutbrowser/donutbrowser/blob/main/CHANGELOG.md)
- [Orbita, документация GoLogin](https://gologin.com/docs/orbita-browser)
- [Руководство по профилям, Dolphin Anty](https://docs.dolphin-anty.com/en/getting-started/guidelines-for-setting-up-a-profile-dolphin-anty)
- [Обновления Chromium, блог Octo Browser](https://blog.octobrowser.net/chromium-updates-for-antidetect-multiaccounting-browsers)
- [Список изменений Incogniton](https://docs.incogniton.com/changelog)
- [Создание профиля, Nstbrowser](https://docs.nstbrowser.io/guide/fingerprint-browser/create.html)
- [Список версий Firefox](https://www.firefox.com/en-US/firefox/notes/)
