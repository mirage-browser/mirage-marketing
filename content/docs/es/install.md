---
title: Instalar Mirage Browser
description: Requisitos del sistema, instalación en macOS y Linux, y qué hacer si el sistema advierte sobre la aplicación.
---

## Requisitos

- macOS con Apple silicon o Intel.
- Linux x64 con un entorno de escritorio.
- Windows 10 u 11, de 64 bits, cuando salga su instalador.
- Alrededor de 1 GB de espacio libre para la aplicación y el núcleo del navegador, más el espacio de tus perfiles.
- Conexión a internet en el primer arranque: la aplicación descarga el núcleo de Firefox una sola vez. El núcleo de Chrome, cuando se ofrezca para tu ordenador, se descarga con el primer perfil de Chrome.

No necesitas una cuenta para usar la aplicación. Los perfiles se quedan en tu ordenador hasta que actives la sincronización en la nube.

## Windows

La beta pública empieza en macOS y Linux. El instalador para Windows llegará justo después. Cuando salga:

1. Descarga el instalador (`.exe`) desde la [página de descargas](/es/download/).
2. Ejecútalo y, si quieres, elige otra carpeta de instalación.

### «Windows protegió su PC»

Las primeras compilaciones aún no están firmadas con un certificado de firma de código, así que Microsoft Defender SmartScreen puede bloquear el primer arranque. Para continuar, selecciona «Más información» y después «Ejecutar de todas formas».

Si tu antivirus pone en cuarentena la aplicación o el núcleo del navegador, consulta [El antivirus eliminó o bloqueó un archivo](/docs/help/antivirus/).

## macOS

1. Descarga la imagen de disco (`.dmg`) para tu Mac desde la [página de descargas](/es/download/).
2. Ábrela y arrastra Mirage Browser a la carpeta Aplicaciones.

### macOS no abre la aplicación

Mirage Browser está firmado con Developer ID y notarizado por Apple, así que se abre como cualquier otra aplicación. Si macOS dice que no puede comprobar la aplicación o que está dañada, la descarga está dañada o el archivo no es el que publicamos. No lo abras ni desactives la comprobación: borra el archivo, descárgalo de nuevo desde la [página de descargas](/es/download/) y compara su suma SHA-256 con la que aparece allí. Si la advertencia vuelve a salir, escribe a soporte.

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

Otras distribuciones: el AppImage no necesita instalación. Para actualizarlo, descarga el nuevo AppImage desde el sitio. El sistema no abre en él los enlaces de invitación: copia el enlace y elige **Unirse con un enlace** en la página **Equipo**.

```sh
chmod +x "Mirage Browser-"*.AppImage
./"Mirage Browser-"*.AppImage
```

También hay un archivo `.tar.gz`. No se actualiza solo; descarga un archivo nuevo para cada versión.

**El vídeo en los perfiles de Firefox.** Necesita la biblioteca FFmpeg del sistema, `libavcodec`. Los paquetes de arriba la instalan. Con el AppImage o el archivo, instálala tú (`libavcodec60` en Ubuntu 24.04, `libavcodec-free` en Fedora): sin ella muchos vídeos no se reproducen y los sitios ven un navegador sin H.264.

## Desinstalar

- Windows: Configuración → Aplicaciones → Mirage Browser → Desinstalar.
- macOS: mueve Mirage Browser de Aplicaciones a la Papelera.
- Linux: `sudo apt remove mirage-browser` o `sudo dnf remove mirage-browser`, o elimina el AppImage.

Al desinstalar, tus perfiles se conservan en la carpeta de datos de la aplicación para que una reinstalación los encuentre. Elimina esa carpeta para borrarlos también; los perfiles sincronizados en la nube siguen en tu cuenta hasta que los elimines allí.
