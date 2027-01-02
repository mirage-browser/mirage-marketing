---
slug: "antidetect-browsers-with-mcp"
title: "¿Qué navegadores antidetect tienen un servidor MCP para Claude?"
description: "GoLogin, AdsPower, Dolphin Anty, MoreLogin, Incogniton y Mirage tienen servidor MCP; Kameleo no. Qué permite cada uno a Claude y qué revisar antes."
answer: "A 24 de diciembre de 2026, GoLogin, AdsPower, Dolphin Anty, MoreLogin e Incogniton documentan un servidor MCP que Claude puede usar, y Mirage lo trae integrado. Unos solo gestionan perfiles; otros además hacen clic y escriben en las páginas. Kameleo dice que no tiene uno propio. No lo encontramos en Octo Browser ni para los perfiles de Multilogin."
updated: "2026-12-24"
published: "2026-12-24"
tags: ["ai-agents", "mcp", "choosing"]
author: "Mirage Browser"
---

## ¿Qué navegadores antidetect tienen un servidor MCP?

Hacemos Mirage, así que lee esto como la lista de un fabricante y comprueba las páginas enlazadas. Todo lo que decimos de los demás viene de su documentación o de sus paquetes publicados, consultados el 24 de diciembre de 2026. No instalamos los servidores.

| Navegador | Servidor MCP | Gestiona perfiles | Trabaja en las páginas |
|---|---|---|---|
| GoLogin | Sí, `gologin-mcp` en npm | Sí | No consta para perfiles de navegador |
| AdsPower | Sí, `local-api-mcp-typescript` en npm | Sí | Sí |
| Dolphin Anty | Sí, integrado en la aplicación | Sí | Con un servidor chrome-devtools-mcp aparte |
| MoreLogin | Sí, funciona junto a la aplicación | Sí | Sí |
| Incogniton | Sí, alojado por la empresa | Sí | No, conectas Playwright tú |
| Mirage | Sí, integrado en la aplicación | Abre y cierra los perfiles que permites | Sí |
| Kameleo | No, lo dice él mismo | No | Con Playwright MCP |
| Multilogin | No lo encontramos; hay un kit para teléfonos en la nube | No | No |
| Octo Browser | No lo encontramos | No | No |

Si el protocolo es nuevo para ti, empieza por [¿Qué es MCP?](/blog/what-is-mcp/)

## ¿Qué diferencia hay entre gestionar perfiles y trabajar en las páginas?

De eso depende lo que puedes pedirle a Claude.

- **Gestionar** es "crea diez perfiles con estos proxies" o "muéstrame qué perfiles están abiertos". El agente nunca ve una página web.
- **Trabajar en las páginas** es "abre la página de pedidos y pasa los totales a una tabla". El agente lee la página, hace clic y escribe, y tiene a su alcance todas las sesiones de ese perfil.

Lo segundo es más útil y más arriesgado. Pero un servidor que solo gestiona perfiles también puede hacer daño: algunos pueden eliminar un perfil.

## ¿Cómo se conecta Claude a uno de ellos?

Los pasos se parecen en casi todos:

1. Instala y abre la aplicación del navegador. La mayoría de estos servidores le pasa las órdenes a ella.
2. Consigue el token o activa MCP en los ajustes. GoLogin e Incogniton usan un token de tu cuenta; Dolphin Anty tiene un interruptor en los ajustes.
3. Añade el servidor a Claude. Claude Desktop lee `claude_desktop_config.json`; Claude Code tiene el comando `claude mcp add`.
4. Reinicia Claude y pide primero algo inofensivo, como la lista de perfiles.

En Mirage todo se reduce a un comando, porque el servidor es la propia aplicación:

```sh
claude mcp add mirage -- "/Applications/Mirage Browser.app/Contents/MacOS/Mirage Browser" --mcp
```

Los demás clientes están en [cómo conectar Claude, Cursor o Codex](/blog/connect-claude-cursor-codex-browser-mcp/).

## ¿Qué revisar antes de darle un perfil a Claude?

