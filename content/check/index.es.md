---
slug: "index"
title: "¿Cómo compruebo la huella de mi navegador?"
description: "Una comprobación gratuita del navegador: mira la huella, la dirección IP, la zona horaria y las direcciones WebRTC que ven los sitios. Todo se lee en tu navegador y nada se guarda."
answer: "Abre esta página en el navegador que quieres comprobar. Lee los mismos valores que puede leer cualquier sitio: user agent, idiomas, zona horaria, pantalla, fuentes, Canvas y WebGL, y luego muestra tu dirección IP y las direcciones que revela WebRTC. La huella se calcula en tu navegador. No se guarda nada, y la página no usa cookies."
updated: "2026-12-05"
---

## ¿Qué muestra esta comprobación?

Muestra lo que un sitio puede saber de tu navegador sin preguntarte nada:

- la huella: user agent, idiomas, zona horaria, pantalla, fuentes, hashes de Canvas y WebGL, núcleos del procesador y memoria;
- la red: tu dirección IP pública, su país y su zona horaria;
- WebRTC: las direcciones locales y públicas que el navegador revela para conexiones directas.

Cada valor trae una explicación breve y un enlace a un artículo más largo. Para el contexto, lee [¿Qué es la huella digital del navegador?](/blog/what-is-browser-fingerprinting/).

## ¿Cómo leo el resultado?

Busca valores que no concuerdan entre sí, no una puntuación. Un sitio que inspecciona a sus visitantes compara los mismos pares:

| Compara | Con | Una discrepancia sugiere |
|---|---|---|
| Zona horaria del navegador | Zona horaria de la dirección IP | Un proxy o una VPN |
| Idiomas | País de la dirección IP | Un navegador configurado en otro país |
| Dirección pública de WebRTC | Dirección IP | La dirección real se ve detrás del proxy |
| Tarjeta gráfica de WebGL | Sistema operativo del user agent | Valores editados a mano |
| Fuentes | Sistema operativo del user agent | Valores editados a mano |

Un resultado coherente no significa que el sitio vaya a aceptar el navegador. Significa que estas comprobaciones no le dan motivo para mirar más de cerca.

## ¿Qué es una fuga de WebRTC?

WebRTC permite al navegador establecer conexiones directas de audio y vídeo. Para ello reúne sus propias direcciones de red, y una página puede leerlas. Si el navegador envía las páginas por un proxy pero WebRTC va por fuera, la página ve dos direcciones públicas: la del proxy y la real. Eso es una fuga de WebRTC.

La comprobación enumera las direcciones que devolvió WebRTC y marca si la pública coincide con tu dirección IP. Si son distintas, limita WebRTC a la ruta del proxy o desactívalo en los ajustes del navegador. [Cómo configurar un proxy en un perfil de navegador](/blog/proxy-in-browser-profile/) lo explica para perfiles separados.

## ¿Se guarda o se envía algo?

Los valores de la huella se leen y se muestran en tu navegador y no se envían a ninguna parte. Para mostrar tu dirección IP pública, país y zona horaria, la página hace una petición a nuestro servidor, porque un navegador no puede ver su propia dirección pública. Nuestro código no guarda la dirección ni la escribe en un registro. Para encontrar la dirección pública que revela WebRTC, tu navegador también consulta un servidor STUN público de Cloudflare, como en cualquier sitio que pruebe esta fuga. La página no usa cookies y no guarda el resultado. Cierra la pestaña y desaparece.

Para mostrar los resolvers DNS que usa tu navegador, la página consulta tres nombres aleatorios de nuestro dominio y nuestro servidor DNS anota qué resolvers preguntaron. Guarda las direcciones de los resolvers, no la tuya, durante 10 minutos para que la página pueda leerlas y luego las borra. Si con un proxy tus resolvers son los de tu proveedor de internet, lee [qué es una fuga de DNS](/blog/what-is-a-dns-leak-in-proxy/).

## ¿Por qué importa mi huella?

Una huella permite a un sitio reconocer un navegador en una visita posterior incluso después de borrar las cookies. Eso sirve contra el fraude y es un problema para la privacidad. También importa en el trabajo: cuando mantienes perfiles de navegador separados para distintos clientes, tiendas o regiones de prueba, cada perfil debe parecer un dispositivo normal y coherente.

## ¿Cómo compruebo un perfil de navegador?

Abre esta página dentro del perfil, con su proxy activado. El resultado debe describir el dispositivo que el perfil pretende ser: la dirección IP del proxy, una zona horaria e idiomas que encajan con esa dirección, y ninguna segunda dirección pública en WebRTC. Vuelve a comprobarlo después de cambiar el proxy.
