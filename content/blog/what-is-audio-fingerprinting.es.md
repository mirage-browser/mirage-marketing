---
slug: "what-is-audio-fingerprinting"
title: "¿Qué es la huella digital AudioContext?"
description: "La huella AudioContext usa Web Audio API para generar una onda silenciosa y calcular el hash de sus muestras. Cómo funciona y por qué se combina."
answer: "La huella digital AudioContext reconoce un navegador por cómo calcula muestras de audio en memoria sin reproducir sonido. Un script crea un OfflineAudioContext, pasa una onda de OscillatorNode por DynamicsCompressorNode y calcula el hash de la salida en coma flotante, que varía según el motor, hardware y SO."
updated: "2026-12-06"
published: "2026-12-06"
tags: ["basics", "fingerprint"]
author: "Mirage Browser"
---

## ¿Cómo funciona la huella digital AudioContext?

1. Un script crea un `OfflineAudioContext` con número de canales, longitud de fotogramas y frecuencia de muestreo fijos.
2. Conecta un `OscillatorNode`, como una onda triangular, a un `DynamicsCompressorNode` que moldea la señal.
3. Ejecuta `startRendering()`, que calcula el búfer de audio directamente en memoria en lugar de enviarlo a los altavoces.
4. Suma o calcula el hash de muestras seleccionadas en coma flotante del `AudioBuffer` resultante para obtener la huella de audio.

Como `OfflineAudioContext` renderiza más rápido que el tiempo real, toda la prueba termina en milisegundos.

## ¿Por qué varían los cálculos de audio entre dispositivos?

Aunque la API Web Audio sigue un grafo de señales estándar, las matemáticas subyacentes no son idénticas bit a bit en todos los entornos.

| Fuente de variación | Por qué cambia la salida |
|---|---|
| Coma flotante y CPU | Distintas arquitecturas e instrucciones SIMD redondean de forma ligeramente diferente |
| Motor de audio del navegador | Chromium, Gecko y WebKit implementan curvas de compresión y remuestreo con su propio código |
| Pila de audio del SO | Bibliotecas del sistema y frecuencias base, como 44,1 kHz frente a 48 kHz, alteran el cálculo |
| Hardware y drivers de audio | Propiedades de `AudioContext` como canales y latencia base reflejan el hardware local |

Dos portátiles del mismo modelo, sistema operativo y versión de navegador suelen producir exactamente el mismo hash de audio.

## ¿La huella de audio reproduce algún sonido o pide permiso?

No. `OfflineAudioContext` procesa muestras únicamente en memoria y nunca toca los altavoces ni los auriculares del equipo. Como ni reproduce sonido audible ni captura desde un micrófono, los navegadores no muestran aviso de permiso cuando un script lo ejecuta.

## ¿Por qué se combina la huella de audio con otras señales?

Por sí solo, un hash de audio tiene poca singularidad: millones de equipos Windows con la misma versión de Chrome comparten un hash. Su valor está en la constancia y la verificación cruzada.

Los scripts combinan el hash de audio con canvas, WebGL, fuentes, concurrencia de hardware y zona horaria para confirmar que motor del navegador y sistema operativo concuerdan. Un user agent de Firefox con firma de audio de Chromium, o un perfil de Windows con firma de audio de macOS, delata una incoherencia al instante. Mira cómo encajan estas capas en [huellas digitales del navegador](/features/browser-fingerprints/).

## ¿Cómo se defienden los navegadores y perfiles frente al rastreo de audio?

Algunas herramientas de privacidad añaden pequeño ruido aleatorio a las muestras de audio en cada lectura. Eso cambia el hash, pero un script detecta el ruido aleatorio ejecutando `OfflineAudioContext` dos veces seguidas y comparando ambos búferes: un dispositivo real devuelve los mismos números las dos veces.

Un perfil coherente mantiene la salida de audio determinista para una sesión o configuración dada, coincidiendo con el núcleo del navegador y el sistema operativo declarados en el resto del perfil.

## ¿De dónde salen estos datos?

- [Web Audio API, MDN Web Docs](https://developer.mozilla.org/en-US/docs/Web/API/Web_Audio_API)
- [OfflineAudioContext, MDN Web Docs](https://developer.mozilla.org/en-US/docs/Web/API/OfflineAudioContext)
- [DynamicsCompressorNode, MDN Web Docs](https://developer.mozilla.org/en-US/docs/Web/API/DynamicsCompressorNode)
- [Especificación Web Audio API, W3C](https://www.w3.org/TR/webaudio/)
