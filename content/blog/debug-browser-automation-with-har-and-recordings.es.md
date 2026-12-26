---
slug: "debug-browser-automation-with-har-and-recordings"
title: "¿Cómo depurar automatizaciones con HAR y grabaciones?"
description: "Los logs de consola ocultan límites 429, redirecciones y caídas de proxy. Combina trazas HAR 1.2 con grabaciones cifradas de la caja negra y limpia secretos."
answer: "Los logs de consola rara vez muestran redirecciones fallidas, límites HTTP 429, cortes de proxy o cambios silenciosos de DOM. Combina una traza de red HAR 1.2 con una grabación cifrada de la caja negra que alinea clics, capturas y códigos de estado, y limpia cookies y tokens antes de compartir."
published: "2026-12-08"
updated: "2026-12-26"
tags: ["automation", "debugging", "recordings"]
author: "Mirage Browser"
---

## ¿Por qué los logs de consola pierden la mayoría de los fallos?

Cuando un script de Playwright o un escenario sin código falla en producción, la salida estándar suele acabar con un timeout genérico como `TimeoutError: locator.click: Timeout 30000ms exceeded`. Esa línea indica qué selector venció, no por qué nunca apareció el elemento.

Los logs de consola por sí solos pasan por alto las cuatro causas raíz más frecuentes en automatización:

- **Redirecciones de autenticación fallidas**: un callback OAuth o un POST de inicio de sesión devolvió `302` hacia `/login` en lugar de `/dashboard`, y el script siguió esperando el selector objetivo.
- **Límites de tasa y bloqueos**: una llamada a la API devolvió HTTP `429 Too Many Requests` o `403 Forbidden`, dejando el indicador de carga girando sin fin y sin excepciones JS no capturadas.
- **Proxies caducados o caídos**: el túnel del proxy se reinició a mitad de sesión (`ERR_PROXY_CONNECTION_FAILED` o timeout DNS) mientras el DOM seguía en blanco.
- **Selectores cambiados**: el sitio actualizó su marcado, movió un botón dentro de un shadow root o superpuso un banner modal sobre el elemento objetivo.

Sin ver a la vez qué devolvió la red y qué había en pantalla en ese segundo, acabas adivinando y metiendo pausas ciegas con `waitForTimeout`.

## ¿Qué revela una traza HAR sobre las ejecuciones fallidas?

Un archivo HAR (HTTP Archive) 1.2 registra cada petición y respuesta HTTP en JSON: URL, método, cabeceras, código de estado, tiempos y cuerpo de respuesta. Leer un [archivo HAR](/blog/what-is-a-har-file/) convierte timeouts vagos en hechos de red concretos:

| Síntoma de fallo | Qué revisar en el HAR |
|---|---|
| El script se queda colgado en el spinner | `response.status` con `429`, `403` o `502` en llamadas `fetch`/XHR en segundo plano |
| El perfil abre la página sin sesión iniciada | Cadena de redirecciones (`302`/`307`) y cabeceras `Set-Cookie` al iniciar sesión |
| La página deja de cargar a mitad de flujo | Entradas con `time: 0`, sin estado de respuesta o bloqueos de conexión del proxy en `timings` |
| Datos extraídos incorrectos | Payload JSON real en `response.content.text` frente a lo que esperaba el selector |

Comparar dos trazas HAR —una de la ejecución verde de ayer y otra del fallo de hoy— resalta al instante parámetros nuevos en la API, rutas modificadas o cabeceras ausentes.

## ¿Cómo completan la imagen las grabaciones cifradas de la caja negra?

Los registros de red muestran los paquetes, no dónde hizo clic el usuario o script ni qué tapaba la pantalla. Si un aviso de cookies, un diálogo modal o una clase CSS cambiada bloqueó un clic, el HAR parece sano por completo (`200 OK` en todas partes).

En Mirage, activar las [grabaciones de sesión](/features/session-recordings/) captura telemetría cifrada de la caja negra localmente en tu equipo y alinea cada capa en una misma línea temporal:

- **Momentos**: puntos de inflexión marcados automáticamente más marcas manuales con atajo (`Ctrl+Shift+M` / `Cmd+Shift+M`) y captura adjunta.
- **Solicitudes y Conexiones**: peticiones HTTP completas y tráfico WebSocket filtrables por host, método o código de error.
- **Actividad de página**: avisos de consola, excepciones en ejecución y diálogos del navegador (`alert`, `confirm`).
- **Captura de pantalla y Reproducción de la página**: captura visual junto a una reconstrucción estática del DOM a partir del marcado grabado para inspeccionar los selectores exactos en el instante del fallo.
- **Pestaña API**: agrupa las peticiones en endpoints normalizados (reemplazando identificadores por `{id}`, `{uuid}`, `{token}`) y permite ejecutar **Comparar con la grabación** para ver qué endpoints aparecieron, desaparecieron o cambiaron de estado.

Como cada grabación se cifra con la clave de tu dispositivo, nunca sale de tu ordenador y solo se abre en la máquina que la capturó.

## ¿Cuál es el checklist paso a paso para diagnosticar un fallo?

1. **Revisa primero el log de ejecución** para obtener la marca de tiempo exacta y el paso o selector que falló.
2. **Abre la grabación de la caja negra** alrededor de esa marca de tiempo e inspecciona **Momentos** y **Captura de pantalla** para ver si había un modal, CAPTCHA, redirección o pantalla en blanco.
3. **Abre Reproducción de la página** si la página cargó pero el clic falló: comprueba si cambió el rol, etiqueta o clase CSS del elemento.
4. **Filtra Solicitudes por `4xx`/`5xx`** o revisa **Conexiones** buscando WebSockets caídos y handshakes de proxy atascados.
5. **Ejecuta Compare with recording** en la pestaña **API** frente a una ejecución previa sana para detectar endpoints cambiados o regresiones de estado HTTP.

## ¿Cómo limpias los secretos de un HAR antes de compartirlo?

Una exportación HAR completa incluye las cabeceras `Cookie`, `Set-Cookie` y `Authorization`, además de tokens de sesión en cadenas de consulta y cuerpos JSON. Chrome y Edge omiten estas tres cabeceras de forma predeterminada, pero pueden quedar tokens en otras partes del archivo. Subir un HAR sin limpiar a un gestor de incidencias o chat entrega sesiones activas.

Antes de enviar un archivo HAR a otro desarrollador:

- Elimina las cabeceras `Cookie`, `Set-Cookie`, `Authorization`, `X-Api-Key` y `Proxy-Authorization`.
- Limpia tokens bearer, contraseñas o campos personales de las URL y cuerpos POST.
- Recorta el archivo a la ventana temporal del fallo en lugar de exportar toda la jornada.

En el reproductor de Mirage, **Guardar HAR** omite cookies y tokens por defecto salvo que los marques explícitamente, y la pestaña **API** lista las credenciales por nombre y tipo en lugar de su valor —o puedes pulsar **Guardar Markdown** para compartir un mapa limpio de endpoints sin secretos en los payloads.

## ¿De dónde salen estos datos?

- [HTTP Archive (HAR) format, borrador W3C](https://w3c.github.io/web-performance/specs/HAR/Overview.html)
- [429 Too Many Requests, MDN Web Docs](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status/429)
- [Trace Viewer, documentación de Playwright](https://playwright.dev/docs/trace-viewer)
- [Referencia del panel Network, Chrome DevTools](https://developer.chrome.com/docs/devtools/network/reference)
