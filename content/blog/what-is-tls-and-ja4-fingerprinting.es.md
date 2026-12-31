---
slug: "what-is-tls-and-ja4-fingerprinting"
title: "¿Qué es la huella TLS (JA3 y JA4)?"
description: "La huella TLS lee el paquete ClientHello del cliente antes de iniciar HTTP. Cómo funcionan JA3 y JA4 y por qué cambiar el User-Agent no basta."
answer: "La huella TLS identifica el software de una conexión HTTPS por su primer mensaje ClientHello, antes de cargar la página o ejecutar JavaScript. Al leer versión TLS, cifrados, extensiones, curvas elípticas y ALPN, los servidores calculan un hash JA3 o JA4 que revela la pila de red real detrás de la petición."
updated: "2026-12-06"
published: "2026-12-06"
tags: ["engine", "fingerprint"]
author: "Mirage Browser"
---

## ¿Qué ocurre durante un saludo TLS ClientHello?

Cuando un navegador o script abre una conexión HTTPS, envía un mensaje `ClientHello` en texto plano antes de que empiece el cifrado. Ese único paquete enumera todo lo que admite la librería TLS del cliente:

- Las versiones del protocolo TLS que ofrece.
- Los conjuntos de cifrado en orden de preferencia.
- Extensiones TLS, como Server Name Indication (SNI) y tickets de sesión.
- Curvas elípticas admitidas (grupos con nombre) y algoritmos de firma.
- Tokens de Application-Layer Protocol Negotiation (ALPN), como `h2` o `http/1.1`.

Distintas librerías TLS —BoringSSL en Chromium, NSS en Firefox, SecureTransport en dispositivos Apple u OpenSSL en Python y `curl`— construyen este `ClientHello` de forma distinta. Un servidor o CDN puede inspeccionarlo antes de descifrar una sola cabecera HTTP.

## ¿Cómo construye una huella JA3?

JA3, publicado por Salesforce en 2017, convierte el `ClientHello` en un hash MD5 a partir de cinco campos separados por comas:

1. Versión de TLS
2. Conjuntos de cifrado aceptados
3. Lista de extensiones TLS
4. Curvas elípticas
5. Formatos de puntos de curvas elípticas

Aunque JA3 extendió la detección TLS, conserva el orden exacto de las extensiones. Cuando Chromium empezó a aleatorizar el orden de las extensiones TLS en versiones recientes, el mismo navegador pasó a generar hashes JA3 distintos en cada conexión, reduciendo su estabilidad.

## ¿En qué se diferencia JA4 de JA3?

JA4, desarrollado por FoxIO, actualiza el método para el tráfico moderno de TLS 1.3 y QUIC y mantiene la salida parcialmente legible (`a_b_c`).

| Característica | JA3 | JA4 |
|---|---|---|
| Formato | Hash MD5 de 32 caracteres | Prefijo legible + dos hashes SHA-256 de 12 caracteres |
| Orden de extensiones | Tal como se envía (se rompe al permutar) | Se ordena alfabéticamente antes del hash |
| Transporte | Solo TLS sobre TCP | Distingue TCP (`t`), QUIC (`q`) y DTLS (`d`) |
| Señales extra | Ignora ALPN y presencia de SNI | Codifica versión TLS, SNI, conteos y ALPN |

Como JA4 ordena cifrados y extensiones sin dejar de contarlos y capturar valores ALPN como `h2`, agrupa con fiabilidad compilaciones reales de Chrome incluso cuando Chromium mezcla las extensiones.

## ¿Por qué falsificar el User-Agent en JavaScript falla contra comprobaciones TLS?

Reescribir `navigator.userAgent` o la cabecera HTTP `User-Agent` ocurre en la capa de aplicación y no toca la librería TLS subyacente.

Si un script con Python `requests`, Go `net/http` o `curl` envía una cabecera de Chrome, el servidor sigue viendo la firma de OpenSSL o Go en el `ClientHello`. La misma incoherencia ocurre cuando un navegador basado en Firefox afirma ser Chrome en JavaScript: NSS produce un `ClientHello` de Firefox, mientras que BoringSSL produce uno de Chromium. Para una comprobación TLS, esa combinación es una contradicción inmediata.

## ¿Cómo gestionan las huellas TLS los motores reales de navegador?

Un motor real compila su propia pila TLS en el binario, de modo que el `ClientHello` coincide de forma natural con el motor declarado sin emulación frágil en la capa de red.

En los [núcleos de navegador de Mirage](/features/browser-cores/), un perfil Firefox corre sobre un núcleo compilado basado en Firefox (Camoucat, antes Camoufox) con NSS, y el próximo núcleo Chromium usa la propia pila de red de Chromium. Cómo los parches del motor alinean JavaScript y las capas inferiores se explica en [¿Cómo cambia la huella un navegador antidetect: con scripts o con parches del motor?](/blog/engine-level-fingerprint-spoofing/).

## ¿De dónde salen estos datos?

- [RFC 8446: The Transport Layer Security (TLS) Protocol Version 1.3, IETF](https://datatracker.ietf.org/doc/html/rfc8446)
- [JA4+ Network Fingerprinting, FoxIO](https://github.com/FoxIO-LLC/ja4)
- [JA3 TLS Fingerprinting, Salesforce](https://github.com/salesforce/ja3)
