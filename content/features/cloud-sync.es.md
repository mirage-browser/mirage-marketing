---
slug: "cloud-sync"
title: "¿Cómo sincronizar perfiles de navegador entre equipos de forma segura?"
seoTitle: "Sincronizar perfiles de navegador entre equipos"
description: "La sincronización en la nube de Mirage mantiene perfiles en varios equipos con cifrado de extremo a extremo: las claves se quedan en tus dispositivos, tú apruebas los nuevos y una clave de recuperación de 24 palabras lo devuelve todo."
answer: "Activa la sincronización en la nube y marca perfiles como perfiles en la nube. Sus cookies, almacenamiento, huella y ajustes se abren en cualquier equipo que apruebes. Todo se cifra en tus dispositivos antes de salir, así que el servidor guarda datos que no puede leer. Una clave de recuperación de 24 palabras restaura el acceso si lo pierdes todo."
updated: "2026-12-05"
order: 14
demo: "none"
---

## ¿Necesito una cuenta?

No. Sin cuenta, Mirage guarda todo en tu equipo y funciona sin conexión. La cuenta solo hace falta para la sincronización en la nube y los equipos.

## ¿Cómo activo la sincronización?

1. Abre **Ajustes › Cuenta** e inicia sesión con Google, Telegram o un enlace por correo.
2. Pulsa **Activar la sincronización en la nube**. Mirage crea tus claves en este dispositivo y muestra una clave de recuperación de 24 palabras.
3. Apunta las palabras o usa **Guardar en un archivo**, y guárdalas en privado. Mirage te pide que escribas algunas de vuelta.
4. En la página **Perfiles**, selecciona perfiles y elige **Más › Pasar a la nube**.

## ¿Cómo añado otro equipo?

Inicia sesión con la misma cuenta. El equipo nuevo no es de confianza hasta que lo apruebes:

- **Aprobar desde otro dispositivo**: el equipo nuevo muestra un número, lo escribes en un equipo que ya sincroniza y pulsas **Soy yo, aprobar**.
- **Introducir la clave de recuperación**: escribe las 24 palabras, en los 15 minutos siguientes al inicio de sesión.

Aprueba solo un dispositivo que estés configurando tú en ese momento.

## ¿Qué puede ver el servidor de Mirage?

| Datos | En el servidor |
|---|---|
| Cookies, almacenamiento, historial de perfiles en la nube | Cifrados, ilegibles |
| Nombres de perfiles, notas, proxies, huellas | Cifrados, ilegibles |
| Que existen una cuenta y dispositivos, tamaños, horas | Visible |
| Tu clave de recuperación | Nunca se envía |

Los detalles están en la [página de seguridad](/security/).

## ¿Pueden dos personas abrir el mismo perfil a la vez?

No. Un perfil en la nube está abierto en un dispositivo a la vez. Si está en marcha en otro sitio, el perfil muestra **Abierto en otro dispositivo**. Al cerrarse, sus datos se guardan en la nube antes de que otro dispositivo pueda abrirlo, así que nunca hay dos copias que diverjan.

## ¿Y si no tengo conexión?

Los cambios esperan y salen cuando vuelve la conexión. Si mientras tanto alguien abrió el mismo perfil en la nube en otro sitio, la sesión sin conexión no se guarda encima de la suya, y la aplicación te lo dice.

## ¿Puede un script de servidor acceder a perfiles en la nube?

Sí, con **Acceso a la nube para scripts**. El script se convierte en un dispositivo con sus propias claves, aprobado con un código de seis dígitos, y trabaja con un espacio de trabajo con todas las aplicaciones cerradas:

```sh
mirage cloud enroll mrge_... --url https://...
mirage cloud profiles list
mirage cloud profiles create "Client E" --os windows --tag us
```

**Revocar acceso** lo detiene al instante y cambia la clave del espacio de trabajo, así que su copia no abre nada nuevo.

Para compartir perfiles con colegas, mira [acceso de equipo](/features/team-access/). Guía completa: [sincronización en la nube](/docs/guides/cloud/) y [acceso a la nube para scripts](/docs/automation/cloud/).
