---
slug: "ai-agents-mcp"
title: "¿Cómo dejar que un agente de IA trabaje en un perfil de navegador de forma segura?"
seoTitle: "Agentes de IA en perfiles de navegador, de forma segura"
description: "Mirage es un servidor MCP: conecta Claude, Cursor o Codex a tus perfiles de navegador, con políticas por perfil, confirmaciones para pasos arriesgados, un modo protegido y un diario de cada acción."
answer: "Mirage es en sí un servidor MCP. Conecta Claude, Cursor, Codex u otro cliente MCP, y el agente puede abrir un perfil, leer páginas, hacer clic y escribir. Cada paso se compara con la política del perfil: dominios permitidos, acciones arriesgadas que piden tu aprobación y límites. Pagos y credenciales siempre te esperan, y cada llamada queda en un diario."
updated: "2026-12-22"
order: 8
demo: "mcp"
---

## ¿Cómo conecto un agente?

1. En Mirage abre **Agentes › Conexión** y elige **Conectar aplicaciones de agentes**. La clave se queda en la carpeta de datos de Mirage y nunca va a los ajustes del agente.
2. En **Agentes › Políticas**, asigna una política a cada perfil que el agente pueda usar. Un perfil sin política está cerrado a los agentes.
3. Añade Mirage a tu cliente. **Agentes › Conexión** muestra la ruta exacta en tu equipo.

Claude Code:

```sh
claude mcp add mirage -- "/Applications/Mirage Browser.app/Contents/MacOS/Mirage Browser" --mcp
```

Claude Desktop o Cursor:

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

La primera vez que el cliente llama, Mirage pregunta si debe permitirlo.

## ¿Qué puede hacer el agente?

| Herramientas | Hace |
|---|---|
| `list_profiles`, `open_profile`, `close_profile` | Encuentra y abre los perfiles que sus políticas permiten |
| `tabs`, `navigate` | Abre y cambia pestañas, va a una página |
| `snapshot`, `extract`, `extract_data`, `screenshot`, `scroll`, `wait_for` | Lee la página |
| `click`, `fill`, `press_key`, `select_option`, `hover` | Actúa, si la política permite clics y escritura |
| `hand_to_person` | Te pide que hagas un paso tú: un captcha, un inicio de sesión, un segundo factor o un pago |

Los clics y la escritura se mueven como los de una persona, y el texto de la página llega al agente marcado como no fiable, para que distinga una página de tus instrucciones.

## ¿Qué controla una política?

| Plantilla | Clics y escritura | Acciones arriesgadas | Sitios nuevos | Modo protegido |
|---|---|---|---|---|
| Prudente | Sí | Pregunta; descargas permitidas; subidas y borrado denegados | Pregunta | Activado |
| Solo lectura | No | Denegadas | Pregunta | Activado |
| Acceso total | Sí | Permitidas | Permitidos | Desactivado |

Además de la plantilla: **Dominios permitidos** (`*.example.com` incluye subdominios), permitir, preguntar o denegar para pagos, credenciales, envío de mensajes, exportación de sesión, autorización de aplicaciones, concesión de acceso, subida, descarga y borrado, y límites de acciones por minuto, duración de sesión y pestañas.

Una página puede intentar llevar al agente a otro sitio con lo que acaba de leer. Con **Preguntar antes de sitios nuevos** activado, el agente trabaja en el sitio donde empezó y en tus **Dominios permitidos**, y cualquier otro sitio espera tu permiso. Los bancos y los servicios de pago y de salud conocidos quedan cerrados salvo que los incluyas en la lista, igual que tu red local con cualquier política.

## ¿Cómo es una confirmación?

Una tarjeta en **Agentes › Aprobaciones** muestra la acción, el sitio y el objetivo declarado por el agente. Permite o rechaza, con un motivo que el agente verá. Pagos, credenciales y concesiones de acceso se confirman uno a uno, manteniendo pulsado el botón un segundo, y se rechazan si nadie responde en 15 minutos; un equipo puede fijar esa espera entre 1 y 60 minutos. También puedes rechazar desde [Telegram](/features/telegram-bot/). En un servidor sin la aplicación, el [ejecutor headless](/features/headless-docker/) hace las mismas preguntas en la línea de comandos.

## ¿Qué es el modo protegido?

Un agente podría intentar que la propia página envíe una petición. En modo protegido, toda petición de la página que cambia algo te espera mientras hay un agente conectado. En plataformas de anuncios conocidas, las lecturas pasan, y lanzar una campaña o cambiar un presupuesto siempre queda retenido.

## ¿Dónde veo lo que hizo el agente?

**Agentes › Registro** registra cada llamada a herramienta: hora, cliente, perfil, herramienta, argumentos y decisión, incluidos los pasos denegados. Una [grabación de sesión](/features/session-recordings/) añade la pantalla y las peticiones de red.

Tareas de ejemplo y configuración para equipos: [navegador para agentes de IA](/use-cases/ai-agents/) y la [guía de agentes](/docs/automation/agents/).
