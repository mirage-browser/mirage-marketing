---
slug: "share-browser-profiles-with-team"
title: "¿Cómo comparto perfiles de navegador con el equipo de forma segura?"
seoTitle: "Cómo compartir perfiles de navegador con el equipo"
description: "Enviar contraseñas y archivos de cookies por chat es como se filtran las cuentas de las agencias. Cómo compartir perfiles con sesión iniciada mediante roles, invitaciones verificadas, una sesión a la vez y una salida limpia cuando alguien se va."
answer: "Comparte el perfil, no la contraseña: un compañero abre un perfil con sesión iniciada sin ver el login. Da a cada persona un rol y solo los perfiles necesarios, verifica las invitaciones por otro canal, deja el perfil en un solo dispositivo a la vez y cambia la clave del equipo cuando alguien se vaya. Luego cambia las contraseñas importantes."
updated: "2026-12-05"
published: "2026-12-05"
tags: ["teams", "security", "how-to"]
author: "Mirage Browser"
---

## ¿Qué sale mal cuando los equipos comparten cuentas?

Las contraseñas viajan por chats y hojas de cálculo, los archivos de cookies se quedan en carpetas compartidas, y dos personas entran en la misma cuenta desde países distintos en la misma hora. Lo primero filtra credenciales, lo segundo le parece al sitio una cuenta robada. Cuando alguien se va, nadie sabe qué conserva todavía.

## ¿Qué debe dar un perfil compartido a un compañero?

La sesión de trabajo, nada más. El compañero abre el perfil y ya tiene la sesión iniciada, con el mismo dispositivo, proxy y cookies que ayer. Nunca ve la contraseña, y un rol también puede impedirle ver las contraseñas guardadas o dejar que los scripts controlen el perfil.

| Rol | Persona típica | Perfiles |
|---|---|---|
| Manager | Líder del equipo | Todos, puede gestionar |
| Member | Gestor de cuentas | Solo los asignados, puede editar |
| Viewer | Cliente o auditor | Solo los asignados, solo lectura |

## ¿Cómo invito a alguien de forma segura?

1. Crea la invitación con un rol.
2. Envía el enlace por un canal de confianza, no por el mismo que usas para todo lo demás.
3. En una invitación por correo, pide a la persona que lea el número de seguridad que muestra su app y compáralo con el tuyo antes de dar acceso.

La comprobación del número es la misma idea que usan los mensajeros con cifrado de extremo a extremo: confirma que añades a quien crees, no a alguien que interceptó la invitación.

## ¿Por qué solo una sesión a la vez?

Dos copias del mismo perfil abiertas a la vez se sobrescriben las cookies y muestran al sitio una cuenta activa en dos lugares. Una reserva lo resuelve: el primer dispositivo que abre el perfil lo reserva, los demás ven que está ocupado, y los datos se guardan antes de que el siguiente dispositivo pueda abrirlo.

## ¿Qué pasa cuando alguien se va?

Quítalo del equipo. En Mirage eso le retira el acceso al momento y rota la clave del equipo, así que nada guardado después se puede leer con su copia. Lo que ya tenía en su dispositivo no lo puede recuperar ningún software, así que cambia las contraseñas de las cuentas con las que trabajó. Ese paso es tuyo, y es el que más se olvida.

## ¿Puede el proveedor leer los perfiles del equipo?

No, si los datos del equipo están cifrados de extremo a extremo con claves en los dispositivos de los miembros. Ten claro el límite: un miembro que puede abrir un perfil también puede descifrarlo, porque el navegador necesita las cookies. Ocultar proxies o huellas a un rol es una regla de la interfaz, no cifrado.

Configuración: [acceso del equipo](/features/team-access/), [sincronización en la nube](/features/cloud-sync/) y [un navegador para muchas cuentas de clientes](/use-cases/agencies/).

## ¿De dónde salen estos datos?

- [What is a safety number?, Signal Support](https://support.signal.org/hc/en-us/articles/360007060632)
- [End-to-end encryption, Wikipedia](https://en.wikipedia.org/wiki/End-to-end_encryption)
