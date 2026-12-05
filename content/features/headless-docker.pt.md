---
slug: "headless-docker"
title: "Como rodar perfis de navegador antidetect num servidor Linux?"
description: "O executor headless do Mirage inicia perfis num servidor Linux ou no Docker sem o app de desktop, com a mesma Local API para Playwright, o SDK e a linha de comando."
answer: "Rode o executor headless do Mirage: o mesmo motor que inicia perfis no app de desktop, sem janela, num servidor Linux ou no Docker. Um script cria perfis, inicia-os e conecta o Playwright pela mesma Local API do seu computador. A imagem chega com o beta público, para linux/amd64, com o núcleo baseado no Firefox dentro."
updated: "2026-12-05"
order: 13
demo: "docker"
---

## O que o executor faz?

Ele guarda perfis locais no seu próprio volume de dados, inicia-os no núcleo baseado no Firefox incluído na imagem e responde à mesma API do app de desktop. O SDK, o comando `mirage` e a Local API funcionam com ele do mesmo jeito.

| Hoje | Ainda não |
|---|---|
| Perfis locais no volume de dados | Entrar numa conta Mirage e perfis na nuvem |
| Núcleo baseado no Firefox | Perfis Chrome |
| Playwright, SDK, linha de comando | Selenium a partir de outra máquina |

## Como inicio com Docker Compose?

Primeiro crie uma chave de dispositivo. Ela sela senhas de proxy e gravações no volume; guarde uma cópia fora do servidor.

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

## Como controlo o executor?

```sh
export MIRAGE_LOCAL_API_URL=http://127.0.0.1:35000
export MIRAGE_API_KEY=mrg_...
mirage profiles create "Worker 1"
mirage profiles start "Worker 1"
```

Seu script Playwright ou SDK então se conecta exatamente como num desktop. Veja o [SDK](/features/automation-sdk/) e a [linha de comando](/features/command-line/).

## Com janela ou sem?

Um perfil inicia com janela numa tela virtual dentro do contêiner, então para um site ele parece um navegador num desktop. `--headless` dispensa a janela; alguns sites percebem a diferença.

## Como acesso de outra máquina?

Nunca por HTTP simples: quem tem a chave controla todos os perfis do executor. Coloque na frente um proxy reverso com TLS, como Caddy ou nginx, e defina `MIRAGE_PUBLIC_URL`, ou monte um certificado no executor com `MIRAGE_TLS_CERT_FILE` e `MIRAGE_TLS_KEY_FILE`. Limite a porta também com um firewall.

## Quando usar em vez do app?

- Uma tarefa que roda toda noite num servidor.
- Um pipeline de CI que confere como um site aparece em várias regiões.
- Uma equipe que não quer scripts no laptop de ninguém.

Para scripts que só gerenciam perfis na nuvem enquanto todos os apps estão fechados, use o acesso à nuvem para scripts, descrito em [sincronização na nuvem](/features/cloud-sync/).
