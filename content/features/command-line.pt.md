---
slug: "command-line"
title: "Como gerenciar perfis de navegador pela linha de comando?"
description: "O comando mirage lista, cria, inicia e para perfis, importa proxies e cookies, instala o Playwright certo e conecta agentes de IA, com saída JSON para scripts de shell."
answer: "Instale o comando mirage e entre uma vez com uma chave de API. Depois liste, crie, inicie e pare perfis, mova-os entre pastas e tags, importe proxies e cookies e instale o Playwright que o app precisa. Todo comando imprime JSON e devolve códigos de saída claros, ideal para scripts de shell e cron. Chega com o beta público."
updated: "2026-12-05"
order: 10
demo: "cli"
---

## Como instalo e entro?

```sh
npm install -g @mirage-browser/cli
mirage login        # paste a key for Scripts and SDK, then Enter
mirage status
```

`mirage login` lê a chave do teclado ou do stdin, então ela não fica no histórico do shell. A chave é guardada num arquivo que só o seu usuário pode ler.

## Como trabalho com perfis?

```sh
mirage profiles list --search client
mirage profiles create "Client D" --os macos --folder Clients --tag us
mirage profiles start "Client D"              # prints a one-time Playwright address
mirage profiles start "Client D" --headless
mirage profiles stop "Client D"
mirage profiles create "Quick look" --temporary   # deleted when its browser stops
mirage profiles delete "Client D"             # to the trash for 30 days
```

Um perfil é indicado pelo id ou pelo nome exato; pastas e tags, pelo id ou nome.

## Como movo cookies e proxies?

```sh
mirage cookies import "Client D" cookies.json
mirage cookies export "Client D" --format netscape --domain example.com -o client-d.txt
mirage proxies import list.txt --type socks5 --tag de
mirage proxies list --status dead
```

Arquivos de cookies abrem contas, então `-o` os grava legíveis só por você.

## Como uso em scripts de shell?

`--json` imprime a resposta da API, erros vão para o stderr como JSON, e os códigos de saída são `0` sucesso, `1` erro, `2` argumentos errados. Pare todos os perfis em execução no fim do dia de trabalho:

```sh
for id in $(mirage profiles list --all --json | jq -r '.profiles[].id'); do
  mirage profiles stop "$id"
done
```

## O que mais o comando faz?

| Comando | Para |
|---|---|
| `mirage playwright install` | Instala a versão do Playwright que o app precisa, `--python` para pip |
| `mirage mcp` | Conecta um [agente de IA](/features/ai-agents-mcp/) sem o caminho do app |
| `mirage cloud …` | Trabalha com perfis na nuvem de um workspace enquanto o app está fechado, veja [sincronização na nuvem](/features/cloud-sync/) |

## Funciona num servidor?

Sim, com o [executor headless](/features/headless-docker/): aponte `MIRAGE_LOCAL_API_URL` para ele e use os mesmos comandos.

Referência completa: [guia da linha de comando](/docs/automation/cli/).
