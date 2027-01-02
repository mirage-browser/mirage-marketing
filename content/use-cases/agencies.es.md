---
slug: "agencies"
title: "Un gestor de perfiles de navegador para agencias y equipos de clientes"
seoTitle: "Gestor de perfiles de navegador para agencias"
description: "Cómo una agencia mantiene a cada cliente en un perfil de navegador separado, da acceso al equipo sin compartir contraseñas y ve quién hizo qué."
answer: "Una agencia tiene a cada cliente en un perfil propio de Mirage, con cookies, proxy y huella separados, y comparte perfiles mediante roles y carpetas, no contraseñas. Los perfiles en la nube tienen cifrado de extremo a extremo: Mirage no lee las sesiones. Un diario muestra quién abrió qué. El plan gratuito cubre {free.profiles} para una persona."
updated: "2026-12-05"
---

## ¿Qué problema resuelve una agencia con perfiles separados?

Un gestor que entra en diez cuentas de clientes en un solo navegador mezcla sus cookies, y un error en una pestaña acaba en la cuenta equivocada. Con un perfil por cliente, cada cliente tiene sus propias sesiones, marcadores, extensiones y proxy, y la lista de perfiles muestra quién es quién con carpetas, etiquetas y estados.

## ¿Cómo comparte el equipo un cliente sin compartir contraseñas?

Los perfiles viven en un espacio de trabajo del equipo. Un compañero abre un perfil compartido y ya tiene la sesión iniciada, porque la sesión viaja con el perfil. El navegador rellena las contraseñas guardadas y no las muestra. Cuando alguien deja el equipo, quitas su puesto y la clave del espacio se sustituye, así que no puede leer nada escrito después.

## ¿Quién ve qué?

| Herramienta | Qué te da |
|---|---|
| Roles | Deciden quién puede crear, editar, iniciar y compartir perfiles. Los roles flexibles empiezan en el plan Team |
| Carpetas y etiquetas | Agrupan perfiles por cliente o proyecto y dan acceso por carpeta |
| Grabador Caja negra | Un registro cifrado de páginas, clics y errores de red de una sesión, si lo activas |

## ¿Puede Mirage leer las sesiones de nuestros clientes?

No. Los perfiles se cifran en tu dispositivo antes de subirlos, y los servidores guardan texto cifrado sin las claves. Esto también significa que, si se pierden todos los dispositivos y la clave de recuperación, no podemos restaurar los datos. Detalles en la [página de seguridad](/security/).

## ¿Cómo repetimos una tarea en muchos clientes?

El sincronizador repite las acciones de una ventana en las demás. Los escenarios sin código ejecutan una tarea grabada sobre una lista de perfiles, con programación si hace falta. Para algo más específico hay una Local API con SDK y línea de comandos. Consulta [automatización](/docs/automation/).

## ¿Cuánto cuesta para un equipo?

Free y Pro son para una persona. Team incluye {team.members}, Agency incluye {agency.members#}. Un puesto extra cuesta $6 al mes en Team y $4 en Agency. Los precios son preliminares hasta la beta pública. Consulta los [precios](/pricing/) y la comparativa con otros productos en la [página de comparación](/compare/).

## ¿Qué debe comprobar primero una agencia?

Las plataformas de tus clientes tienen sus propias reglas sobre quién puede acceder a una cuenta y cómo. Mirage separa y protege las sesiones. No cambia lo que permiten esas reglas. Mirage sigue en desarrollo y la alfa cerrada aún no ha empezado. Cuando recibas la invitación, empieza con unos pocos perfiles antes de mover a todo el equipo.
