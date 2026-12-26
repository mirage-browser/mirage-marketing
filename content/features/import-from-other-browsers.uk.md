---
slug: "import-from-other-browsers"
title: "Як перенести профілі й скрипти з Dolphin Anty або AdsPower?"
description: "Mirage переносить профілі з Dolphin Anty й AdsPower з проксі, cookies, папками, тегами й нотатками, показує, що зміниться, до створення профілів, і запускає скрипти Dolphin Anty майже без правок."
answer: "Відкрийте перенесення в Mirage, виберіть Dolphin Anty або AdsPower і дайте файл експорту AdsPower або API-токен Dolphin. До створення профілів ви бачите, скільки їх переїде, що зміниться і що лишиться. Переносяться проксі, cookies, папки, теги й нотатки, кожен профіль отримує новий узгоджений пристрій, а одна кнопка скасовує перенесення."
updated: "2026-12-26"
order: 18
demo: "import"
---

## Як переїхати з AdsPower?

1. В AdsPower виділіть профілі, виберіть **Export**, **Excel** і позначте cookies та колонки проксі.
2. У Mirage відкрийте **Профілі › Перенести з іншого антидетект-браузера…**, виберіть **AdsPower** і вкажіть файл. Читаються XLSX, CSV і TXT-шаблон AdsPower.

## Як переїхати з Dolphin Anty?

1. У Dolphin Anty відкрийте особистий кабінет, потім **API**, і створіть токен.
2. У Mirage виберіть **Dolphin Anty**, вставте токен і натисніть **Завантажити профілі**.

Mirage надсилає токен лише в API Dolphin, використовує його один раз і не зберігає. Cookies у цей API не входять: вивантажте їх у Dolphin і перетягніть файли на профілі в Mirage.

Multilogin, GoLogin і Octo Browser переносяться так само, за своїм токеном: дивіться [посібник з переїзду](/docs/guides/migration/).

## Що переноситься, а що ні?

| Переноситься | Лишається |
|---|---|
| Ім'я, нотатки, папка або група, теги, статус, логін на сайті з паролем | Ключі 2FA не у форматі base32 |
| Стартові сторінки | Ротовані проксі на боці провайдера, SSH-тунелі |
| Проксі з логіном, паролем і посиланням зміни IP | Пристрої Android та iOS, вони стають настільними |
| Cookies (файл AdsPower або файли cookies з Dolphin) | Фіксовані часовий пояс чи мова, тепер вони йдуть за проксі |
| ОС профілю | Розширення Chrome, якщо профіль працює на Firefox |

Попередній перегляд підраховує кожен пункт, що лишається, тож нічого не зникає мовчки.

## Чому кожен профіль отримує новий пристрій?

Відбиток, скопійований з іншого рушія, суперечив би ядру Mirage, на якому працює профіль. Тому кожен перенесений профіль отримує новий узгоджений пристрій тієї самої ОС. Сайти можуть помітити новий браузер і попросити увійти знову. Перенесіть спершу кілька профілів, запустіть [самоперевірку](/features/browser-fingerprints/), перевірте їх в акаунтах і лише потім переносьте решту.

## Чи працюватимуть мої скрипти Dolphin Anty?

Здебільшого так. Увімкніть **Сумісність із Dolphin Anty** в **Автоматизації**: Mirage відповідає на адреси, якими скрипти показують, створюють, запускають, зупиняють і видаляють профілі, на рідному порту Dolphin. Ви змінюєте токен і, для профілів на Firefox, рядок підключення Playwright:

```js
const base = "http://localhost:3001";
await fetch(`${base}/v1.0/auth/login-with-token`, {
  method: "POST",
  headers: { "content-type": "application/json" },
  body: JSON.stringify({ token: process.env.MIRAGE_API_KEY }),
});
const { data } = await (await fetch(`${base}/browser_profiles?query=Client`)).json();
const { automation } = await (await fetch(`${base}/v1.0/browser_profiles/${data[0].id}/start?automation=1`)).json();
const browser = await firefox.connect(`ws://127.0.0.1:${automation.port}${automation.wsEndpoint}`);
```

Профілі на Chrome лишають `chromium.connectOverCDP` і Puppeteer як були. Решта адрес Dolphin відповідає `501` з посиланням на [SDK](/features/automation-sdk/) Mirage.

## Чи можна скасувати перенесення?

Так. Одна кнопка прибирає все, що створило перенесення.

Як порівнюються продукти, з датованими цінами: [Mirage і Dolphin Anty](/compare/mirage-vs-dolphin-anty/), [Mirage і AdsPower](/compare/mirage-vs-adspower/) і покрокова [інструкція з переїзду](/compare/move-from-dolphin-anty-or-adspower/). Повна документація: [перенесення](/docs/guides/migration/) і [скрипти з Dolphin Anty](/docs/automation/dolphin/).
