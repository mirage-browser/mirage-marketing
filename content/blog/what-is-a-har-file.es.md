---
slug: "what-is-a-har-file"
title: "¿Qué es un archivo HAR y qué contiene?"
description: "Un archivo HAR registra cada petición que hizo una página: direcciones, cabeceras, tiempos y a menudo cookies y tokens. Cómo leerlo, qué ocultar antes de compartirlo y cómo obtenerlo de un perfil de navegador."
answer: "Un archivo HAR, de HTTP Archive, es un registro en JSON de cada petición de red que hizo una página: dirección, método, cabeceras, estado, tiempos y a menudo el cuerpo de la respuesta. Desarrolladores y soporte lo usan para ver por qué una página va lenta o falla. Puede contener cookies y tokens, así que límpialo antes de compartirlo."
updated: "2026-12-05"
published: "2026-12-05"
tags: ["basics", "debugging", "recordings"]
author: "Mirage Browser"
---

## ¿Cómo es un archivo HAR?

Un objeto JSON con un `log` que enumera las páginas y las peticiones, llamadas entries:

```json
{
  "log": {
    "version": "1.2",
    "entries": [
      {
        "startedDateTime": "2026-12-05T10:15:02.120Z",
        "time": 182,
        "request": { "method": "GET", "url": "https://shop.example/api/orders/10045", "headers": [] },
        "response": { "status": 200, "content": { "mimeType": "application/json" } }
      }
    ]
  }
}
```

La versión 1.2 es la que intercambian hoy navegadores y herramientas. Las DevTools de Chrome y Firefox pueden guardarla y abrirla.

## ¿Para qué sirve?

| Pregunta | Dónde mirar |
|---|---|
| ¿Por qué va lenta la página? | `time` y `timings` de cada entry |
| ¿Qué petición falló? | `response.status` 4xx y 5xx |
| ¿Qué devuelve la API del sitio? | URL de la petición y contenido de la respuesta |
| ¿La petición fue adonde debía? | El host de cada URL |

## ¿Por qué es arriesgado compartir un archivo HAR?

Registra cabeceras, y las cabeceras llevan `Cookie` y `Authorization`. Quien tenga esos valores puede actuar como tú en el sitio hasta que termine la sesión. Las respuestas pueden contener datos personales. Varios equipos de soporte piden archivos HAR y avisan justo de esto. Antes de enviar uno:

1. Quita las cabeceras `Cookie`, `Set-Cookie` y `Authorization`.
2. Quita los tokens de las URL y de los cuerpos de las peticiones.
3. Deja solo las entries de las que trata la pregunta.

## ¿Cómo obtengo uno de un perfil de navegador?

En DevTools abre el panel Network, reproduce el problema y exporta. En Mirage no hace falta reproducirlo: si el perfil se grabó, abre la grabación, ve a la pestaña **API** y pulsa **Guardar HAR**. Las cookies y los tokens quedan ocultos salvo que los marques, y las credenciales aparecen por nombre y tipo, nunca por su valor.

## ¿Qué es un mapa de API?

Un archivo HAR es una lista plana. Agruparlo por método, host y ruta, cambiando los ids por marcadores como `{id}`, convierte cientos de entries en una lista corta de endpoints con sus parámetros y campos. Comparar dos mapas así muestra qué cambió en un sitio de ayer a hoy. Mirage construye este mapa a partir de cada grabación y puede guardarlo en Markdown para un agente de IA.

Más: [grabaciones de sesión](/features/session-recordings/).

## ¿De dónde salen estos datos?

- [HTTP Archive (HAR) format, W3C draft](https://w3c.github.io/web-performance/specs/HAR/Overview.html)
- [HAR (file format), Wikipedia](https://en.wikipedia.org/wiki/HAR_(file_format))
