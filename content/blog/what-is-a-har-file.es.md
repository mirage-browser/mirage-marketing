---
slug: "what-is-a-har-file"
title: "¿Qué es un archivo HAR, cómo se crea y cómo se abre?"
description: "Cómo guardar un archivo HAR en Chrome, Edge, Firefox y Safari, cómo abrirlo, qué contiene y qué quitar antes de enviarlo a soporte."
answer: "Un archivo HAR (HTTP Archive, extensión .har) es un registro en JSON de las peticiones de red de una página: dirección, método, cabeceras, estado, tiempos y a menudo la respuesta. Para obtenerlo, abre la pestaña Network de las herramientas de desarrollo, repite el problema y expórtalo. Puede contener cookies y tokens que dan acceso a cuentas: límpialo antes de compartirlo."
updated: "2026-12-26"
published: "2026-12-05"
tags: ["basics", "debugging", "recordings"]
author: "Mirage Browser"
---

## ¿Cómo creo un archivo HAR en el navegador?

Abre las herramientas de desarrollo antes de repetir el problema: el navegador solo registra peticiones mientras están abiertas. Los nombres de los botones van en inglés; en tu navegador pueden estar traducidos.

### Chrome y Edge

1. Abre la página y pulsa `F12`, o `Option+Command+I` en un Mac.
2. Ve a la pestaña **Red** (Network). Marca **Preserve log** si el problema ocurre a lo largo de varias páginas.
3. Recarga la página y repite el problema.
4. Haz clic en **Export HAR (sanitized)** en la barra superior de la pestaña.

Esta exportación deja fuera las cabeceras `Cookie`, `Set-Cookie` y `Authorization`. Si soporte las necesita, activa antes **Settings > Preferences > Network > Allow to generate HAR with sensitive data**. Después vuelve a hacer clic en el botón de exportar y elige **Export HAR (with sensitive data)**.

### Firefox

1. Pulsa `F12` y ve a la pestaña **Red** (Network).
2. En el menú de ajustes de la pestaña activa **Registros persistentes** (Persist Logs) para que una página nueva no borre la lista.
3. Recarga la página y repite el problema.
4. En el mismo menú elige **Guardar todo como HAR** (Save All as HAR).

### Safari

1. Abre **Safari > Settings > Advanced** y marca **Show features for web developers**: aparecerá el menú **Develop**.
2. Elige **Develop > Show Web Inspector** y ve a la pestaña **Red** (Network).
3. Marca **Preserve Log**, recarga la página y repite el problema.
4. Haz clic en **Export**.

## ¿Cómo se abre un archivo HAR?

- **En el navegador.** Abre otra vez la pestaña **Red** (Network). En Chrome y Edge haz clic en **Import HAR** o arrastra el archivo a la lista de peticiones. Firefox tiene **Import HAR** en el menú de ajustes de la pestaña, y Safari tiene **Import**.
- **En un editor de texto.** El archivo es JSON, así que cualquier editor lo muestra. Busca `status`: los códigos de 400 en adelante son peticiones fallidas.
- **En un visor en línea**, como HAR Analyzer de Google. Sube solo un archivo que le enseñarías a un desconocido.

## ¿Cómo es el formato HAR?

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

La versión 1.2 es la que intercambian hoy navegadores y herramientas: Chrome, Edge, Firefox y Safari pueden guardarla y abrirla.

## ¿Para qué sirve un archivo HAR?

| Pregunta | Dónde mirar |
|---|---|
| ¿Por qué va lenta la página? | `time` y `timings` de cada entry |
| ¿Qué petición falló? | `response.status` 4xx y 5xx |
| ¿Qué devuelve la API del sitio? | URL de la petición y contenido de la respuesta |
| ¿La petición fue adonde debía? | El host de cada URL |

## ¿Por qué es arriesgado compartir un archivo HAR?

Una exportación completa registra cabeceras, y las cabeceras llevan `Cookie` y `Authorization`. Quien tenga esos valores puede actuar como tú en el sitio hasta que termine la sesión. Chrome y Edge dejan fuera esas cabeceras de forma predeterminada. La documentación de Firefox y Safari no promete nada parecido, así que trata sus archivos como completos. También puede haber tokens en las direcciones y en los cuerpos de las peticiones, y las respuestas pueden contener datos personales. Antes de enviar un archivo:

1. Quita las cabeceras `Cookie`, `Set-Cookie`, `Authorization` y `Proxy-Authorization`, claves como `X-Api-Key` y las listas `cookies`, que repiten los mismos valores.
2. Quita los tokens y contraseñas de las URL, de `queryString` y de los cuerpos de peticiones y respuestas.
3. Deja solo las entries de las que trata la pregunta.

Cómo leer el registro cuando falla un script: [depurar automatización con HAR](/blog/debug-browser-automation-with-har-and-recordings/).

## ¿Cómo se obtiene un archivo HAR de un perfil de navegador?

Los pasos anteriores sirven en cualquier perfil de navegador. En Mirage no hace falta repetir el problema: si el perfil se grabó, abre la grabación, ve a la pestaña **API** y pulsa **Guardar HAR**. Las cookies y los tokens quedan ocultos salvo que los marques, y las credenciales aparecen por nombre y tipo, nunca por su valor.

## ¿Qué es un mapa de API?

Un archivo HAR es una lista plana. Agruparlo por método, host y ruta, cambiando los ids por marcadores como `{id}`, convierte cientos de entries en una lista corta de endpoints con sus parámetros y campos. Comparar dos mapas así muestra qué cambió en un sitio de ayer a hoy. Mirage construye este mapa a partir de cada grabación y puede guardarlo en Markdown para un agente de IA.

Más: [grabaciones de sesión](/features/session-recordings/).

## ¿De dónde salen estos datos?

- [Referencia del panel Network, Chrome DevTools](https://developer.chrome.com/docs/devtools/network/reference)
- [Referencia de la herramienta Network, Microsoft Edge DevTools](https://learn.microsoft.com/en-us/microsoft-edge/devtools/network/reference)
- [Barra del monitor de red, documentación de Firefox](https://source.firefox.dev/docs/devtools-user/network_monitor/toolbar/index.html)
- [Pestaña Network, WebKit Web Inspector](https://webkit.org/web-inspector/network-tab/)
- [Cómo activar Web Inspector, WebKit](https://webkit.org/web-inspector/enabling-web-inspector/)
- [HAR Analyzer, Google Admin Toolbox](https://toolbox.googleapps.com/apps/har_analyzer/)
- [HTTP Archive (HAR) format, W3C draft](https://w3c.github.io/web-performance/specs/HAR/Overview.html)
- [HAR (file format), Wikipedia](https://en.wikipedia.org/wiki/HAR_(file_format))
