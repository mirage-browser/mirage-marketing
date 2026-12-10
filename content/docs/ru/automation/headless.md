---
title: Headless-раннер и Docker
description: Запуск профилей Mirage на Linux-сервере без приложения, в контейнере Docker, и управление ими через Playwright, SDK или командную строку.
---

Headless-раннер — это Mirage без окна: тот же движок, который запускает профили в приложении, с тем же [Local API](/docs/ru/automation/), на Linux-сервере. Скрипт создаёт профили, запускает их и подключается через Playwright так же, как на вашем компьютере.

:::note
Образ будет опубликован вместе с публичной бетой. До тех пор его можно получить по запросу в поддержку Mirage.
:::

## Что раннер умеет и чего пока нет

- Он запускает профили на ядре на базе Firefox из образа.
- Без аккаунта он хранит локальные профили в своём томе данных, и на этой машине действуют лимиты тарифа Free (10 профилей, 5 браузеров одновременно через API).
- После входа в аккаунт Mirage он синхронизирует ваши облачные профили и работает в рамках вашего тарифа. Смотрите раздел «Вход в аккаунт» ниже.
- Профилям Chrome нужно ядро Chromium, его в образе пока нет.
- Образ собран для `linux/amd64`.

## Запуск

1. Создайте ключ устройства. Им запечатаны пароли прокси и записи в томе данных.

   ```sh
   openssl rand -base64 32 > device.key
   chmod 600 device.key
   sudo chown 10001 device.key
   ```

   Раннер работает в контейнере от пользователя 10001, поэтому файл должен принадлежать ему. Привилегии Linux раннеру не нужны, поэтому файл ниже отключает их все.

   Храните копию не на этом сервере. Без этого файла запечатанные данные в томе не открыть.

2. Сохраните рядом с `device.key` файл `compose.yml`:

   ```yaml
   services:
     mirage:
       image: ghcr.io/mirage-browser/mirage-headless:v0.1.0@sha256:<digest>
       restart: unless-stopped
       cap_drop: [ALL]
       security_opt:
         - no-new-privileges:true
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

3. Запустите и возьмите ключ API, который раннер создал при первом запуске:

   ```sh
   docker compose up -d
   docker compose exec mirage mirage-headless key
   ```

API отвечает на `http://127.0.0.1:35000` сервера. `docker compose down` сначала закрывает браузеры и сохраняет их сессии; на это отведены 30 секунд из файла выше.

На один том данных — один раннер.

## Версии, подпись и обновления

Каждый выпуск публикуется один раз как `ghcr.io/mirage-browser/mirage-headless:vX.Y.Z` и больше не меняется. Тега `latest` нет: впишите в `compose.yml` версию и её digest, как выше, чтобы сервер запускал ровно тот образ, который вы проверили. Digest печатает `docker buildx imagetools inspect ghcr.io/mirage-browser/mirage-headless:vX.Y.Z`.

