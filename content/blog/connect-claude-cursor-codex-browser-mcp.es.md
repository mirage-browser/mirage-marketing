---
slug: "connect-claude-cursor-codex-browser-mcp"
title: "¿Cómo conectar Claude, Cursor o Codex a un navegador por MCP?"
description: "Conecta Claude, Cursor, Codex o un cliente HTTP a Mirage Browser por MCP: --mcp stdio frente a streamable HTTP, políticas de perfil y herramientas."
answer: "Prepara primero Mirage activando las conexiones de agentes y asignando una política a cada perfil permitido, porque los perfiles sin política siguen cerrados. Luego añade el ejecutable con --mcp en Claude, Cursor o Codex, o conecta por streamable HTTP con una clave API, y permite el cliente al inicio."
updated: "2026-12-07"
published: "2026-12-07"
tags: ["ai-agents", "mcp", "how-to"]
author: "Mirage Browser"
---

## ¿Qué preparo en Mirage antes de añadir un cliente?

Haz dos cosas en Mirage primero para que el cliente no se conecte a una lista vacía:

1. Abre **Agentes › Conexión** y elige **Conectar aplicaciones de agentes**. Mirage crea una clave de agente dentro de su propia carpeta de datos, legible solo por tu usuario. Esa clave nunca entra en el archivo de configuración del cliente, y **Desconectar** la revoca al instante.
2. Abre **Agentes › Políticas** y asigna una política a cada perfil que el agente tenga permitido tocar. **Un perfil sin política sigue cerrado para los agentes.**

Partir de una plantilla **Prudente** mantiene activos los clics y la escritura, mientras retiene las acciones arriesgadas para confirmación y deja el modo protegido activado. Las claves para scripts siguen separadas; una clave de agente recibe `403` en los endpoints de inicio o parada de perfil de la Local API hasta que el perfil tenga política.

## ¿Cómo conecto Claude, Cursor o Codex en modo `--mcp` stdio?

En modo stdio, el cliente MCP lanza Mirage como un subproceso local usando la bandera `--mcp`. Si Mirage aún no está abierto, el cliente lo inicia; si abres **Agentes › Conexión**, la aplicación muestra la ruta exacta del binario en tu equipo.

Las rutas habituales son `/Applications/Mirage Browser.app/Contents/MacOS/Mirage Browser` en macOS, `C:\Users\<you>\AppData\Local\Programs\Mirage Browser\Mirage Browser.exe` en Windows, y el AppImage o `/opt/Mirage Browser/mirage-browser` en Linux.

**Claude Code** registra el servidor con un solo comando:

```sh
claude mcp add mirage -- "/Applications/Mirage Browser.app/Contents/MacOS/Mirage Browser" --mcp
```

**Claude Desktop** (`claude_desktop_config.json`) y **Cursor** (`~/.cursor/mcp.json` de forma global o `.cursor/mcp.json` para un repositorio) usan la misma entrada JSON:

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

**Codex** lee TOML desde `~/.codex/config.toml`:

```toml
[mcp_servers.mirage]
command = "/Applications/Mirage Browser.app/Contents/MacOS/Mirage Browser"
args = ["--mcp"]
```

Si ya usas la [línea de comandos de Mirage](/features/command-line/), puedes pasar `mirage mcp` como comando en lugar de la ruta completa de la aplicación.

## ¿Cuándo usar streamable HTTP en lugar de `--mcp` stdio?

Algunos clientes o ejecutores de agentes propios no pueden lanzar un proceso local `--mcp`, o prefieren hablar por HTTP con un navegador ya abierto. Mirage también expone un endpoint streamable HTTP en `http://127.0.0.1:<port>/mcp`.

| Transporte | Cómo se conecta el cliente | Credenciales | Ciclo del proceso |
|---|---|---|---|
| `--mcp` stdio | El cliente lanza Mirage (`args: ["--mcp"]`) | La clave se queda en la carpeta de datos de Mirage | El cliente abre Mirage si está cerrado |
| Streamable HTTP | El cliente envía JSON-RPC por POST a `http://127.0.0.1:<port>/mcp` | Cabecera `Authorization: Bearer <key>` | Tú inicias Mirage y activas la Local API |

Para streamable HTTP, crea una clave con alcance para *Agente de IA (MCP)* en **Automatización › Claves de API**, y copia la dirección localhost exacta que aparece en **Agentes › Conexión**.

## ¿Qué ocurre en la primera conexión?

Reinicia tu cliente tras guardar su configuración. La primera vez que el cliente envía una petición MCP, Mirage muestra una solicitud de confirmación con el nombre declarado por el cliente —por ejemplo, `"Cursor wants to connect to Mirage"`— y te pide elegir **Permitir** o **Bloquear**.

Mientras Mirage espera tu respuesta, el cliente queda bloqueado hasta cinco minutos y no puede invocar herramientas. Más adelante puedes cambiar un cliente entre permitido y bloqueado en **Agentes › Conexión**.

## ¿Qué herramientas recibe el agente?

Una vez conectado, el cliente ve herramientas del navegador limitadas a los perfiles cuyas políticas permiten el acceso:

- **Perfiles y pestañas**: `list_profiles`, `open_profile`, `close_profile`, `tabs`, `navigate`
- **Lectura de páginas**: `snapshot`, `extract`, `screenshot`, `scroll`, `wait_for`
- **Acciones en la página**: `click`, `fill`, `press_key`, `select_option`, `hover`

Los clics y la escritura avanzan a ritmo humano, y el texto de la página vuelve al modelo marcado como contenido no fiable para que el agente distinga el texto del sitio de tus instrucciones. Cada llamada —incluidas las denegadas por una política— se registra en **Agentes › Registro**.

## ¿Qué hago si el cliente conecta pero no puede abrir un perfil?

| Síntoma | Causa probable | Solución |
|---|---|---|
| `list_profiles` no devuelve nada | Ningún perfil tiene una política asignada | Asigna una política en **Agentes › Políticas** |
| El cliente se queda colgado o es rechazado | Se pasó por alto o se bloqueó la primera solicitud de conexión | Permite el cliente en **Agentes › Aprobaciones** o **Agentes › Conexión** |
| El cliente HTTP recibe error de autorización | La clave carece del alcance `mcp` | Crea una clave para *Agente de IA (MCP)* en **Automatización › Claves de API** |
| Conexión HTTP rechazada | La aplicación o la Local API no están en marcha | Inicia Mirage y activa la Local API |

Referencia completa y solución de problemas: [agentes de IA y MCP](/features/ai-agents-mcp/) y la [guía de agentes de IA (MCP)](/docs/automation/agents/).

## ¿De dónde salen estos datos?

- [Transports, especificación Model Context Protocol](https://modelcontextprotocol.io/specification/latest/basic/transports)
- [Architecture, especificación Model Context Protocol](https://modelcontextprotocol.io/specification/latest/architecture)
- [LLM01:2025 Prompt Injection, OWASP GenAI Security Project](https://genai.owasp.org/llmrisk/llm01-prompt-injection/)
