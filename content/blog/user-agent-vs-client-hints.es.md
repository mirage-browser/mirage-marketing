---
slug: "user-agent-vs-client-hints"
title: "¿Qué son los User-Agent Client Hints y qué navegadores los envían?"
seoTitle: "User-Agent Client Hints en Chrome, Firefox y Safari"
description: "Qué navegadores envían Client Hints, todas las cabeceras Sec-CH-UA en una tabla, la API de JavaScript con alternativa y por qué se notan las diferencias."
answer: "Los User-Agent Client Hints son las cabeceras Sec-CH-UA y el objeto navigator.userAgentData, que indican al sitio el navegador, la versión y el sistema. Los envían Chrome, Edge, Opera y Samsung Internet; Firefox y Safari no. Tres van en cada petición y el resto solo si el sitio los pide. La cadena User-Agent sigue, pero reducida en Chromium."
updated: "2026-12-26"
published: "2026-12-06"
tags: ["basics", "fingerprint"]
author: "Mirage Browser"
---

## ¿Qué navegadores admiten Client Hints?

Solo los basados en Chromium. Comprobado el 26 de diciembre de 2026 en las tablas de compatibilidad citadas al final:

| Navegador | Cabeceras `Sec-CH-UA` y `navigator.userAgentData` | Desde la versión |
|---|---|---|
| Chrome, ordenador y Android | Sí | 90 |
| Edge | Sí | 90 |
| Opera | Sí | 76 |
| Samsung Internet | Sí | 15, según Can I use |
| Firefox, ordenador y Android | No | |
| Safari, macOS e iOS | No | |

Por eso un sitio no puede depender solo de ellos. Quien entra con Firefox o Safari envía la cabecera `User-Agent` y nada más sobre este tema.

## ¿Cuál es la diferencia entre User-Agent y Client Hints?

Ambos dicen al servidor qué navegador y qué sistema han abierto la página. La diferencia está en cuánto cuentan sin que nadie lo pida.

| | `User-Agent` | User-Agent Client Hints |
|---|---|---|
| En HTTP | Una sola cadena de texto en cada petición | Cabeceras separadas que empiezan por `Sec-CH-UA` |
| En JavaScript | `navigator.userAgent`, `navigator.platform` | `navigator.userAgentData` |
| Detalles como el modelo del teléfono | Antes iban en la cadena; los navegadores Chromium los quitaron | Solo se envían si el sitio los pide |
| Cómo se lee | Hay que analizar un texto | Se lee un campo por su nombre |
| Dónde funciona | En todos los navegadores | En navegadores Chromium, por HTTPS |

## ¿Qué hints se envían por defecto?

Tres. La especificación los llama de baja entropía, porque cada uno dice poco de una persona. El resto hay que pedirlo.

| Cabecera | Qué indica | Envío |
|---|---|---|
| `Sec-CH-UA` | Marcas del navegador y versión principal | Por defecto |
| `Sec-CH-UA-Mobile` | `?1` en un dispositivo móvil, `?0` en los demás | Por defecto |
| `Sec-CH-UA-Platform` | Sistema operativo, por ejemplo `"Windows"` | Por defecto |
| `Sec-CH-UA-Platform-Version` | Versión del sistema | A petición |
| `Sec-CH-UA-Full-Version-List` | Versión completa de cada marca | A petición |
| `Sec-CH-UA-Model` | Modelo del dispositivo, sobre todo en teléfonos | A petición |
| `Sec-CH-UA-Arch`, `Sec-CH-UA-Bitness` | Arquitectura del procesador y 32 o 64 bits | A petición |
| `Sec-CH-UA-WoW64` | Navegador de 32 bits en Windows de 64 bits | A petición |
| `Sec-CH-UA-Form-Factors` | Ordenador, teléfono, tableta y otros tipos de dispositivo | A petición |

`Sec-CH-UA-Full-Version` todavía existe, pero la especificación la marca como obsoleta y recomienda la lista.

La lista de marcas incluye además una entrada rara, algo como `"Not?A_Brand"`. Está ahí a propósito: las marcas inventadas en orden cambiante impiden que los sitios comparen un texto fijo. Busca la marca que necesitas en lugar de comparar el valor entero.

## ¿Cómo pide el servidor más hints?

Responde con una cabecera `Accept-CH` que enumere lo que necesitas:

```http
Accept-CH: Sec-CH-UA-Platform-Version, Sec-CH-UA-Full-Version-List
```

El navegador añade esas cabeceras a las siguientes peticiones a tu sitio, no a la que ya envió. Tres cosas que conviene saber:

