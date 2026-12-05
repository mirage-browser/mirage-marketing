---
slug: "command-line"
title: "Как управлять профилями браузера из командной строки?"
description: "Команда mirage показывает, создаёт, запускает и останавливает профили, импортирует прокси и cookies, ставит нужный Playwright и подключает ИИ-агентов, с выводом JSON для shell-скриптов."
answer: "Установите команду mirage и один раз войдите с API-ключом. Дальше показывайте, создавайте, запускайте и останавливайте профили, переносите их между папками и тегами, импортируйте прокси и cookies и ставьте версию Playwright, нужную приложению. Любая команда умеет выводить JSON и возвращает понятные коды выхода, так что подходит для shell-скриптов и cron. Выходит вместе с публичной бетой."
updated: "2026-12-05"
order: 10
demo: "cli"
---

## Как установить и войти?

```sh
npm install -g @mirage-browser/cli
mirage login        # paste a key for Scripts and SDK, then Enter
mirage status
```

`mirage login` читает ключ с клавиатуры или из stdin, поэтому он не попадает в историю shell. Ключ хранится в файле, который может прочитать только ваш пользователь.

## Как работать с профилями?

```sh
mirage profiles list --search client
mirage profiles create "Client D" --os macos --folder Clients --tag us
mirage profiles start "Client D"              # prints a one-time Playwright address
mirage profiles start "Client D" --headless
mirage profiles stop "Client D"
mirage profiles create "Quick look" --temporary   # deleted when its browser stops
mirage profiles delete "Client D"             # to the trash for 30 days
```

Профиль указывается по id или точному имени, папки и теги по id или имени.

## Как переносить cookies и прокси?

```sh
mirage cookies import "Client D" cookies.json
mirage cookies export "Client D" --format netscape --domain example.com -o client-d.txt
mirage proxies import list.txt --type socks5 --tag de
mirage proxies list --status dead
```

Файлы cookies открывают аккаунты, поэтому `-o` записывает их доступными только вам.

## Как использовать её в shell-скриптах?

`--json` печатает ответ API, ошибки уходят в stderr как JSON, коды выхода: `0` успех, `1` ошибка, `2` неверные аргументы. Остановить все запущенные профили в конце рабочего дня:

```sh
for id in $(mirage profiles list --all --json | jq -r '.profiles[].id'); do
  mirage profiles stop "$id"
done
```

## Что ещё умеет команда?

| Команда | Для чего |
|---|---|
| `mirage playwright install` | Ставит версию Playwright, нужную приложению, `--python` для pip |
| `mirage mcp` | Подключает [ИИ-агента](/features/ai-agents-mcp/) без пути к приложению |
| `mirage cloud …` | Работает с облачными профилями пространства, пока приложение закрыто, смотрите [облачную синхронизацию](/features/cloud-sync/) |

## Работает ли она на сервере?

Да, с [headless-раннером](/features/headless-docker/): направьте на него `MIRAGE_LOCAL_API_URL` и используйте те же команды.

Полный справочник: [руководство по командной строке](/docs/automation/cli/).
