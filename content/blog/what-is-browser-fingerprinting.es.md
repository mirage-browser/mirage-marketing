---
slug: "what-is-browser-fingerprinting"
title: "¿Qué es la huella digital del navegador?"
description: "La huella digital del navegador identifica un navegador por sus parámetros técnicos en lugar de cookies. Qué entra en ella, quién la usa y qué puedes hacer."
answer: "La huella digital del navegador permite reconocer un navegador sin cookies. Un sitio lee los detalles técnicos que revela el navegador, como pantalla, fuentes, tarjeta gráfica, idioma y zona horaria, y los combina en un identificador. La combinación suele ser lo bastante única para reconocer el mismo navegador en otra visita, incluso tras borrar las cookies."
updated: "2026-12-05"
published: "2026-12-05"
tags: ["basics", "fingerprint"]
author: "Mirage Browser"
---

## ¿Qué entra en una huella digital?

| Señal | Qué averigua el sitio |
|---|---|
| User agent y client hints | Navegador, versión, sistema operativo |
| Pantalla | Resolución, profundidad de color, densidad de píxeles |
| Idioma y zona horaria | Dónde está probablemente el usuario |
| Fuentes | Qué fuentes están instaladas |
| Canvas y WebGL | Cómo dibuja este sistema gráfico una imagen de prueba, y el modelo de GPU |
| Audio | Cómo procesa el sistema de audio una señal de prueba |
| Hardware | Número de núcleos de CPU, cantidad de memoria |
| Red | Dirección IP, y direcciones locales si WebRTC las revela |

Ninguna de estas señales identifica un navegador por sí sola. Juntas a menudo sí, porque pocas personas comparten exactamente el mismo conjunto. La conexión deja sus propios rastros antes de que se ejecute ningún script: cómo abre el navegador [TLS](/blog/what-is-tls-and-ja4-fingerprinting/) y qué [ajustes de HTTP/2 y HTTP/3](/blog/http2-and-http3-fingerprinting/) envía.

## ¿Quién usa las huellas digitales?

Bancos y tiendas las usan contra el fraude: un inicio de sesión desde un navegador nunca visto se revisa con más cuidado. La protección contra bots las usa para separar personas de scripts. Las redes publicitarias las usan para reconocer visitantes cuando las cookies están bloqueadas, algo a lo que se oponen los reguladores de privacidad y los fabricantes de navegadores.

## ¿Es lo mismo que el rastreo con cookies?

No. Una cookie se guarda en tu dispositivo, y puedes verla y borrarla. Una huella se calcula a partir de lo que revela tu navegador, no se guarda nada de tu lado, y borrar las cookies no la cambia.

## ¿Cómo veo mi propia huella digital?

Abre una página de prueba que muestre lo que revela tu navegador. Cover Your Tracks, de la Electronic Frontier Foundation, es una conocida. Nuestra comprobación gratuita en [/check/](/check/) muestra las mismas señales con una explicación de cada una y no guarda el resultado. Para distinguir una contradicción real de una rareza inofensiva, mira [cómo leer una comprobación de huella](/blog/how-to-read-browser-fingerprint-check/).

## ¿Cómo se defienden los navegadores?

Firefox y Safari limitan algunas señales, y Tor Browser hace que todos sus usuarios se parezcan. Estas defensas reducen la singularidad. No te dan varias identidades separadas.

## ¿Qué hace con esto un navegador antidetect?

Da a cada perfil su propio conjunto coherente de señales, así que dos perfiles en un equipo parecen dos navegadores corrientes. Lo difícil es la coherencia: la GPU, las fuentes, la pantalla y la zona horaria informadas deben encajar entre sí y con el proxy. Una incoherencia ya es una señal. Más en [¿Qué es un navegador antidetect?](/blog/what-is-an-antidetect-browser/).

## ¿De dónde salen estos datos?

- [Fingerprinting, glosario de MDN Web Docs](https://developer.mozilla.org/en-US/docs/Glossary/Fingerprinting)
- [Mitigating Browser Fingerprinting in Web Specifications, W3C](https://www.w3.org/TR/fingerprinting-guidance/)
- [Cover Your Tracks, Electronic Frontier Foundation](https://coveryourtracks.eff.org/)
