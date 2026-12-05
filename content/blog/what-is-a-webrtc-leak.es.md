---
slug: "what-is-a-webrtc-leak"
title: "¿Qué es una fuga de WebRTC?"
description: "Una fuga de WebRTC muestra a un sitio tu IP real aunque uses un proxy o una VPN. Cómo ocurre, cómo comprobarla y cómo cerrarla."
answer: "Una fuga de WebRTC ocurre cuando una página averigua tu IP real mediante WebRTC, la tecnología del navegador para llamadas, aunque el resto del tráfico vaya por proxy o VPN. WebRTC pide a la red sus direcciones por otra ruta. Si esa ruta no pasa por el proxy, la página ve dos direcciones públicas: la del proxy y la tuya."
updated: "2026-12-05"
published: "2026-12-05"
tags: ["basics", "webrtc", "proxy"]
author: "Mirage Browser"
---

## ¿Por qué WebRTC conoce mi dirección?

WebRTC conecta dos navegadores directamente, para una llamada o una transferencia de archivos. Para encontrar una ruta que funcione, cada navegador reúne candidatos: direcciones por las que el otro lado podría alcanzarlo. Hay tres tipos.

| Candidato | De dónde sale | Qué revela |
|---|---|---|
| Host | Las interfaces de red del dispositivo | Direcciones locales, o un nombre `.local` aleatorio en muchos navegadores actuales |
| Server reflexive | Un servidor STUN dice al navegador qué dirección ve | Tu dirección pública |
| Relay | Un servidor TURN reenvía el tráfico | La dirección del relé |

Una página inicia esta recogida con unas pocas líneas de script y lee el resultado. No hace falta ninguna llamada ni se pide permiso.

## ¿Cómo esquiva la dirección al proxy?

Un proxy HTTP lleva peticiones web. La pregunta a un servidor STUN es un paquete UDP, y por defecto el navegador lo envía por la ruta de red normal. La respuesta contiene la dirección de tu conexión, no la del proxy.

Una VPN que toma toda la ruta suele cubrir también ese paquete. Un proxy fijado solo en el navegador muchas veces no.

## ¿Cómo compruebo una fuga de WebRTC?

Con el proxy activado, abre una página que muestre las direcciones WebRTC junto a tu IP. Nuestra comprobación gratuita en [/check/](/check/) lo hace en tu navegador.

- La dirección pública de WebRTC es igual a la IP que ve la página: no hay fuga.
- Hay otra dirección pública: esa está detrás del proxy, y la página puede leerla.
- No hay direcciones WebRTC: WebRTC está desactivado o restringido.

## ¿Cómo cierro la fuga?

Hay tres maneras, de la más suave a la más estricta.

1. Enviar WebRTC por el proxy. El estándar sobre el manejo de direcciones IP en WebRTC lo describe como el modo más estricto: solo se usa la ruta del proxy. Hace falta un proxy capaz de llevar ese tráfico.
2. Limitar WebRTC a la ruta por defecto y ocultar las direcciones locales. Esto elimina direcciones extra, pero no la de la ruta por defecto.
3. Desactivar WebRTC. Las llamadas en el navegador dejan de funcionar, y un navegador sin WebRTC es algo poco habitual.

Cuál encaja depende de si necesitas llamadas en ese navegador.

## ¿Es un problema que no haya dirección WebRTC?

A veces. La mayoría de navegadores tienen WebRTC activado, así que uno sin él se diferencia del resto. Por eso enviar WebRTC por el proxy suele ser mejor que quitarlo: la página ve una dirección pública, y coincide con la IP.

## ¿Cómo maneja Mirage WebRTC?

Cada perfil de Mirage habla con un relé local dentro de la aplicación, y el relé se conecta al proxy del perfil. WebRTC va por el proxy o está desactivado para el perfil. La configuración del proxy está en [Cómo configurar un proxy en un perfil de navegador](/blog/proxy-in-browser-profile/).

## ¿De dónde salen estos datos?

- [RFC 8828: WebRTC IP Address Handling Requirements](https://www.rfc-editor.org/rfc/rfc8828.html)
- [WebRTC connectivity, MDN Web Docs](https://developer.mozilla.org/en-US/docs/Web/API/WebRTC_API/Connectivity)
- [RTCIceCandidate, MDN Web Docs](https://developer.mozilla.org/en-US/docs/Web/API/RTCIceCandidate)
