---
slug: "local-first-vs-cloud-browser-profiles"
title: "Perfiles de navegador locales o en la nube: ¿cuál elegir?"
description: "Compara perfiles locales sin conexión con sincronización en la nube E2EE: metadatos, paso entre dispositivos, papelera cifrada, cuotas y uso híbrido."
answer: "Elige perfiles locales si trabajas en un ordenador, sin cuenta ni metadatos en servidor y gestionas tus copias. Elige perfiles en la nube con cifrado de extremo a extremo para cambiar de dispositivo, colaborar en equipo y recuperar desde la papelera cifrada dentro de tus cuotas. La mayoría combina ambos."
published: "2026-12-09"
updated: "2026-12-09"
tags: ["security", "sync", "choosing"]
author: "Mirage Browser"
---

## ¿Cómo funcionan sin conexión los perfiles locales?

Mirage funciona totalmente sin conexión desde el primer inicio, incluso sin cuenta. Cada perfil nuevo nace como un perfil local guardado en el disco de tu ordenador:

- **Cero metadatos en el servidor**: nada sobre los perfiles locales —ni siquiera su cantidad, horas de subida ni correo de cuenta— sale de tu equipo.
- **E/S local rápida en disco**: abrir y cerrar perfiles toca solo el almacenamiento local, sin viajes de red ni cuotas de subida en la nube.
- **Copias de seguridad manuales**: si quieres mover o respaldar perfiles locales, usa **Exportar a un archivo…** para crear un archivo cifrado con una contraseña generada que guardas aparte.

Si cierras sesión en una cuenta de Mirage, los perfiles locales permanecen intactos en tu ordenador.

## ¿Qué añaden los perfiles en la nube con cifrado de extremo a extremo?

Cuando activas la sincronización en la nube y conviertes perfiles seleccionados con **Más › Pasar a la nube**, Mirage cifra cookies, almacenamiento, historial, nombres, etiquetas, notas, proxies y huellas en tu dispositivo antes de subirlos:

- **Paso entre dispositivos**: abre el mismo perfil en ordenadores aprobados con reserva de un dispositivo para que dos copias no sobrescriban sus cookies.
- **Colaboración en equipo**: comparte carpetas con compañeros usando roles e invitaciones verificadas por número de seguridad en lugar de exportar archivos o enviar contraseñas.
- **Recuperación en papelera cifrada**: los perfiles en la nube eliminados permanecen recuperables en la papelera durante el plazo del plan antes de borrarse definitivamente.

## ¿Cómo se comparan almacenamiento, tamaño de perfil y límites de subida?

Los perfiles locales y los de la nube intercambian independencia de infraestructura por comodidad y cuotas:

| Dimensión | Perfiles locales | Perfiles en la nube (E2EE) |
|---|---|---|
| Cuenta necesaria | No | Sí |
| Metadatos en servidor | Ninguno | Correo de cuenta, número de perfiles, tamaños, horas |
| Sincronización multidispositivo | Exportación/importación cifrada manual | Sincronización cifrada automática con reserva única |
| Uso compartido en equipo | No integrado | Roles, carpetas y rotación de clave de equipo |
| Recuperación de borrados | Tus propias copias | Plazo de retención en papelera cifrada |
| Límites de tamaño y ancho de banda | Capacidad del disco local | Tope por perfil, almacenamiento en nube y cuota mensual |

Las cachés pesadas en perfiles de larga duración pueden acercarse al límite por perfil o a la cuota mensual de subida en la nube, mientras que los perfiles locales solo dependen de tu disco.

## ¿Cuándo tiene más sentido un flujo híbrido?

No tienes por qué subir cada perfil a la nube. Como Mirage permite que convivan perfiles locales y en la nube en el mismo espacio —y convierte entre ambos con **Pasar a la nube** y **Pasar a local**—, un enfoque híbrido encaja mejor en la mayoría de flujos:

- **Mantén solo locales**: perfiles muy sensibles de uso individual (facturación raíz, banca personal, correo principal), perfiles de un solo uso y sesiones temporales pesadas de QA o extracción que no necesitan otro dispositivo.
- **Mantén en la nube E2EE**: perfiles activos de clientes compartidos con el equipo, perfiles que mueves entre portátil y sobremesa, y cuentas críticas donde ayuda la papelera cifrada.

## ¿Qué pasa si pierdes un equipo en cada modo?

La recuperación depende de dónde vivan tus claves y copias:

- **Pérdida solo local**: si falla un disco sin una exportación cifrada o copia del sistema operativo, los perfiles locales se pierden para siempre.
- **Pérdida en la nube**: si pierdes o te roban un ordenador, elimínalo en **Ajustes › Cuenta** (**Dispositivos**) para revocar su acceso y rotar las claves, y restaura en un equipo nuevo con otro dispositivo de confianza o tu clave de recuperación de 24 palabras. Recuerda que perder todos los dispositivos de confianza y las 24 palabras deja también irrecuperables los datos de la nube.

Compara los detalles en [sincronización en la nube](/features/cloud-sync/) y la [página de seguridad](/security/).

## ¿De dónde salen estos datos?

- [Local-first software, Ink & Switch](https://www.inkandswitch.com/local-first/)
- [Guide to Storage Encryption Technologies for End User Devices (NIST SP 800-111), NIST](https://csrc.nist.gov/pubs/sp/800/111/final)
- [End-to-end encryption, Wikipedia](https://en.wikipedia.org/wiki/End-to-end_encryption)
