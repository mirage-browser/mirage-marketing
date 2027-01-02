---
slug: "connect-claude-cursor-codex-browser-mcp"
title: "Como conectar Claude, Cursor ou Codex a um navegador via MCP?"
description: "Conecte Claude, Cursor, Codex ou um cliente HTTP ao Mirage Browser via MCP: --mcp stdio vs streamable HTTP, políticas de perfil e ferramentas."
answer: "Prepare o Mirage primeiro ativando conexões de agentes e atribuindo uma política a cada perfil liberado, pois perfis sem política continuam fechados. Depois adicione o executável com --mcp no Claude, Cursor ou Codex, ou conecte via streamable HTTP com chave de API, e permita o cliente na primeira chamada."
updated: "2026-12-07"
published: "2026-12-07"
tags: ["ai-agents", "mcp", "how-to"]
author: "Mirage Browser"
---

## O que preparo no Mirage antes de adicionar um cliente?

Faça duas coisas no Mirage antes para o cliente não se conectar a uma lista vazia:

1. Abra **Agentes › Conectar** e escolha **Conectar aplicativos de agentes**. O Mirage cria uma chave de agente dentro da própria pasta de dados dele, legível só pelo seu usuário. Essa chave nunca vai para o arquivo de configuração do cliente, e **Desconectar** a revoga na hora.
2. Abra **Agentes › Políticas** e atribua uma política a cada perfil que o agente pode tocar. **Um perfil sem política continua fechado para agentes.**

Começar com um modelo **Cuidadoso** mantém cliques e digitação liberados enquanto segura ações arriscadas para confirmação e deixa o modo protegido ligado. Chaves de script continuam separadas; uma chave de agente recebe `403` nos endpoints de iniciar ou parar perfil da Local API até o perfil ter uma política.

## Como conecto Claude, Cursor ou Codex no modo `--mcp` stdio?

No modo stdio, o cliente MCP inicia o Mirage como um subprocesso local com a flag `--mcp`. Se o Mirage ainda não estiver rodando, o cliente o inicia; ao abrir **Agentes › Conectar**, o aplicativo mostra o caminho exato do executável no seu computador.

Os caminhos típicos são `/Applications/Mirage Browser.app/Contents/MacOS/Mirage Browser` no macOS, `C:\Users\<you>\AppData\Local\Programs\Mirage Browser\Mirage Browser.exe` no Windows, e o AppImage ou `/opt/Mirage Browser/mirage-browser` no Linux.

**Claude Code** registra o servidor com um comando:

```sh
claude mcp add mirage -- "/Applications/Mirage Browser.app/Contents/MacOS/Mirage Browser" --mcp
```

**Claude Desktop** (`claude_desktop_config.json`) e **Cursor** (`~/.cursor/mcp.json` globalmente ou `.cursor/mcp.json` para um repositório) usam a mesma entrada JSON:

```json
{
  "mcpServers": {
    "mirage": {
      "command": "/Applications/Mirage Browser.app/Contents/MacOS/Mirage Browser",
      "args": ["--mcp"]
    }
  }
}
```

**Codex** lê TOML de `~/.codex/config.toml`:

```toml
[mcp_servers.mirage]
command = "/Applications/Mirage Browser.app/Contents/MacOS/Mirage Browser"
args = ["--mcp"]
```

Se você já usa a [linha de comando do Mirage](/features/command-line/), pode passar `mirage mcp` como comando em vez do caminho completo do aplicativo.

## Quando usar streamable HTTP em vez de `--mcp` stdio?

Alguns clientes ou executores próprios de agentes não conseguem iniciar um processo `--mcp` local, ou preferem conversar por HTTP com um navegador já aberto. O Mirage também expõe um endpoint streamable HTTP em `http://127.0.0.1:<port>/mcp`.

| Transporte | Como o cliente conecta | Credenciais | Ciclo do processo |
|---|---|---|---|
| `--mcp` stdio | O cliente inicia o Mirage (`args: ["--mcp"]`) | A chave fica na pasta de dados do Mirage | O cliente abre o Mirage se estiver fechado |
| Streamable HTTP | O cliente envia JSON-RPC por POST para `http://127.0.0.1:<port>/mcp` | Cabeçalho `Authorization: Bearer <key>` | Você inicia o Mirage e liga a Local API |

Para streamable HTTP, crie uma chave com escopo para *Agente de IA (MCP)* em **Automação › Chaves de API**, e copie o endereço localhost exato exibido em **Agentes › Conectar**.

## O que acontece na primeira conexão?

Reinicie seu cliente depois de salvar a configuração. Na primeira vez que o cliente enviar uma requisição MCP, o Mirage exibe um pedido de confirmação com o nome informado pelo cliente — por exemplo, `"Cursor wants to connect to Mirage"` — e pede que você escolha **Permitir** ou **Bloquear**.

Enquanto o Mirage espera sua resposta, o cliente fica bloqueado por até cinco minutos e não pode chamar nenhuma ferramenta. Depois você pode alternar um cliente entre permitido e bloqueado em **Agentes › Conectar**.

## Quais ferramentas o agente recebe?

Depois de conectado, o cliente vê ferramentas do navegador limitadas aos perfis cujas políticas permitem acesso:

- **Perfis e abas**: `list_profiles`, `open_profile`, `close_profile`, `tabs`, `navigate`
- **Leitura de páginas**: `snapshot`, `extract`, `screenshot`, `scroll`, `wait_for`
- **Ações na página**: `click`, `fill`, `press_key`, `select_option`, `hover`

Cliques e digitação acontecem em ritmo humano, e o texto da página retorna ao modelo marcado como conteúdo não confiável para que o agente separe texto do site das suas instruções. Cada chamada — incluindo chamadas negadas por política — é registrada em **Agentes › Registro**.

## E se o cliente conectar, mas não conseguir abrir um perfil?

| Sintoma | Causa provável | Correção |
|---|---|---|
| `list_profiles` não retorna nada | Nenhum perfil tem uma política atribuída | Atribua uma política em **Agentes › Políticas** |
| Cliente trava ou é recusado | O pedido inicial de conexão foi perdido ou bloqueado | Permita o cliente em **Agentes › Aprovações** ou **Agentes › Conectar** |
| Cliente HTTP recebe erro de autorização | A chave não tem o escopo `mcp` | Crie uma chave para *Agente de IA (MCP)* em **Automação › Chaves de API** |
| Conexão HTTP recusada | O app ou a Local API não está rodando | Inicie o Mirage e ligue a Local API |

Referência completa e solução de problemas: [agentes de IA e MCP](/features/ai-agents-mcp/) e o [guia de agentes de IA (MCP)](/docs/automation/agents/).

## De onde vêm esses fatos?

- [Transports, especificação Model Context Protocol](https://modelcontextprotocol.io/specification/latest/basic/transports)
- [Architecture, especificação Model Context Protocol](https://modelcontextprotocol.io/specification/latest/architecture)
- [LLM01:2025 Prompt Injection, OWASP GenAI Security Project](https://genai.owasp.org/llmrisk/llm01-prompt-injection/)
