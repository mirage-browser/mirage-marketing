---
slug: "ipv4-vs-ipv6-proxy-leaks"
title: "¿Cómo revela una fuga IPv6 tu IP real con un proxy IPv4?"
description: "Cómo las redes dual-stack y Happy Eyeballs envían tráfico IPv6 fuera de un proxy solo IPv4, cómo probar fugas IPv6 y cómo las cierra un relay local."
answer: "Una fuga IPv6 ocurre cuando tu red tiene conectividad IPv4 e IPv6, tu proxy solo maneja IPv4 y el navegador abre conexiones IPv6 directas fuera del proxy. Como las pilas modernas priorizan IPv6 con Happy Eyeballs, un sitio dual-stack ve tu prefijo IPv6 real."
updated: "2026-12-08"
published: "2026-12-08"
tags: ["proxy", "debugging"]
author: "Mirage Browser"
---

## ¿Cómo funciona una conexión dual-stack?

Muchos proveedores domésticos y operadoras móviles entregan hoy a tu router tanto una dirección IPv4 como un prefijo global IPv6 `/64`, una configuración conocida como dual-stack. Los grandes sitios web, CDN y API también publican registros IPv4 (`A`) e IPv6 (`AAAA`) en el DNS.

Mientras tanto, gran parte de los proxies comerciales —sobre todo residenciales y móviles— solo escuchan o enrutan salidas en IPv4. Cuando tu equipo tiene una ruta IPv6 activa que la configuración del proxy no intercepta, el navegador puede llegar a un sitio dual-stack por IPv6 mientras envía las peticiones IPv4 por el proxy.

## ¿Por qué Happy Eyeballs prefiere IPv6 frente a un proxy IPv4?

Los navegadores y sistemas operativos modernos siguen Happy Eyeballs (RFC 8305) y las reglas por defecto de selección de direcciones (RFC 6724), que prefieren IPv6 siempre que el servidor publique un registro `AAAA`. El cliente inicia primero un intento por IPv6 y solo recurre a IPv4 si IPv6 falla o supera un breve temporizador.

Una fuga IPv6 se produce cuando alguna capa deja que ese intento IPv6 esquive el proxy IPv4:

- **Salida IPv6 directa**: una herramienta proxy o regla del sistema intercepta solo sockets IPv4 o reglas para `127.0.0.1`, dejando intactas las rutas IPv6 nativas.
- **Consulta DNS local**: si el navegador resuelve registros `AAAA` en local y ve un destino IPv6 que el proxy no puede marcar, los clientes mal configurados abren un socket IPv6 directo.
- **Candidatos ICE de WebRTC**: incluso cuando HTTP permanece dentro de un proxy IPv4, WebRTC puede recopilar tu dirección IPv6 local o pública y enviarla por STUN si no se restringe.

## ¿Cómo interactúan las configuraciones IPv4 e IPv6 del proxy?

| Red del cliente | Configuración del proxy | Qué ve un sitio web dual-stack |
|---|---|---|
| Solo IPv4 | Proxy IPv4 | Solo la dirección IPv4 del proxy |
| Dual-stack (IPv4 + IPv6) | El navegador marca IPv6 directo fuera de la regla solo IPv4 | Tu dirección IPv6 doméstica real (fuga) |
| Dual-stack (IPv4 + IPv6) | Todo el tráfico y DNS del perfil forzados vía relay local al proxy IPv4 | Solo la dirección IPv4 del proxy; nunca hay IPv6 directo |
| Dual-stack (IPv4 + IPv6) | El proxy soporta salida IPv6 de forma nativa | La dirección de salida IPv6 o IPv4 del proxy |

## ¿Cómo comprobar si tu configuración filtra IPv6?

Una página básica solo IPv4 no detectará una fuga IPv6 porque su dominio publica únicamente un registro `A`. Para probar bien:

1. Inicia el perfil de navegador con el proxy activado y abre una página de prueba dual-stack que consulte dominios solo IPv4, solo IPv6 y dual-stack por separado.
2. Abre también [/check/](/check/) para comprobar lado a lado tu IP visible y los candidatos WebRTC; sobre fugas WebRTC, consulta [¿Qué es una fuga de WebRTC?](/blog/what-is-a-webrtc-leak/).
3. Confirma que la sonda IPv6 o bien no logra salir sin proxy o resuelve estrictamente por la salida del propio proxy, sin mostrar jamás el prefijo IPv6 de tu proveedor.

## ¿Cómo detener una fuga IPv6 en un perfil de navegador?

No confíes en reglas parciales del sistema que solo intercepten tráfico IPv4. Cada socket —incluida la resolución de nombres y WebRTC— debe viajar estrictamente por el túnel del proxy, con las conexiones directas desactivadas para el perfil.

En Mirage, cada perfil de navegador se conecta en exclusiva a un relay local interno dentro de la aplicación en lugar de abrir sockets directos del sistema. Como el navegador nunca habla directamente con las interfaces de red de tu proveedor, la conexión IPv6 del equipo no puede adelantarse a un proxy IPv4, y WebRTC se envía por el proxy o se desactiva para ese perfil. Si tu sistema operativo sigue filtrando IPv6 fuera de un cliente externo, desactiva el IPv6 sin proxy en ese adaptador de red o pasa a un navegador aislado por relay.

## ¿De dónde salen estos datos?

- [RFC 8305: Happy Eyeballs Version 2](https://www.rfc-editor.org/rfc/rfc8305.html)
- [RFC 6724: Default Address Selection for Internet Protocol Version 6 (IPv6)](https://www.rfc-editor.org/rfc/rfc6724.html)
- [RFC 8828: WebRTC IP Address Handling Requirements](https://www.rfc-editor.org/rfc/rfc8828.html)
