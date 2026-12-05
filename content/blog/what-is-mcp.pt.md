---
slug: "what-is-mcp"
title: "O que é MCP e como ele conecta um agente de IA a um navegador?"
description: "O Model Context Protocol em palavras simples: hosts, clientes e servidores, o que um servidor expõe, por que o servidor decide o que o agente pode fazer e como um navegador vira um servidor MCP."
answer: "MCP, o Model Context Protocol, é um padrão aberto que permite a um aplicativo de IA chamar ferramentas de outros programas. O aplicativo, como Claude ou Cursor, é o host; cada programa com que ele fala é um servidor. Quando o navegador é um servidor MCP, o agente abre páginas, lê e clica, e o navegador decide quais chamadas passam."
updated: "2026-12-05"
published: "2026-12-05"
tags: ["ai-agents", "mcp", "basics"]
author: "Mirage Browser"
---

## Por que o MCP foi necessário?

Antes dele, cada aplicativo de IA escrevia seu próprio conector para cada ferramenta. Um plugin de navegador para um assistente não funcionava em outro. O MCP dá aos dois lados um único protocolo: uma ferramenta escrita uma vez como servidor MCP funciona em qualquer host MCP, e um host ganha novas capacidades adicionando servidores, não código novo.

## Quem é quem no MCP?

| Parte | Papel | Exemplo |
|---|---|---|
| Host | O aplicativo de IA que a pessoa usa; cuida do consentimento e do modelo | Claude Desktop, Claude Code, Cursor |
| Cliente | Uma conexão dentro do host, uma por servidor | Criado pelo host para você |
| Servidor | Um programa que expõe ferramentas, recursos e prompts | Um navegador, um banco de dados, um sistema de arquivos |

As mensagens são JSON-RPC. Um servidor local normalmente roda como um processo que o host inicia, conversando pela entrada e saída padrão; um remoto é acessado por HTTP.

## O que um servidor expõe?

- **Ferramentas**: ações com argumentos tipados, como `navigate` ou `click`. O modelo decide quando chamá-las.
- **Recursos**: dados que o host pode ler, como um arquivo ou um retrato da página.
- **Prompts**: instruções prontas que uma pessoa pode escolher.

A especificação também diz que os servidores não devem ver a conversa inteira nem uns aos outros: o host passa a cada servidor só o que ele precisa.

## Quem decide o que o agente pode fazer?

Dois lugares, e os dois importam. O host pergunta à pessoa antes de conectar um servidor e pode perguntar antes das chamadas de ferramentas. O servidor decide o que cada chamada pode fazer no seu próprio mundo. Para um navegador a segunda é a verificação mais forte, porque só o navegador sabe qual perfil, site e ação uma chamada toca. Um modelo pode ser convencido por um texto na página; a política de um servidor, não.

## Como um navegador vira um servidor MCP?

O app do navegador inicia em modo MCP quando o host o abre e lista as ferramentas do navegador. Com o Mirage, uma linha no Claude Code:

```sh
claude mcp add mirage -- "/Applications/Mirage Browser.app/Contents/MacOS/Mirage Browser" --mcp
```

Então o agente pode chamar `list_profiles`, `open_profile`, `navigate`, `snapshot`, `click` e `fill`. Cada chamada é conferida com a política do perfil: domínios permitidos, quais ações arriscadas esperam por uma pessoa e limites. Perfis sem política ficam fechados para agentes, e cada chamada é registrada num diário.

## O MCP é seguro?

O protocolo transporta chamadas; a segurança vem do que hosts e servidores impõem. Dê ao agente o mínimo de que ele precisa, mantenha ações arriscadas sob aprovação e leia o diário. Mais em [Como dar um navegador a um agente de IA sem entregar tudo?](/blog/ai-agent-browser-safety/) e na página [agentes de IA e MCP](/features/ai-agents-mcp/).

## De onde vêm esses fatos?

- [Architecture, Model Context Protocol specification](https://modelcontextprotocol.io/specification/latest/architecture)
- [LLM01:2025 Prompt Injection, OWASP GenAI Security Project](https://genai.owasp.org/llmrisk/llm01-prompt-injection/)
