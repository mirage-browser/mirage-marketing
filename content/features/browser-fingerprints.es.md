---
slug: "browser-fingerprints"
title: "¿Cómo mantiene Mirage coherente la huella digital de un perfil?"
description: "Mirage da a cada perfil un dispositivo grabado de un equipo real, avisa de valores que se contradicen y comprueba dentro del navegador que el perfil se ve como debe."
answer: "Mirage da a cada perfil un dispositivo completo grabado de un equipo real, así que pantalla, gráficos, fuentes y hardware encajan entre sí en lugar de ser aleatorios. Zona horaria, idioma y coordenadas siguen al proxy. El editor avisa de contradicciones, y una autocomprobación abre el perfil y confirma lo que un sitio ve de verdad."
updated: "2026-12-05"
order: 2
demo: "fingerprint"
---

## ¿De dónde sale la huella digital de un perfil?

De un dispositivo real. Mirage guarda grabaciones de equipos reales y da a cada perfil una de ellas, para el SO que elijas. La pantalla, los hilos de CPU, la tarjeta gráfica, las fuentes y los dispositivos multimedia por eso van juntos. No los editas uno por uno: **Generar nuevo** elige otro dispositivo.

Cambiar el dispositivo significa que un sitio ve otro equipo. Las cuentas ligadas al anterior pueden pedirte que inicies sesión o confirmes que eres tú.

## ¿Por qué la coherencia importa más que el azar?

Los sitios comparan los valores entre sí. Una combinación aleatoria pero rara llama más la atención que una corriente, y una contradicción ya es una señal por sí misma. El editor avisa de casos como estos:

| Contradicción | Por qué lo nota un sitio |
|---|---|
| Zona horaria de otro país que el del proxy | El reloj no encaja con la red |
| Coordenadas lejos de la salida del proxy | Ubicación e IP no coinciden |
| Pantalla vertical en un SO de escritorio | Los escritorios rara vez la tienen |
| SO distinto al de este equipo | Fuentes, emoji y gráficos los sigue dibujando este equipo |

**Corregir: volver a automático** restablece un valor que contradice al resto.

## ¿Puedo fijar valores a mano?

Sí, en **Avanzado**: tu propia zona horaria, idioma y coordenadas tienen prioridad sobre el proxy. **Valores manuales del dispositivo** permite fijar la pantalla, los hilos de CPU, los dispositivos multimedia, canvas, WebGL, Do Not Track y Global Privacy Control. Cada valor se marca como seguro, con cuidado o arriesgado, para que sepas qué cambias. **Parámetros del próximo inicio** lista exactamente lo que recibe el núcleo del navegador.

## ¿Cómo compruebo lo que ve un sitio?

1. Abre el menú de un perfil y elige **Autocomprobación**. Muestra IP y lugar, plataforma y pantalla, WebRTC y cada incoherencia con una explicación.
2. Elige **Comprobar dentro del navegador**. Mirage inicia el perfil en segundo plano y abre una página de comprobación local. Confirma que el navegador aplica de verdad los valores del perfil, que WebRTC no revela la dirección de este equipo y muestra si canvas, audio y WebGL dibujan distinto que en la última comprobación.
3. Mira la columna **Coherencia** en la página **Perfiles**: resume la última autocomprobación de cada perfil.

La página de comprobación corre en tu equipo y no envía nada fuera. Para comparar con lo que ve cualquier sitio, abre nuestra [comprobación de navegador](/check/) pública dentro del perfil.

## ¿Y WebRTC?

WebRTC se envía **A través del proxy**, así los sitios ven la dirección del proxy, o se desactiva con **Desactivado**. Tu dirección real no llega a la página en ningún caso. Contexto en [¿Qué es una fuga de WebRTC?](/blog/what-is-a-webrtc-leak/).

## ¿La huella se mantiene igual entre inicios?

En su mayor parte. El dispositivo, la pantalla, las fuentes, la tarjeta gráfica, los idiomas y lo demás se guardan con el perfil y son iguales en cada inicio. La excepción es canvas en el núcleo Firefox: como la propia protección de Firefox contra huellas, cambia unos pocos píxeles, igual para un sitio durante una sesión y distinto tras el siguiente inicio. En **Valores manuales del dispositivo** puedes desactivarlo, y entonces canvas lo dibuja tu ordenador tal cual. Más en [¿Qué es la huella digital de canvas?](/blog/what-is-canvas-fingerprinting/).

## ¿Qué no puede ocultar una huella digital?

El comportamiento, los datos de pago y el historial de la cuenta. Un dispositivo coherente evita que dos perfiles parezcan un solo equipo. No cambia las reglas de los sitios que usas.
