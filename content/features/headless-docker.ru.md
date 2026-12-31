---
slug: "headless-docker"
title: "Как запускать профили антидетект-браузера на Linux-сервере?"
description: "Headless-раннер Mirage запускает профили на Linux-сервере или в Docker без настольного приложения, с тем же Local API для Playwright, SDK и командной строки."
answer: "Запустите headless-раннер Mirage: тот же движок, что запускает профили в настольном приложении, только без окна, на Linux-сервере или в Docker. Скрипт создаёт профили, запускает их и подключает Playwright через тот же Local API, что и на вашем компьютере. Образ ещё не опубликован, он собран для linux/amd64 с ядром на базе Firefox внутри."
updated: "2026-12-22"
order: 13
demo: "docker"
---

## Что делает раннер?

Он хранит локальные профили в своём томе данных, запускает их на ядре на базе Firefox из образа и отвечает тем же API, что и настольное приложение. SDK, команда `mirage` и Local API работают с ним так же.

| В первом выпуске | Позже |
|---|---|
| Локальные профили в томе данных, облачные после входа в аккаунт Mirage | Профили на Chrome |
| Playwright, SDK, командная строка | Selenium с другой машины |
| ИИ-агенты по MCP, вебхуки | Образы для серверов на ARM |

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

Вместо `vX.Y.Z` подставьте нужный выпуск: метки `latest` нет. `MIRAGE_ACCEPT_AUP`: версия [правил допустимого использования](/legal/aup/), которые вы прочитали, как она указана на той странице. Без неё профили не запускаются. В [полном руководстве](/docs/automation/headless/) есть лимиты памяти и процессов и проверка подписи образа.

Чтобы работать с облачными профилями, войдите в аккаунт с раннера кодом, который вы вводите в браузере на своём компьютере:

```sh
docker compose exec -it mirage mirage-headless login --code --name node1
```

## Как им управлять?

```sh
export MIRAGE_LOCAL_API_URL=http://127.0.0.1:35000
export MIRAGE_API_KEY=mrg_...
mirage profiles create "Worker 1"
mirage profiles start "Worker 1"
```

Ваш скрипт на Playwright или SDK подключается точно так же, как на настольном компьютере. Смотрите [SDK](/features/automation-sdk/) и [командную строку](/features/command-line/).

## Может ли на раннере работать ИИ-агент?

Да. Дайте ему отдельный ключ и подключите по MCP к адресу `/mcp` раннера. То, о чём приложение спрашивает в окне, раннер спрашивает в командной строке: новый клиент, политика для каждого профиля и каждый рискованный шаг.

```sh
docker compose exec mirage mirage-headless keys create --name "agent" \
  --actor mcp --scope mcp --scope profiles:read --scope profiles:launch
docker compose exec mirage mirage-headless agents policies set careful --profile PROFILE_ID --domain shop.example.com
docker compose exec mirage mirage-headless agents clients   # allow CLIENT_ID
docker compose exec mirage mirage-headless agents steps     # allow STEP_ID, decline STEP_ID
```

Шаг ждёт до 15 минут, поэтому пусть вебхук сообщит, что агенту нужен ответ:

```sh
docker compose exec mirage mirage-headless webhooks add https://n8n.example.com/webhook/mirage --event agent.approval_requested
```

Некоторые клиенты MCP не умеют передавать ключ, только входить по OAuth. С `MIRAGE_MCP_OAUTH=1` и адресом `https://` раннер показывает для этого свою страницу: вы проверяете, кто просит доступ, и вводите ключ там, а клиент его не видит. Что нужно от клиента, сказано в [полном руководстве](/docs/automation/headless/).

## С окном или без?

Профиль запускается с окном на виртуальном дисплее внутри контейнера, поэтому для сайта это браузер на обычном компьютере. `--headless` запускает профиль без окна; некоторые сайты замечают разницу.

## Как достучаться до него с другой машины?

Никогда не по голому HTTP: у кого ключ, тот управляет каждым профилем раннера. Поставьте перед ним обратный прокси с TLS, например Caddy или nginx, и задайте `MIRAGE_PUBLIC_URL`, или подключите сертификат прямо в раннер через `MIRAGE_TLS_CERT_FILE` и `MIRAGE_TLS_KEY_FILE`. Дополнительно ограничьте порт файрволом.

## Когда он лучше приложения?

- Задача, которая каждую ночь работает на сервере.
- Конвейер в CI, который проверяет, как сайт выглядит из нескольких регионов.
- Команда, которая не хочет держать скрипты на чьих-то ноутбуках.

Для скриптов, которые только управляют облачными профилями, пока все приложения закрыты, есть облачный доступ для скриптов, он описан в разделе [облачная синхронизация](/features/cloud-sync/).
