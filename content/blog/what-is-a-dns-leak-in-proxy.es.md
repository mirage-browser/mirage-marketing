---
slug: "what-is-a-dns-leak-in-proxy"
title: "¿Qué es una fuga de DNS en un proxy y cómo enrutar el DNS?"
description: "Por qué las consultas DNS revelan tu proveedor y país con un proxy activo, en qué se diferencian socks5 y socks5h, el papel de DoH y cómo comprobarlo."
answer: "Una fuga de DNS ocurre cuando el navegador o el sistema operativo piden a tu proveedor de internet resolver los dominios en vez de enviar esas consultas por el proxy. Aunque la página cargue desde la IP del proxy, tu proveedor ve cada dominio y la ubicación del DNS puede no coincidir."
updated: "2026-12-08"
published: "2026-12-08"
tags: ["basics", "proxy"]
author: "Mirage Browser"
---

## ¿Cómo ocurre una fuga de DNS cuando el tráfico HTTP usa un proxy?

Antes de descargar una página web, el navegador necesita la IP del servidor para un dominio como `example.com`. Si la configuración del proxy solo reenvía conexiones por dirección IP, el navegador pregunta primero al resolvedor del sistema operativo. Esa consulta DNS sale por el puerto UDP 53 directamente hacia tu proveedor local o router, completamente fuera del proxy.

Aunque el sitio web reciba después la petición HTTP desde la IP de salida del proxy, quedan dos problemas:

- Tu proveedor local y el administrador de red siguen viendo cada nombre de dominio que abre el perfil.
- Las páginas de diagnóstico y los scripts antifraude que consultan subdominios únicos registran la IP y el país del resolvedor DNS que pidió el registro, revelando una contradicción con la ubicación del proxy.

## ¿Cuál es la diferencia entre socks5 y socks5h?

En herramientas de línea de comandos, bibliotecas y clientes proxy suelen aparecer dos esquemas parecidos: `socks5://` y `socks5h://`. Ambos hablan el protocolo SOCKS5 de RFC 1928, pero difieren en dónde ocurre la resolución DNS:

| Esquema | Quién resuelve el dominio | Qué sale de tu ordenador |
|---|---|---|
| `socks5://` | Resolvedor DNS local del sistema o navegador | Consulta DNS UDP/TCP al resolvedor local y luego IPv4/IPv6 numérica (`ATYP 0x01` o `0x04`) hacia el proxy |
| `socks5h://` | El servidor proxy SOCKS5 | Cadena con el nombre de dominio (`ATYP 0x03`) dentro de la conexión al proxy; el DNS se resuelve en remoto |

Los proxies HTTP y HTTPS con `CONNECT` funcionan como `socks5h` por defecto porque la petición `CONNECT host:port` pasa el dominio al proxy en lugar de exigir una consulta local previa. Aun así, hay que impedir que el navegador resuelva nombres localmente por adelantado (por ejemplo, para precarga o WebRTC).

## ¿Por qué DNS-over-HTTPS complica a veces el uso de un proxy?

DNS-over-HTTPS (DoH, RFC 8484) envuelve las consultas DNS en llamadas HTTPS hacia un resolvedor como Cloudflare, Google o el servidor por defecto del navegador. Aunque DoH oculta las consultas a tu proveedor local, puede generar incoherencias con un proxy:

- Si el navegador envía DoH directamente fuera del proxy, el proveedor de DoH ve tu IP real y devuelve nodos CDN para tu ubicación física en lugar de la región del proxy.
- Si DoH viaja por el proxy hasta un resolvedor global fijo, sube la latencia y la IP del DNS pertenece a ese tercero en lugar del proveedor local de tu proxy.

Para aislar perfiles, dejar que el proxy resuelva los nombres de forma remota —o asegurar que toda llamada DNS del navegador pase estrictamente por el túnel del proxy— mantiene coherente la geografía de red.

## ¿Cómo se comparan las fugas de DNS con las fugas de WebRTC?

Ambas fugas revelan información fuera de la IP del proxy, pero ocurren en capas distintas del navegador. Conviene probar y cerrar ambas juntas; consulta [¿Qué es una fuga de WebRTC?](/blog/what-is-a-webrtc-leak/) para la parte de WebRTC.

| Señal | Qué se filtra | Cómo lo detectan los sitios |
|---|---|---|
| Fuga de DNS | IP, ASN y país de tu resolvedor DNS local, más los dominios vistos por tu proveedor | Sondeos de subdominios únicos que registran qué resolvedor recursivo consultó al servidor autoritativo |
| Fuga de WebRTC | Tu IP pública y direcciones locales de red | Recolección de candidatos ICE mediante `RTCPeerConnection` en JavaScript y un servidor STUN |

## ¿Cómo comprobar si el DNS pasa por el proxy?

Abrir una página básica de «cuál es mi IP» no basta, porque solo revisa la conexión TCP usada para HTTP. Para verificar el enrutamiento DNS:

1. Abre una prueba de fugas que incluya test extendido de DNS (carga subdominios aleatorios y muestra qué IPs de resolvedores respondieron).
2. Confirma que todas las IPs de resolvedores DNS pertenezcan al mismo país o proveedor que tu proxy, nunca a tu proveedor doméstico ni a tu router local.
3. Repite la prueba cada vez que cambies de protocolo de proxy o ajustes DoH en el navegador.

## ¿Cómo mantiene un perfil el DNS dentro del proxy?

En Mirage, cada perfil de navegador se conecta a través de un relay local integrado en la aplicación en lugar de abrir conexiones directas. El relay envía los nombres de dominio al proxy para resolver el DNS de forma remota, y WebRTC se envía por el proxy o se desactiva para el perfil. Puedes gestionar proxies y verificar su salida en el [gestor de proxies de Mirage](/features/proxy-manager/).

## ¿De dónde salen estos datos?

- [RFC 1928: SOCKS Protocol Version 5](https://www.rfc-editor.org/rfc/rfc1928.html)
- [RFC 8484: DNS Queries over HTTPS (DoH)](https://www.rfc-editor.org/rfc/rfc8484.html)
- [RFC 9110: HTTP Semantics (método CONNECT)](https://www.rfc-editor.org/rfc/rfc9110.html)
- [Proxy server, glosario de MDN Web Docs](https://developer.mozilla.org/en-US/docs/Glossary/Proxy_server)
