---
slug: "isolated-browser-profiles-macos-linux"
title: "¿Qué importa para perfiles de navegador aislados en macOS y Linux?"
seoTitle: "Perfiles de navegador aislados en macOS y Linux"
description: "Compilaciones Apple Silicon e Intel, Linux AppImage, DEB y Docker, verificación SHA-256, avisos de Gatekeeper y alineación del SO de la huella."
answer: "Elige la compilación para tu arquitectura, verifica la suma SHA-256 antes de abrirla y alinea el SO de la huella con tu equipo cuando sea posible. En macOS importan Apple Silicon y la notarización de Gatekeeper; en Linux, los paquetes nativos con sandbox en escritorio o Docker headless en servidores x64."
published: "2026-12-09"
updated: "2026-12-09"
tags: ["choosing", "engine"]
author: "Mirage Browser"
---

## ¿Por qué importa la arquitectura de CPU en macOS?

Los Mac modernos usan dos arquitecturas distintas: Apple Silicon (`arm64`) e Intel (`x86_64`). Un motor compilado de forma nativa para Apple Silicon se ejecuta directamente en el procesador sin traducir con Rosetta, manteniendo más bajos el consumo de memoria y el calentamiento cuando hay varias ventanas abiertas.

Al elegir herramienta para estaciones Mac, comprueba dos puntos:

- Si admite tanto Apple Silicon como Intel (Mirage funciona en macOS 12 o posterior en Apple Silicon e Intel).
- Si el núcleo del navegador —no solo la carcasa de escritorio— incluye binarios nativos para `arm64`, para que diez perfiles abiertos no multipliquen el coste de la emulación.

## ¿Qué formato de paquete Linux conviene para escritorio frente a servidor?

Los flujos en Linux se dividen entre estaciones de escritorio interactivas y servidores sin pantalla. El formato de paquete afecta al aislamiento del navegador, las actualizaciones y los contenedores.

| Entorno de destino | Formato preferido | Comportamiento clave |
|---|---|---|
| Escritorio Ubuntu 22.04+, Debian 12+ | Paquete `.deb` | Mantiene activo el sandbox del navegador, incluso en Ubuntu 24.04+ |
| Escritorio Fedora 40+, RHEL 9+ | Paquete `.rpm` | Se integra con la firma de paquetes y las actualizaciones del sistema |
| Escritorio Linux portátil | `AppImage` o `.tar.gz` | Sin instalación; AppImage requiere FUSE o `--appimage-extract-and-run` |
| Servidor `x64` o CI sin pantalla | Ejecutor Docker headless | Expone la API local sin entorno gráfico |

AppImage se monta mediante FUSE al iniciarse. En contenedores o sistemas mínimos sin FUSE, `--appimage-extract-and-run` descomprime la imagen en un directorio temporal. Para ejecuciones automatizadas en servidor, un contenedor Docker dedicado con `shm_size` de un par de gigabytes evita depender de paquetes de escritorio; consulta [headless y Docker](/features/headless-docker/) y [¿Cómo ejecuto perfiles de navegador en Docker?](/blog/browser-profiles-in-docker/).

## ¿Cómo verificar las descargas y tratar alertas de Gatekeeper o antivirus?

Los navegadores antidetect modifican cómo se presenta el navegador, lo que puede activar avisos heurísticos en antivirus, y las primeras compilaciones alfa pueden no llevar firma completa de plataforma. Antes de abrir cualquier instalador o imagen de disco:

1. Descarga compilaciones solo desde la [página de descarga](/download/) o enlaces de invitación verificados.
2. Comprueba el hash SHA-256 frente a la suma publicada con esa versión:

```sh
shasum -a 256 mirage-browser-build.dmg
```

En macOS, las versiones firmadas y notarizadas pasan Gatekeeper automáticamente. En las primeras alfa sin firma, macOS detiene el primer arranque: abre **Ajustes del Sistema → Privacidad y seguridad** y elige **Abrir igualmente** solo tras confirmar que el SHA-256 coincide.

## ¿Debe coincidir la huella del SO del perfil con tu macOS o Linux?

Sí, siempre que tu flujo lo permita. Las fuentes, el renderizado de emoji, el suavizado y los controladores WebGL proceden del sistema operativo anfitrión. Un perfil en Mac o Linux dibuja texto y gráficos con librerías del anfitrión; afirmar otro sistema operativo sin igualar todas las fuentes y gráficos crea incoherencias sutiles.

Mirage asigna por defecto el sistema operativo del equipo a los perfiles nuevos y avisa en el editor si eliges otro. Si un proyecto exige huellas de Windows en todo el equipo, comprueba si los puestos o servidores coinciden con ese entorno o prueba primero un lote pequeño.

## ¿Qué más cambia entre perfiles de escritorio y de servidor?

En escritorio, los perfiles usan la pila gráfica local y el llavero del sistema, y puedes inspeccionar páginas directamente o con el sincronizador. En un servidor Linux sin monitor, el ejecutor headless de Mirage inicia por defecto los perfiles Firefox sobre una pantalla virtual (`linux/amd64`) para que las páginas vean un navegador con ventana en lugar de señales headless puras.

Vincula el puerto de control a `127.0.0.1` o coloca delante un proxy inverso con TLS, y guarda una copia de la clave del dispositivo fuera del servidor; los pasos completos están en la [guía de instalación](/docs/es/install/).

## ¿De dónde salen estos datos?

- [Notarizing macOS software before distribution, Apple Developer](https://developer.apple.com/documentation/security/notarizing-macos-software-before-distribution)
- [About the Rosetta translation environment, Apple Developer](https://developer.apple.com/documentation/apple-silicon/about-the-rosetta-translation-environment)
- [Services top-level element: shm_size, documentación de Docker](https://docs.docker.com/reference/compose-file/services/)
- [Propiedad Navigator.platform, MDN Web Docs](https://developer.mozilla.org/en-US/docs/Web/API/Navigator/platform)
