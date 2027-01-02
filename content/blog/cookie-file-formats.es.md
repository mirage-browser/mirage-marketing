---
slug: "cookie-file-formats"
title: "¿Qué formatos de archivo de cookies existen y cómo se convierten?"
description: "Netscape cookies.txt, JSON de extensiones de navegador y de Playwright, y paquetes Base64: qué guarda cada formato, por qué fallan las importaciones y cómo llevar cookies a un perfil de navegador con seguridad."
answer: "Hay tres formatos habituales: el cookies.txt de Netscape que usan curl y wget, un array JSON exportado por extensiones de navegador y por Playwright, y Base64, que es uno de ellos codificado como texto. Guardan los mismos campos con nombres distintos. Casi todas las importaciones fallan por dominios erróneos, caducidad en la unidad equivocada o falta del flag secure."
updated: "2026-12-05"
published: "2026-12-05"
tags: ["cookies", "basics", "how-to"]
author: "Mirage Browser"
---

## ¿De qué se compone una cookie?

Un nombre y un valor, más las reglas que fija la cabecera `Set-Cookie`: el dominio y la ruta a los que se envía, cuándo caduca, si solo viaja por HTTPS (`Secure`), si los scripts de la página pueden leerla (`HttpOnly`) y cuándo acompaña a peticiones de otros sitios (`SameSite`). Todos los formatos de archivo guardan estos campos; solo cambian los nombres.

## ¿Cómo es el formato Netscape?

Una cookie por línea, siete campos separados por tabuladores. curl lee y escribe este formato, y muchos exportadores lo usan:

```text
# Netscape HTTP Cookie File
.example.com	TRUE	/	TRUE	1798761600	session	abc123
```

Los campos son dominio, si coinciden los subdominios, ruta, secure, caducidad en segundos Unix, nombre y valor. Una línea que empieza por `#HttpOnly_` marca una cookie HttpOnly.

## ¿Cómo es el formato JSON?

Un array de objetos. Los nombres de los campos cambian entre herramientas, y ahí empiezan casi todos los problemas:

```json
[
  { "name": "session", "value": "abc123", "domain": ".example.com", "path": "/",
    "expires": 1798761600, "secure": true, "httpOnly": true, "sameSite": "Lax" }
]
```

Algunos exportadores escriben `expirationDate` en lugar de `expires`, otros usan milisegundos y otros escriben `sameSite` como `no_restriction` o `unspecified`.

## ¿Por qué fallan las importaciones?

| Síntoma | Causa habitual |
|---|---|
| La cookie se importó pero el sitio pide iniciar sesión | Dominio sin el punto inicial, o subdominio equivocado |
| La cookie caducó al instante | Caducidad en milisegundos leída como segundos, o al revés |
| La cookie se ignora | `SameSite=None` sin `Secure`, que los navegadores rechazan |
| Solo funcionan algunas cookies | El exportador descartó las cookies de sesión sin caducidad |

Un buen importador reconoce el formato por sí solo, normaliza los campos e informa de los registros omitidos en lugar de fallar en silencio. Si llegaron todas las cookies y el sitio sigue pidiendo iniciar sesión, parte de la sesión probablemente no estaba en las cookies: mira [dónde guarda el navegador la sesión](/blog/where-browser-stores-session-cookies-indexeddb/).

## ¿Cómo llevo cookies a muchos perfiles?

1. Exporta un archivo por cuenta y ponle el nombre del perfil: `Client A.json`.
2. En Mirage selecciona los perfiles, elige **Más › Importar cookies…** y suelta todos los archivos a la vez. Cada uno va al perfil con el nombre correspondiente.
3. Elige si añadir a las cookies existentes o sustituirlas, y revisa el número de registros omitidos.

Desde un script:

```sh
mirage cookies import "Client A" cookies.json
mirage cookies export "Client A" --format netscape -o client-a.txt
```

## ¿Son peligrosos los archivos de cookies?

Una cookie de sesión funciona como una contraseña: quien la tiene ha iniciado sesión. No envíes archivos de cookies por chats, guárdalos cifrados y bórralos después de importarlos. Para mover un perfil entero con su dispositivo y sus datos, una exportación cifrada del perfil es más segura que archivos de cookies sueltos.

Más: [extensiones, cookies y contraseñas](/features/extensions-cookies-passwords/) y [perfiles de navegador o modo incógnito](/blog/browser-profiles-vs-incognito/).

## ¿De dónde salen estos datos?

- [Set-Cookie header, MDN Web Docs](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Set-Cookie)
- [Cookie file format, Everything curl](https://everything.curl.dev/http/cookies/fileformat)
