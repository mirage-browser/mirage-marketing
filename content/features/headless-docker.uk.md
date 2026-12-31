---
slug: "headless-docker"
title: "Як запускати профілі антидетект-браузера на Linux-сервері?"
description: "Headless-раннер Mirage запускає профілі на Linux-сервері або в Docker без настільного застосунку, з тим самим Local API для Playwright, SDK і командного рядка."
answer: "Запустіть headless-раннер Mirage: той самий рушій, що запускає профілі в настільному застосунку, лише без вікна, на Linux-сервері або в Docker. Скрипт створює профілі, запускає їх і підключає Playwright через той самий Local API, що й на вашому комп'ютері. Образ ще не опубліковано, його зібрано для linux/amd64 з ядром на базі Firefox усередині."
updated: "2026-12-22"
order: 13
demo: "docker"
---

## Що робить раннер?

Він зберігає локальні профілі у своєму томі даних, запускає їх на ядрі на базі Firefox з образу й відповідає тим самим API, що й настільний застосунок. SDK, команда `mirage` і Local API працюють із ним так само.

| У першому випуску | Пізніше |
|---|---|
| Локальні профілі в томі даних, хмарні після входу в акаунт Mirage | Профілі на Chrome |
| Playwright, SDK, командний рядок | Selenium з іншої машини |
| ШІ-агенти через MCP, вебхуки | Образи для серверів на ARM |

## Як запустити його через Docker Compose?

Спершу створіть ключ пристрою. Він запечатує паролі проксі й записи в томі; зберігайте копію поза сервером.

```sh
openssl rand -base64 32 > device.key
chmod 600 device.key
sudo chown 10001 device.key
```

```yaml
services:
  mirage:
    image: ghcr.io/mirage-browser/mirage-headless:vX.Y.Z
    restart: unless-stopped
    shm_size: 2gb
    stop_grace_period: 30s
    ports:
      - "127.0.0.1:35000:35000"
    volumes:
      - mirage-data:/data
    environment:
      MIRAGE_DEVICE_KEY_FILE: /run/secrets/mirage_device_key
      MIRAGE_ACCEPT_AUP: "POLICY_VERSION"
    secrets:
      - mirage_device_key

volumes:
  mirage-data:

secrets:
  mirage_device_key:
    file: ./device.key
```

```sh
docker compose up -d
docker compose exec mirage mirage-headless key   # the API key made on first start
```

Замість `vX.Y.Z` підставте потрібний випуск: мітки `latest` немає. `MIRAGE_ACCEPT_AUP`: версія [правил прийнятного використання](/legal/aup/), які ви прочитали, як її вказано на тій сторінці. Без неї профілі не запускаються. У [повному посібнику](/docs/automation/headless/) є ліміти пам’яті й процесів та перевірка підпису образу.

Щоб працювати з хмарними профілями, увійдіть в акаунт із раннера кодом, який ви вводите в браузері на своєму комп'ютері:

```sh
docker compose exec -it mirage mirage-headless login --code --name node1
```

## Як ним керувати?

```sh
export MIRAGE_LOCAL_API_URL=http://127.0.0.1:35000
export MIRAGE_API_KEY=mrg_...
mirage profiles create "Worker 1"
mirage profiles start "Worker 1"
```

Ваш скрипт на Playwright або SDK підключається так само, як на настільному комп'ютері. Дивіться [SDK](/features/automation-sdk/) і [командний рядок](/features/command-line/).

## Чи може на раннері працювати ШІ-агент?

Так. Дайте йому окремий ключ і підключіть через MCP до адреси `/mcp` раннера. Те, про що застосунок питає у вікні, раннер питає в командному рядку: новий клієнт, політика для кожного профілю й кожен ризикований крок.

```sh
docker compose exec mirage mirage-headless keys create --name "agent" \
  --actor mcp --scope mcp --scope profiles:read --scope profiles:launch
docker compose exec mirage mirage-headless agents policies set careful --profile PROFILE_ID --domain shop.example.com
docker compose exec mirage mirage-headless agents clients   # allow CLIENT_ID
docker compose exec mirage mirage-headless agents steps     # allow STEP_ID, decline STEP_ID
```

Крок чекає до 15 хвилин, тому нехай вебхук повідомить, що агентові потрібна відповідь:

```sh
docker compose exec mirage mirage-headless webhooks add https://n8n.example.com/webhook/mirage --event agent.approval_requested
```

Деякі клієнти MCP не вміють передавати ключ, лише входити через OAuth. З `MIRAGE_MCP_OAUTH=1` та адресою `https://` раннер показує для цього власну сторінку: ви перевіряєте, хто просить доступ, і вводите ключ там, а клієнт його не бачить. Що потрібно від клієнта, сказано в [повному посібнику](/docs/automation/headless/).

## З вікном чи без?

Профіль запускається з вікном на віртуальному дисплеї всередині контейнера, тому для сайту це браузер на звичайному комп'ютері. `--headless` запускає профіль без вікна; деякі сайти помічають різницю.

## Як дістатися до нього з іншої машини?

Ніколи не голим HTTP: хто має ключ, той керує кожним профілем раннера. Поставте перед ним зворотний проксі з TLS, наприклад Caddy або nginx, і задайте `MIRAGE_PUBLIC_URL`, або підключіть сертифікат просто в раннер через `MIRAGE_TLS_CERT_FILE` і `MIRAGE_TLS_KEY_FILE`. Додатково обмежте порт фаєрволом.

## Коли він кращий за застосунок?

- Завдання, яке щоночі працює на сервері.
- Конвеєр у CI, що перевіряє, як сайт виглядає з кількох регіонів.
- Команда, яка не хоче тримати скрипти на чиїхось ноутбуках.

Для скриптів, які лише керують хмарними профілями, поки всі застосунки закриті, є хмарний доступ для скриптів, він описаний у розділі [хмарна синхронізація](/features/cloud-sync/).
