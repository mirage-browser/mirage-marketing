---
slug: "what-does-profile-warm-up-do"
title: "¿Qué hace realmente el calentamiento de perfiles de navegador?"
description: "Cómo llenan historial y cookies los escenarios de calentamiento y por qué no sustituyen a un proxy limpio, señales coherentes o conducta normal."
answer: "El calentamiento navega de forma automática por sitios comunes —desplaza, hace pausas, sigue enlaces seguros y acepta avisos de cookies— para que un perfil nuevo tenga historial básico y cookies propias. No garantiza confianza de las plataformas ni compensa proxies malos, señales incoherentes o acciones bruscas."
published: "2026-12-08"
updated: "2026-12-08"
tags: ["automation", "no-code"]
author: "Mirage Browser"
---

## ¿Qué ocurre dentro de un perfil de navegador durante el calentamiento?

Un perfil recién creado tiene la base de historial vacía, cero cookies, ningún recurso en caché y cero entradas en Web Storage. En la práctica, las personas rara vez abren una instalación nueva del navegador y saltan en dos segundos directo a un pago complejo o un panel de cuenta.

Un escenario de calentamiento de perfil (a veces llamado cookie robot) automatiza un breve periodo de navegación ordinaria dentro de ese perfil antes de usarlo en tu flujo principal. En cada sitio de su lista, el [calentamiento de perfiles](/features/profile-warm-up/) de Mirage hace cuatro cosas concretas:

- Desplaza hacia abajo y ocasionalmente un poco hacia arriba en tramos variados con pausas realistas.
- Mueve el puntero por la página.
- Sigue un número configurado de enlaces internos dentro del mismo sitio.
- Acepta el aviso de consentimiento de cookies cuando está activado, guardando cookies propias reales y almacenamiento local de esos dominios en el perfil.

## ¿Cómo evita clics arriesgados un escenario de calentamiento?

Hacer clic a ciegas en enlaces aleatorios durante la navegación automática puede romper una sesión o descargar archivos no deseados. El paso `browse` de Mirage filtra enlaces que cierran sesión, cancelan suscripciones, borran registros, abren otra pestaña o inician descargas. Si un sitio de la lista agota el tiempo o no resuelve, el ejecutor lo salta y sigue con la siguiente URL en lugar de abortar todo el proceso.

## ¿Qué señales cambia de verdad el calentamiento antes de iniciar sesión?

El calentamiento cambia únicamente el estado local del navegador dentro del directorio del perfil, ni más ni menos:

| Estado en el perfil | Antes del calentamiento | Después del calentamiento |
|---|---|---|
| Historial de navegación (`places.sqlite`) | Vacío | Poblado con páginas visitadas y marcas de tiempo |
| Cookies propias y Web Storage | Vacío | Guarda cookies de consentimiento y preferencias de dominios visitados |
| Caché HTTP | Vacía | Contiene hojas de estilo, scripts y fuentes habituales |
| Señales de dispositivo y red | Fijadas por el perfil | Sin cambios (misma huella, misma IP de proxy) |

Fíjate en lo que permanece constante: el calentamiento no altera la reputación de tu IP, el handshake TLS ni las señales de hardware. Solo evita que el perfil esté completamente en blanco.

## ¿Qué no puede hacer por ti el calentamiento de perfiles?

Desconfía de cualquier herramienta que venda el calentamiento como una puntuación mágica de confianza. La realidad técnica es directa:

- **No garantiza confianza de las plataformas**: los sitios externos deciden por su cuenta cómo evalúan las sesiones, y ningún script de navegación puede prometer aceptación.
- **No arregla un mal proxy**: si la IP de salida tiene mal historial, un ASN de centro de datos o desajuste de geolocalización y zona horaria, visitar diez medios de noticias no cambiará cómo clasifica el sitio destino esa IP.
- **No oculta una huella incoherente**: valores contradictorios de SO, pantalla, WebGL o User-Agent siguen fallando comprobaciones incluso con semanas de historial.
- **No justifica un comportamiento abusivo o antinatural**: enviar formularios en ráfaga o repetir acciones idénticas justo tras el calentamiento sigue pareciendo automatizado ante límites de tasa y controles de conducta en servidor.

El calentamiento funciona mejor como un pequeño hábito de higiene junto a una [huella de navegador](/features/browser-fingerprints/) coherente y un [proxy](/features/proxy-manager/) limpio.

## ¿Cómo configuras o programas el calentamiento en Mirage?

Puedes configurar un calentamiento en menos de un minuto sin escribir código, o incrustar el mismo paso `browse` en tus propios [escenarios sin código](/features/no-code-scenarios/):

1. Abre **Automatización › Escenarios** y elige **Calentar**.
2. Escoge un **Conjunto de sitios** integrado por temática (noticias, compras o tecnología) o pega **Mi lista**, una URL por línea.
3. Configura el rango aleatorio de permanencia (`seconds` a `maxSeconds`), **Enlaces por sitio** y **Aceptar avisos de cookies**.
4. Selecciona los perfiles, la concurrencia y una programación diaria opcional.

Por debajo, Mirage guarda el calentamiento como JSON simple `mirage.scenario` (pasos `open` + `browse`), o puedes reproducir el mismo desplazamiento y pausas desde TypeScript/Python con `humanize(page)` en el SDK.

## ¿De dónde salen estos datos?

- [Using HTTP cookies, MDN Web Docs](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Cookies)
- [Mitigating Browser Fingerprinting in Web Specifications, W3C](https://www.w3.org/TR/fingerprinting-guidance/)
- [Actions and input, documentación de Playwright](https://playwright.dev/docs/input)
