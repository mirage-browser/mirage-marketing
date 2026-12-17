---
title: Командная строка
description: Команда mirage — список, запуск и остановка профилей, импорт прокси и установка нужной версии Playwright.
---

`mirage` работает с [Local API](/docs/ru/automation/) запущенного приложения. Нужен ключ *для скриптов и SDK*.

:::note
SDK и командная строка публикуются в npm и PyPI вместе с публичной бетой. До этого команды установки пакеты не найдут.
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
mirage proxies check <proxy-id>
mirage proxies delete <proxy-id> --replace-with <other-id>
```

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
