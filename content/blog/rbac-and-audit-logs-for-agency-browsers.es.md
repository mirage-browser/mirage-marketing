---
slug: "rbac-and-audit-logs-for-agency-browsers"
title: "¿Cómo separan las agencias los perfiles de clientes con RBAC y registros de auditoría?"
seoTitle: "RBAC y registros de auditoría en navegadores de agencias"
description: "Separa perfiles de clientes de agencia con carpetas, roles RBAC integrados o propios, reserva de sesión única, historial, webhooks y límites de seguridad."
answer: "Las agencias aíslan clientes en carpetas y asignan roles de Propietario a Lector o permisos personalizados por sección. La reserva de sesión única evita sobrescribir cookies, mientras diarios y webhooks registran eventos. Ocultar proxies o huellas a un rol es una regla visual: quien abre un perfil puede descifrarlo."
published: "2026-12-09"
updated: "2026-12-09"
tags: ["teams", "security"]
author: "Mirage Browser"
---

## ¿Por qué las agencias aíslan clientes por carpeta y rol?

Cuando una agencia gestiona cuentas de decenas de clientes en un mismo espacio, las listas planas de perfiles provocan dos errores: un operador abre por equivocación la cuenta publicitaria o tienda de otro cliente, y los permisos amplios dan a cada colaborador acceso a todas las marcas.

El aislamiento por carpetas junto con el control de acceso basado en roles (RBAC) reduce el radio de exposición de cada persona:

- **Carpetas de clientes**: organiza los perfiles por cliente, región o cuenta para que los miembros y observadores vean solo las carpetas asignadas.
- **Alcance de mínimo privilegio**: un gestor de cuentas que trabaja con el Cliente A nunca ve las cookies, notas ni el botón de inicio del Cliente B.
- **Alta verificada**: las invitaciones por enlace de confianza o correo con comprobación del número de seguridad verifican las claves del dispositivo de cada miembro antes de dar acceso.

## ¿Qué roles RBAC integrados y personalizados están disponibles?

Mirage incluye cinco roles integrados para espacios de equipo, además de roles personalizados en los planes que admiten permisos flexibles:

| Rol | Perfiles | Proxies | Automatización | Miembros | Facturación |
|---|---|---|---|---|---|
| Propietario | Gestionar | Gestionar | Gestionar | Gestionar | Gestionar |
| Administrador | Gestionar | Gestionar | Gestionar | Gestionar | Ver |
| Gestor | Gestionar | Gestionar | Editar | Ver | Ninguno |
| Miembro | Editar asignados | Ver | Editar | Ver | Ninguno |
| Lector | Ver asignados | Ninguno | Ninguno | Ver | Ninguno |

Con roles personalizados, los administradores fijan **Ninguno**, **Ver**, **Editar** o **Gestionar** de forma independiente en ocho secciones: perfiles, proxies, extensiones, automatización, miembros, facturación, diario y ajustes. Los roles también pueden limitar a un miembro a abrir un perfil solo a mano —bloqueando scripts y agentes de IA— o abrirlo sin contraseñas guardadas.

## ¿Cómo evitan las reservas de perfil las colisiones de cookies?

Dar a dos compañeros acceso al mismo perfil de cliente crea una condición de carrera clásica: si ambos lo abren a la vez, la segunda sesión sobrescribe las cookies de la primera y provoca inicios de sesión sospechosos desde dos ubicaciones en la plataforma destino.

Mirage aplica reservas de sesión única en los perfiles sincronizados y de equipo:

1. El primer dispositivo que inicia un perfil adquiere la reserva; sus compañeros ven **Abierto en otro dispositivo**.
2. Mientras el perfil está en marcha, otros dispositivos no pueden lanzar una copia en paralelo.
3. Cuando el operador cierra el navegador, Mirage sube la instantánea cifrada actualizada antes de liberar la reserva para el siguiente compañero.

Si un compañero ejecuta un perfil sin conexión mientras otra persona ya lo abrió en línea, la ejecución sin conexión obsoleta no sobrescribe el estado más reciente en la nube.

## ¿Cuál es el límite real de seguridad entre reglas de interfaz y cifrado?

El control de acceso en un navegador con cifrado de extremo a extremo tiene un límite técnico estricto que nunca conviene malinterpretar:

- **Límite del servidor**: los servidores de Mirage guardan solo texto cifrado y claves envueltas, de modo que Mirage no puede leer perfiles, proxies ni cookies de clientes.
- **Límite de roles dentro de la app**: cualquier miembro del equipo con permiso para abrir y ejecutar un perfil puede descifrar su estado en su ordenador, porque el núcleo del navegador necesita las cookies reales, los ajustes del proxy y los valores de huella para funcionar.

Por tanto, ocultar credenciales de proxy, huellas o contraseñas guardadas a un rol Miembro o Lector es una **regla de interfaz de usuario, no aislamiento criptográfico**. Trata el permiso de lanzamiento de un perfil como acceso completo de lectura a las cookies activas de esa sesión y concédelo en consecuencia.

## ¿Cómo registran la actividad del espacio el diario y los webhooks de equipo?

Para revisar quién accedió a cada perfil de cliente y cuándo cambiaron los permisos del espacio, las agencias combinan el diario de actividad en la app con webhooks de equipo en el servidor:

- **Diario de actividad**: registra acciones de perfiles, miembros y espacio con retención según el plan (desde 7 días en Free hasta 365 días en Agency).
- **Webhooks de equipo**: los envía directamente el servidor de Mirage incluso cuando todas las aplicaciones de escritorio están cerradas, firmados con `mirage-signature` (HMAC-SHA256) y con reintentos de hasta 24 horas. Cubren `profile.created`, `profile.deleted`, `profile.started`, `profile.stopped`, `folder.*`, `member.invited`, `member.joined`, `member.removed`, `member.role_changed`, `lease.acquired`, `lease.released`, `lease.expired` y `lease.broken`.
- **Cargas zero-knowledge en eventos**: como el servidor de Mirage no puede leer nombres cifrados de perfiles o carpetas, los webhooks envían IDs (`profileId`, `folderId`, `userId`, `deviceId`) que tu propia automatización puede resolver en local mediante el SDK.

Consulta la configuración completa en [acceso del equipo](/features/team-access/), [webhooks](/features/webhooks/) y [agencias](/use-cases/agencies/).

## ¿De dónde salen estos datos?

- [Authorization Cheat Sheet, OWASP](https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html)
- [Guide to Computer Security Log Management, NIST SP 800-92](https://csrc.nist.gov/pubs/sp/800/92/final)
- [Access Control, NIST CSRC Glossary](https://csrc.nist.gov/glossary/term/access_control)
