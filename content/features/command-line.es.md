---
slug: "command-line"
title: "¿Cómo gestionar perfiles de navegador desde la línea de comandos?"
description: "El comando mirage lista, crea, inicia y detiene perfiles, importa proxies y cookies, instala el Playwright correcto y conecta agentes de IA, con salida JSON para scripts de shell."
answer: "Instala el comando mirage e inicia sesión una vez con una clave de API. Después lista, crea, inicia y detén perfiles, muévelos entre carpetas y etiquetas, importa proxies y cookies e instala el Playwright que necesita la aplicación. Cada comando imprime JSON y devuelve códigos de salida claros, ideal para scripts de shell y cron. Llega con la beta pública."
updated: "2026-12-05"
order: 10
demo: "cli"
---

## ¿Cómo lo instalo e inicio sesión?

```sh
npm install -g @mirage-browser/cli
mirage login        # paste a key for Scripts and SDK, then Enter
mirage status
```

`mirage login` lee la clave del teclado o de stdin, así que no queda en el historial del shell. La clave se guarda en un archivo que solo tu usuario puede leer.

## ¿Cómo trabajo con perfiles?

```sh
mirage profiles list --search client
mirage profiles create "Client D" --os macos --folder Clients --tag us
mirage profiles start "Client D"              # prints a one-time Playwright address
mirage profiles start "Client D" --headless
mirage profiles stop "Client D"
mirage profiles create "Quick look" --temporary   # deleted when its browser stops
mirage profiles delete "Client D"             # to the trash for 30 days
```

Un perfil se indica por su id o su nombre exacto; carpetas y etiquetas, por id o nombre.

## ¿Cómo muevo cookies y proxies?

```sh
mirage cookies import "Client D" cookies.json
mirage cookies export "Client D" --format netscape --domain example.com -o client-d.txt
mirage proxies import list.txt --type socks5 --tag de
mirage proxies list --status dead
```

Los archivos de cookies abren cuentas, así que `-o` los escribe legibles solo para ti.

## ¿Cómo lo uso en scripts de shell?

`--json` imprime la respuesta de la API, los errores van a stderr como JSON y los códigos de salida son `0` éxito, `1` error, `2` argumentos incorrectos. Detén todos los perfiles en marcha al final de la jornada:

```sh
for id in $(mirage profiles list --all --json | jq -r '.profiles[].id'); do
  mirage profiles stop "$id"
done
```

## ¿Qué más hace el comando?

| Comando | Para |
|---|---|
| `mirage playwright install` | Instala la versión de Playwright que necesita la aplicación, `--python` para pip |
| `mirage mcp` | Conecta un [agente de IA](/features/ai-agents-mcp/) sin la ruta de la aplicación |
| `mirage cloud …` | Trabaja con perfiles en la nube de un espacio de trabajo con la aplicación cerrada, mira [sincronización en la nube](/features/cloud-sync/) |

## ¿Funciona en un servidor?

Sí, con el [ejecutor headless](/features/headless-docker/): apunta `MIRAGE_LOCAL_API_URL` hacia él y usa los mismos comandos.

Referencia completa: [guía de la línea de comandos](/docs/automation/cli/).
