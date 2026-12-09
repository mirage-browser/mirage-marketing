---
slug: "user-agent-vs-client-hints"
title: "User-Agent vs Client Hints: ¿por qué destacan los desajustes?"
description: "Cómo difiere User-Agent de Client Hints y navigator.userAgentData, por qué Firefox no los incluye y por qué falla la suplantación parcial."
answer: "User-Agent es la cadena de texto heredada que se envía en cabeceras HTTP y JavaScript, hoy congelada y reducida en navegadores modernos. Client Hints divide esos datos en cabeceras Sec-CH-UA y navigator.userAgentData en Chromium. Cambiar solo una capa deja una discordancia que los sitios detectan al instante."
updated: "2026-12-06"
published: "2026-12-06"
tags: ["basics", "fingerprint"]
author: "Mirage Browser"
---

## ¿Cuál es la diferencia entre User-Agent y Client Hints?

Ambos mecanismos indican al servidor o al script qué navegador y plataforma visitan la página, pero exponen esa información de forma distinta.

| Aspecto | `User-Agent` tradicional | User-Agent Client Hints |
|---|---|---|
| Envío en HTTP | Una sola cabecera `User-Agent` en cada petición | Cabeceras estructuradas como `Sec-CH-UA`, `Sec-CH-UA-Mobile` y `Sec-CH-UA-Platform` |
| Envío en JavaScript | `navigator.userAgent` y `navigator.platform` | Objeto `navigator.userAgentData` |
| Campos de detalle | Incrustados pasivamente en una cadena | Solo se envían si se solicitan vía `Accept-CH` o `getHighEntropyValues()` |
| Ejemplos de datos extra | Compilación del SO y modelo en cadenas antiguas | `Sec-CH-UA-Model`, `Sec-CH-UA-Platform-Version`, `Sec-CH-UA-Arch` |

Como Client Hints separa la marca básica de valores de alta entropía como la versión exacta del SO o la arquitectura, los sitios pueden revisar a la vez las peticiones HTTP y los objetos de JavaScript.

## ¿Por qué los navegadores reducen la cadena User-Agent?

Durante décadas, la cabecera `User-Agent` incluía la versión exacta del sistema operativo, la arquitectura de CPU y el modelo de dispositivo en cada solicitud. Eso facilitaba el rastreo pasivo sin ejecutar ni una línea de JavaScript.

Los navegadores modernos basados en Chromium congelan partes de `User-Agent` en un formato reducido —por ejemplo, manteniendo Windows en `Windows NT 10.0` o fijando versiones menores— y trasladan los detalles opcionales a solicitudes explícitas de Client Hints.

## ¿Cómo difieren Chromium y Firefox respecto a Client Hints?

Los navegadores basados en Chromium envían cabeceras `Sec-CH-UA` por defecto y exponen `navigator.userAgentData`. Firefox no implementa de forma intencionada ni `navigator.userAgentData` ni las cabeceras `Sec-CH-UA`, porque Mozilla las considera una superficie adicional de huella digital.

Esto crea una comprobación nítida de motor:

- Si un perfil declara Chrome en `User-Agent`, el sitio espera que existan `navigator.userAgentData` y las cabeceras `Sec-CH-UA`.
- Si un perfil declara Firefox, `navigator.userAgentData` debe ser `undefined` y no deben enviarse cabeceras `Sec-CH-UA`.

Poner un user agent de Chrome sobre un núcleo Firefox —o al revés— rompe esa comprobación de inmediato. Consulta [Núcleo Firefox o Chromium en un navegador antidetect: ¿cuál elegir?](/blog/firefox-vs-chromium-core/) para ver en qué se diferencian ambos núcleos.

## ¿Qué errores ocurren cuando solo se cambia una capa?

La suplantación parcial es una de las señales más fáciles de detectar para un sitio:

1. Cambiar la cabecera HTTP `User-Agent` mediante un proxy o extensión mientras `navigator.userAgent` en JavaScript sigue mostrando el navegador real.
2. Modificar `navigator.userAgent` en JavaScript sin actualizar `Sec-CH-UA-Platform`, `Sec-CH-UA-Model` ni `navigator.userAgentData.platform`.
3. Declarar en `User-Agent` una versión principal del navegador distinta a la incluida en `Sec-CH-UA` y `Sec-CH-UA-Full-Version-List`.
4. Dejar `navigator.platform` como `MacIntel` o `Linux x86_64` mientras las cabeceras declaran Windows.

Cada capa —cabeceras HTTP, propiedades de JavaScript y comportamiento del motor— debe contar la misma historia.

## ¿Cómo compruebas qué cabeceras y pistas recibe un sitio?

Abre nuestra comprobación gratuita en [/check/](/check/) dentro del navegador o perfil que quieras verificar. Compara los valores de `User-Agent` y `Sec-CH-UA` junto con tu plataforma, zona horaria y datos de WebGL sin guardar ningún dato.

## ¿De dónde salen estos datos?

- [User-Agent Client Hints API, MDN Web Docs](https://developer.mozilla.org/en-US/docs/Web/API/User-Agent_Client_Hints_API)
- [Cabecera Sec-CH-UA-Platform, MDN Web Docs](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Sec-CH-UA-Platform)
- [User-Agent Client Hints, WICG Draft Community Group Report](https://wicg.github.io/ua-client-hints/)
