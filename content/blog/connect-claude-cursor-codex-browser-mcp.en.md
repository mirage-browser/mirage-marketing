---
slug: "connect-claude-cursor-codex-browser-mcp"
title: "How do I connect Claude, Cursor or Codex to a browser via MCP?"
description: "Connect Claude, Cursor, Codex or any HTTP MCP client to Mirage Browser: --mcp stdio vs streamable HTTP, profile policies, first approval and tools."
answer: "Prepare Mirage first by enabling agent connections and assigning a policy to each profile the agent may use, because unpolicied profiles stay closed. Then add Mirage's executable with --mcp in Claude, Cursor or Codex, or connect over streamable HTTP with an API key, and allow the client on first call."
updated: "2026-12-07"
published: "2026-12-07"
tags: ["ai-agents", "mcp", "how-to"]
author: "Mirage Browser"
---

## What do I prepare in Mirage before adding a client?

Do two things in Mirage first so the client does not connect to an empty list:

1. Open **Agents › Connect** and choose **Connect agent apps**. Mirage creates an agent key inside its own data folder, readable by your user only. That key never goes into the client's config file, and **Disconnect** revokes it at once.
2. Open **Agents › Policies** and assign a policy to every profile the agent is allowed to touch. **A profile without a policy stays closed to agents.**

Starting from a **Careful** template keeps clicks and typing enabled while holding risky actions for confirmation and keeping protected mode on. Script API keys remain separate; an agent key receives `403` on Local API profile start or stop endpoints until a profile has a policy.

## How do I connect Claude, Cursor or Codex in `--mcp` stdio mode?

In stdio mode, the MCP client launches Mirage as a local subprocess using the `--mcp` flag. If Mirage is not running yet, the client starts it; if you open **Agents › Connect**, the app shows the exact binary path for your computer.

Typical executable paths are `/Applications/Mirage Browser.app/Contents/MacOS/Mirage Browser` on macOS, `C:\Users\<you>\AppData\Local\Programs\Mirage Browser\Mirage Browser.exe` on Windows, and the AppImage or `/opt/Mirage Browser/mirage-browser` on Linux.

**Claude Code** registers the server in one command:

```sh
claude mcp add mirage -- "/Applications/Mirage Browser.app/Contents/MacOS/Mirage Browser" --mcp
```

**Claude Desktop** (`claude_desktop_config.json`) and **Cursor** (`~/.cursor/mcp.json` globally or `.cursor/mcp.json` for one repository) use the same JSON entry:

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

**Codex** reads TOML from `~/.codex/config.toml`:

```toml
[mcp_servers.mirage]
command = "/Applications/Mirage Browser.app/Contents/MacOS/Mirage Browser"
args = ["--mcp"]
```

If you already use the [Mirage CLI](/features/command-line/), you can pass `mirage mcp` as the command instead of the full application path.

## When should I use streamable HTTP instead of `--mcp` stdio?

Some clients or custom agent runners cannot spawn a local `--mcp` process, or prefer talking to an already-running browser over HTTP. Mirage also exposes a streamable HTTP endpoint at `http://127.0.0.1:<port>/mcp`.

| Transport | How the client connects | Credentials | Process lifecycle |
|---|---|---|---|
| `--mcp` stdio | Client spawns Mirage (`args: ["--mcp"]`) | Key stays in Mirage's data folder | Client launches Mirage if closed |
| Streamable HTTP | Client posts JSON-RPC to `http://127.0.0.1:<port>/mcp` | `Authorization: Bearer <key>` header | You start Mirage and enable the Local API |

For streamable HTTP, create a key scoped *for AI agent (MCP)* under **Automation › API and keys**, and copy the exact localhost address shown in **Agents › Connect**.

## What happens on the first connection?

Restart your client after saving its config. The first time the client sends an MCP request, Mirage displays a confirmation prompt with the client's self-reported name—for example, `"Cursor wants to connect to Mirage"`—and asks you to choose **Allow** or **Block**.

While Mirage waits for your answer, the client stays blocked for up to five minutes and cannot invoke any tools. You can switch a client between allowed and blocked later in **Agents › Connect**.

## Which tools does the agent receive?

Once connected, the client sees browser tools scoped to the profiles whose policies allow access:

- **Profiles and tabs**: `list_profiles`, `open_profile`, `close_profile`, `tabs`, `navigate`
- **Reading pages**: `snapshot`, `extract`, `screenshot`, `scroll`, `wait_for`
- **Page actions**: `click`, `fill`, `press_key`, `select_option`, `hover`

Clicks and typing move at a human pace, and page text is returned to the model marked as untrusted content so the agent can distinguish page copy from your instructions. Every call—including calls denied by a policy—is recorded in **Agents › Journal**.

## What if the client connects but cannot open a profile?

| Symptom | Likely cause | Fix |
|---|---|---|
| `list_profiles` returns nothing | No profile has a policy assigned | Assign a policy in **Agents › Policies** |
| Client hangs or is refused | First-run connection prompt was missed or blocked | Allow the client in **Agents › Approvals** or **Agents › Connect** |
| HTTP client gets unauthorized | Key lacks the `mcp` scope | Create a key *for AI agent (MCP)* in **Automation › API and keys** |
| HTTP connection refused | App or Local API is not running | Start Mirage and turn on the Local API |

Full reference and troubleshooting: [AI agents and MCP](/features/ai-agents-mcp/) and the [AI agents (MCP) guide](/docs/automation/agents/).

## Where do these facts come from?

- [Transports, Model Context Protocol specification](https://modelcontextprotocol.io/specification/latest/basic/transports)
- [Architecture, Model Context Protocol specification](https://modelcontextprotocol.io/specification/latest/architecture)
- [LLM01:2025 Prompt Injection, OWASP GenAI Security Project](https://genai.owasp.org/llmrisk/llm01-prompt-injection/)
