---
slug: "profile-browser-mcp-vs-playwright-mcp"
title: "Navegador con perfiles por MCP o Playwright MCP: ¿en qué se diferencian?"
seoTitle: "Navegador con perfiles por MCP frente a Playwright MCP"
description: "Playwright MCP o navegador con perfiles por MCP: contextos efímeros frente a perfiles persistentes con cookies, proxies, políticas y sincronización."
answer: "Playwright MCP maneja un contexto limpio o local único, ideal para probar tu propia app y tareas sin sesión. Un navegador con perfiles por MCP como Mirage da a los agentes perfiles aislados persistentes con cookies, proxy, huella coherente, políticas por perfil, aprobaciones, modo protegido y sincronización cifrada."
updated: "2026-12-22"
published: "2026-12-07"
tags: ["ai-agents", "mcp", "choosing"]
author: "Mirage Browser"
---

## ¿Qué tienen en común Playwright MCP y un navegador con perfiles por MCP?

Ambas herramientas permiten que un host MCP como Claude, Cursor o Codex controle un navegador real mediante el Model Context Protocol. En lugar de obligar al modelo a adivinar coordenadas sobre capturas en cada turno, las dos exponen lectura estructurada de páginas (instantáneas del árbol de accesibilidad, extracción de texto y capturas cuando hacen falta) junto con navegación, clics y rellenado de formularios.

La diferencia no está en si el agente sabe pulsar un botón. La diferencia está en qué entorno de navegador hay detrás de esas herramientas MCP y quién controla lo que el agente puede tocar.

## ¿Cómo cambian el estado del navegador, los proxies y las huellas?

Playwright está diseñado en torno a sesiones limpias `BrowserContext` para aislar pruebas. Por defecto, Playwright MCP arranca en un contexto efímero —o apunta a una única carpeta local de datos en tu equipo— compartiendo tu IP anfitriona y la huella de tu máquina salvo que montes tú mismo proxies y opciones de lanzamiento.

Un navegador con perfiles como Mirage parte de identidades persistentes y aisladas. Cada perfil conserva sus propias cookies, almacenamiento, proxy y huella coherente a nivel de motor Chromium o Firefox, y ejecuta clics y escritura a ritmo humano.

| Aspecto | Playwright MCP | Navegador con perfiles por MCP (Mirage) |
|---|---|---|
| Estado del navegador | Contexto efímero o una carpeta local única | Perfiles aislados persistentes por tarea o cliente |
| Cookies e inicios de sesión | Limpios en cada sesión salvo gestión manual | Guardados por perfil; el agente nunca lee contraseñas |
| Proxies | Opción global o configuración manual al lanzar | Proxy dedicado por perfil |
| Huella digital | Valores estándar de Playwright | Huella coherente por perfil entre sesiones |
| Políticas y aprobaciones | Avisos genéricos del host MCP por herramienta | Política por perfil, dominios permitidos, espera de 1 s crítica |
| Guardia de peticiones de página | Ninguna integrada | El modo protegido retiene peticiones que cambian estado |
| Trabajo en equipo | Carpeta local en un solo equipo | Sincronización cifrada de extremo a extremo con roles y bloqueo |

## ¿Cómo cambian la seguridad las políticas por perfil y el modo protegido?

Un host MCP como Claude Desktop o Cursor puede preguntarte antes de llamar a `click` o `navigate`, porque el host ve nombres de herramientas y argumentos. Lo que el host no sabe es qué cuenta con sesión abierta vive dentro de la pestaña activa ni si un clic está a punto de gastar presupuesto en la cuenta de anuncios de un cliente.

Mirage coloca ese control dentro del propio navegador:

- **Los perfiles sin política siguen cerrados**: un agente solo ve perfiles con una política asignada en **Agentes › Políticas**.
- **Límites de dominio y acción**: cada perfil define **Dominios permitidos**, límites de frecuencia, pestañas y sesión, y reglas *Permitir / Preguntar / Denegar* para pagos, credenciales, mensajería, exportación de sesión, autorización de apps, concesiones de acceso, subidas, descargas y borrado.
- **Aprobaciones deliberadas**: las tarjetas en **Agentes › Aprobaciones** muestran la acción, el sitio y el objetivo declarado del agente; pagos, credenciales y concesiones de acceso exigen mantener el botón un segundo y se rechazan tras 15 minutos sin respuesta.
- **Modo protegido**: mientras hay un agente conectado, las peticiones que cambian estado lanzadas por scripts de la página esperan aprobación, mientras las lecturas conocidas pasan.
- **Rastro completo de auditoría**: **Agentes › Registro** registra cada llamada a herramienta y decisión, incluidos los pasos denegados.

## ¿Cómo se comparan el trabajo en equipo y la sincronización?

Con Playwright MCP, un perfil persistente vive como un directorio en el disco de un desarrollador. Pasar esa sesión a un compañero implica enviar cookies o credenciales a mano, y dos personas abriendo la misma carpeta se arriesgan a sobrescribir el estado de la sesión.

En Mirage, los perfiles en la nube usan [sincronización en la nube con cifrado de extremo a extremo](/features/cloud-sync/) con claves guardadas en tus dispositivos. Con el [acceso en equipo](/features/team-access/), asignas roles (Gestor, Miembro, Lector) a carpetas y perfiles concretos, garantizas un único titular de sesión activo a la vez y dejas que un agente trabaje en un perfil compartido mientras tus compañeros auditan su diario o intervienen cuando una tarjeta de aprobación espera.

## ¿Cuándo basta Playwright MCP y cuándo necesitas perfiles aislados?

**Playwright MCP suele encajar mejor cuando:**

- Estás probando tu propia aplicación web, servidor de desarrollo local o entorno de staging.
- Quieres ejecuciones limpias y reproducibles en CI o depuración en IDE sin cookies sobrantes.
- El agente lee documentación pública o realiza comprobaciones sin estado que no requieren cuentas de clientes ni proxies separados.

**Un navegador con perfiles por MCP importa cuando:**

- Un operador o equipo gestiona múltiples espacios de clientes o cuentas iniciadas cuyas cookies y proxies nunca deben mezclarse.
- El agente trabaja en cuentas reales donde las listas de dominios permitidos, las retenciones de gasto y credenciales, el modo protegido y el diario de llamadas son irrenunciables.
- Varios dispositivos o compañeros necesitan acceso cifrado y controlado a los mismos perfiles persistentes.

Ambos enfoques también se complementan: cuando superas el bucle de herramientas LLM y quieres código determinista dentro de un perfil aislado, Mirage expone conexiones de Playwright directamente por su SDK y Local API, como se explica en [conectar Playwright a un perfil de navegador](/blog/connect-playwright-to-browser-profile/). Más sobre configuración de agentes: [agentes de IA y MCP](/features/ai-agents-mcp/) y [un navegador para agentes de IA](/use-cases/ai-agents/).

## ¿De dónde salen estos datos?

- [Repositorio Playwright MCP, Microsoft](https://github.com/microsoft/playwright-mcp)
- [BrowserContexts, documentación de Playwright](https://playwright.dev/docs/browser-contexts)
- [Architecture, especificación Model Context Protocol](https://modelcontextprotocol.io/specification/latest/architecture)
- [LLM06:2025 Excessive Agency, OWASP GenAI Security Project](https://genai.owasp.org/llmrisk/llm06-excessive-agency/)
