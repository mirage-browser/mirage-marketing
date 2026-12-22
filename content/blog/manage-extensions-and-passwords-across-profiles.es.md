---
slug: "manage-extensions-and-passwords-across-profiles"
title: "¿Cómo gestiono extensiones y contraseñas en muchos perfiles?"
description: "Gestiona extensiones desde una biblioteca central por carpetas y plantillas sin inflar huellas, evita choques con proxies e importa contraseñas desde CSV."
answer: "Guarda las extensiones en una biblioteca central y despliégalas en carpetas, etiquetas o plantillas en vez de instalar complementos sueltos que engorden la huella o choquen con el proxy. Importa contraseñas desde CSV directo al almacenamiento aislado de cada perfil en lugar de usar un gestor global."
published: "2026-12-09"
updated: "2026-12-09"
tags: ["profiles", "extensions", "security"]
author: "Mirage Browser"
---

## ¿Cómo se despliega una biblioteca centralizada de extensiones en los perfiles?

Instalar complementos manualmente dentro de decenas de ventanas separadas se desincroniza enseguida. Mirage mantiene una biblioteca central **Extensiones** separada por núcleo de navegador (**Firefox** y **Chrome**) para que añadas cada extensión una vez y la envíes adonde corresponde:

1. Abre **Extensiones** y pulsa **Añadir** mediante búsqueda en Firefox Add-ons, enlace o archivo `.xpi` (y enlace de Chrome Web Store, ID de 32 letras o archivo `.crx`/`.zip` para perfiles con núcleo Chrome).
2. Elige **Instalar en perfiles…** y selecciona todos los perfiles, una carpeta de cliente, una etiqueta o perfiles concretos.
3. Activa **Actualización automática** para extensiones de tienda, o incluye los complementos imprescindibles directamente en una **Plantilla** para que cada perfil nuevo empiece con el mismo conjunto exacto.

Los perfiles en ejecución reciben las actualizaciones o retiradas en su siguiente inicio.

## ¿Por qué las extensiones extra aumentan la visibilidad de la huella?

Cada complemento instalado amplía la superficie observable de un perfil. Los sitios web no pueden listar todas tus extensiones directamente, pero muchos detectan complementos concretos de tres formas:

- **Recursos accesibles desde la web**: los scripts de una página piden URLs conocidas de extensiones (`moz-extension://` o `chrome-extension://`) expuestas en el manifiesto.
- **Elementos DOM y variables globales inyectadas**: los content scripts modifican el marcado, añaden atributos o alteran objetos de JavaScript antes de que corran los scripts de la página.
- **Efectos de tiempos y cabeceras**: bloqueadores de anuncios, herramientas de privacidad o inyectores de estilos bloquean peticiones predecibles o cambian el diseño renderizado.

Instalar extensiones sueltas distintas en cada perfil —o apilar decenas de utilidades— crea una firma llamativa que hace destacar perfiles o vincula los que comparten una combinación poco común.

## ¿Por qué chocan las extensiones de proxy con el aislamiento del perfil?

Los equipos que migran desde navegadores normales suelen intentar instalar una extensión para cambiar de proxy dentro de cada perfil. En Mirage eso provoca dos problemas:

- **Prevalece el enrutamiento del motor**: cada petición de un perfil de Mirage permanece fijada al proxy propio del perfil, así que una extensión que intenta cambiar de proxy no puede anular el límite de aislamiento del perfil.
- **Metadatos del navegador incoherentes**: la zona horaria, el idioma y el comportamiento de WebRTC están alineados con el proxy del perfil, no con la lista de proxies de una extensión externa.

Gestiona los proxies a nivel de perfil o plantilla (**Proxies por etiqueta**) y elimina las extensiones cambiadoras de proxy de tu biblioteca.

## ¿Por qué importar contraseñas desde CSV en perfiles aislados en vez de usar un gestor global?

Iniciar sesión en una misma extensión gestora de contraseñas personal o de empresa en cincuenta perfiles de clientes rompe el aislamiento por dos vías:

1. **Exposición de credenciales entre clientes**: un operador que abre el perfil del Cliente A puede ver o autocompletar por error accesos del Cliente B.
2. **Estado de sincronización compartido**: una extensión de contraseñas en la nube mantiene una sesión autenticada activa hacia tu bóveda dentro de cada perfil donde corre.

En su lugar, importa credenciales por perfil directo al almacenamiento aislado del propio navegador: abre el perfil, entra en **Contraseñas guardadas › Importar desde CSV…** y sube una exportación (hasta 20 MB) de Firefox, Chrome, Edge, Bitwarden, 1Password o KeePass. Mirage guarda los accesos directamente en ese perfil sin conservar una copia del CSV, y los roles de equipo pueden ocultar las contraseñas guardadas a operadores que solo necesitan ejecutar la sesión.

## ¿Cómo configurar un flujo base limpio?

Mantén los entornos de perfil ligeros y predecibles en todo el equipo:

- **Plantillas mínimas**: incluye solo las extensiones que todo perfil de una carpeta necesita realmente.
- **Revisa permisos de extensiones**: comprueba qué puede leer cada complemento antes de desplegarlo en carpetas de clientes.
- **Importa CSVs separados**: divide las exportaciones de contraseñas por cliente antes de importar para que cada perfil guarde solo sus propias credenciales.

Consulta las guías completas sobre [extensiones, cookies y contraseñas guardadas](/features/extensions-cookies-passwords/) y [cómo compartir perfiles de navegador con el equipo](/blog/share-browser-profiles-with-team/).

## ¿De dónde salen estos datos?

- [Web accessible resources, MDN Web Docs](https://developer.mozilla.org/en-US/docs/Mozilla/Add-ons/WebExtensions/manifest.json/web_accessible_resources)
- [Content scripts, MDN Web Docs](https://developer.mozilla.org/en-US/docs/Mozilla/Add-ons/WebExtensions/Content_scripts)
- [Security best practices for WebExtensions, MDN Web Docs](https://developer.mozilla.org/en-US/docs/Mozilla/Add-ons/WebExtensions/Security_best_practices)
- [Password Storage Cheat Sheet, OWASP](https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html)
