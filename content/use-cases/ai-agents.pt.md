---
slug: "ai-agents"
title: "Um navegador para agentes de IA com perfis separados"
description: "Como dar a um agente de IA seu próprio perfil de navegador via MCP, com sites permitidos, aprovação para passos arriscados e um diário de cada ação."
answer: "O Mirage Browser dá a um agente de IA um perfil de navegador real pelo seu servidor MCP embutido. Cada perfil tem cookies, proxy e impressão digital próprios, e uma política com os sites permitidos e as ações que pedem sua aprovação. Claude, Cursor, Codex e outros clientes MCP conectam sem software extra. O agente nunca vê senhas salvas."
updated: "2026-12-26"
---

## Por que um agente de IA precisa do próprio perfil de navegador?

Um agente que trabalha no seu navegador do dia a dia pode ler todas as sessões em que você está logado. Um perfil separado o limita a um conjunto de cookies, um proxy e uma tarefa. Se você roda vários agentes, ou um agente para vários clientes, cada um recebe seu perfil e eles não compartilham estado.

## Como um agente se conecta ao Mirage?

O próprio Mirage é um servidor MCP, então não há mais nada para instalar. Você adiciona uma entrada nas configurações do seu cliente, e o cliente inicia o Mirage com a flag `--mcp`. Na primeira vez que um cliente se conecta, o app pergunta se deve permitir.

| Cliente | Onde vai a entrada |
|---|---|
| Claude Desktop | `claude_desktop_config.json` |
| Claude Code | `claude mcp add mirage` |
| Cursor | `~/.cursor/mcp.json` |
| Codex | `~/.codex/config.toml` |
| Qualquer cliente com streamable HTTP | `http://127.0.0.1:<port>/mcp` com uma chave de API |

O texto exato para o seu computador aparece no app. Os passos estão em [agentes de IA (MCP)](/docs/automation/agents/).

## O que o agente pode fazer num perfil?

Ele pode listar os perfis que tem permissão de ver, abri-los e fechá-los, abrir páginas e abas, ler uma página como retrato, texto extraído ou captura de tela, rolar e esperar e, se a política permitir, clicar, digitar, pressionar teclas e escolher opções. Cliques e digitação seguem um ritmo humano.

## Como mantenho o controle do que o agente faz?

Todo perfil tem uma política, e um perfil sem política fica fechado para agentes.

- Sites permitidos: uma lista de domínios, com os demais domínios em perguntar ou negar.
- Ações arriscadas: pagamento, credenciais, envio de mensagens, uploads, downloads e exclusão são definidos um a um como permitir, perguntar ou negar.
- Limites: ações por minuto, duração da sessão e número de abas.
- Modo protegido: enquanto um agente está conectado, requisições da página que mudam algo esperam a sua aprovação.

Quando um passo precisa da sua resposta, um cartão mostra a ação, o site e o objetivo declarado pelo agente. Pagamentos, credenciais e concessões de acesso são confirmados um por um. Cada chamada de ferramenta vai para um diário, inclusive as que a política negou.

## Posso usar Playwright em vez de MCP?

Sim. A Local API, o SDK para TypeScript e Python e a linha de comando iniciam um perfil e entregam ao seu script uma conexão Playwright. Isso serve para agentes que você mesmo constrói. Veja a [visão geral da automação](/docs/automation/).

```ts
import { Mirage } from "@mirage-browser/sdk";

const mirage = new Mirage(); // reads MIRAGE_API_KEY and finds the app
const profile = await mirage.profiles.find("Agent 1");
const { browser, context } = await mirage.profiles.connect(profile!.id);
const page = context.pages()[0] ?? (await context.newPage());
await page.goto("https://example.com");
await browser.close(); // the profile stays open
```

Os pacotes do SDK são publicados junto com a beta pública.

## Dá para testar de graça?

O plano gratuito tem {free.profiles} e inclui a API e o servidor MCP. O Mirage ainda está em desenvolvimento: a alfa fechada não começou. Veja os [preços](/pricing/).

## O que não devo esperar?

O Mirage não fornece um modelo. Agentes externos trazem o deles, e o [assistente](/docs/automation/assistant/) embutido funciona com a sua própria chave de API. Até a versão headless para servidor chegar com o beta público, o agente e o app rodam no mesmo computador de mesa. O agente continua sujeito às regras dos sites que visita, e você responde pelo que ele faz lá.
