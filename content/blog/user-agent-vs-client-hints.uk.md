---
slug: "user-agent-vs-client-hints"
title: "Що таке User-Agent Client Hints і які браузери їх надсилають?"
seoTitle: "User-Agent Client Hints у Chrome, Firefox і Safari"
description: "Які браузери надсилають Client Hints, усі заголовки Sec-CH-UA в одній таблиці, приклад на JavaScript із запасним шляхом і чому помітні розбіжності."
answer: "User-Agent Client Hints: заголовки Sec-CH-UA й об'єкт navigator.userAgentData, які повідомляють сайту назву браузера, його версію та систему. Їх надсилають Chrome, Edge, Opera і Samsung Internet, а Firefox і Safari ні. Три підказки йдуть із кожним запитом, решта лише на прохання сайту. Рядок User-Agent залишився, але в браузерах на Chromium він скорочений."
updated: "2026-12-26"
published: "2026-12-06"
tags: ["basics", "fingerprint"]
author: "Mirage Browser"
---

## Які браузери підтримують Client Hints?

Лише браузери на базі Chromium. Перевірено 26 грудня 2026 року за таблицями сумісності, посилання наприкінці статті:

| Браузер | Заголовки `Sec-CH-UA` і `navigator.userAgentData` | З версії |
|---|---|---|
| Chrome, комп'ютер і Android | Так | 90 |
| Edge | Так | 90 |
| Opera | Так | 76 |
| Samsung Internet | Так | 15, за даними Can I use |
| Firefox, комп'ютер і Android | Ні | |
| Safari, macOS і iOS | Ні | |

Тож сайт не може покладатися лише на підказки. Відвідувач із Firefox чи Safari надсилає заголовок `User-Agent`, і більше нічого на цю тему.

## У чому різниця між User-Agent і Client Hints?

Обидва способи повідомляють серверу, який браузер і яка система відкрили сторінку. Різниця в тому, скільки вони розповідають без прохання.

| | `User-Agent` | User-Agent Client Hints |
|---|---|---|
| В HTTP | Один текстовий рядок у кожному запиті | Окремі заголовки, що починаються з `Sec-CH-UA` |
| У JavaScript | `navigator.userAgent`, `navigator.platform` | `navigator.userAgentData` |
| Подробиці на кшталт моделі телефону | Раніше були в рядку, у браузерах на Chromium їх прибрали | Надсилаються, лише якщо сайт попросив |
| Як читати | Розбирати рядок | Брати поле за назвою |
| Де працює | В усіх браузерах | У браузерах на Chromium, через HTTPS |

## Які підказки надсилаються за замовчуванням?

Три. Специфікація називає їх низькоентропійними: кожна мало говорить про окрему людину. Усе інше сайт має запитати.

| Заголовок | Що повідомляє | Коли надсилається |
|---|---|---|
| `Sec-CH-UA` | Назви браузера й основна версія | За замовчуванням |
| `Sec-CH-UA-Mobile` | `?1` для мобільного пристрою, інакше `?0` | За замовчуванням |
| `Sec-CH-UA-Platform` | Операційна система, наприклад `"Windows"` | За замовчуванням |
| `Sec-CH-UA-Platform-Version` | Версія системи | На запит |
| `Sec-CH-UA-Full-Version-List` | Повна версія для кожної назви | На запит |
| `Sec-CH-UA-Model` | Модель пристрою, переважно в телефонів | На запит |
| `Sec-CH-UA-Arch`, `Sec-CH-UA-Bitness` | Архітектура процесора, 32 чи 64 біти | На запит |
| `Sec-CH-UA-WoW64` | 32-бітний браузер у 64-бітній Windows | На запит |
| `Sec-CH-UA-Form-Factors` | Комп'ютер, телефон, планшет та інші види пристроїв | На запит |

Заголовок `Sec-CH-UA-Full-Version` ще існує, але специфікація вважає його застарілим і радить список.

У списку назв є дивний запис на кшталт `"Not?A_Brand"`. Він там навмисно: вигадані назви в мінливому порядку не дають сайтам звіряти один застиглий рядок. Шукайте в списку потрібний браузер, а не порівнюйте значення цілком.

## Як серверу запитати додаткові підказки?

Дайте у відповіді заголовок `Accept-CH` і перелічіть у ньому те, що потрібно:

```http
Accept-CH: Sec-CH-UA-Platform-Version, Sec-CH-UA-Full-Version-List
```

Браузер додасть ці заголовки до наступних запитів на ваш сайт, але не до того, який уже надіслав. Що варто знати:

