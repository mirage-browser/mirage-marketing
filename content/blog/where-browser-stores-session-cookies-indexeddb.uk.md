---
slug: "where-browser-stores-session-cookies-indexeddb"
title: "Де браузер зберігає сесію крім cookies: localStorage та IndexedDB?"
seoTitle: "Де браузер зберігає сесію: cookies, localStorage, IndexedDB"
description: "Окрім cookies: localStorage, sessionStorage, IndexedDB, Service Workers, Cache API та OPFS. Чому імпорт одного JSON із cookies втрачає токени SPA й MFA."
answer: "Сучасні вебзастосунки ділять сесію між HTTP cookies (включно з HttpOnly), localStorage, sessionStorage, IndexedDB, Service Workers із Cache API та Origin Private File System. Імпорт лише JSON-файлу cookies пропускає ці клієнтські сховища, часто втрачаючи токени SPA або стан пристрою MFA, які зберігає повна синхронізація профілю."
published: "2026-12-08"
updated: "2026-12-08"
tags: ["cookies", "basics"]
author: "Mirage Browser"
---

## Що лишається в HTTP cookies, а що живе в інших місцях?

Традиційні сайти із серверним рендерингом тримали весь вхід в одній HTTP cookie, яку задавав заголовок `Set-Cookie`. Якщо cookie мала прапорець `HttpOnly`, JavaScript на сторінці не міг її прочитати, а браузер автоматично надсилав її у відповідних запитах.

Сучасні односторінкові застосунки (SPA) та вебплатформи розділяють автентифікацію та стан пристрою між кількома сховищами браузера в межах кожного джерела (origin):

| Механізм зберігання | Типові дані сесії | Чи потрапляє в експорт JSON/Netscape cookies? |
|---|---|---|
| HTTP Cookies (включно з `HttpOnly`) | Ідентифікатори сесій, CSRF-токени, серверні cookies входу | Так |
| `localStorage` | JWT-токени доступу й оновлення, налаштування, прапорці функцій | Ні |
| `sessionStorage` | Перевірочні коди OAuth PKCE на вкладку, тимчасовий стан форм | Ні |
| `IndexedDB` | Зашифровані ключі, токени Firebase/Cognito, офлайн-стан, записи MFA-пристрою | Ні |
| Service Workers і Cache API | Офлайн-оболонки, кешовані відповіді API, підписки Push API | Ні |
| Origin Private File System (OPFS) | Великі бінарні дані застосунку, бази SQLite у WebAssembly | Ні |

## Як localStorage і sessionStorage утримують токени?

Обидва сховища належать до Web Storage API та зберігають рядкові пари ключ-значення на кожне джерело (схема + хост + порт):

- **`localStorage`** зберігається між перезапусками браузера, доки сайт або користувач не очистить дані сайту. Багато OAuth2-клієнтів і SPA-фреймворків записують туди токени доступу й оновлення, ID робочих просторів та клієнтські мітки «запам'ятати цей пристрій».
- **`sessionStorage`** живе лише протягом життя однієї вкладки або вікна. Там зазвичай лежать тимчасові кроки входу, параметри OAuth `state` і PKCE під час редиректів або незбережені чернетки форм.

Оскільки жодне з них не передається автоматично в HTTP-заголовках, експортер cookies, який читає `document.cookie` або базу SQLite cookies браузера, ніколи не торкається Web Storage.

## Що вебзастосунки зберігають в IndexedDB та OPFS?

Коли вебзастосунку потрібні структуровані об'єкти, бінарні блоки або клієнтські ключі шифрування — як-от невидобувні об'єкти `CryptoKey` з Web Crypto API — він використовує `IndexedDB` замість `localStorage`. Низка SDK автентифікації (включно з Firebase Auth і браузерними помічниками довіри пристрою) зберігає токени оновлення й ідентифікатори пристрою саме в сховищах об'єктів IndexedDB.

Для важчого локального стану новіші застосунки також використовують **Origin Private File System (OPFS)** — часто разом із WebAssembly SQLite для кешування цілих робочих просторів або баз повідомлень усередині теки профілю. Ніщо з цього не вміщується у файл Netscape `cookies.txt` чи масив JSON із cookies.

## Як Service Workers і Cache API впливають на сесію?

Зареєстрований Service Worker працює у фоні для певного домену, перехоплює мережеві запити й керує ресурсами в **Cache API** разом із підписками Push API. Деякі застосунки поєднують стан воркера з кешованими заголовками або офлайн-чергами, підтверджуючи, що сесія вже була активною в цьому екземплярі браузера. Перенесення самих лише cookies залишає новий профіль без зареєстрованого воркера та його кешу.

## Чому імпорт файлу cookies іноді втрачає активний вхід?

Коли ви експортуєте cookies у JSON, Netscape `cookies.txt` або Base64 — дивіться [формати файлів cookies](/blog/cookie-file-formats/) — ви переносите лише сховище cookies:

1. Ви імпортуєте `cookies.json` у чистий профіль і відкриваєте сайт.
2. Сервер отримує сесійну cookie, **або** SPA запускається та шукає в `localStorage` / `IndexedDB` свій JWT чи токен пристрою.
3. Оскільки ці сховища в новому профілі порожні, фронтенд вважає користувача неавторизованим, скидає cookie або викликає новий вхід і запит MFA.

Файли cookies і далі корисні для класичних сесій і швидкого перенесення через **Ще › Імпорт cookies…** або `mirage cookies import` — докладніше в розділі [розширення, cookies і паролі](/features/extensions-cookies-passwords/). Просто не чекайте, що сам файл cookies перенесе токени з Web Storage чи IndexedDB.

## Коли варто синхронізувати чи копіювати всю теку профілю?

Щоразу, коли акаунт покладається на SPA-токен, довіру пристрою в IndexedDB, збережені паролі, розширення або тривалий стан MFA, переносьте **весь профіль**, а не окремі файли cookies:

- **Між машинами в команді**: використовуйте наскрізно зашифровану хмарну синхронізацію Mirage або зашифрований експорт профілю, щоб cookies, `localStorage`, `IndexedDB`, Service Workers, OPFS і відбиток пристрою переїхали разом.
- **На Linux-сервері або в Docker**: монтуйте постійний том даних (`mirage-data:/data`) і робіть окремі резервні копії тома та його ключа пристрою, як описано в статті [як запускати профілі браузера в Docker](/blog/browser-profiles-in-docker/).

## Звідки ці факти?

- [Web Storage API, MDN Web Docs](https://developer.mozilla.org/en-US/docs/Web/API/Web_Storage_API)
- [IndexedDB API, MDN Web Docs](https://developer.mozilla.org/en-US/docs/Web/API/IndexedDB_API)
- [Service Worker API, MDN Web Docs](https://developer.mozilla.org/en-US/docs/Web/API/Service_Worker_API)
- [Origin private file system, MDN Web Docs](https://developer.mozilla.org/en-US/docs/Web/API/File_System_API/Origin_private_file_system)
