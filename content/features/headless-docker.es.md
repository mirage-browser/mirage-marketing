---
slug: "headless-docker"
title: "¿Cómo ejecutar perfiles de navegador antidetect en un servidor Linux?"
seoTitle: "Perfiles antidetect en un servidor Linux y Docker"
description: "El ejecutor headless de Mirage inicia perfiles en un servidor Linux o en Docker sin la aplicación de escritorio, con la misma Local API para Playwright, el SDK y la línea de comandos."
answer: "Usa el ejecutor headless de Mirage: el mismo motor que inicia perfiles en la aplicación de escritorio, sin ventana, en un servidor Linux o en Docker. Un script crea perfiles, los inicia y conecta Playwright por la misma Local API que en tu equipo. La imagen llega con la beta pública, para linux/amd64, con el núcleo basado en Firefox dentro."
updated: "2026-12-22"
order: 13
demo: "docker"
---

## ¿Qué hace el ejecutor?

Guarda perfiles locales en su propio volumen de datos, los inicia con el núcleo basado en Firefox de la imagen y responde a la misma API que la aplicación de escritorio. El SDK, el comando `mirage` y la Local API funcionan igual contra él.

| En la primera versión | Más adelante |
|---|---|
| Perfiles locales en el volumen de datos y, tras iniciar sesión en una cuenta de Mirage, perfiles en la nube | Perfiles Chrome |
| Playwright, SDK, línea de comandos | Selenium desde otra máquina |
| Agentes de IA por MCP, webhooks | Imágenes para servidores ARM |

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
    image: ghcr.io/mirage-browser/mirage-headless:vX.Y.Z
    restart: unless-stopped
    shm_size: 2gb
    stop_grace_period: 30s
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

```sh
docker compose up -d
docker compose exec mirage mirage-headless key   # the API key made on first start
```

Sustituye `vX.Y.Z` por la versión que quieras ejecutar: no hay etiqueta `latest`. `MIRAGE_ACCEPT_AUP` es la versión de la [Política de uso aceptable](/legal/aup/) que has leído, tal como la muestra esa página: sin ella los perfiles no se inician. La [guía completa](/docs/automation/headless/) añade límites de memoria y procesos y explica cómo comprobar la firma de la imagen.

Para trabajar con perfiles en la nube, inicia sesión en el ejecutor con un código que introduces en tu propio navegador:

```sh
docker compose exec -it mirage mirage-headless login --code --name node1
```

## ¿Cómo lo controlo?

```sh
export MIRAGE_LOCAL_API_URL=http://127.0.0.1:35000
export MIRAGE_API_KEY=mrg_...
mirage profiles create "Worker 1"
mirage profiles start "Worker 1"
```

Tu script de Playwright o del SDK se conecta entonces exactamente como en un escritorio. Mira el [SDK](/features/automation-sdk/) y la [línea de comandos](/features/command-line/).

## ¿Puede un agente de IA trabajar en el ejecutor?

Sí. Dale una clave propia y conéctalo por MCP a `/mcp` del ejecutor. Lo que la aplicación pregunta en su ventana, el ejecutor lo pregunta en la línea de comandos: un cliente nuevo, una política para cada perfil y cada paso arriesgado.

```sh
docker compose exec mirage mirage-headless keys create --name "agent" \
  --actor mcp --scope mcp --scope profiles:read --scope profiles:launch
docker compose exec mirage mirage-headless agents policies set careful --profile PROFILE_ID --domain shop.example.com
docker compose exec mirage mirage-headless agents clients   # allow CLIENT_ID
docker compose exec mirage mirage-headless agents steps     # allow STEP_ID, decline STEP_ID
```

Un paso espera hasta 15 minutos, así que deja que un webhook te avise cuando un agente necesite respuesta:

```sh
docker compose exec mirage mirage-headless webhooks add https://n8n.example.com/webhook/mirage --event agent.approval_requested
```

Algunos clientes MCP no pueden enviar una clave y solo inician sesión con OAuth. Con `MIRAGE_MCP_OAUTH=1` y una dirección `https://`, el ejecutor muestra su propia página para eso: compruebas quién pide acceso e introduces allí la clave, y el cliente nunca la ve. La [guía completa](/docs/automation/headless/) explica qué necesita el cliente.

## ¿Con ventana o sin ella?

Un perfil arranca con ventana en una pantalla virtual dentro del contenedor, así que para un sitio parece un navegador en un escritorio. `--headless` omite la ventana; algunos sitios notan la diferencia.

## ¿Cómo accedo desde otra máquina?

Nunca por HTTP simple: quien tiene la clave controla todos los perfiles del ejecutor. Pon delante un proxy inverso con TLS, como Caddy o nginx, y fija `MIRAGE_PUBLIC_URL`, o monta un certificado en el ejecutor con `MIRAGE_TLS_CERT_FILE` y `MIRAGE_TLS_KEY_FILE`. Limita también el puerto con un cortafuegos.

## ¿Cuándo usarlo en lugar de la aplicación?

- Una tarea que se ejecuta cada noche en un servidor.
- Un pipeline de CI que comprueba cómo se ve un sitio desde varias regiones.
- Un equipo que no quiere scripts en el portátil de nadie.

Para scripts que solo gestionan perfiles en la nube con todas las aplicaciones cerradas, usa el acceso a la nube para scripts, descrito en [sincronización en la nube](/features/cloud-sync/).
