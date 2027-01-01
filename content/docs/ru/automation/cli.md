---
title: Командная строка
description: Команда mirage — список, запуск и остановка профилей, настройки запуска, добавление и смена IP прокси, расширения и установка нужной версии Playwright.
---

`mirage` работает с [Local API](/docs/ru/automation/) запущенного приложения. Нужен ключ *для скриптов и SDK*.

:::note
SDK и командная строка ещё не опубликованы в npm и PyPI, поэтому команды установки пакеты не найдут. Когда они появятся, об этом скажет раздел «Что нового» на сайте.
:::

```sh
npm install -g @mirage-browser/cli
mirage login            # вставьте ключ и нажмите Enter
mirage status
```

`mirage login` читает ключ с клавиатуры или из stdin (`mirage login < key.txt`), поэтому он не попадает в историю shell. Ключ сохраняется в файл, доступный только вашему пользователю. `mirage logout` его забывает.

## Профили

```sh
mirage profiles list --search shop
mirage profiles start "Shop 1" --headless      # печатает wsEndpoint для Playwright
mirage profiles stop "Shop 1"
mirage profiles create "Shop 2"
mirage profiles create "Check" --temporary    # удаляется, когда браузер остановлен
mirage profiles create "Shop 4" --browser chrome
mirage profiles update "Shop 2" --status Ready --proxy <proxy-id>
```

```sh
mirage profiles create "Shop 3" --os windows --folder Shops --tag warm --tag us --proxy <proxy-id>
mirage profiles update "Shop 3" --folder none --clear-tags
mirage profiles list --folder Shops --tag warm
mirage profiles delete "Shop 3"          # в корзину, хранится 30 дней
mirage profiles list --trash
mirage profiles restore <profile-id>
mirage folders list
mirage tags list
```

Профиль указывается по id или точному имени, папки и теги по id или имени. `profiles delete` не удаляет запущенный профиль: сначала остановите его.

### Ссылки, маркеры и хранилище

```sh
mirage profiles open-urls "Shop 1" https://example.com/ https://example.org/   # новые вкладки, профиль должен быть запущен
mirage profiles mark "Shop 1" "checkout failed"      # маркер в записи «Чёрного ящика» профиля
mirage profiles set-storage "Shop 1" cloud           # или local; --workspace <id> для команды
```

