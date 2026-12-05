---
slug: "headless-docker"
title: "Как запускать профили антидетект-браузера на Linux-сервере?"
description: "Headless-раннер Mirage запускает профили на Linux-сервере или в Docker без настольного приложения, с тем же Local API для Playwright, SDK и командной строки."
answer: "Запустите headless-раннер Mirage: тот же движок, что запускает профили в настольном приложении, только без окна, на Linux-сервере или в Docker. Скрипт создаёт профили, запускает их и подключает Playwright через тот же Local API, что и на вашем компьютере. Образ выходит с публичной бетой, для linux/amd64, с ядром на базе Firefox внутри."
updated: "2026-12-05"
order: 13
demo: "docker"
---

## Что делает раннер?

Он хранит локальные профили в своём томе данных, запускает их на ядре на базе Firefox из образа и отвечает тем же API, что и настольное приложение. SDK, команда `mirage` и Local API работают с ним так же.

| Уже есть | Пока нет |
|---|---|
| Локальные профили в томе данных | Вход в аккаунт Mirage и облачные профили |
| Ядро на базе Firefox | Профили на Chrome |
| Playwright, SDK, командная строка | Selenium с другой машины |

## Как запустить его через Docker Compose?

Сначала создайте ключ устройства. Он запечатывает пароли прокси и записи в томе; храните копию вне сервера.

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

## Как им управлять?

```sh
export MIRAGE_LOCAL_API_URL=http://127.0.0.1:35000
export MIRAGE_API_KEY=mrg_...
mirage profiles create "Worker 1"
mirage profiles start "Worker 1"
```

Ваш скрипт на Playwright или SDK подключается точно так же, как на настольном компьютере. Смотрите [SDK](/features/automation-sdk/) и [командную строку](/features/command-line/).

## С окном или без?

Профиль запускается с окном на виртуальном дисплее внутри контейнера, поэтому для сайта это браузер на обычном компьютере. `--headless` запускает профиль без окна; некоторые сайты замечают разницу.

## Как достучаться до него с другой машины?

Никогда не по голому HTTP: у кого ключ, тот управляет каждым профилем раннера. Поставьте перед ним обратный прокси с TLS, например Caddy или nginx, и задайте `MIRAGE_PUBLIC_URL`, или подключите сертификат прямо в раннер через `MIRAGE_TLS_CERT_FILE` и `MIRAGE_TLS_KEY_FILE`. Дополнительно ограничьте порт файрволом.

## Когда он лучше приложения?

- Задача, которая каждую ночь работает на сервере.
- Конвейер в CI, который проверяет, как сайт выглядит из нескольких регионов.
- Команда, которая не хочет держать скрипты на чьих-то ноутбуках.

Для скриптов, которые только управляют облачными профилями, пока все приложения закрыты, есть облачный доступ для скриптов, он описан в разделе [облачная синхронизация](/features/cloud-sync/).
