---
slug: "extensions-cookies-passwords"
title: "¿Cómo añadir extensiones, cookies y contraseñas guardadas a muchos perfiles de navegador?"
seoTitle: "Extensiones, cookies y contraseñas en muchos perfiles"
description: "Mirage mantiene una biblioteca de extensiones para todos los perfiles, importa y exporta cookies en JSON, Netscape y Base64 e importa contraseñas guardadas desde un CSV de cualquier gestor de contraseñas."
answer: "Añade una extensión a la biblioteca de Mirage una vez e instálala en todos los perfiles, una carpeta, una etiqueta o los perfiles que elijas. Importa cookies en muchos perfiles a la vez desde JSON, cookies.txt o Base64, según el nombre del archivo. Importa contraseñas guardadas desde un CSV de Chrome, Firefox, Bitwarden, 1Password o KeePass directamente al perfil."
updated: "2026-12-05"
order: 17
demo: "none"
---

## ¿Cómo funciona la biblioteca de extensiones?

1. Abre **Extensiones** y pulsa **Añadir**: busca en Firefox Add-ons, pega un enlace o elige un archivo `.xpi`.
2. En el menú de la extensión elige **Instalar en perfiles…** y apunta a todos los perfiles, una carpeta, una etiqueta o perfiles elegidos.
3. Los perfiles en marcha la reciben en su siguiente inicio. **Quitar de perfiles…** la quita de nuevo.

Las extensiones de Firefox Add-ons pueden actualizarse solas con **Actualización automática**. Las plantillas pueden incluir extensiones, para que cada perfil nuevo empiece con las que necesitas. Los perfiles Chrome aceptan extensiones de Chrome; mira [núcleos de navegador](/features/browser-cores/).

## ¿Toda extensión es buena idea?

No. Algunos sitios pueden detectar extensiones instaladas, así que instala solo lo que uses. Una extensión que intenta cambiar de proxy no funciona en Mirage: cada petición de un perfil se queda en el proxy del propio perfil.

## ¿Cómo importo cookies en muchos perfiles?

Selecciona los perfiles y elige **Más › Importar cookies…**. Pega cookies o elige archivos; el formato se reconoce solo:

| Formato | Origen típico |
|---|---|
| JSON | Chrome, EditThisCookie, Playwright |
| `cookies.txt` de Netscape | curl, wget, muchos exportadores |
| Base64 | Otras herramientas que empaquetan cookies |

Varios archivos van a los perfiles cuyos nombres coinciden con los nombres de archivo: `Client A.json` al perfil **Client A**. Elige **Añadir a las existentes** o **Reemplazar todas las cookies**. Los registros rotos se saltan y se cuentan.

Desde un script:

```sh
mirage cookies import "Client A" cookies.json
mirage cookies export "Client A" --format netscape --domain example.com -o client-a.txt
```

## ¿Cómo llevo contraseñas guardadas a un perfil?

Inicia el perfil, abre su **Contraseñas guardadas** y elige **Importar desde CSV…**. Funcionan las exportaciones de Firefox, Chrome, Edge, Bitwarden, 1Password, KeePass y otros gestores de contraseñas. Los inicios de sesión van directamente al navegador del perfil; las filas sin dirección o sin contraseña se saltan y se cuentan.

## ¿Es seguro pasar archivos de cookies?

Un archivo de cookies abre las cuentas del perfil, así que trátalo como una contraseña. Para mover perfiles completos con su huella y sus datos, usa la exportación cifrada o la [sincronización en la nube](/features/cloud-sync/).

Guía completa: [extensiones y cookies](/docs/guides/extensions-cookies/).
