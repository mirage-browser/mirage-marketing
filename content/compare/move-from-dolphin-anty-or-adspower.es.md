---
slug: "move-from-dolphin-anty-or-adspower"
title: "Cómo pasar de Dolphin Anty o AdsPower a Mirage"
description: "Qué trae el importador de Mirage desde Dolphin Anty y AdsPower, qué cambia en tus perfiles y qué vuelves a configurar."
answer: "Mirage importa perfiles de Dolphin Anty con la Dolphin API y de AdsPower con una exportación a Excel. Pasan nombres, notas, carpetas o etiquetas, páginas de inicio y proxies, con una vista previa antes de crear nada. Cada perfil recibe una huella de dispositivo nueva, porque Mirage usa un núcleo basado en Firefox. Los accesos a sitios también pasan."
updated: "2026-12-26"
---

## ¿Qué se traslada?

| Datos | Desde Dolphin Anty | Desde AdsPower |
|---|---|---|
| Nombre y nota del perfil | Sí | Sí |
| Etiquetas, carpetas, estados | Etiquetas y estado | El grupo pasa a ser una carpeta |
| Sistema operativo | Sí | Sí, leído del user agent |
| Páginas de inicio | Sí | Sí |
| Proxy con usuario, contraseña y enlace de cambio de IP | Sí | Sí |
| Cookies | Se exportan en Dolphin Anty y se importan aparte | Sí, si marcas las cookies en la exportación |
| Usuario y contraseña del sitio | Sí | Sí |
| Clave 2FA | No | Sí, si es un secreto base32 |
| Huella del dispositivo | No, se genera una nueva | No, se genera una nueva |

## ¿Qué cambia en un perfil migrado?

Los perfiles de Dolphin Anty y la mayoría de los de AdsPower usan un núcleo basado en Chromium. Mirage usa un núcleo basado en Firefox, y una huella copiada de Chromium lo contradiría. Cada perfil migrado recibe un nuevo dispositivo coherente del mismo sistema operativo.

Los sitios pueden notar el navegador nuevo y pedirte que inicies sesión de nuevo o que confirmes que eres tú. Migra primero unos pocos perfiles, ejecuta la autocomprobación en Mirage y ábrelos en tus cuentas antes de migrar el resto.

## ¿Qué se queda atrás?

La vista previa cuenta cada uno de estos elementos antes de importar:

- claves 2FA que no son un secreto base32, que conservas en tu app de autenticación;
- proxies rotativos gestionados por un proveedor y túneles SSH;
- proxies de AdsPower indicados solo por su número en la lista de proxies de AdsPower;
- cookies cortadas por el límite de celda de Excel, que exportas aparte;
- dispositivos Android e iOS, que pasan a Windows porque Mirage solo tiene dispositivos de escritorio;
- una zona horaria o un idioma fijos, porque Mirage sigue la salida del proxy;
- extensiones de Chrome, que sustituyes por sus versiones para Firefox.

## ¿Cómo paso desde Dolphin Anty?

1. En Dolphin Anty abre tu área personal, luego API, y crea un token.
2. En Mirage abre **Perfiles**, elige **Mudarse desde otro navegador antidetect…**, selecciona Dolphin Anty y pega el token.
3. Revisa la vista previa e importa.

Mirage envía el token solo a la Dolphin API, lo usa una vez y no lo guarda. Lee hasta 1.000 perfiles de una vez. Los perfiles protegidos con contraseña no se leen y se cuentan en la vista previa.

## ¿Cómo paso desde AdsPower?

1. En AdsPower selecciona los perfiles y luego Export, Excel. Marca las cookies y las columnas de proxy.
2. En Mirage abre la migración, elige AdsPower y selecciona el archivo. Se leen XLSX, CSV y la plantilla TXT de AdsPower.
3. Revisa la vista previa e importa.

## ¿Puedo deshacer la migración?

Sí. Toda la importación se deshace con un botón, y nada cambia en Dolphin Anty ni en AdsPower. Tus perfiles antiguos se quedan donde estaban, así que puedes usar los dos productos a la vez mientras pruebas.

## ¿Seguirán funcionando mis scripts de automatización?

Los scripts escritos para la API local de Dolphin Anty pueden funcionar con Mirage: cambias la dirección, el token y una línea que conecta Playwright. El núcleo basado en Firefox se controla con Playwright. Los scripts con Puppeteer o Selenium necesitarán el núcleo basado en Chrome, que se está desplegando ordenador por ordenador, o reescribirse para Playwright. Consulta [Pasar un script desde Dolphin Anty](/docs/automation/dolphin/).

## ¿Y GoLogin, Multilogin y Octo Browser?

Mirage también lee sus perfiles, con un token de API que pegas. El token va solo a ese servicio, se usa una vez y no se guarda. GoLogin da acceso a la API en los planes de pago, y Octo Browser desde el plan Base. Desde GoLogin las cookies pasan solas. Desde Multilogin y Octo Browser las exportas y sueltas los archivos sobre los perfiles.

Los pasos completos están en la guía [Pasar desde Dolphin Anty o AdsPower](/docs/guides/migration/). Compara antes los productos: [Mirage vs Dolphin Anty](/compare/mirage-vs-dolphin-anty/), [Mirage vs AdsPower](/compare/mirage-vs-adspower/).
