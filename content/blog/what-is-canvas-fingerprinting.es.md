---
slug: "what-is-canvas-fingerprinting"
title: "¿Qué es la huella digital de canvas?"
seoTitle: "Huella digital de canvas: cómo funciona y cómo ver la tuya"
description: "La huella digital de canvas reconoce un navegador por cómo dibuja una imagen oculta. Cómo funciona, para qué la usan los sitios, cómo ver la tuya y sus límites."
answer: "La huella digital de canvas reconoce un navegador por cómo dibuja una imagen oculta. Un script dibuja texto y formas en un elemento canvas, lee los píxeles y los convierte en un hash. La tarjeta gráfica, los drivers, las fuentes y el sistema cambian los píxeles, así que el hash suele diferir entre dispositivos y repetirse en el mismo."
updated: "2027-01-02"
published: "2026-12-05"
tags: ["basics", "fingerprint"]
author: "Mirage Browser"
---

## ¿Cómo funciona la huella digital de canvas?

El elemento canvas permite a una página dibujar con JavaScript: gráficos, juegos, editores de fotos. Lo dibujado también se puede leer de vuelta, píxel a píxel, y el método no necesita más.

1. Un script crea un canvas que nunca se muestra en la página.
2. Dibuja una línea de texto, a menudo con un emoji, y algunas formas de colores.
3. Lee la imagen de vuelta como datos, normalmente con `toDataURL()`, a veces con `getImageData()`.
4. Convierte los datos en un hash corto. El hash es la huella de canvas.

En código son unas pocas líneas:

```js
function draw() {
  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d");
  ctx.font = "16px Arial";
  ctx.fillStyle = "#069";
  ctx.fillText("How do you draw this? 😃", 4, 20);
  return canvas.toDataURL();
}
```

Keaton Mowery y Hovav Shacham, de la Universidad de California en San Diego, describieron el método en 2012. Señalaron que tarda una fracción de segundo y que nada en la pantalla lo delata. La mayoría de los navegadores no piden permiso.

## ¿Por qué dos dispositivos dibujan la misma imagen de forma distinta?

La página da las mismas instrucciones, pero cada ordenador las ejecuta con sus propios medios. Las diferencias son demasiado pequeñas para verlas y lo bastante grandes para medirlas.

| Qué difiere | Por qué cambia los píxeles |
|---|---|
| Tarjeta gráfica y driver | El suavizado de bordes y la mezcla de colores se calculan de forma distinta |
| Sistema operativo | Cada sistema dibuja el texto a su manera y tiene sus propios emojis |
| Fuentes instaladas | Una fuente que falta se sustituye por otra, y el texto cambia de forma |
| Motor y versión del navegador | El código de dibujo cambia entre motores y versiones |

Las fuentes y la tarjeta gráfica también se pueden medir por separado: mira la [huella de fuentes](/blog/what-is-font-fingerprinting/) y la [huella de WebGL](/blog/what-is-webgl-fingerprinting/).

## ¿Para qué usan los sitios la huella de canvas?

Para dos cosas: reconocer a un visitante sin cookies y distinguir a las personas de los scripts.

El recuento reciente más amplio viene de un estudio presentado en la ACM Internet Measurement Conference en 2025. En mayo de 2025 sus autores abrieron páginas de inicio y encontraron imágenes que pueden servir de huella en el 12,7% de 16.276 sitios populares y en el 9,9% de 17.260 menos populares. No se revisaron las páginas de inicio de sesión, así que la proporción real puede ser mayor.

- **Seguridad.** El estudio cita servicios contra el fraude, el fraude publicitario y los bots entre quienes usan el método. Buscan un navegador que vuelve tras borrar las cookies, o uno que dibuja distinto del navegador que dice ser.
- **Rastreo y publicidad.** En los sitios populares, el 45% de las imágenes de prueba procedían de scripts que están en al menos una lista pública de anuncios y rastreadores.

La imagen en sí no revela el propósito. El mismo script puede servir para ambos.

## ¿Mi hash de canvas es único?

Normalmente no. Reparte los navegadores en grupos, y el tamaño del tuyo depende de lo común que sea tu configuración.

- En el experimento de 2012, 294 participantes produjeron 116 resultados distintos.
- En un estudio de 2016 con 118.934 huellas de navegador del sitio AmIUnique había 8.375 valores de canvas distintos, y 5.533 de ellos aparecieron una sola vez.

Un portátil corriente comparte su hash con otros, mientras que una mezcla rara de sistema, driver y fuentes puede ser la única. Los sitios suman pantalla, idiomas, zona horaria y más, y [el conjunto completo](/blog/what-is-browser-fingerprinting/) estrecha mucho más el grupo.

## ¿Cómo compruebo mi huella de canvas?

1. Abre nuestra [comprobación del navegador](/check/) gratuita. Dibuja una imagen de prueba en tu navegador y muestra su hash. No se guarda nada.
2. Recarga la página. El mismo hash significa que tu navegador dibuja siempre igual.
3. Cierra el navegador, ábrelo de nuevo y compara. Un hash nuevo tras reiniciar significa que el navegador añade ruido en cada sesión.
4. Repite en una ventana privada. Si allí el hash es otro, la protección solo funciona en ventanas privadas.

