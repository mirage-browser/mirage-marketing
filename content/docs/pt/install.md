---
title: Instalar o Mirage Browser
description: Requisitos do sistema, instalação no Windows, macOS e Linux e os avisos de segurança das primeiras versões.
---

## Requisitos

- Windows 10 ou 11, 64 bits.
- macOS em Apple silicon ou Intel.
- Linux x64 com ambiente gráfico.
- Cerca de 1 GB de espaço livre em disco para o aplicativo e o núcleo do navegador, mais espaço para os seus perfis.
- Conexão com a internet no primeiro início: o aplicativo baixa o núcleo Firefox uma vez. O núcleo Chrome, quando for oferecido para o seu computador, é baixado junto com o primeiro perfil Chrome.

Você não precisa de uma conta para usar o aplicativo. Os perfis ficam no seu computador até você ativar a sincronização na nuvem.

## Windows

1. Baixe o instalador (`.exe`) na [página de download](/pt/download/).
2. Execute-o e, se quiser, escolha outra pasta de instalação.

### “O Windows protegeu o computador”

As primeiras versões ainda não são assinadas com um certificado de assinatura de código, então o Microsoft Defender SmartScreen pode bloquear o primeiro início. Para continuar, selecione Mais informações e depois Executar assim mesmo.

Se o seu antivírus colocar o aplicativo ou o núcleo do navegador em quarentena, veja [O antivírus removeu ou bloqueou um arquivo](/docs/help/antivirus/).

## macOS

1. Baixe a imagem de disco (`.dmg`) para o seu Mac na [página de download](/pt/download/).
2. Abra-a e arraste o Mirage Browser para Aplicativos.

### “Não é possível abrir o Mirage Browser”

Enquanto as versões não forem notarizadas pela Apple, o macOS bloqueia o primeiro início.

1. Tente abrir o Mirage Browser uma vez e feche o aviso.
2. Abra Ajustes do Sistema → Privacidade e Segurança, role até a mensagem sobre o Mirage Browser e selecione Abrir Mesmo Assim.
3. Confirme com a sua senha. Isso é necessário só uma vez por versão.

Se o macOS disser que o aplicativo “está danificado”, o download está em quarentena. Execute isto no Terminal e abra o aplicativo de novo:

```sh
xattr -dr com.apple.quarantine "/Applications/Mirage Browser.app"
```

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

Outras distribuições: o AppImage não precisa de instalação. Para atualizá-lo, baixe o novo AppImage no site.

```sh
chmod +x "Mirage Browser-"*.AppImage
./"Mirage Browser-"*.AppImage
```

Um arquivo `.tar.gz` também está disponível. Ele não se atualiza sozinho; baixe um novo arquivo a cada versão.

## Desinstalar

- Windows: Configurações → Aplicativos → Mirage Browser → Desinstalar.
- macOS: mova o Mirage Browser de Aplicativos para a Lixeira.
- Linux: `sudo apt remove mirage-browser` ou `sudo dnf remove mirage-browser`, ou apague o AppImage.

Ao desinstalar, seus perfis permanecem na pasta de dados do aplicativo, para que uma reinstalação os encontre. Apague essa pasta para removê-los também; os perfis sincronizados na nuvem continuam na sua conta até você apagá-los lá.
