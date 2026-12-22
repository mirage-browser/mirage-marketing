---
slug: "how-to-verify-zero-knowledge-browser-sync"
title: "¿Cómo funciona la sincronización zero-knowledge de perfiles de navegador?"
seoTitle: "Cómo funciona la sincronización zero-knowledge de perfiles"
description: "Cómo Mirage cifra perfiles en tu dispositivo con claves envueltas, separa el acceso del descifrado, verifica dispositivos y qué metadatos expone."
answer: "La sincronización zero-knowledge cifra cada perfil en tu dispositivo con clave propia, envuelta por el espacio y cada miembro. El acceso no deriva claves, así que el servidor nunca las tiene. Aprueba dispositivos con código de verificación o frase de 24 palabras; el servidor ve metadatos."
published: "2026-12-09"
updated: "2026-12-09"
tags: ["security", "sync"]
author: "Mirage Browser"
---

## ¿Por qué el inicio de sesión y la derivación de claves deben ir separados?

En las aplicaciones en la nube habituales, iniciar sesión con una contraseña o un token de inicio de sesión único (SSO) permite al servidor desbloquear tus datos. Si un atacante compromete el servidor o el proveedor recibe una orden legal, tus cookies de sesión y credenciales guardadas quedan expuestas.

La sincronización zero-knowledge separa la autenticación de la criptografía:

- Iniciar sesión con correo, Google o Telegram solo demuestra al servidor qué cuenta se está conectando.
- Tu contraseña de acceso nunca se usa para derivar una clave de cifrado, de modo que el servidor tampoco puede derivarla.
- Las claves criptográficas se generan en tu primer dispositivo y solo salen de él en forma envuelta e ilegible.

## ¿Cómo funciona la jerarquía de claves de tres capas?

Para permitir tanto la sincronización multidispositivo como los permisos de equipo sin compartir secretos en claro, Mirage utiliza una jerarquía de claves en tres capas:

1. **Clave por perfil**: cada perfil en la nube tiene su propia clave de cifrado de datos creada en tu dispositivo. Cifra cookies, almacenamiento de sitios, historial, nombres de perfil, etiquetas, notas, ajustes de proxy y huellas antes de subirlos.
2. **Clave del espacio de trabajo**: cada clave de perfil va envuelta (cifrada) con la clave del espacio de trabajo. Cuando alguien deja el equipo o se elimina un dispositivo, la clave del espacio se rota para que las instantáneas futuras queden ilegibles para la copia de clave retirada.
3. **Clave por miembro**: la clave del espacio de trabajo se envuelve por separado para cada dispositivo aprobado o miembro del equipo, así que el servidor guarda solo claves envueltas y fragmentos cifrados.

## ¿Cómo funcionan los códigos de verificación y la frase de recuperación de 24 palabras?

Como el servidor no puede entregar claves de descifrado cuando inicias sesión en un segundo ordenador, un dispositivo nuevo empieza sin confianza hasta que lo autorizas de una de estas dos formas:

- **Código de verificación del dispositivo**: el ordenador nuevo muestra un código que comparas y confirmas en un ordenador ya de confianza en **Ajustes › Cuenta** (**Dispositivos pendientes de aprobación**). Comparar los códigos confirma que apruebas el equipo que tienes delante y no la sesión de un atacante.
- **Frase de recuperación de 24 palabras**: se genera una sola vez en tu dispositivo al activar la sincronización en la nube y nunca se envía a Mirage. Introducir las 24 palabras dentro de los 15 minutos posteriores al inicio de sesión restaura tus claves si pierdes todos los dispositivos de confianza.

Si pierdes tanto todos tus dispositivos de confianza como la frase de recuperación de 24 palabras, nadie —tampoco Mirage— puede descifrar tus perfiles en la nube. Los perfiles solo locales en tu ordenador no se ven afectados.

## ¿Qué sigue viendo en claro el servidor de sincronización?

El cifrado de extremo a extremo oculta el contenido de los perfiles, no el hecho de que existe tráfico de sincronización. El servidor sigue necesitando metadatos de enrutamiento y facturación para entregar fragmentos y aplicar cuotas:

| Datos | Cifrado en el dispositivo | Visible para el servidor de Mirage |
|---|---|---|
| Cookies, almacenamiento de sitios, historial | Sí | No |
| Nombres de perfil, etiquetas, notas, proxies, huellas | Sí | No |
| Grabaciones de la caja negra (se quedan en tu dispositivo, no se sincronizan) | Sí | No |
| Sitios que visitas y contenido de páginas | Nunca se envía a Mirage | No |
| Correo de la cuenta y métodos de acceso | No | Sí |
| Número de perfiles, tamaños de fragmentos, horas de revisión, IDs | No | Sí |

Para el desglose completo, consulta la [página de seguridad](/security/) y [qué significa la sincronización cifrada de extremo a extremo](/blog/end-to-end-encrypted-sync/).

## ¿Cómo puedes inspeccionar y verificar qué sale de tu ordenador?

Puedes comprobar los límites de seguridad en la práctica en lugar de darlos por hecho:

- **Revisa la telemetría de la app**: Mirage separa las cargas de sincronización del diagnóstico y lista cada evento validado en [qué envía la app](/telemetry/). Los informes de fallos limpian URLs, rutas locales, direcciones IP, credenciales de proxy, correos y tokens en tu dispositivo antes de enviarse.
- **Audita el tráfico saliente**: monitoriza las conexiones de red de Mirage para verificar que el tráfico de navegación sale directo o por tu proxy configurado, mientras que los endpoints de sincronización reciben solo bloques cifrados opacos y cabeceras de metadatos.
- **Recuerda el límite del dispositivo**: la sincronización zero-knowledge protege los datos en tránsito y en reposo en los servidores. Cualquier dispositivo ya de confianza —o cualquier miembro del equipo con permiso para abrir un perfil— debe descifrar sus cookies en local para ejecutar el navegador.

## ¿De dónde salen estos datos?

- [SubtleCrypto, MDN Web Docs](https://developer.mozilla.org/en-US/docs/Web/API/SubtleCrypto)
- [Cryptographic Storage Cheat Sheet, OWASP](https://cheatsheetseries.owasp.org/cheatsheets/Cryptographic_Storage_Cheat_Sheet.html)
- [Recommendation for Key Management (NIST SP 800-57 Part 1 Rev. 5), NIST](https://csrc.nist.gov/pubs/sp/800/57/pt1/r5/final)
