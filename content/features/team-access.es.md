---
slug: "team-access"
title: "¿Cómo compartir perfiles de navegador con un equipo sin compartir contraseñas?"
seoTitle: "Compartir perfiles con un equipo sin compartir contraseñas"
description: "Los equipos de Mirage comparten perfiles con cifrado de extremo a extremo: invitación por enlace o correo, verificación de un número de seguridad, roles por sección y límites sobre lo que cada miembro puede hacer con un perfil."
answer: "Crea un equipo en Mirage e invita a personas por enlace o correo. Cada miembro recibe un rol, como gestor, miembro u observador, y acceso a las carpetas y perfiles que necesita. Los datos del equipo tienen cifrado de extremo a extremo, con claves en los dispositivos de los miembros. Quitar a alguien cambia la clave del equipo al instante."
updated: "2026-12-05"
order: 15
demo: "team"
---

## ¿Qué necesito para un equipo?

La sincronización en la nube activada y el plan Team o superior; mira los [precios](/pricing/). Si tu cuenta cumple los requisitos, activa la prueba de Team en la aplicación tras confirmar tu correo.

## ¿Cómo invito a alguien?

1. Abre **Team** y pulsa **New team**. Su nombre está cifrado: solo lo ven los miembros.
2. Elige **Invite someone**, luego **By link** o **By email**, y un rol.
3. Envía el enlace por un canal de confianza. Quien lo abra primero entra, y tu aplicación comprueba sus claves automáticamente.
4. En una invitación por correo, pide a la persona que lea el número de seguridad en su aplicación y pulsa **Give access** solo si coincide exactamente.

## ¿Qué roles hay?

| Rol | Perfiles | Proxies | Automatización | Miembros | Facturación |
|---|---|---|---|---|---|
| Owner | Gestiona | Gestiona | Gestiona | Gestiona | Gestiona |
| Admin | Gestiona | Gestiona | Gestiona | Gestiona | Ve |
| Manager | Gestiona | Gestiona | Edita | Ve | Nada |
| Member | Edita, donde tiene acceso | Ve | Edita | Ve | Nada |
| Viewer | Ve, donde tiene acceso | Nada | Nada | Ve | Nada |

En planes con roles propios, un rol personalizado fija ver, editar, gestionar o nada por sección: perfiles, proxies, extensiones, automatización, miembros, facturación, diario y ajustes.

## ¿Cómo limito a alguien a algunos perfiles?

Los miembros y observadores trabajan solo con los perfiles y carpetas que se les dan; propietarios, administradores y gestores los ven todos. Además, un rol puede limitar lo que un miembro hace con un perfil del equipo:

- abrirlo sin sus contraseñas guardadas;
- iniciarlo solo a mano, para que scripts y agentes de IA no lo controlen.

Mirage avisa al miembro cuando se aplica un límite así. Para dar un perfil al equipo, selecciónalo en la página Profiles y elige **More › Share with team**.

## ¿Qué significa el cifrado para un equipo?

El servidor guarda datos del equipo que no puede leer. Un miembro que puede abrir un perfil también puede descifrarlo, porque el navegador necesita las cookies. Ocultar proxies o huellas a un rol es una regla de la interfaz, no cifrado. Lo decimos claramente en la [página de seguridad](/security/).

## ¿Qué pasa cuando alguien se va?

**Remove** le quita el acceso al instante y rota la clave del equipo, así que todo lo guardado después queda cerrado para esa persona. Ningún software recupera los datos que ya tenía en su dispositivo, así que cambia las contraseñas de las cuentas importantes.

## ¿Pueden dos miembros abrir un perfil a la vez?

No. Un perfil lo reserva un dispositivo a la vez y se libera al cerrarse, así que las sesiones no se sobrescriben. Los webhooks de equipo informan de reservas, altas y cambios de rol; mira [webhooks](/features/webhooks/).

Escenario para agencias: [un navegador para muchas cuentas de clientes](/use-cases/agencies/). Guía completa: [equipos](/docs/guides/teams/).