`open-urls` принимает ссылки http(s) и `about:blank`, до 50 штук, и они проходят [правила сайтов](/docs/ru/automation/scenarios/#правила-сайтов), как любая ссылка, которую открывает ключ. Для `mark` у профиля должна быть включена запись. Для `set-storage cloud` Mirage должен быть с входом в аккаунт и включённой облачной синхронизацией.

### Настройки запуска

```sh
mirage profiles settings "Shop 1"                    # что возьмёт следующий запуск
mirage profiles update "Shop 1" --webrtc disabled --timezone Europe/Berlin --locale de-DE
mirage profiles update "Shop 1" --start-url https://example.com/ --images off --video off
mirage profiles update "Shop 1" --timezone auto --clear-start-urls --proxy-pool mobile
mirage profiles update "Shop 1" --settings '{"geolocation": {"latitude": 52.52, "longitude": 13.4}}'
```

`auto` берёт часовой пояс или язык от прокси. `--proxy-pool <тег>` даёт каждому запуску свободный прокси с этим тегом, `none` возвращает собственный прокси профиля. `--images off` и `--video off` экономят платный трафик прокси. `--protect` защищает профиль от удаления; снять защиту можно только в Mirage. `--settings` принимает любые настройки запуска в JSON (строкой, файлом или `-` для stdin) в форме `settings` из Local API; отдельные флаги применяются поверх.

## Cookies

```sh
mirage cookies import "Shop 3" cookies.json          # JSON (EditThisCookie, Dolphin), Netscape или Base64
mirage cookies import "Shop 3" - --replace < cookies.txt
mirage cookies export "Shop 3" --format netscape --domain example.com -o shop3.txt
```

В запущенный браузер cookies попадают сразу, в остановленный при следующем запуске. Cookies равны входу в аккаунты: `-o` пишет файл, который читает только ваш пользователь, а обеим командам нужен ключ с правом *Создавать и менять профили*. `profiles start` печатает одноразовый адрес для `firefox.connect`; с `--no-automation` профиль просто открывается. Профиль, созданный с `--temporary`, удаляется вместе с данными, когда его браузер остановлен.

## Прокси

```sh
mirage proxies import list.txt --type socks5 --tag de   # по одному на строку, "-" читает stdin
mirage proxies list --status dead
mirage proxies check "Mobile DE"
mirage proxies delete <proxy-id> --replace-with <other-id>
```

```sh
mirage proxies create - --name "Mobile DE" --tag mobile < proxy.txt   # socks5://user:pass@host:port
printf "%s" "$CHANGE_IP_URL" | mirage proxies create socks5://host:1080 --change-ip-url - --rotate-every 30
mirage proxies create ssh://deploy@ssh.example:22 --key-file ~/.ssh/id_ed25519 --host-key SHA256:…
mirage proxies create --tunnel office.conf --name "Office VPN"         # WireGuard, vless:// или Xray JSON
mirage proxies get "Mobile DE"
mirage proxies update "Mobile DE" - < new-proxy.txt                     # URL заменяет адрес и логин
printf "%s" "$CHANGE_IP_URL" | mirage proxies update "Mobile DE" --change-ip-url - --rotate-on-launch on
mirage proxies change-ip "Mobile DE"                                    # вызвать ссылку и проверить
mirage proxies update "Mobile DE" --change-ip-url none                  # забыть ссылку
```

Прокси указывается по id или точному имени. URL прокси с паролем в командной строке видят другие пользователи компьютера в списке процессов: передайте `-` и дайте URL в stdin. То же со ссылкой смены IP, в которой обычно ключ провайдера: `--change-ip-url -` читает её из stdin (в одной команде из stdin берётся только одно значение), а ссылка в командной строке работает, но с предупреждением. Фраза к ключу SSH берётся из `MIRAGE_SSH_PASSPHRASE`. Mirage никогда не печатает сохранённый пароль, ключ или ссылку смены IP: `get` показывает только, сохранены ли они. Для `create`, `update` и `change-ip` нужен ключ с правом *Менять прокси*, не ограниченный отдельными профилями.

## Расширения

```sh
mirage extensions add ublock-origin                      # страница, slug или id в Firefox Add-ons
mirage extensions add <страница-или-id-в-Chrome-Web-Store> --browser chrome
mirage extensions search "password manager"
mirage extensions install "uBlock Origin" "Shop 1" "Shop 2"
mirage extensions of-profile "Shop 1"
mirage extensions uninstall "uBlock Origin" "Shop 2"
mirage extensions auto-update "uBlock Origin" on
mirage extensions update "uBlock Origin"                 # новая версия из магазина сейчас
mirage extensions remove "uBlock Origin"                 # из библиотеки и всех профилей
```

Расширение указывается по id в библиотеке, точному имени или собственному id расширения. Запущенный профиль получает установленное или снятое расширение при следующем запуске. Для изменений нужен ключ с правом менять профили, не ограниченный частью профилей; профиль с политикой агента сохраняет свои расширения. Новая версия, которой нужен доступ к большему числу сайтов или данных, ждёт вашего разрешения в приложении, и CLI об этом сообщает.

## Playwright

```sh
mirage playwright install            # playwright-core для Node.js в текущей папке
mirage playwright install --python   # playwright для Python через pip
```

Ставит версию Playwright, которая нужна приложению. `--dry-run` только печатает команду.

## Навык для агентов

`mirage skills install` кладёт навык Mirage туда, где навыки ищут Claude Code, Cursor и Codex; `--client` выбирает один клиент, `--project <папка>` пишет в этот проект, а не в папки пользователя, `status` и `remove` делают то, что написано. Подробнее — в разделе [ИИ-агенты (MCP)](/docs/ru/automation/agents/).

## В скриптах

- `--json` у любой команды печатает ответ API в JSON; ошибки тоже идут в stderr в JSON.
- Коды выхода: `0` — успех, `1` — ошибка, `2` — неверные аргументы.
- Ключ берётся из `--key`, затем `MIRAGE_API_KEY`, затем сохранённый. `--key` лучше не использовать: командную строку видят другие пользователи компьютера, и она остаётся в истории оболочки. CLI предупреждает об этом. Адрес — из `--url`, затем `MIRAGE_LOCAL_API_URL`, затем файл адреса приложения.

```sh
for id in $(mirage profiles list --all --json | jq -r '.profiles[].id'); do
  mirage profiles stop "$id"
done
```

`mirage mcp` подключает ИИ-агентов: см. [ИИ-агенты (MCP)](/docs/ru/automation/agents/). `mirage mcp --check` проверяет приложение, ключ и инструменты агента без запроса согласия; `--json` — для скриптов.

## Облачный доступ

`mirage cloud …` работает без приложения: подключает компьютер к серверу Mirage как скрипт со своими ключами и управляет облачными профилями пространства. Подробнее — в разделе [Облачный доступ для скриптов](/docs/ru/automation/cloud/).
