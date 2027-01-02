---
slug: "isolated-browser-profiles-macos-linux"
title: "O que importa para perfis de navegador isolados no macOS e no Linux?"
seoTitle: "Perfis de navegador isolados no macOS e no Linux"
description: "Compilações Apple Silicon e Intel, Linux AppImage, DEB e Docker, verificação SHA-256, avisos do Gatekeeper e alinhamento do SO na impressão digital."
answer: "Combine a compilação com a arquitetura do processador, confira o SHA-256 antes de abrir e alinhe o SO da impressão digital ao computador sempre que possível. No macOS importam Apple Silicon e notarização no Gatekeeper; no Linux, pacotes nativos com sandbox no desktop ou Docker headless em servidores x64."
published: "2026-12-09"
updated: "2026-12-09"
tags: ["choosing", "engine"]
author: "Mirage Browser"
---

## Por que a arquitetura da CPU importa no macOS?

Os Macs modernos usam duas arquiteturas distintas: Apple Silicon (`arm64`) e Intel (`x86_64`). Um motor compilado nativamente para Apple Silicon roda direto no processador sem tradução via Rosetta, mantendo mais baixos o uso de memória e o aquecimento quando várias janelas ficam abertas juntas.

Ao escolher uma ferramenta para estações Mac, confira dois pontos:

- Se há suporte para Apple Silicon e Intel (o Mirage mira macOS 12 ou superior em ambos).
- Se o núcleo do navegador — não só o invólucro do aplicativo — traz binários nativos para `arm64`, para que dez perfis abertos não multipliquem o custo da emulação.

## Qual formato de pacote Linux escolher para desktop ou servidor?

Os fluxos no Linux se dividem entre estações desktop interativas e servidores sem monitor. A escolha do pacote afeta o sandbox do navegador, as atualizações e o uso em contêineres.

| Ambiente | Formato preferido | Comportamento principal |
|---|---|---|
| Desktop Ubuntu 22.04+, Debian 12+ | Pacote `.deb` | Mantém o sandbox do navegador ativo, inclusive no Ubuntu 24.04+ |
| Desktop Fedora 40+, RHEL 9+ | Pacote `.rpm` | Integra-se à assinatura de pacotes e atualizações do sistema |
| Desktop Linux portátil | `AppImage` ou `.tar.gz` | Dispensa instalação; AppImage requer FUSE ou `--appimage-extract-and-run` |
| Servidor `x64` ou CI headless | Runner headless em Docker | Expõe a API local sem ambiente gráfico |

Compilações AppImage montam a si mesmas via FUSE na inicialização. Em contêineres ou ambientes mínimos sem FUSE, `--appimage-extract-and-run` extrai a imagem em um diretório temporário. Para execuções automatizadas em servidor, um contêiner Docker dedicado com `shm_size` de alguns gigabytes dispensa pacotes de desktop — veja [headless e Docker](/features/headless-docker/) e [Como rodar perfis de navegador no Docker?](/blog/browser-profiles-in-docker/).

## Como verificar downloads e lidar com alertas do Gatekeeper ou antivírus?

Navegadores antidetect alteram como o navegador se reporta, o que pode gerar alertas heurísticos em antivírus, e versões alfa iniciais podem não ter assinatura completa de plataforma. Antes de abrir qualquer instalador ou imagem de disco:

1. Baixe compilações apenas na [página de download](/download/) ou em links de convite verificados.
2. Confira o hash SHA-256 com a soma publicada para aquela versão:

```sh
shasum -a 256 mirage-browser-build.dmg
```

No macOS, versões assinadas e notarizadas passam pelo Gatekeeper automaticamente. Em alfas iniciais sem assinatura, o macOS pausa na primeira abertura: abra **Ajustes do Sistema → Privacidade e Segurança** e escolha **Abrir Mesmo Assim** somente depois de confirmar que o SHA-256 confere.

## A impressão digital do SO do perfil deve combinar com seu macOS ou Linux?

Sim, sempre que o fluxo permitir. Fontes, renderização de emoji, suavização e drivers WebGL vêm do sistema operacional hospedeiro. Um perfil rodando em Mac ou Linux desenha texto e gráficos com bibliotecas do sistema local; declarar outro sistema operacional sem igualar todas as fontes e placas cria inconsistências sutis.

O Mirage define por padrão o sistema operacional do computador nos novos perfis e avisa no editor se você escolher outro. Se um projeto exige impressões digitais de Windows em toda a equipe, confirme se as estações ou servidores correspondem a esse ambiente ou teste um lote pequeno antes.

## O que mais muda entre perfis de desktop e de servidor?

No desktop, os perfis usam a pilha gráfica local e o chaveiro do sistema, e você inspeciona páginas diretamente ou pelo sincronizador. Em um servidor Linux sem monitor, o runner headless do Mirage sobe perfis Firefox por padrão em um display virtual (`linux/amd64`) para que os sites vejam um navegador com janela em vez de sinais puramente headless.

Vincule a porta de controle a `127.0.0.1` ou coloque um proxy reverso com TLS à frente, e guarde uma cópia da chave do dispositivo fora do servidor — as instruções completas estão no [guia de instalação](/docs/pt/install/).

## De onde vêm esses fatos?

- [Notarizing macOS software before distribution, Apple Developer](https://developer.apple.com/documentation/security/notarizing-macos-software-before-distribution)
- [About the Rosetta translation environment, Apple Developer](https://developer.apple.com/documentation/apple-silicon/about-the-rosetta-translation-environment)
- [Services top-level element: shm_size, documentação do Docker](https://docs.docker.com/reference/compose-file/services/)
- [Propriedade Navigator.platform, MDN Web Docs](https://developer.mozilla.org/en-US/docs/Web/API/Navigator/platform)
