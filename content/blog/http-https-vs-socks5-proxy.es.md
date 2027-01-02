---
slug: "http-https-vs-socks5-proxy"
title: "HTTP, HTTPS o SOCKS5: ¿qué protocolo de proxy elegir?"
description: "Cómo se diferencian los proxies HTTP, HTTPS y SOCKS5 en túneles CONNECT, cifrado TLS, autenticación, UDP y DNS, y cuál conviene a un perfil."
answer: "Elige SOCKS5 cuando necesites resolución DNS remota o tráfico no HTTP, HTTPS para cifrar con TLS el tramo hasta el proxy y HTTP plano solo en redes de confianza. Los tres transportan navegación web, y en Mirage el perfil se conecta mediante un relay local para ocultar las credenciales."
updated: "2026-12-08"
published: "2026-12-08"
tags: ["basics", "proxy"]
author: "Mirage Browser"
---

## ¿Cómo tuneliza un proxy HTTP el tráfico HTTPS?

Un proxy HTTP se diseñó en origen para reenviar peticiones HTTP planas (`GET`, `POST`) a un servidor de destino y devolver la respuesta. Como los sitios modernos usan HTTPS, el proxy no puede leer el tráfico TLS cifrado dentro de la conexión. En su lugar, el navegador envía una petición `CONNECT` para pedir un túnel TCP directo hacia el host y puerto de destino.

Cuando el proxy responde `200 Connection Established`, deja de analizar HTTP y reenvía bytes sin inspeccionarlos en ambos sentidos. Después, el navegador realiza el [handshake TLS](/blog/what-is-tls-and-ja4-fingerprinting/) directamente con el sitio web a través de ese túnel. Las peticiones HTTP sin `CONNECT` siguen exponiendo cabeceras y URL al proxy, mientras que `CONNECT` solo revela el dominio y el puerto de destino.

## ¿Qué cambia cuando el propio proxy usa HTTPS?

Con un proxy HTTP plano, el tramo entre tu dispositivo y el servidor proxy va sin cifrar. Cualquier observador en tu Wi-Fi local o en la red del proveedor puede leer el dominio en `CONNECT` y, si usas autenticación Basic, incluso el usuario y la contraseña codificados en base64.

Un proxy HTTPS envuelve ese primer tramo en TLS. El navegador abre primero una conexión TLS con el servidor proxy, envía las credenciales y `CONNECT` dentro de ese canal cifrado y luego tuneliza dentro la sesión TLS del sitio web. Eso protege tu inicio de sesión del proxy y los dominios visitados frente a la red local, a costa de un handshake inicial algo más pesado.

## ¿Qué hace SOCKS5 que no pueden hacer HTTP y HTTPS?

SOCKS5 opera por debajo de HTTP como un relay general de capa de sesión definido en RFC 1928. Como no espera cabeceras HTTP, maneja cualquier flujo TCP y admite retransmisión UDP mediante `UDP ASSOCIATE`, algo clave para protocolos como WebRTC o herramientas personalizadas.

SOCKS5 también separa de forma explícita los tipos de dirección en su negociación inicial:

- **Dirección IPv4 o IPv6**: el navegador resuelve primero el dominio localmente y envía la IP numérica al proxy.
- **Nombre de dominio (`ATYP 0x03`)**: el navegador envía el nombre de dominio al proxy para que este resuelva el DNS en su propia red, evitando que tu proveedor local vea qué sitios abres.

## ¿Cómo se comparan los tres protocolos lado a lado?

| Característica | HTTP | HTTPS | SOCKS5 |
|---|---|---|---|
| Alcance del transporte | HTTP y túneles TCP `CONNECT` | HTTP envuelto en TLS y túneles `CONNECT` | Cualquier flujo TCP más UDP opcional |
| Tramo hasta el proxy cifrado | No | Sí, mediante TLS | Sin cifrado nativo en RFC 1928 |
| Resolución DNS remota | Sí, mediante el dominio en `CONNECT` | Sí, mediante el dominio en `CONNECT` | Sí, al configurarse para pasar dominios (`socks5h`) |
| Autenticación típica | Cabecera `Proxy-Authorization` o lista blanca de IP | `Proxy-Authorization` sobre TLS o lista blanca de IP | Usuario y contraseña (RFC 1929) o lista blanca de IP |
| Limitación principal | Tramo en texto plano al proxy, sin UDP | Sin UDP | Tramo en texto plano al proxy salvo envoltorio SSH/TLS |

## ¿Cómo funciona la autenticación en HTTP y SOCKS5?

Los proxies HTTP y HTTPS llevan las credenciales en la cabecera `Proxy-Authorization`, mientras que SOCKS5 usa una subnegociación específica de usuario y contraseña (RFC 1929) durante el saludo inicial. Muchos proveedores también admiten listas blancas por IP para no enviar credenciales en cada conexión.

En los navegadores estándar, guardar la contraseña del proxy en ajustes o extensiones supone el riesgo de exponerla a scripts o complementos. En Mirage, cada perfil habla únicamente con un relay local dentro de la aplicación, y ese relay se autentica ante tu servidor HTTP, HTTPS o SOCKS5. Las páginas y extensiones dentro del navegador nunca ven el usuario ni la contraseña del proxy.

## ¿Qué protocolo conviene asignar a un perfil de navegador?

Para perfiles de uso diario funcionan bien tanto HTTPS como SOCKS5: elige HTTPS cuando tu red local no sea de confianza y quieras cifrar el enlace hasta el proxy, o elige SOCKS5 si tu proveedor admite UDP o dependes del reenvío DNS remoto de SOCKS5. Reserva los proxies HTTP planos para redes de confianza o proveedores que solo ofrezcan puntos HTTP.

Puedes pegar proxies en cualquier formato —con o sin esquema de protocolo— en el [gestor de proxies de Mirage](/features/proxy-manager/) y verificar su salida antes de iniciar. La configuración paso a paso está en [Cómo configurar un proxy en un perfil de navegador](/blog/proxy-in-browser-profile/).

## ¿De dónde salen estos datos?

- [RFC 9110: HTTP Semantics (método CONNECT)](https://www.rfc-editor.org/rfc/rfc9110.html)
- [RFC 1928: SOCKS Protocol Version 5](https://www.rfc-editor.org/rfc/rfc1928.html)
- [RFC 1929: Username/Password Authentication for SOCKS V5](https://www.rfc-editor.org/rfc/rfc1929.html)
- [Proxy server, glosario de MDN Web Docs](https://developer.mozilla.org/en-US/docs/Glossary/Proxy_server)
