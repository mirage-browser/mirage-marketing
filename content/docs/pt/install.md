---
title: Instalar o Mirage Browser
description: Requisitos do sistema, instalação no macOS e no Linux e o que fazer se o sistema avisar sobre o aplicativo.
---

## Requisitos

- macOS em Apple silicon ou Intel.
- Linux x64 com ambiente gráfico.
- Windows 10 ou 11, 64 bits, quando o instalador sair.
- Cerca de 1 GB de espaço livre em disco para o aplicativo e o núcleo do navegador, mais espaço para os seus perfis.
- Conexão com a internet no primeiro início: o aplicativo baixa o núcleo Firefox uma vez. O núcleo Chrome, quando for oferecido para o seu computador, é baixado junto com o primeiro perfil Chrome.

Você não precisa de uma conta para usar o aplicativo. Os perfis ficam no seu computador até você ativar a sincronização na nuvem.

## Windows

O beta público começa no macOS e no Linux. O instalador para Windows vem logo depois. Quando ele sair:

1. Baixe o instalador (`.exe`) na [página de download](/pt/download/).
2. Execute-o e, se quiser, escolha outra pasta de instalação.

### “O Windows protegeu o computador”

As primeiras versões ainda não são assinadas com um certificado de assinatura de código, então o Microsoft Defender SmartScreen pode bloquear o primeiro início. Para continuar, selecione Mais informações e depois Executar assim mesmo.

Se o seu antivírus colocar o aplicativo ou o núcleo do navegador em quarentena, veja [O antivírus removeu ou bloqueou um arquivo](/docs/help/antivirus/).

## macOS

1. Baixe a imagem de disco (`.dmg`) para o seu Mac na [página de download](/pt/download/).
2. Abra-a e arraste o Mirage Browser para Aplicativos.

### O macOS não abre o aplicativo

O Mirage Browser é assinado com Developer ID e notarizado pela Apple, então abre como qualquer outro aplicativo. Se o macOS disser que não consegue verificar o aplicativo ou que ele está danificado, o download está danificado ou o arquivo não é o que publicamos. Não o abra nem desative a verificação: apague o arquivo, baixe-o de novo na [página de download](/pt/download/) e compare a soma SHA-256 com a que aparece lá. Se o aviso voltar, escreva para o suporte.

## Linux

Use o pacote da sua distribuição: ele mantém o sandbox do navegador ativado, inclusive no Ubuntu 24.04 e posteriores.

Ubuntu 22.04+, Debian 12+:

```sh
sudo apt install ./mirage-browser_*_amd64.deb
```

Fedora 40+, RHEL 9+:

```sh
sudo dnf install ./mirage-browser-*.x86_64.rpm
```

Outras distribuições: o AppImage não precisa de instalação. Para atualizá-lo, baixe o novo AppImage no site. O sistema não abre links de convite nele: copie o link e escolha **Entrar por link** na página **Equipe**.

```sh
chmod +x "Mirage Browser-"*.AppImage
./"Mirage Browser-"*.AppImage
```

Um arquivo `.tar.gz` também está disponível. Ele não se atualiza sozinho; baixe um novo arquivo a cada versão.

**O vídeo nos perfis do Firefox.** Precisa da biblioteca FFmpeg do sistema, `libavcodec`. Os pacotes acima já a instalam. Com o AppImage ou o arquivo, instale-a você mesmo (`libavcodec60` no Ubuntu 24.04, `libavcodec-free` no Fedora): sem ela muitos vídeos não tocam e os sites veem um navegador sem H.264.

## Desinstalar

- Windows: Configurações → Aplicativos → Mirage Browser → Desinstalar.
- macOS: mova o Mirage Browser de Aplicativos para a Lixeira.
- Linux: `sudo apt remove mirage-browser` ou `sudo dnf remove mirage-browser`, ou apague o AppImage.

Ao desinstalar, seus perfis permanecem na pasta de dados do aplicativo, para que uma reinstalação os encontre. Apague essa pasta para removê-los também; os perfis sincronizados na nuvem continuam na sua conta até você apagá-los lá.
