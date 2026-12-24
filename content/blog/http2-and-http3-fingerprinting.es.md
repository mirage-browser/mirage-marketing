---
slug: "http2-and-http3-fingerprinting"
title: "¿Qué es la huella de HTTP/2 y HTTP/3?"
description: "La huella HTTP/2 y HTTP/3 lee tramas SETTINGS, WINDOW_UPDATE, orden de pseudocabeceras y parámetros QUIC. Cómo detectan motores incompatibles."
answer: "La huella de HTTP/2 y HTTP/3 identifica un navegador o script por cómo abre una conexión multiplexada. Los servidores inspeccionan la trama SETTINGS de HTTP/2, el valor de WINDOW_UPDATE y el orden de pseudocabeceras, o los parámetros QUIC en HTTP/3, porque cada motor y librería HTTP envía valores distintos."
updated: "2026-12-06"
published: "2026-12-06"
tags: ["engine", "fingerprint"]
author: "Mirage Browser"
---

## ¿Qué señales de HTTP/2 revelan al cliente?

Cuando termina TLS y ALPN negocia `h2`, el cliente envía de inmediato el prefacio de conexión HTTP/2 y tramas de control antes de que termine la primera petición. La huella pasiva de HTTP/2, formalizada en la investigación de Akamai en Black Hat 2017, inspecciona cuatro piezas de ese intercambio inicial:

- **Orden y valores de la trama `SETTINGS`**: parámetros como `HEADER_TABLE_SIZE`, `ENABLE_PUSH`, `MAX_CONCURRENT_STREAMS`, `INITIAL_WINDOW_SIZE`, `MAX_FRAME_SIZE` y `MAX_HEADER_LIST_SIZE` cambian tanto en presencia como en cifras por defecto entre Chrome, Firefox, Safari y clientes HTTP.
- **Incremento de `WINDOW_UPDATE`**: el aumento inicial de ventana de control de flujo enviado justo tras `SETTINGS` (por ejemplo, `15663105` en Chrome de escritorio frente a `12517377` en Firefox).
- **Tramas `PRIORITY`**: algunas implementaciones envían árboles explícitos de dependencia de flujos, mientras que otras los omiten o usan prioridades extensibles de RFC 9218.
- **Orden de pseudocabeceras**: la secuencia de `:method`, `:authority`, `:scheme` y `:path` en las tramas `HEADERS`.

## ¿Por qué importa el orden de pseudocabeceras?

En HTTP/2 y HTTP/3, el método, el host, el esquema y la ruta se codifican como pseudocabeceras en lugar de una línea de petición en texto plano. Cada motor de navegador las emite en un orden fijo:

| Motor | Orden de pseudocabeceras |
|---|---|
| Chromium (Chrome, Edge) | `:method`, `:authority`, `:scheme`, `:path` |
| Gecko (Firefox) | `:method`, `:path`, `:authority`, `:scheme` |
| WebKit (Safari) | `:method`, `:scheme`, `:path`, `:authority` |

Si un perfil envía una cabecera `User-Agent` de Chrome mientras su trama HTTP/2 subyacente lleva el orden de Firefox `:method, :path, :authority, :scheme` y su `INITIAL_WINDOW_SIZE`, el servidor detecta la incoherencia en la primera petición.

## ¿Cómo funciona la huella de HTTP/3 y QUIC?

HTTP/3 reemplaza TCP y TLS sobre TCP por QUIC sobre UDP. En lugar de esperar un saludo TCP aparte, el paquete `Initial` de QUIC del cliente transporta el `ClientHello` TLS cifrado junto con los parámetros de transporte QUIC definidos en RFC 9000:

- Límites de control de flujo como `initial_max_data`, `initial_max_stream_data_bidi_local` e `initial_max_streams_bidi`.
- `max_idle_timeout`, `max_udp_payload_size` y `ack_delay_exponent`.
- Extensiones opcionales de QUIC como `disable_active_migration` o bits grease, además de la trama `SETTINGS` de HTTP/3 (`QPACK_MAX_TABLE_CAPACITY`, `MAX_FIELD_SECTION_SIZE`) en el flujo de control.

Igual que las tramas HTTP/2, estos números proceden directamente de la pila QUIC de cada motor (por ejemplo, `quiche` en Chromium o `neqo` en Firefox) y no se pueden cambiar desde el JavaScript de la página.

## ¿Puede un script o proxy de cabeceras imitar HTTP/2 o HTTP/3?

Los clientes HTTP corrientes —Python `httpx`, Node `undici` o Go `net/http`— fijan sus propios valores de `SETTINGS`, tamaños de ventana y codificadores de cabeceras. Editar cabeceras o inyectar JavaScript no cambia la estructura de tramas ni los parámetros de transporte QUIC. Incluso las librerías especializadas de imitación copian una foto estática y quedan atrás en cuanto los navegadores lanzan una versión nueva cada pocas semanas.

## ¿Por qué importan los motores reales para las huellas de red?

Ejecutar un motor real de navegador alinea TLS, HTTP/2, HTTP/3 y JavaScript de forma automática porque los cuatro salen del mismo código compilado. En los [núcleos de navegador de Mirage](/features/browser-cores/), los perfiles Firefox usan un motor Firefox compilado (Camoucat, antes Camoufox) en lugar de un envoltorio que finge ser Chrome, y el núcleo Chromium en desarrollo usa la pila de red nativa de Chromium. Cómo se emparejan TLS, HTTP y JavaScript se explica en [¿Qué es la huella TLS (JA3 y JA4)?](/blog/what-is-tls-and-ja4-fingerprinting/).

## ¿De dónde salen estos datos?

- [RFC 9113: HTTP/2, IETF](https://datatracker.ietf.org/doc/html/rfc9113)
- [RFC 9114: HTTP/3, IETF](https://datatracker.ietf.org/doc/html/rfc9114)
- [RFC 9000: QUIC: A UDP-Based Multiplexed and Secure Transport, IETF](https://datatracker.ietf.org/doc/html/rfc9000)
- [Passive Fingerprinting of HTTP/2 Clients, Black Hat Europe 2017](https://www.blackhat.com/docs/eu-17/materials/eu-17-Shuster-Passive-Fingerprinting-Of-HTTP2-Clients-wp.pdf)
