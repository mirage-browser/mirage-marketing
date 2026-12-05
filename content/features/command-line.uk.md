---
slug: "command-line"
title: "Як керувати профілями браузера з командного рядка?"
description: "Команда mirage показує, створює, запускає й зупиняє профілі, імпортує проксі й cookies, ставить потрібний Playwright і підключає ШІ-агентів, з виводом JSON для shell-скриптів."
answer: "Встановіть команду mirage й один раз увійдіть з API-ключем. Далі показуйте, створюйте, запускайте й зупиняйте профілі, переносьте їх між папками й тегами, імпортуйте проксі й cookies і ставте версію Playwright, потрібну застосунку. Будь-яка команда вміє виводити JSON і повертає зрозумілі коди виходу, тож підходить для shell-скриптів і cron. Виходить разом із публічною бетою."
updated: "2026-12-05"
order: 10
demo: "cli"
---

## Як встановити й увійти?

```sh
npm install -g @mirage-browser/cli
mirage login        # paste a key for Scripts and SDK, then Enter
mirage status
```

`mirage login` читає ключ із клавіатури або зі stdin, тому він не потрапляє в історію shell. Ключ зберігається у файлі, який може прочитати лише ваш користувач.

## Як працювати з профілями?

```sh
mirage profiles list --search client
mirage profiles create "Client D" --os macos --folder Clients --tag us
mirage profiles start "Client D"              # prints a one-time Playwright address
mirage profiles start "Client D" --headless
mirage profiles stop "Client D"
mirage profiles create "Quick look" --temporary   # deleted when its browser stops
mirage profiles delete "Client D"             # to the trash for 30 days
```

Профіль вказується за id або точним іменем, папки й теги за id або іменем.

## Як переносити cookies і проксі?

```sh
mirage cookies import "Client D" cookies.json
mirage cookies export "Client D" --format netscape --domain example.com -o client-d.txt
mirage proxies import list.txt --type socks5 --tag de
mirage proxies list --status dead
```

Файли cookies відкривають акаунти, тому `-o` записує їх доступними лише вам.

## Як використовувати її в shell-скриптах?

`--json` друкує відповідь API, помилки йдуть у stderr як JSON, коди виходу: `0` успіх, `1` помилка, `2` неправильні аргументи. Зупинити всі запущені профілі наприкінці робочого дня:

```sh
for id in $(mirage profiles list --all --json | jq -r '.profiles[].id'); do
  mirage profiles stop "$id"
done
```

## Що ще вміє команда?

| Команда | Для чого |
|---|---|
| `mirage playwright install` | Ставить версію Playwright, потрібну застосунку, `--python` для pip |
| `mirage mcp` | Підключає [ШІ-агента](/features/ai-agents-mcp/) без шляху до застосунку |
| `mirage cloud …` | Працює з хмарними профілями простору, поки застосунок закритий, дивіться [хмарну синхронізацію](/features/cloud-sync/) |

## Чи працює вона на сервері?

Так, з [headless-раннером](/features/headless-docker/): спрямуйте на нього `MIRAGE_LOCAL_API_URL` і використовуйте ті самі команди.

Повний довідник: [посібник з командного рядка](/docs/automation/cli/).