Каждый образ подписан самой сборкой Mirage, без хранимого ключа (подпись [Sigstore](https://www.sigstore.dev/) keyless). Проверить, что образ выпущен релизным workflow Mirage, можно [cosign](https://docs.sigstore.dev/cosign/system_config/installation/):

```sh
cosign verify ghcr.io/mirage-browser/mirage-headless@sha256:<digest> \
  --certificate-identity-regexp '^https://github\.com/mirage-browser/mirage-app/\.github/workflows/headless-image\.yml@refs/tags/headless-v' \
  --certificate-oidc-issuer https://token.actions.githubusercontent.com
```

В образе есть список компонентов (SBOM, SPDX) и запись о том, как он собран (SLSA provenance):

```sh
docker buildx imagetools inspect ghcr.io/mirage-browser/mirage-headless:vX.Y.Z --format '{{ json .SBOM }}'
docker buildx imagetools inspect ghcr.io/mirage-browser/mirage-headless:vX.Y.Z --format '{{ json .Provenance }}'
```

Чтобы обновиться, впишите в `compose.yml` новую версию и digest и выполните `docker compose up -d`: раннер закроет браузеры, сохранив их сессии, и новый запустится на том же томе. Откат — так же, вернув прежние версию и digest. Перед мажорной версией сделайте копию тома.

## Работа

С той же машины направьте SDK или командную строку на раннер:

```sh
export MIRAGE_LOCAL_API_URL=http://127.0.0.1:35000
export MIRAGE_API_KEY=mrg_…
mirage profiles create "Shop 1"
mirage profiles start "Shop 1"      # печатает адрес для Playwright
```

Команда `mirage` есть и внутри контейнера, уже с ключом: `docker compose exec mirage mirage profiles list`.

Всё из разделов [SDK](/docs/ru/automation/sdk/), [командная строка](/docs/ru/automation/cli/) и [справочник Local API](/docs/ru/reference/local-api/) работает так же.

### С окном или без

Профиль запускается с окном, если не попросить иначе. В контейнере есть виртуальный дисплей: окно существует, но его никто не видит. Для сайта это выглядит как браузер на рабочем столе. Запуск с `headless: true` (`mirage profiles start --headless`) обходится без окна; некоторые сайты это замечают.

## Доступ с другой машины

Ключ API, отправленный по открытому HTTP, прочтёт любой на пути. Поэтому выше раннер опубликован на `127.0.0.1`, а для других машин перед ним нужен TLS. Два способа:

### Обратный прокси с TLS

Прокси (Caddy, nginx, Traefik) на том же сервере передаёт запросы на `127.0.0.1:35000`, включая WebSocket. Сообщите раннеру адрес, по которому к нему обращаются клиенты: он примет его и подставит в адреса для Playwright:

```yaml
    environment:
      MIRAGE_PUBLIC_URL: https://runner.example.com
```

### TLS в самом раннере

Подключите файлы сертификата в контейнер:

```yaml
    ports:
      - "35000:35000"
    environment:
      MIRAGE_TLS_CERT_FILE: /certs/fullchain.pem
      MIRAGE_TLS_KEY_FILE: /certs/privkey.pem
      MIRAGE_PUBLIC_URL: https://runner.example.com:35000
```

На другой машине укажите тот же адрес, что в `MIRAGE_PUBLIC_URL`:

```sh
export MIRAGE_LOCAL_API_URL=https://runner.example.com          # за обратным прокси
export MIRAGE_LOCAL_API_URL=https://runner.example.com:35000    # TLS в самом раннере
```

Тот, у кого есть ключ API, управляет всеми профилями раннера, включая их cookie и сохранённые входы. Ограничьте доступ к порту ещё и файрволом.

`debuggerAddress` для Selenium с другой машины недоступен: это порт внутри контейнера.

## Ключи API

При первом запуске раннер делает один ключ со всеми правами и сохраняет его там, где его находит команда `mirage` в контейнере (`mirage-headless key` печатает его). Скриптам на других машинах выдайте собственные ключи только с нужными правами, а первый отзовите, когда он больше не нужен:

```sh
# Печатает новый ключ один раз. Права: profiles:read, profiles:write, profiles:launch, proxies:read, proxies:write, mcp
docker compose exec mirage mirage-headless keys create --name "scraper" --scope profiles:read --scope profiles:launch
docker compose exec mirage mirage-headless keys list
docker compose exec mirage mirage-headless keys revoke <id>
```

`--profile <id>` (можно повторять) ограничивает ключ этими профилями. Отозванный ключ перестаёт работать со следующего запроса, раннер при этом не останавливается. Если отозвать сохранённый первый ключ, его файл тоже удаляется, и при следующем запуске раннер не сделает новый ключ со всеми правами.

## Состояние раннера

```sh
docker compose exec mirage mirage-headless status          # или --json для мониторинга
```

Команда показывает версию, вошёл ли раннер в аккаунт и открыто ли хранилище, последнюю синхронизацию и её ошибку, тариф и его лимит, сколько профилей запущено, порты API и включены ли удалённые команды. Имён профилей, страниц, прокси и ключей в выводе нет. Если раннер не запущен, код выхода 3.

## Вход в аккаунт

Выполните вход в работающем контейнере. Команде нужен терминал, поэтому `-it`:

```sh
docker compose exec -it mirage mirage-headless login --email you@example.com
```

Раннер при этом продолжает работать: команда говорит с ним через сокет в каталоге данных, который открывается только его пользователю. Остановленный раннер тоже подходит: `docker compose run --rm -it mirage login --email you@example.com` запускает его на время входа и затем останавливает.

`--google` и `--telegram` работают так же, только вместо письма печатают адрес, который нужно открыть.

1. Откройте ссылку из письма в любом браузере, на любой машине.
2. Браузер остановится на адресе, который начинается с `http://127.0.0.1`. На машине самого раннера на этом вход завершится. На другой машине страница не откроется: скопируйте адрес из адресной строки и вставьте его в терминал.
3. Дальше раннеру нужны ключи вашего аккаунта. Откройте Mirage на устройстве, где вход уже выполнен, зайдите в настройки аккаунта и подтвердите новое устройство шестью цифрами из терминала. Если такого устройства под рукой нет, запустите команду с `--recovery` и введите ключ восстановления из 24 слов.
4. Раннер сразу начинает синхронизировать облачные профили. Если он был остановлен, запустите его снова: `docker compose up -d`. В журнале будет строка с аккаунтом, под которым он работает.

Для нового аккаунта, где облачная синхронизация ещё не включалась, раннер создаёт хранилище сам. Он один раз показывает 24 слова и просит ввести три из них. Запишите их и храните отдельно от сервера: без них и без устройства с выполненным входом ваши облачные данные никто не откроет.

Сессия и ключи лежат в томе данных, запечатанные ключом устройства. `mirage-headless logout` завершает сессию, в том числе на работающем раннере; локальные профили остаются.

Облачные профили раннер получает синхронизацией. Чтобы сделать облачным собственный профиль раннера, вызовите Local API: `PUT /v1/profiles/{id}/storage` с телом `{"storage": "cloud"}`, или `mirage.profiles.setStorage(id, "cloud")` в SDK (`set_storage` в Python). С `workspaceId` профиль попадёт в команду: ваша роль там должна разрешать добавлять профили, иначе ответ 403 с причиной `team_permission`. `{"storage": "local"}` снова делает профиль локальным и убирает облачную копию с других ваших устройств.

Образу без заданного сервера нужны `MIRAGE_API_URL` и публичные ключи подписей сервера в `MIRAGE_ENTITLEMENT_KEYS` и `MIRAGE_REMOTE_CONFIG_KEYS`.

С одним томом данных одновременно работает только один раннер. Второй откажется запускаться.

## Настройки

| Переменная | Значение | В образе |
|---|---|---|
| `MIRAGE_USER_DATA_DIR` | Папка данных: профили, ключи, настройки | `/data` |
| `MIRAGE_DEVICE_KEY_FILE` | Файл ключа устройства, 32 случайных байта в base64. Создаётся при первом запуске, если его нет | `/data/device.key` |
| `MIRAGE_LISTEN_HOST`, `MIRAGE_LISTEN_PORT` | Где раннер принимает клиентов | `0.0.0.0`, `35000` |
| `MIRAGE_PUBLIC_URL` | Адрес, по которому обращаются клиенты, если он другой: обратный прокси или переназначенный порт | — |
| `MIRAGE_TLS_CERT_FILE`, `MIRAGE_TLS_KEY_FILE` | Отдавать TLS с этими PEM-файлами | — |
| `MIRAGE_ALLOW_PLAINTEXT` | `1` разрешает открытый HTTP на не-loopback адресе | `1`: кто достанет до порта, решает его публикация |
| `MIRAGE_CORE_PATH` | Ядро браузера для профилей Firefox | ядро из образа |
| `MIRAGE_API_URL` | Сервер Mirage, в аккаунт которого входит раннер. Только `https://` | задаётся при сборке образа |
| `MIRAGE_REMOTE_COMMANDS` | `1`: запускать и останавливать профили по [командам](/docs/ru/automation/remote-commands/), подписанным другими устройствами аккаунта; `0`: не брать их, они истекают на сервере | выключено |
| `MIRAGE_XVFB` | `0` отключает виртуальный дисплей; тогда каждый профиль запускается без окна, что бы ни просил вызов | включён |

Если вы публикуете порт под другим номером, например `-p 127.0.0.1:8080:35000`, задайте `MIRAGE_PUBLIC_URL=http://127.0.0.1:8080`: раннер отклоняет запросы с адресом, которого не знает.

## Без Docker

На Linux-сервере с Node 24, дисплеем (или `xvfb-run`) и ядром на диске тот же раннер запускается командой `mirage-headless` с переменными выше. Без `MIRAGE_LISTEN_HOST` он слушает только loopback этой машины на случайном порту, который SDK и командная строка находят сами через `MIRAGE_USER_DATA_DIR`. Останавливайте его сигналом `SIGTERM` (`systemctl stop`, `kill`): Ctrl+C в терминале убивает и браузеры, не дав им сохранить сессии.