- Якщо від підказки залежить найперша відповідь, повторіть її в `Critical-CH`. Браузер одразу повторить запит, а це ще один обмін із сервером.
- Кожен новий `Accept-CH` замінює попередній список, тож віддавайте повний набір на кожній сторінці.
- Інші домени на вашій сторінці отримують лише три підказки за замовчуванням, доки ви не передасте решту через `Permissions-Policy`.

## Як працює Client Hints API у JavaScript?

Основні поля доступні одразу, детальні надходять через проміс. Завжди залишайте гілку для браузерів, де цього API немає. Запускайте приклад у модулі або в асинхронній функції:

```js
if (navigator.userAgentData) {
  const { brands, mobile, platform } = navigator.userAgentData;
  const details = await navigator.userAgentData.getHighEntropyValues([
    "platformVersion",
    "fullVersionList",
    "model",
  ]);
  console.log(platform, mobile, brands, details.platformVersion);
} else {
  // Firefox, Safari або сторінка без HTTPS
  console.log(navigator.userAgent);
}
```

Якщо ви хочете дізнатися, чи працює функція браузера, перевіряйте саму функцію. Ні підказки, ні старий рядок на це питання добре не відповідають.

## Навіщо браузери на Chromium скорочують рядок User-Agent?

Багато років рядок передавав точну версію системи й модель телефону в кожному запиті, і це спрощувало пасивне відстеження. Тепер браузери на Chromium ставлять на ці місця сталі значення:

| Частина | Що видно у скороченому рядку |
|---|---|
| Версія браузера | Лише основна, наприклад `Chrome/143.0.0.0` |
| Windows | `Windows NT 10.0; Win64; x64`, зокрема й у Windows 11 |
| macOS | `Intel Mac OS X 10_15_7` за будь-якої справжньої версії |
| Android | `Android 10; K` замість версії та моделі |

Щоб відрізнити Windows 11 від Windows 10, сайту доводиться запитувати `Sec-CH-UA-Platform-Version`.

## Чому помітні розбіжності між ними?

Бо сайт бере ті самі відомості з кількох місць і порівнює. Перша перевірка стосується рушія:

- Якщо відвідувач називає себе Chrome, у нього має бути `navigator.userAgentData`, а через HTTPS мають іти заголовки `Sec-CH-UA`.
- Якщо відвідувач називає себе Firefox, не має бути ні того, ні іншого. Об'єкт там дорівнює `undefined`.

Рядок Chrome поверх ядра Firefox, як і навпаки, одразу видає себе. Чим ядра відрізняються, читайте у статті [Ядро Firefox чи Chromium](/blog/firefox-vs-chromium-core/).

Інші розбіжності з'являються, коли змінюють один шар і забувають про решту:

1. Розширення або проксі переписує заголовок `User-Agent`, а `navigator.userAgent` і далі називає справжній браузер.
2. Скрипт змінює `navigator.userAgent`, але в `Sec-CH-UA-Platform` і `navigator.userAgentData.platform` лишається попередня система.
3. Основна версія в рядку не збігається з версією в `Sec-CH-UA`.
4. У `navigator.platform` стоїть `MacIntel`, а заголовки повідомляють Windows.

Заголовки, значення в JavaScript і поведінка рушія мають розповідати те саме. Тому [узгоджені значення кращі за випадкові](/blog/fingerprint-consistency-vs-randomization/). З'єднання теж бере участь: [TLS-рукостискання](/blog/what-is-tls-and-ja4-fingerprinting/) і [параметри HTTP/2](/blog/http2-and-http3-fingerprinting/) у рушіїв різні, і жоден заголовок їх не змінює.

## Як побачити, які підказки надсилає мій браузер?

Відкрийте нашу безкоштовну [перевірку браузера](/check/) у тому браузері чи профілі, який вас цікавить. Вона покаже `User-Agent` поруч із підказками, системою, часовим поясом і WebGL і нічого не збереже. У Chrome можна відкрити інструменти розробника й переглянути заголовки запиту будь-якої сторінки на вкладці Network.

## Звідки ці факти?

- [User-Agent Client Hints, специфікація WICG](https://wicg.github.io/ua-client-hints/)
- [User-Agent Client Hints API, MDN Web Docs](https://developer.mozilla.org/en-US/docs/Web/API/User-Agent_Client_Hints_API)
- [Скорочення User-Agent, MDN Web Docs](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/User-agent_reduction)
- [Підтримка Client Hints у браузерах, Can I use](https://caniuse.com/wf-ua-client-hints)
- [Перехід на User-Agent Client Hints, web.dev](https://web.dev/articles/migrate-to-ua-ch)
