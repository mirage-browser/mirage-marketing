---
slug: "ai-agents"
title: "Un navegador para agentes de IA con perfiles separados"
description: "Cómo dar a un agente de IA su propio perfil de navegador mediante MCP, con sitios permitidos, aprobación para pasos arriesgados y un diario de cada acción."
answer: "Mirage Browser da a un agente de IA un perfil de navegador real con su servidor MCP integrado. Cada perfil tiene sus propias cookies, proxy y huella, y una política con los sitios permitidos y las acciones que piden tu aprobación. Claude, Cursor, Codex y otros clientes MCP se conectan sin software extra. El agente nunca ve contraseñas guardadas."
updated: "2026-12-26"
---

## ¿Por qué un agente de IA necesita su propio perfil de navegador?

Un agente que trabaja en tu navegador de cada día puede leer todas las sesiones que tienes iniciadas. Un perfil separado lo limita a un conjunto de cookies, un proxy y una tarea. Si usas varios agentes, o un agente para varios clientes, cada uno recibe su propio perfil y no comparten estado.

## ¿Cómo se conecta un agente a Mirage?

Mirage es en sí un servidor MCP, así que no hay nada más que instalar. Añades una entrada en los ajustes de tu cliente, y el cliente arranca Mirage con el flag `--mcp`. La primera vez que un cliente se conecta, la app pregunta si permitirlo.

| Cliente | Dónde va la entrada |
|---|---|
| Claude Desktop | `claude_desktop_config.json` |
| Claude Code | `claude mcp add mirage` |
| Cursor | `~/.cursor/mcp.json` |
| Codex | `~/.codex/config.toml` |
| Cualquier cliente con streamable HTTP | `http://127.0.0.1:<port>/mcp` con una clave de API |

El texto exacto para tu ordenador aparece en la app. Los pasos están en [agentes de IA (MCP)](/docs/automation/agents/).

## ¿Qué puede hacer el agente en un perfil?

Puede listar los perfiles que tiene permitido ver, abrirlos y cerrarlos, abrir páginas y pestañas, leer una página como instantánea, texto extraído o captura de pantalla, desplazarse y esperar y, si la política lo permite, hacer clic, escribir, pulsar teclas y elegir opciones. Los clics y la escritura van a ritmo humano.

## ¿Cómo mantengo el control de lo que hace el agente?

Cada perfil tiene una política, y un perfil sin política está cerrado para los agentes.

- Sitios permitidos: una lista de dominios, con el resto de dominios en preguntar o denegar.
- Acciones arriesgadas: pago, credenciales, envío de mensajes, subidas, descargas y borrado se configuran una a una como permitir, preguntar o denegar.
- Límites: acciones por minuto, duración de la sesión y número de pestañas.
- Modo protegido: mientras hay un agente conectado, las peticiones de la página que cambian algo esperan tu aprobación.

Cuando un paso necesita tu respuesta, una tarjeta muestra la acción, el sitio y el objetivo que declaró el agente. Los pagos, las credenciales y las concesiones de acceso se confirman uno a uno. Cada llamada a una herramienta se escribe en un diario, incluidas las que la política denegó.

## ¿Puedo usar Playwright en lugar de MCP?

Sí. La Local API, el SDK para TypeScript y Python y la línea de comandos inician un perfil y entregan a tu script una conexión de Playwright. Sirve para agentes que construyes tú. Consulta el [resumen de automatización](/docs/automation/).

```ts
import { Mirage } from "@mirage-browser/sdk";

const mirage = new Mirage(); // reads MIRAGE_API_KEY and finds the app
const profile = await mirage.profiles.find("Agent 1");
const { browser, context } = await mirage.profiles.connect(profile!.id);
const page = context.pages()[0] ?? (await context.newPage());
await page.goto("https://example.com");
await browser.close(); // the profile stays open
```

Los paquetes del SDK se publican junto con la beta pública.

## ¿Se puede probar gratis?

El plan gratuito tiene {free.profiles} e incluye la API y el servidor MCP. Mirage sigue en desarrollo: la alfa cerrada aún no ha empezado. Consulta los [precios](/pricing/).

## ¿Qué no debo esperar?

Mirage no pone el modelo. Los agentes externos traen el suyo, y el [asistente](/docs/automation/assistant/) integrado funciona con tu propia clave de API. Hasta que la versión headless para servidor llegue con la beta pública, el agente y la app funcionan en el mismo ordenador de escritorio. El agente sigue sujeto a las reglas de los sitios que visita, y tú respondes de lo que hace allí.