Para saber si tu navegador cambia la imagen en cada lectura, pega la función `draw()` de arriba en la consola de desarrollo y ejecuta esto:

```js
console.log(draw() === draw());
```

`true` significa que dos lecturas en una misma página coinciden. `false` significa que se añade ruido cada vez. No se pueden comparar hashes de dos sitios de prueba, porque cada uno dibuja su propia imagen. Qué significan las demás filas está en [cómo leer una comprobación de huella digital](/blog/how-to-read-browser-fingerprint-check/).

## ¿Cómo te protegen los navegadores?

Así lo describían sus propias páginas el 2 de enero de 2027:

| Navegador | Qué hace |
|---|---|
| Firefox | Añade datos aleatorios cuando un sitio lee el canvas, en ventanas privadas y en el modo Estricto de la protección contra rastreo. En ventanas normales bloquea scripts de una lista de recolectores conocidos |
| Safari | Añade un poco de ruido en la navegación privada. Desde la versión 26 también impide que los scripts conocidos lean un canvas 2D de forma fiable |
| Brave | Cambia un poco el resultado, con un valor distinto para cada sitio y cada sesión |
| Tor Browser | Bloquea la extracción de imágenes del canvas e intenta que sus usuarios se parezcan entre sí |

Cada enfoque tiene un precio. El bloqueo puede estropear un editor de fotos en la página, y él mismo es visible. El ruido puede cambiar un poco una imagen que querías guardar.

## ¿Puede un sitio notar el ruido?

A menudo sí, si el ruido es nuevo en cada lectura. Un script dibuja la misma imagen dos veces y compara los resultados. En el estudio de 2025, el 45% de los sitios con huella de canvas dibujaban una imagen dos veces. Cuando las dos difieren, una popular biblioteca de código abierto simplemente deja canvas fuera de la huella.

Un ruido que se mantiene durante toda la sesión supera esta prueba. El estudio cita Firefox como ejemplo. El hash sirve entonces para una visita, pero no la enlaza con la siguiente.

## ¿Qué límites tiene la huella de canvas?

- **Describe una configuración, no a una persona.** Dos ordenadores idénticos pueden dar el mismo hash.
- **Envejece.** Una actualización del navegador, del driver o del sistema puede cambiar la imagen.
- **Solo ve el dibujo.** Canvas no dice nada de la dirección ni de la red. Para eso los sitios miran el [handshake TLS](/blog/what-is-tls-and-ja4-fingerprinting/) y los [ajustes de HTTP/2 y HTTP/3](/blog/http2-and-http3-fingerprinting/), que los scripts de la página no controlan.
- **Por sí sola demuestra poco.** Por eso se usa junto con otras señales, y las contradicciones entre ellas importan más que cualquier hash suelto.

## ¿Qué hace un navegador antidetect con canvas?

Debe mantener la imagen en línea con el resto del perfil: la tarjeta gráfica que nombra WebGL, las fuentes y el sistema operativo. También importa dónde se hace el cambio, porque [un script en la página deja rastros](/blog/engine-level-fingerprint-spoofing/) que un cambio dentro del motor no deja.

En Mirage, que sigue en desarrollo, canvas en el núcleo basado en Firefox funciona como la propia protección de Firefox. Cambian unos pocos píxeles, de la misma forma para un sitio durante una sesión y de otra tras el siguiente inicio. Puedes desactivarlo en **Valores manuales del dispositivo**, y entonces tu ordenador dibuja el canvas tal cual. Los demás valores están en [huellas del navegador](/features/browser-fingerprints/). Ningún ajuste hace invisible a un navegador.

## ¿De dónde salen estos datos?

- [Pixel Perfect: Fingerprinting Canvas in HTML5, Mowery y Shacham, 2012](https://hovav.net/ucsd/dist/canvas.pdf)
- [Canvassing the Fingerprinters, ACM Internet Measurement Conference, 2025](https://cseweb.ucsd.edu/~savage/papers/IMC25Canvas.pdf)
- [Beauty and the Beast: huellas de navegador únicas, IEEE Symposium on Security and Privacy, 2016](https://inria.hal.science/hal-01285470v2/document)
- [HTMLCanvasElement: método toDataURL(), MDN Web Docs](https://developer.mozilla.org/en-US/docs/Web/API/HTMLCanvasElement/toDataURL)
- [Protección de Firefox contra el fingerprinting, Mozilla Support](https://support.mozilla.org/en-US/kb/firefox-protection-against-fingerprinting)
- [Private Browsing 2.0, WebKit](https://webkit.org/blog/15697/private-browsing-2-0/)
- [Novedades de Safari 26.0, WebKit](https://webkit.org/blog/17333/webkit-features-in-safari-26-0/)
- [Fingerprinting defenses 2.0, Brave](https://brave.com/privacy-updates/4-fingerprinting-defenses-2.0/)
- [Protecciones contra el fingerprinting, Tor Project](https://support.torproject.org/tor-browser/features/fingerprinting-protections/)
