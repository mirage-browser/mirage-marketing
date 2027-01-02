---
slug: "browser-profiles-in-docker"
title: "Como rodar perfis de navegador no Docker?"
description: "O que um navegador precisa dentro de um contêiner: memória compartilhada, uma tela, um volume de dados e uma chave fora da imagem. Um arquivo Compose que funciona e os erros que quebram perfis num servidor."
answer: "Rode o navegador num contêiner com um volume de dados persistente, memória compartilhada suficiente, uma tela virtual se quiser janelas e segredos passados como arquivos, não embutidos na imagem. Vincule a porta de controle ao localhost ou coloque TLS na frente. Faça backup do volume e da chave separadamente, porque os perfis vivem ali."
updated: "2026-12-22"
published: "2026-12-05"
tags: ["automation", "docker", "how-to"]
author: "Mirage Browser"
---

## Por que navegadores travam em contêineres?

O motivo mais comum é a memória compartilhada. Por padrão o Docker dá ao contêiner 64 MB de `/dev/shm`, e o navegador usa essa memória para renderizar. Páginas com gráficos pesados então travam ou congelam. Defina `shm_size` como um ou dois gigabytes. O segundo motivo é a falta de tela: um navegador iniciado com janela precisa de uma, então o contêiner roda uma tela virtual, ou o navegador roda em modo headless.

## Onde ficam os perfis?

Num volume, nunca na camada do próprio contêiner. O contêiner é substituído a cada atualização; o volume fica. Faça backup do volume como de qualquer banco de dados: ele guarda cookies e armazenamento que abrem contas.

## Como os segredos devem entrar no contêiner?

Como arquivos montados na execução, não como variáveis de ambiente na imagem ou no arquivo Compose. Os secrets do Docker Compose montam um arquivo em `/run/secrets/`, legível dentro do contêiner e ausente da imagem:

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

No executor headless do Mirage, que chega com o beta público, a chave do dispositivo protege as senhas de proxy e as gravações no volume. Se a chave se perder, esses dados não podem ser abertos, então guarde uma cópia fora do servidor. Troque `vX.Y.Z` pela versão que você quer executar: não existe a tag `latest`. `MIRAGE_ACCEPT_AUP` indica a versão da [Política de uso aceitável](/legal/aup/) que você leu; sem ela os perfis não iniciam.

## Quem pode acessar a porta de controle?

Quem a alcança controla todos os perfis. Vincule-a a `127.0.0.1`, como acima, e conecte-se da mesma máquina. Para acesso de outro lugar, coloque na frente um proxy reverso com TLS, como Caddy ou nginx, e limite a porta com um firewall. HTTP simples pela rede envia a chave da API em texto claro.

## Headless ou uma janela numa tela virtual?

O modo headless é mais leve, mas alguns sites conseguem distingui-lo de um navegador normal. Uma janela numa tela virtual parece um navegador de desktop e gasta mais memória. Comece com janelas e passe para headless só onde você verificou que funciona. Se uma pessoa trabalha nessa máquina, talvez você nem precise de contêiner: compare [os pacotes para macOS e Linux](/blog/isolated-browser-profiles-macos-linux/).

## Como verifico que funciona?

1. `docker compose up -d` e leia os logs.
2. Crie e inicie um perfil pela linha de comando.
3. Conecte um script e abra uma página que mostre o IP e os valores do navegador, como a nossa [verificação do navegador](/check/).

```sh
export MIRAGE_LOCAL_API_URL=http://127.0.0.1:35000
mirage profiles create "Worker 1"
mirage profiles start "Worker 1"
```

Configuração completa: [headless e Docker](/features/headless-docker/) e [linha de comando](/features/command-line/).

## De onde vêm esses fatos?

- [Manage secrets securely in Docker Compose, Docker docs](https://docs.docker.com/compose/how-tos/use-secrets/)
- [Services top-level element: shm_size, Docker docs](https://docs.docker.com/reference/compose-file/services/)
