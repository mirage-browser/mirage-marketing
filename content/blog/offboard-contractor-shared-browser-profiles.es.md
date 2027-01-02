---
slug: "offboard-contractor-shared-browser-profiles"
title: "¿Cómo revoco de forma segura el acceso de un colaborador a perfiles compartidos?"
seoTitle: "Cómo retirar acceso de un colaborador a perfiles compartidos"
description: "Retira a un colaborador de perfiles compartidos: rotación de clave, copias locales, cambio de contraseñas, tokens OAuth, proxies y auditoría."
answer: "Quita al colaborador del espacio para revocar su acceso al instante y rotar la clave del equipo, bloqueando instantáneas futuras. Como ningún software borra datos ya descifrados en un equipo ajeno, cambia contraseñas críticas, revoca tokens OAuth y sesiones, actualiza credenciales de proxy y revisa los registros de auditoría."
published: "2026-12-09"
updated: "2026-12-09"
tags: ["teams", "security", "how-to"]
author: "Mirage Browser"
---

## ¿Qué ocurre criptográficamente cuando eliminas a un miembro?

La salida de un colaborador empieza dentro del espacio de trabajo, no en un mensaje de chat. Cuando un Propietario o Administrador pulsa **Quitar** junto al nombre del colaborador en la página **Equipo** de Mirage:

1. Su pertenencia al espacio y su acceso en el servidor terminan al instante.
2. Mirage rota la clave del espacio de trabajo del equipo y la vuelve a envolver solo para los miembros restantes.
3. Cualquier cambio en perfiles, cookies nuevas o instantáneas subidas después de la baja se cifran con la nueva clave, así que las claves del dispositivo del colaborador saliente no pueden descifrar nada guardado después.

Conviene también revocar cualquier invitación pendiente sin usar en la pestaña **Invitaciones** para que ningún enlace antiguo siga activo.

## ¿Por qué ningún software puede borrar datos ya descifrados en el equipo saliente?

La rotación de claves de extremo a extremo protege el futuro, no el pasado. Mientras el colaborador tuvo acceso a un perfil compartido, su navegador necesitaba las cookies descifradas, el almacenamiento local y la configuración de proxy para abrir los sitios.

Ningún software —ya sea un gestor de perfiles, un gestor de contraseñas o una unidad en la nube— puede entrar en un ordenador personal no gestionado y borrar archivos o cookies de sesión que ya se descifraron allí. Incluso si la app limpia el estado local al cerrar sesión, el colaborador pudo haber copiado cookies, exportado tokens o guardado una copia antes.

Por eso eliminar del espacio es el paso 1 de la baja, nunca el último.

## ¿Qué credenciales y tokens debes rotar de inmediato?

Para cada cuenta de cliente o plataforma conectada a los perfiles que el colaborador podía lanzar, completa esta lista de rotación de credenciales:

| Activo | Acción a realizar | Por qué importa |
|---|---|---|
| Contraseñas de cuentas | Cambia contraseñas en cuentas críticas | Impide nuevos accesos si las contraseñas se vieron o guardaron |
| Sesiones web activas | Pulsa «Cerrar sesión en todos los dispositivos» en cada plataforma | Invalida cookies de sesión que hayan podido copiarse en local |
| Tokens OAuth y API | Revoca permisos de apps de terceros y tokens personales | Corta accesos en segundo plano que sobreviven al cambio de contraseña |
| Credenciales de proxy | Rota usuarios, contraseñas o IPs permitidas del proxy | Evita la reutilización de direcciones residenciales o dedicadas |
| Claves de scripts en la nube | Revoca claves de dispositivo `mirage cloud enroll` si se usaron | Corta el acceso por CLI o automatización vinculado al colaborador |

Ten en cuenta que cambiar solo la contraseña suele dejar activos los tokens OAuth existentes y las cookies de sesión persistentes hasta que revocas expresamente las sesiones en el sitio destino.

## ¿Cómo ayudan los registros de auditoría y webhooks de equipo a verificar la salida?

Antes y después de retirar al colaborador, usa el rastro del espacio para acotar qué cuentas necesitan rotación urgente:

1. **Revisa el diario de actividad** para ver qué perfiles y carpetas abrió el colaborador durante su encargo y justo antes de salir.
2. **Comprueba las entregas de webhooks de equipo** buscando `member.removed` (confirma la baja), `lease.acquired` / `lease.released` (confirma que no quedó ninguna reserva activa) y eventos recientes de `profile.started`.
3. **Confirma que no aparecieron aprobaciones de dispositivos inesperadas** ni nuevos miembros en el espacio antes de la eliminación.

Centrarse primero en los perfiles que el colaborador realmente abrió evita pasar por alto sesiones sensibles sin perder tiempo reiniciando carpetas que nunca tocó.

## ¿Cómo puedes reducir la exposición de colaboradores antes del siguiente proyecto?

Una buena salida empieza con una entrada bien acotada antes de que el colaborador toque un solo perfil:

- Asigna roles **Miembro** o **Lector** limitados estrictamente a las carpetas concretas del cliente que necesite.
- Activa restricciones de rol que oculten contraseñas guardadas y bloqueen lanzamientos automáticos o por MCP cuando solo haga falta trabajo manual.
- Separa los perfiles sensibles de facturación, administración raíz y propietarios de la agencia en una carpeta dedicada, o mantenlos como perfiles solo locales fuera de espacios compartidos.

Más detalles en [acceso del equipo](/features/team-access/) y [cómo compartir perfiles de navegador con el equipo](/blog/share-browser-profiles-with-team/).

## ¿De dónde salen estos datos?

- [Session Management Cheat Sheet, OWASP](https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html)
- [Digital Identity Guidelines: Authentication and Lifecycle Management (NIST SP 800-63B), NIST](https://pages.nist.gov/800-63-3/sp800-63b.html)
- [Least privilege, NIST CSRC Glossary](https://csrc.nist.gov/glossary/term/least_privilege)
