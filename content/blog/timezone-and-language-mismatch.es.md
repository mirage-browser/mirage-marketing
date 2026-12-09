---
slug: "timezone-and-language-mismatch"
title: "¿Por qué deben coincidir la zona horaria, el idioma y la IP?"
description: "Los sitios comparan tu IP con Intl.DateTimeFormat, getTimezoneOffset, Accept-Language y navigator.languages. Por qué destacan las incoherencias."
answer: "Los sitios comparan el país y la región de tu dirección IP con el reloj y los idiomas que declara el navegador. Si un proxy sale por Alemania mientras Intl.DateTimeFormat, getTimezoneOffset o Accept-Language apuntan a otro país o desfase, los sistemas antifraude marcan la contradicción de inmediato."
updated: "2026-12-06"
published: "2026-12-06"
tags: ["basics", "fingerprint", "proxy"]
author: "Mirage Browser"
---

## ¿Cómo leen los sitios la zona horaria de tu navegador?

Cualquier página puede leer tu zona horaria local con dos llamadas estándar de JavaScript, sin pedir permiso:

- `Intl.DateTimeFormat().resolvedOptions().timeZone` devuelve la zona IANA con nombre, como `Europe/Berlin` o `America/New_York`.
- `Date.prototype.getTimezoneOffset()` devuelve la diferencia en minutos entre UTC y la hora local: negativa para zonas al este de UTC (por ejemplo, `-120` para UTC+2) y positiva al oeste.

Ambos valores deben coincidir entre sí y también con la salida de red.

## ¿Cómo leen los sitios tu configuración de idioma?

Los idiomas llegan por dos canales distintos que los sitios comparan entre sí:

| Canal | Dónde se lee | Cómo luce una incoherencia |
|---|---|---|
| `Accept-Language` | Cabecera HTTP enviada al servidor | La IP del proxy está en Japón, pero la petición HTTP pide solo `en-US` o `es-ES` |
| `navigator.languages` | Arreglo de locales preferidas en JavaScript | La cabecera HTTP dice `de-DE`, pero `navigator.languages` sigue listando `en-GB` |
| Configuración regional `Intl` | Formato de números, fechas y divisas | Las fechas se muestran como `MM/DD/YYYY` en un perfil con idioma europeo |

Un perfil coherente mantiene alineados la cabecera `Accept-Language`, `navigator.languages` y `navigator.language` con la región del proxy.

## ¿Cómo relacionan los sitios tu dirección IP con una zona horaria?

Cuando una petición llega al servidor, el sitio consulta la IP pública en bases de geolocalización como MaxMind GeoIP o IP2Location. Esas bases asignan el rango de IP a un país, una ciudad y una zona horaria IANA esperada.

Si tu IP sale por Varsovia (`Europe/Warsaw`) mientras tu navegador reporta `America/Chicago` o `Asia/Tokyo`, el servidor ve al instante que la ubicación de red y el reloj del dispositivo discrepan.

## ¿Por qué el horario de verano provoca desajustes silenciosos?

Igualar solo el desfase horario frente a UTC no basta, porque las regiones cambian la hora en fechas distintas o no aplican horario de verano (DST).

- Dos zonas pueden compartir el mismo desfase invernal, como `America/New_York` y `America/Bogota` en UTC-5, y separarse una hora en verano cuando Nueva York pasa a UTC-4 y Bogotá sigue en UTC-5.
- Zonas del hemisferio sur como `America/Sao_Paulo` o `Australia/Sydney` cambian en fechas opuestas a Europa y Norteamérica, o han dejado de cambiar ciertos años.
- Una herramienta que fija `getTimezoneOffset()` con un número estático sin reglas completas de transición IANA suele dejar `Intl.DateTimeFormat().resolvedOptions().timeZone` apuntando a otra zona o fallar en los días de cambio estacional.

Usar la zona IANA real de la salida del proxy garantiza que tanto el nombre de zona como los cambios por DST sean exactos todo el año.

## ¿Cómo debe alinear un perfil IP, zona horaria e idioma?

Configura la zona horaria y los idiomas del perfil según la ubicación de salida de su proxy, en lugar de dejar valores del sistema anfitrión o escribir datos al azar. En Mirage, asignar un proxy rellena automáticamente zona horaria, idiomas y coordenadas a partir de la comprobación de la IP de salida, y avisa si los valores manuales contradicen al proxy. Consulta [Cómo configurar un proxy en un perfil de navegador](/blog/proxy-in-browser-profile/) o verifica una sesión activa en [/check/](/check/).

## ¿De dónde salen estos datos?

- [Intl.DateTimeFormat.prototype.resolvedOptions(), MDN Web Docs](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/DateTimeFormat/resolvedOptions)
- [Date.prototype.getTimezoneOffset(), MDN Web Docs](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/getTimezoneOffset)
- [Cabecera Accept-Language, MDN Web Docs](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Accept-Language)
- [RFC 9110: HTTP Semantics, IETF](https://www.rfc-editor.org/rfc/rfc9110.html)
