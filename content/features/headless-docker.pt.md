---
slug: "headless-docker"
title: "Como rodar perfis de navegador antidetect num servidor Linux?"
description: "O executor headless do Mirage inicia perfis num servidor Linux ou no Docker sem o app de desktop, com a mesma Local API para Playwright, o SDK e a linha de comando."
answer: "Rode o executor headless do Mirage: o mesmo motor que inicia perfis no app de desktop, sem janela, num servidor Linux ou no Docker. Um script cria perfis, inicia-os e conecta o Playwright pela mesma Local API do seu computador. A imagem ainda não foi publicada; é feita para linux/amd64, com o núcleo baseado no Firefox dentro."
updated: "2026-12-22"
order: 13
demo: "docker"
---

## O que o executor faz?

Ele guarda perfis locais no seu próprio volume de dados, inicia-os no núcleo baseado no Firefox incluído na imagem e responde à mesma API do app de desktop. O SDK, o comando `mirage` e a Local API funcionam com ele do mesmo jeito.

| Na primeira versão | Depois |
|---|---|
| Perfis locais no volume de dados e, depois de entrar numa conta Mirage, perfis na nuvem | Perfis Chrome |
| Playwright, SDK, linha de comando | Selenium a partir de outra máquina |
| Agentes de IA por MCP, webhooks | Imagens para servidores ARM |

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

Troque `vX.Y.Z` pela versão que você quer executar: não existe a tag `latest`. `MIRAGE_ACCEPT_AUP` é a versão da [Política de uso aceitável](/legal/aup/) que você leu, como aquela página mostra: sem ela os perfis não iniciam. O [guia completo](/docs/automation/headless/) acrescenta limites de memória e processos e mostra como conferir a assinatura da imagem.

Para trabalhar com perfis na nuvem, entre na conta pelo executor com um código que você digita no seu próprio navegador:

```sh
docker compose exec -it mirage mirage-headless login --code --name node1
```

## Como controlo o executor?

```sh
export MIRAGE_LOCAL_API_URL=http://127.0.0.1:35000
export MIRAGE_API_KEY=mrg_...
mirage profiles create "Worker 1"
mirage profiles start "Worker 1"
```

Seu script Playwright ou SDK então se conecta exatamente como num desktop. Veja o [SDK](/features/automation-sdk/) e a [linha de comando](/features/command-line/).

## Um agente de IA pode trabalhar no executor?

Sim. Dê a ele uma chave própria e conecte-o por MCP a `/mcp` do executor. O que o app pergunta na janela, o executor pergunta na linha de comando: um cliente novo, uma política para cada perfil e cada passo arriscado.

```sh
docker compose exec mirage mirage-headless keys create --name "agent" \
  --actor mcp --scope mcp --scope profiles:read --scope profiles:launch
docker compose exec mirage mirage-headless agents policies set careful --profile PROFILE_ID --domain shop.example.com
docker compose exec mirage mirage-headless agents clients   # allow CLIENT_ID
docker compose exec mirage mirage-headless agents steps     # allow STEP_ID, decline STEP_ID
```

Um passo espera até 15 minutos, então deixe um webhook avisar quando um agente precisar de resposta:

```sh
docker compose exec mirage mirage-headless webhooks add https://n8n.example.com/webhook/mirage --event agent.approval_requested
```

Alguns clientes MCP não conseguem enviar uma chave e só entram com OAuth. Com `MIRAGE_MCP_OAUTH=1` e um endereço `https://`, o executor mostra a própria página para isso: você confere quem pede acesso e digita a chave ali, e o cliente nunca a vê. O [guia completo](/docs/automation/headless/) diz o que o cliente precisa ter.

## Com janela ou sem?

Um perfil inicia com janela numa tela virtual dentro do contêiner, então para um site ele parece um navegador num desktop. `--headless` dispensa a janela; alguns sites percebem a diferença.

## Como acesso de outra máquina?

Nunca por HTTP simples: quem tem a chave controla todos os perfis do executor. Coloque na frente um proxy reverso com TLS, como Caddy ou nginx, e defina `MIRAGE_PUBLIC_URL`, ou monte um certificado no executor com `MIRAGE_TLS_CERT_FILE` e `MIRAGE_TLS_KEY_FILE`. Limite a porta também com um firewall.

## Quando usar em vez do app?

- Uma tarefa que roda toda noite num servidor.
- Um pipeline de CI que confere como um site aparece em várias regiões.
- Uma equipe que não quer scripts no laptop de ninguém.

Para scripts que só gerenciam perfis na nuvem enquanto todos os apps estão fechados, use o acesso à nuvem para scripts, descrito em [sincronização na nuvem](/features/cloud-sync/).
