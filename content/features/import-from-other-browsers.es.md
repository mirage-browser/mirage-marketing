---
slug: "import-from-other-browsers"
title: "¿Cómo mover perfiles y scripts desde Dolphin Anty o AdsPower?"
description: "Mirage importa perfiles de Dolphin Anty y AdsPower con proxies, cookies, carpetas, etiquetas y notas, muestra qué cambia antes de crear nada y ejecuta scripts de Dolphin Anty casi sin cambios."
answer: "Abre la migración en Mirage, elige Dolphin Anty o AdsPower y dale el archivo de exportación de AdsPower o un token de Dolphin. Antes de crear nada ves cuántos perfiles pasan, qué cambia y qué se queda fuera. Proxies, cookies, carpetas, etiquetas y notas pasan, cada perfil recibe un dispositivo coherente nuevo, y un botón deshace la migración."
updated: "2026-12-26"
order: 18
demo: "import"
---

## ¿Cómo me cambio desde AdsPower?

1. En AdsPower selecciona los perfiles, elige **Exportar**, **Excel** y marca las cookies y las columnas de proxy.
2. En Mirage abre **Perfiles › Mudarse desde otro navegador antidetect…**, elige **AdsPower** y selecciona el archivo. Se leen XLSX, CSV y la plantilla TXT de AdsPower.

## ¿Cómo me cambio desde Dolphin Anty?

1. En Dolphin Anty abre tu área personal, luego **API**, y crea un token.
2. En Mirage elige **Dolphin Anty**, pega el token y pulsa **Cargar perfiles**.

Mirage envía el token solo a la API de Dolphin, lo usa una vez y no lo guarda. Las cookies no forman parte de esa API: expórtalas en Dolphin y suelta los archivos sobre los perfiles en Mirage.

Multilogin, GoLogin y Octo Browser funcionan igual, con un token suyo: consulta la [guía de migración](/docs/guides/migration/).

## ¿Qué pasa y qué no?

| Pasa | Se queda fuera |
|---|---|
| Nombre, notas, carpeta o grupo, etiquetas, estado, usuario del sitio con su contraseña | Claves 2FA que no son un secreto base32 |
| Páginas de inicio | Proxies rotativos gestionados por el proveedor, túneles SSH |
| Proxy con usuario, contraseña y enlace de cambio de IP | Dispositivos Android e iOS, que pasan a ser de escritorio |
| Cookies (archivo de AdsPower o archivos de cookies de Dolphin) | Zona horaria o idioma fijos, que ahora siguen al proxy |
| SO del perfil | Extensiones de Chrome, cuando el perfil funciona sobre Firefox |

La vista previa cuenta cada elemento que se queda fuera, así que nada desaparece en silencio.

## ¿Por qué cada perfil recibe un dispositivo nuevo?

Una huella copiada de otro motor contradiría el núcleo de Mirage sobre el que funciona. Por eso cada perfil migrado recibe un dispositivo coherente nuevo del mismo SO. Los sitios pueden notar un navegador nuevo y pedirte que inicies sesión otra vez. Migra primero unos pocos perfiles, haz una [autocomprobación](/features/browser-fingerprints/), revísalos en tus cuentas y luego migra el resto.

## ¿Seguirán funcionando mis scripts de Dolphin Anty?

En su mayoría. Activa **Compatibilidad con Dolphin Anty** en **Automatización**: Mirage responde a los endpoints que usan los scripts para listar, crear, iniciar, detener y borrar perfiles, en el propio puerto de Dolphin. Cambias el token y, para perfiles Firefox, la línea que conecta Playwright:

```js
const base = "http://localhost:3001";
await fetch(`${base}/v1.0/auth/login-with-token`, {
  method: "POST",
  headers: { "content-type": "application/json" },
  body: JSON.stringify({ token: process.env.MIRAGE_API_KEY }),
});
const { data } = await (await fetch(`${base}/browser_profiles?query=Client`)).json();
const { automation } = await (await fetch(`${base}/v1.0/browser_profiles/${data[0].id}/start?automation=1`)).json();
const browser = await firefox.connect(`ws://127.0.0.1:${automation.port}${automation.wsEndpoint}`);
```

Los perfiles Chrome mantienen `chromium.connectOverCDP` y Puppeteer como estaban. Otros endpoints de Dolphin responden `501` con una indicación hacia el [SDK](/features/automation-sdk/) de Mirage.

## ¿Puedo deshacer la migración?

Sí. Un botón elimina todo lo que creó la migración.

Cómo se comparan los productos, con precios fechados: [Mirage vs Dolphin Anty](/compare/mirage-vs-dolphin-anty/), [Mirage vs AdsPower](/compare/mirage-vs-adspower/) y la [guía de migración](/compare/move-from-dolphin-anty-or-adspower/) paso a paso. Documentación completa: [migración](/docs/guides/migration/) y [scripts de Dolphin Anty](/docs/automation/dolphin/).
