---
slug: "where-browser-stores-session-cookies-indexeddb"
title: "¿Dónde guarda una sesión el navegador además de las cookies?"
description: "Más allá de las cookies HTTP: localStorage, sessionStorage, IndexedDB, Service Workers, Cache API y OPFS; por qué un JSON de cookies pierde tokens SPA."
answer: "Las apps web modernas reparten la sesión entre cookies HTTP (incluidas HttpOnly), localStorage, sessionStorage, IndexedDB, Service Workers con Cache API y Origin Private File System. Importar solo un JSON de cookies omite esos almacenes locales y suele perder tokens SPA o estado MFA que la sincronización completa conserva."
published: "2026-12-08"
updated: "2026-12-08"
tags: ["cookies", "basics"]
author: "Mirage Browser"
---

## ¿Qué queda en cookies HTTP y qué vive en otro sitio?

Los sitios tradicionales renderizados en servidor guardaban todo tu inicio de sesión dentro de una cookie HTTP fijada con la cabecera `Set-Cookie`. Si la cookie llevaba el atributo `HttpOnly`, el JavaScript de la página no podía leerla y el navegador la enviaba automáticamente en las peticiones coincidentes.

Las aplicaciones de página única (SPA) y plataformas web modernas reparten la autenticación y el estado del dispositivo entre varios motores de almacenamiento del navegador aislados por origen:

| Mecanismo de almacenamiento | Datos típicos de sesión | ¿Se incluye al exportar cookies JSON/Netscape? |
|---|---|---|
| Cookies HTTP (incluida `HttpOnly`) | IDs de sesión, tokens CSRF, cookies de sesión del servidor | Sí |
| `localStorage` | Tokens JWT de acceso/refresco, preferencias, banderas de funciones | No |
| `sessionStorage` | Verificadores OAuth PKCE por pestaña, estado temporal de asistentes | No |
| `IndexedDB` | Claves cifradas, tokens de Firebase/Cognito, estado offline, registros MFA | No |
| Service Workers y Cache API | Carcasas offline, respuestas API cacheadas, suscripciones Push | No |
| Origin Private File System (OPFS) | Estado binario grande, bases SQLite en WebAssembly | No |

## ¿Cómo guardan tokens localStorage y sessionStorage?

Tanto `localStorage` como `sessionStorage` pertenecen a la Web Storage API y guardan pares clave-valor de texto por cada origen (esquema + host + puerto):

- **`localStorage`** persiste entre reinicios del navegador hasta que el sitio o el usuario borra los datos. Muchos clientes OAuth2 y frameworks SPA escriben ahí tokens de acceso, tokens de refresco, IDs de espacio de trabajo y marcas de «recordar este dispositivo».
- **`sessionStorage`** vive solo durante la vida útil de una pestaña o ventana. Suele guardar flujos de inicio temporal, parámetros `state` y PKCE de OAuth durante redirecciones o borradores de formularios sin guardar.

Como ninguno viaja automáticamente en cabeceras HTTP, un exportador de cookies que lea `document.cookie` o la base SQLite de cookies del navegador nunca toca Web Storage.

## ¿Qué almacenan IndexedDB y OPFS para las apps web?

Cuando una aplicación web necesita objetos estructurados, blobs binarios o claves criptográficas en el cliente —como objetos `CryptoKey` no extraíbles de la Web Crypto API— usa `IndexedDB` en vez de `localStorage`. Varios SDK de autenticación (incluidos Firebase Auth y módulos de confianza de dispositivo) guardan tokens de refresco e identificadores de dispositivo en almacenes de objetos IndexedDB.

Para estado local más pesado, las apps modernas también usan el **Origin Private File System (OPFS)**, a menudo combinado con SQLite en WebAssembly para cachear espacios de trabajo completos o bases de mensajes dentro del directorio del perfil. Nada de eso cabe en un `cookies.txt` de Netscape ni en un array JSON de cookies.

## ¿Cómo afectan los Service Workers y la Cache API a las sesiones?

Un Service Worker registrado se ejecuta en segundo plano para un origen, intercepta peticiones de red y gestiona recursos en la **Cache API** junto con suscripciones Push API. Algunas apps vinculan el estado del worker con cabeceras cacheadas o colas offline para saber que una sesión estuvo activa en esa instancia del navegador. Mover solo las cookies deja el perfil destino sin el worker registrado ni su caché.

## ¿Por qué importar un archivo de cookies a veces pierde la sesión activa?

Cuando exportas cookies en JSON, Netscape `cookies.txt` o Base64 —consulta [formatos de archivo de cookies](/blog/cookie-file-formats/)— solo transfieres el almacén de cookies:

1. Importas `cookies.json` en un perfil nuevo y abres el sitio.
2. El servidor recibe la cookie de sesión, **o** la SPA arranca y busca en `localStorage` / `IndexedDB` su JWT o token de dispositivo.
3. Como esos almacenes están vacíos en el perfil nuevo, el frontend asume que el usuario cerró sesión, borra la cookie o pide iniciar sesión de nuevo y validar MFA.

Los archivos de cookies siguen siendo útiles para sesiones clásicas y traslados rápidos con **Más › Importar cookies…** o `mirage cookies import` —lee más en [extensiones, cookies y contraseñas](/features/extensions-cookies-passwords/). Simplemente no esperes que un archivo de cookies transporte tokens de Web Storage o IndexedDB.

## ¿Cuándo conviene sincronizar o respaldar el directorio completo del perfil?

Siempre que una cuenta dependa de un token SPA, confianza de dispositivo en IndexedDB, contraseñas guardadas, extensiones o estado MFA duradero, mueve el **perfil completo** en lugar de exportar cookies sueltas:

- **Entre equipos de un grupo**: usa la sincronización en la nube cifrada de extremo a extremo de Mirage o una exportación cifrada de perfil para que cookies, `localStorage`, `IndexedDB`, Service Workers, OPFS y la huella del dispositivo viajen juntos.
- **En servidor Linux o Docker**: monta un volumen persistente de datos (`mirage-data:/data`) y haz copias de seguridad tanto del volumen como de su clave de dispositivo por separado, como se detalla en [ejecutar perfiles de navegador en Docker](/blog/browser-profiles-in-docker/).

## ¿De dónde salen estos datos?

- [Web Storage API, MDN Web Docs](https://developer.mozilla.org/en-US/docs/Web/API/Web_Storage_API)
- [IndexedDB API, MDN Web Docs](https://developer.mozilla.org/en-US/docs/Web/API/IndexedDB_API)
- [Service Worker API, MDN Web Docs](https://developer.mozilla.org/en-US/docs/Web/API/Service_Worker_API)
- [Origin private file system, MDN Web Docs](https://developer.mozilla.org/en-US/docs/Web/API/File_System_API/Origin_private_file_system)