- Si la primera respuesta depende de un hint, repítelo en `Critical-CH`. El navegador vuelve a pedir la página al momento, lo que cuesta un viaje más.
- Cada `Accept-CH` sustituye a la lista anterior, así que envía el conjunto completo en todas las páginas.
- Otros dominios de tu página solo reciben los tres hints por defecto hasta que delegues los demás con `Permissions-Policy`.

## ¿Cómo funciona la API Client Hints en JavaScript?

Los campos básicos están disponibles al momento. Los detallados llegan mediante una promesa. Deja siempre una rama para los navegadores sin esta API. Ejecuta el ejemplo en un módulo o en una función asíncrona:

```js
if (navigator.userAgentData) {
  const { brands, mobile, platform } = navigator.userAgentData;
  const details = await navigator.userAgentData.getHighEntropyValues([
    "platformVersion",
    "fullVersionList",
    "model",
  ]);
  console.log(platform, mobile, brands, details.platformVersion);
} else {
  // Firefox, Safari o una página sin HTTPS
  console.log(navigator.userAgent);
}
```

Si solo quieres saber si una función del navegador está disponible, comprueba la función. Ni los hints ni la cadena antigua responden bien a esa pregunta.

## ¿Por qué los navegadores Chromium reducen la cadena User-Agent?

Durante años la cadena llevó la versión exacta del sistema y el modelo del teléfono en cada petición, y eso facilitaba el rastreo pasivo. Ahora los navegadores Chromium ponen valores fijos en esos lugares:

| Parte | Qué muestra la cadena reducida |
|---|---|
| Versión del navegador | Solo la principal, por ejemplo `Chrome/143.0.0.0` |
| Windows | `Windows NT 10.0; Win64; x64`, también en Windows 11 |
| macOS | `Intel Mac OS X 10_15_7`, sea cual sea la versión real |
| Android | `Android 10; K` en lugar de la versión y el modelo |

Para distinguir Windows 11 de Windows 10, el sitio tiene que pedir `Sec-CH-UA-Platform-Version`.

## ¿Por qué se notan las diferencias entre ambos?

Porque el sitio lee los mismos datos en varios lugares y los compara. La primera comprobación es la del motor:

- Quien se presenta como Chrome debe tener `navigator.userAgentData` y enviar `Sec-CH-UA` por HTTPS.
- Quien se presenta como Firefox no debe tener ninguno de los dos. Allí el objeto es `undefined`.

Una cadena de Chrome sobre un núcleo Firefox, o al revés, falla al instante. Las diferencias se explican en [Núcleo Firefox o Chromium](/blog/firefox-vs-chromium-core/).

Las demás diferencias aparecen cuando se cambia una capa y se olvidan las otras:

1. Una extensión o un proxy reescribe la cabecera `User-Agent`, mientras `navigator.userAgent` sigue indicando el navegador real.
2. Un script cambia `navigator.userAgent`, pero `Sec-CH-UA-Platform` y `navigator.userAgentData.platform` conservan el sistema anterior.
3. La versión principal de la cadena no coincide con la de `Sec-CH-UA`.
4. `navigator.platform` dice `MacIntel` y las cabeceras dicen Windows.

Las cabeceras, los valores de JavaScript y el comportamiento del motor deben contar la misma historia. Por eso [los valores coherentes son mejores que los aleatorios](/blog/fingerprint-consistency-vs-randomization/). La conexión también forma parte de ella: el [handshake TLS](/blog/what-is-tls-and-ja4-fingerprinting/) y los [ajustes de HTTP/2](/blog/http2-and-http3-fingerprinting/) difieren entre motores, y ninguna cabecera los cambia.

## ¿Cómo veo qué hints envía mi navegador?

Abre nuestra [comprobación del navegador](/check/) gratuita en el navegador o perfil que quieras examinar. Muestra el `User-Agent` junto a los hints, el sistema, la zona horaria y WebGL, y no guarda nada. En Chrome también puedes abrir las herramientas de desarrollo y ver las cabeceras de cualquier página en la pestaña Network.

## ¿De dónde salen estos datos?

- [User-Agent Client Hints, especificación del WICG](https://wicg.github.io/ua-client-hints/)
- [User-Agent Client Hints API, MDN Web Docs](https://developer.mozilla.org/en-US/docs/Web/API/User-Agent_Client_Hints_API)
- [Reducción del User-Agent, MDN Web Docs](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/User-agent_reduction)
- [Compatibilidad de Client Hints, Can I use](https://caniuse.com/wf-ua-client-hints)
- [Migrar a User-Agent Client Hints, web.dev](https://web.dev/articles/migrate-to-ua-ch)
