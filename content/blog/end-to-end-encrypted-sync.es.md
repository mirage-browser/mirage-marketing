---
slug: "end-to-end-encrypted-sync"
title: "¿Qué significa la sincronización cifrada de extremo a extremo para los perfiles de navegador?"
seoTitle: "Sincronización cifrada de extremo a extremo de perfiles"
description: "La sincronización de perfiles en la nube mueve cookies que abren cuentas. Qué protege el cifrado de extremo a extremo, qué sigue viendo el servidor, por qué los dispositivos nuevos necesitan aprobación y para qué sirve la clave de recuperación."
answer: "La sincronización cifrada de extremo a extremo significa que los perfiles se cifran en tus dispositivos antes de subirlos, con claves que el servidor nunca recibe. El servidor guarda datos que no puede leer, pero ve que existen la cuenta y los dispositivos, tamaños y horas. Un dispositivo nuevo solo recibe las claves con aprobación o clave de recuperación."
updated: "2026-12-05"
published: "2026-12-05"
tags: ["security", "sync", "basics"]
author: "Mirage Browser"
---

## ¿Por qué importa en los perfiles de navegador?

Un perfil sincronizado lleva cookies y almacenamiento, y una cookie de sesión funciona como una contraseña. Con la sincronización en la nube normal el proveedor puede descifrar esos datos: su personal, un atacante dentro de su red o cualquiera con acceso legal a sus servidores podría entrar en tus cuentas. El cifrado de extremo a extremo elimina esa opción, porque el proveedor nunca tiene las claves.

## ¿Qué se cifra y qué no?

| Datos | Visibles para el servidor |
|---|---|
| Cookies, almacenamiento, historial | No |
| Nombres de perfiles, notas, proxies, huellas | No |
| Que existen una cuenta y sus dispositivos | Sí |
| Tamaños y horas de las subidas | Sí |

Los metadatos son el límite honesto de cualquier sistema de extremo a extremo: el servidor tiene que saber adónde entregar los datos y cuándo.

## ¿Cómo recibe las claves un dispositivo nuevo?

Las claves se crean en el primer dispositivo y nunca salen de tus dispositivos en forma legible. Por eso a un segundo dispositivo tiene que dejarlo entrar alguien que ya las tiene:

1. Inicia sesión en el ordenador nuevo. Todavía no es de confianza.
2. En un ordenador que ya sincroniza, busca la solicitud pendiente y confírmala con el número que muestra el ordenador nuevo.
3. O escribe tu clave de recuperación en el ordenador nuevo.

Comparar un número en dos pantallas es la misma idea que verificar el número de seguridad en un mensajero cifrado: demuestra que el dispositivo que apruebas es el que tienes delante, no uno que un atacante añadió a tu cuenta.

## ¿Para qué sirve la clave de recuperación?

Para el día en que pierdas todos los dispositivos. Es el único otro camino hasta las claves, así que el proveedor no puede restablecerla. En Mirage son 24 palabras que se muestran una vez al activar la sincronización. Apúntalas o guárdalas en un archivo sin conexión. Si se pierde junto con todos los dispositivos, nadie puede abrir los perfiles en la nube, tampoco Mirage.

## ¿El cifrado de extremo a extremo elimina todo riesgo?

No. Protege los datos en el servidor y por el camino. No protege un dispositivo ya comprometido, una clave de recuperación olvidada en una carpeta compartida ni a un miembro del equipo que abrió un perfil antes de irse. En un equipo, quitar a alguien debe rotar la clave para que no pueda leer nada guardado después, y también deben cambiarse las contraseñas de las cuentas importantes.

## ¿Cómo lo activo en Mirage?

Abre **Ajustes › Cuenta**, inicia sesión, pulsa **Activar la sincronización en la nube**, guarda las 24 palabras y luego selecciona los perfiles y elige **Más › Pasar a la nube**. Detalles: [sincronización en la nube](/features/cloud-sync/) y [acceso del equipo](/features/team-access/).

## ¿De dónde salen estos datos?

- [End-to-end encryption, Wikipedia](https://en.wikipedia.org/wiki/End-to-end_encryption)
- [What is a safety number?, Signal Support](https://support.signal.org/hc/en-us/articles/360007060632)
