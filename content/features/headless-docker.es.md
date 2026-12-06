---
slug: "headless-docker"
title: "¿Cómo ejecutar perfiles de navegador antidetect en un servidor Linux?"
seoTitle: "Perfiles antidetect en un servidor Linux y Docker"
description: "El ejecutor headless de Mirage inicia perfiles en un servidor Linux o en Docker sin la aplicación de escritorio, con la misma Local API para Playwright, el SDK y la línea de comandos."
answer: "Usa el ejecutor headless de Mirage: el mismo motor que inicia perfiles en la aplicación de escritorio, sin ventana, en un servidor Linux o en Docker. Un script crea perfiles, los inicia y conecta Playwright por la misma Local API que en tu equipo. La imagen llega con la beta pública, para linux/amd64, con el núcleo basado en Firefox dentro."
updated: "2026-12-05"
order: 13
demo: "docker"
---

## ¿Qué hace el ejecutor?

Guarda perfiles locales en su propio volumen de datos, los inicia con el núcleo basado en Firefox de la imagen y responde a la misma API que la aplicación de escritorio. El SDK, el comando `mirage` y la Local API funcionan igual contra él.

| Hoy | Todavía no |
|---|---|
| Perfiles locales en el volumen de datos | Iniciar sesión en una cuenta de Mirage y perfiles en la nube |
| Núcleo basado en Firefox | Perfiles Chrome |
| Playwright, SDK, línea de comandos | Selenium desde otra máquina |

## ¿Cómo lo inicio con Docker Compose?

Primero crea una clave de dispositivo. Sella las contraseñas de proxy y las grabaciones en el volumen; guarda una copia fuera del servidor.

```sh
openssl rand -base64 32 > device.key
chmod 600 device.key
sudo chown 10001 device.key
```

```yaml
services:
  mirage:
    image: mirage-headless
    restart: unless-stopped
    shm_size: 2gb
    stop_grace_period: 30s
    ports:
      - "127.0.0.1:35000:35000"
    volumes:
      - mirage-data:/data
    environment:
      MIRAGE_DEVICE_KEY_FILE: /run/secrets/mirage_device_key
    secrets:
      - mirage_device_key

volumes:
  mirage-data:

secrets:
  mirage_device_key:
    file: ./device.key
```

```sh
docker compose up -d
docker compose exec mirage mirage-headless key   # the API key made on first start
```

## ¿Cómo lo controlo?

```sh
export MIRAGE_LOCAL_API_URL=http://127.0.0.1:35000
export MIRAGE_API_KEY=mrg_...
mirage profiles create "Worker 1"
mirage profiles start "Worker 1"
```

Tu script de Playwright o del SDK se conecta entonces exactamente como en un escritorio. Mira el [SDK](/features/automation-sdk/) y la [línea de comandos](/features/command-line/).

## ¿Con ventana o sin ella?

Un perfil arranca con ventana en una pantalla virtual dentro del contenedor, así que para un sitio parece un navegador en un escritorio. `--headless` omite la ventana; algunos sitios notan la diferencia.

## ¿Cómo accedo desde otra máquina?

Nunca por HTTP simple: quien tiene la clave controla todos los perfiles del ejecutor. Pon delante un proxy inverso con TLS, como Caddy o nginx, y fija `MIRAGE_PUBLIC_URL`, o monta un certificado en el ejecutor con `MIRAGE_TLS_CERT_FILE` y `MIRAGE_TLS_KEY_FILE`. Limita también el puerto con un cortafuegos.

## ¿Cuándo usarlo en lugar de la aplicación?

- Una tarea que se ejecuta cada noche en un servidor.
- Un pipeline de CI que comprueba cómo se ve un sitio desde varias regiones.
- Un equipo que no quiere scripts en el portátil de nadie.

Para scripts que solo gestionan perfiles en la nube con todas las aplicaciones cerradas, usa el acceso a la nube para scripts, descrito en [sincronización en la nube](/features/cloud-sync/).
