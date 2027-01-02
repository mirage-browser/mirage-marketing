---
slug: "browser-profiles-in-docker"
title: "¿Cómo ejecuto perfiles de navegador en Docker?"
description: "Lo que necesita un navegador dentro de un contenedor: memoria compartida, una pantalla, un volumen de datos y una clave fuera de la imagen. Un archivo Compose que funciona y los errores que rompen perfiles en un servidor."
answer: "Ejecuta el navegador en un contenedor con un volumen de datos persistente, memoria compartida suficiente, una pantalla virtual si quieres ventanas y secretos pasados como archivos, no incluidos en la imagen. Vincula el puerto de control a localhost o pon TLS delante. Haz copia del volumen y de su clave por separado, porque ahí viven los perfiles."
updated: "2026-12-22"
published: "2026-12-05"
tags: ["automation", "docker", "how-to"]
author: "Mirage Browser"
---

## ¿Por qué fallan los navegadores en contenedores?

La causa más común es la memoria compartida. Docker da por defecto 64 MB de `/dev/shm` a un contenedor, y el navegador la usa para renderizar. Las páginas con gráficos pesados se cuelgan o se cierran. Fija `shm_size` en uno o dos gigabytes. La segunda causa es la falta de pantalla: un navegador que se abre con ventana necesita una, así que el contenedor ejecuta una pantalla virtual, o el navegador funciona en modo headless.

## ¿Dónde viven los perfiles?

En un volumen, nunca en la capa propia del contenedor. El contenedor se sustituye en cada actualización; el volumen se queda. Haz copias del volumen como de cualquier base de datos: guarda cookies y almacenamiento que abren cuentas.

## ¿Cómo deben llegar los secretos al contenedor?

Como archivos montados al ejecutar, no como variables de entorno en la imagen o en el archivo Compose. Los secrets de Docker Compose montan un archivo en `/run/secrets/`, legible dentro del contenedor y ausente de la imagen:

```yaml
services:
  mirage:
    image: ghcr.io/mirage-browser/mirage-headless:vX.Y.Z
    shm_size: 2gb
    ports:
      - "127.0.0.1:35000:35000"
    volumes:
      - mirage-data:/data
    environment:
      MIRAGE_DEVICE_KEY_FILE: /run/secrets/mirage_device_key
      MIRAGE_ACCEPT_AUP: "POLICY_VERSION"
    secrets:
      - mirage_device_key

volumes:
  mirage-data:

secrets:
  mirage_device_key:
    file: ./device.key
```

En el ejecutor headless de Mirage, que llega con la beta pública, la clave del dispositivo cifra las contraseñas de proxy y las grabaciones del volumen. Si pierdes la clave, esos datos no se pueden abrir, así que guarda una copia fuera del servidor. Sustituye `vX.Y.Z` por la versión que quieras ejecutar: no hay etiqueta `latest`. `MIRAGE_ACCEPT_AUP` indica la versión de la [Política de uso aceptable](/legal/aup/) que has leído; sin ella los perfiles no se inician.

## ¿Quién puede llegar al puerto de control?

Quien llega a él controla todos los perfiles. Vincúlalo a `127.0.0.1`, como arriba, y conéctate desde la misma máquina. Para acceder desde otro sitio pon delante un proxy inverso con TLS, como Caddy o nginx, y limita el puerto con un cortafuegos. HTTP sin cifrar a través de la red envía la clave de la API en texto claro.

## ¿Headless o una ventana en una pantalla virtual?

El modo headless es más ligero, pero algunos sitios pueden distinguirlo de un navegador normal. Una ventana en una pantalla virtual parece un navegador de escritorio y gasta más memoria. Empieza con ventanas y pasa a headless solo donde hayas comprobado que funciona. Si una persona trabaja en ese equipo, quizá no necesites un contenedor: compara [los paquetes para macOS y Linux](/blog/isolated-browser-profiles-macos-linux/).

## ¿Cómo compruebo que funciona?

1. `docker compose up -d` y lee los logs.
2. Crea e inicia un perfil desde la línea de comandos.
3. Conecta un script y abre una página que muestre la IP y los valores del navegador, como nuestra [comprobación del navegador](/check/).

```sh
export MIRAGE_LOCAL_API_URL=http://127.0.0.1:35000
mirage profiles create "Worker 1"
mirage profiles start "Worker 1"
```

Configuración completa: [headless y Docker](/features/headless-docker/) y [línea de comandos](/features/command-line/).

## ¿De dónde salen estos datos?

- [Manage secrets securely in Docker Compose, Docker docs](https://docs.docker.com/compose/how-tos/use-secrets/)
- [Services top-level element: shm_size, Docker docs](https://docs.docker.com/reference/compose-file/services/)
