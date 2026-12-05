---
slug: "headless-docker"
title: "Як запускати профілі антидетект-браузера на Linux-сервері?"
description: "Headless-раннер Mirage запускає профілі на Linux-сервері або в Docker без настільного застосунку, з тим самим Local API для Playwright, SDK і командного рядка."
answer: "Запустіть headless-раннер Mirage: той самий рушій, що запускає профілі в настільному застосунку, лише без вікна, на Linux-сервері або в Docker. Скрипт створює профілі, запускає їх і підключає Playwright через той самий Local API, що й на вашому комп'ютері. Образ виходить із публічною бетою, для linux/amd64, з ядром на базі Firefox усередині."
updated: "2026-12-05"
order: 13
demo: "docker"
---

## Що робить раннер?

Він зберігає локальні профілі у своєму томі даних, запускає їх на ядрі на базі Firefox з образу й відповідає тим самим API, що й настільний застосунок. SDK, команда `mirage` і Local API працюють із ним так само.

| Уже є | Поки немає |
|---|---|
| Локальні профілі в томі даних | Вхід в акаунт Mirage і хмарні профілі |
| Ядро на базі Firefox | Профілі на Chrome |
| Playwright, SDK, командний рядок | Selenium з іншої машини |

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
    image: mirage-headless
    restart: unless-stopped
    shm_size: 2gb
    stop_grace_period: 30s
    ports:
      - "127.0.0.1:35000:35000"
    volumes:
      - mirage-data:/data
    environment:
      MIRAGE_DEVICE_KEY_FILE: /run/secrets/mirage_device_key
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

## Як ним керувати?

```sh
export MIRAGE_LOCAL_API_URL=http://127.0.0.1:35000
export MIRAGE_API_KEY=mrg_...
mirage profiles create "Worker 1"
mirage profiles start "Worker 1"
```

Ваш скрипт на Playwright або SDK підключається так само, як на настільному комп'ютері. Дивіться [SDK](/features/automation-sdk/) і [командний рядок](/features/command-line/).

## З вікном чи без?

Профіль запускається з вікном на віртуальному дисплеї всередині контейнера, тому для сайту це браузер на звичайному комп'ютері. `--headless` запускає профіль без вікна; деякі сайти помічають різницю.

## Як дістатися до нього з іншої машини?

Ніколи не голим HTTP: хто має ключ, той керує кожним профілем раннера. Поставте перед ним зворотний проксі з TLS, наприклад Caddy або nginx, і задайте `MIRAGE_PUBLIC_URL`, або підключіть сертифікат просто в раннер через `MIRAGE_TLS_CERT_FILE` і `MIRAGE_TLS_KEY_FILE`. Додатково обмежте порт фаєрволом.

## Коли він кращий за застосунок?

- Завдання, яке щоночі працює на сервері.
- Конвеєр у CI, що перевіряє, як сайт виглядає з кількох регіонів.
- Команда, яка не хоче тримати скрипти на чиїхось ноутбуках.

Для скриптів, які лише керують хмарними профілями, поки всі застосунки закриті, є хмарний доступ для скриптів, він описаний у розділі [хмарна синхронізація](/features/cloud-sync/).