| Pregunta | Por qué importa |
|---|---|
| ¿Dónde funciona el servidor? | Uno local deja las órdenes en tu equipo; uno alojado las recibe en la empresa |
| ¿Se puede limitar a ciertos perfiles? | Un solo token suele abrir toda la cuenta |
| ¿Quién pide la confirmación? | Si es solo el cliente de IA, un "permitir siempre" quita la pregunta |
| ¿Puede eliminar, exportar cookies o ejecutar scripts? | Esas llamadas no se deshacen |
| ¿Hay un registro de cada llamada? | Sin él no sabrás qué hizo el agente |
| ¿El texto de las páginas se marca como no fiable? | Una página puede contener instrucciones escritas para el agente |

Lo último es la inyección de instrucciones, y ningún producto la elimina del todo. Explicamos los riesgos en [seguridad del navegador para un agente de IA](/blog/ai-agent-browser-safety/).

Lee también las notas de instalación. Por ejemplo, la guía de AdsPower te pide desactivar la verificación de la API mientras funciona el servidor y advierte de que antes debes asegurarte de que el perfil es de confianza.

## ¿Y si mi navegador no tiene servidor MCP?

A menudo puedes conectar uno genérico. Playwright MCP y chrome-devtools-mcp se conectan a un perfil de Chromium que abre una dirección de depuración. Dolphin Anty lo documenta con un pequeño script, y Kameleo describe la misma vía para Playwright MCP.

Hay dos límites. Funciona con perfiles de Chromium, no de Firefox. Y un servidor genérico no sabe nada de tus cuentas, así que no tiene reglas por perfil: el agente llega a todo lo que tenga la sesión abierta. La comparación está en [navegador con perfiles por MCP o Playwright MCP](/blog/profile-browser-mcp-vs-playwright-mcp/).

Para un navegador Firefox sin gestor de perfiles, el proyecto de código abierto Camoucat (antes Camoufox) tiene [un servidor MCP propio](/blog/camoufox-alternatives/).

## ¿Cómo responde Mirage a esas preguntas?

- **En tu equipo.** El servidor es la propia aplicación.
- **Cerrado de entrada.** El agente solo ve los perfiles que tienen reglas.
- **Confirmación en el propio navegador.** Con la plantilla Prudente, que es la inicial, los pagos, las credenciales y dar acceso te esperan a ti, permita lo que permita el cliente de IA.
- **Registro.** Se anota cada llamada, también las denegadas.
- **Sus límites.** Por MCP el agente no puede crear ni eliminar perfiles: para eso están el [SDK](/features/automation-sdk/) y la aplicación. Además, Mirage sigue en desarrollo, mientras que los demás productos se pueden descargar sin más.

Los detalles están en [agentes de IA y MCP](/features/ai-agents-mcp/).

## ¿Un perfil con MCP se nota menos?

No. MCP cambia quién maneja el perfil, no lo que el perfil comunica al sitio. Un agente también es automatización, y muchos sitios la limitan en sus condiciones. Los perfiles separados mantienen aparte las sesiones, pero no dan permiso.

## ¿De dónde salen estos datos?

- [MCP Server, documentación de GoLogin](https://gologin.com/docs/api-reference/ai-integrations/mcp-server)
- [AdsPower LocalAPI MCP Server, blog de AdsPower](https://www.adspower.com/blog/adspower-local-api-mcp-server)
- [Dolphin MCP, ayuda de Dolphin Anty](https://docs.dolphin-anty.com/en/api/dolphin-mcp)
- [Conectar chrome-devtools-mcp, ayuda de Dolphin Anty](https://docs.dolphin-anty.com/en/api/connecting-chrome-devtools-mcp-to-dolphin-anty)
- [Resumen de MCP, guía de MoreLogin](https://guide.morelogin.com/mcp/overview)
- [MCP server for AI assistants, documentación de Incogniton](https://api-docs.incogniton.com/mcp)
- [MCP and Kameleo, glosario de Kameleo](https://kameleo.io/glossary/mcp)
- [Agentes de IA y teléfonos en la nube, ayuda de Multilogin](https://multilogin.com/help/en_US/cloud-phone-agent)
- [Documentación de la API de Octo Browser](https://docs.octobrowser.net/en/)
