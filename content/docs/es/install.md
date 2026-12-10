---
title: Instalar Mirage Browser
description: Requisitos del sistema, instalación en Windows, macOS y Linux, y las advertencias de seguridad de las primeras compilaciones.
---

## Requisitos

- Windows 10 u 11, de 64 bits.
- macOS con Apple silicon o Intel.
- Linux x64 con un entorno de escritorio.
- Alrededor de 1 GB de espacio libre para la aplicación y el núcleo del navegador, más el espacio de tus perfiles.
- Conexión a internet en el primer arranque: la aplicación descarga el núcleo de Firefox una sola vez. El núcleo de Chrome, cuando se ofrezca para tu ordenador, se descarga con el primer perfil de Chrome.

No necesitas una cuenta para usar la aplicación. Los perfiles se quedan en tu ordenador hasta que actives la sincronización en la nube.

## Windows

1. Descarga el instalador (`.exe`) desde la [página de descargas](/es/download/).
2. Ejecútalo y, si quieres, elige otra carpeta de instalación.

### «Windows protegió su PC»

Las primeras compilaciones aún no están firmadas con un certificado de firma de código, así que Microsoft Defender SmartScreen puede bloquear el primer arranque. Para continuar, selecciona «Más información» y después «Ejecutar de todas formas».

Si tu antivirus pone en cuarentena la aplicación o el núcleo del navegador, consulta [El antivirus eliminó o bloqueó un archivo](/docs/help/antivirus/).

## macOS

1. Descarga la imagen de disco (`.dmg`) para tu Mac desde la [página de descargas](/es/download/).
2. Ábrela y arrastra Mirage Browser a la carpeta Aplicaciones.

### «No se puede abrir Mirage Browser»

Hasta que Apple notarice las compilaciones, macOS bloquea el primer arranque.

1. Intenta abrir Mirage Browser una vez y cierra la advertencia.
2. Abre «Ajustes del Sistema → Privacidad y seguridad», desplázate hasta el mensaje sobre Mirage Browser y selecciona «Abrir igualmente».
3. Confirma con tu contraseña. Solo tienes que hacerlo una vez por versión.

Si macOS dice que la aplicación «está dañada», la descarga está en cuarentena. Ejecuta esto en Terminal y vuelve a abrir la aplicación:

```sh
xattr -dr com.apple.quarantine "/Applications/Mirage Browser.app"
```

## Linux

Usa el paquete de tu distribución: así el sandbox del navegador sigue activado, también en Ubuntu 24.04 y posteriores.

Ubuntu 22.04+, Debian 12+:

```sh
sudo apt install ./mirage-browser_*_amd64.deb
```

Fedora 40+, RHEL 9+:

```sh
sudo dnf install ./mirage-browser-*.x86_64.rpm
```

Otras distribuciones: el AppImage no necesita instalación. Para actualizarlo, descarga el nuevo AppImage desde el sitio.

```sh
chmod +x "Mirage Browser-"*.AppImage
./"Mirage Browser-"*.AppImage
```

También hay un archivo `.tar.gz`. No se actualiza solo; descarga un archivo nuevo para cada versión.

## Desinstalar

- Windows: Configuración → Aplicaciones → Mirage Browser → Desinstalar.
- macOS: mueve Mirage Browser de Aplicaciones a la Papelera.
- Linux: `sudo apt remove mirage-browser` o `sudo dnf remove mirage-browser`, o elimina el AppImage.

Al desinstalar, tus perfiles se conservan en la carpeta de datos de la aplicación para que una reinstalación los encuentre. Elimina esa carpeta para borrarlos también; los perfiles sincronizados en la nube siguen en tu cuenta hasta que los elimines allí.
