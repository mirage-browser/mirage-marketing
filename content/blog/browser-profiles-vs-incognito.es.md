---
slug: "browser-profiles-vs-incognito"
title: "Perfiles de navegador o modo incógnito: ¿cuál es la diferencia?"
description: "El modo incógnito olvida la sesión al cerrarlo. Un perfil de navegador mantiene una sesión separada el tiempo que haga falta. Qué oculta cada uno y qué no oculta ninguno."
answer: "El modo incógnito abre una sesión temporal que se borra al cerrar la ventana. Un perfil de navegador es una sesión separada y permanente, con cookies, historial y extensiones propios. Ambos separan los inicios de sesión de la ventana principal. Ninguno cambia tu IP ni la huella del navegador: el sitio sabe que las visitas vienen del mismo dispositivo."
updated: "2026-12-05"
published: "2026-12-05"
tags: ["basics", "profiles"]
author: "Mirage Browser"
---

## ¿Qué hace el modo incógnito?

Mantiene la sesión fuera de tu dispositivo. Cuando se cierra la última ventana privada, el navegador borra las cookies, el historial y los datos de formularios de esa sesión. Las descargas y los marcadores se quedan.

No te oculta de la red. Lo dicen los propios fabricantes de navegadores: los sitios que visitas, tu empresa o centro de estudios y tu proveedor de internet siguen viendo la actividad. Todas las ventanas privadas abiertas a la vez suelen compartir una misma sesión, así que dos ventanas privadas no son dos identidades separadas.

## ¿Qué hace un perfil de navegador?

Un perfil es una copia separada de los datos del navegador: cookies, historial, marcadores, contraseñas guardadas, extensiones y ajustes. Se queda hasta que lo borras. Puedes tener sesión iniciada en el mismo sitio con cuentas distintas en dos perfiles a la vez. El inicio de sesión se guarda en más sitios que las cookies, por ejemplo en IndexedDB: [dónde guarda el navegador la sesión](/blog/where-browser-stores-session-cookies-indexeddb/) los enumera.

## ¿Cómo se comparan?

| | Modo incógnito | Perfil de navegador | Perfil de navegador antidetect |
|---|---|---|---|
| Cookies separadas de la ventana principal | Sí | Sí | Sí |
| La sesión sobrevive al cerrar la ventana | No | Sí | Sí |
| Varias sesiones separadas a la vez | No, las ventanas privadas comparten una | Sí | Sí |
| Dirección IP | La misma | La misma | Proxy propio por perfil |
| Huella | La misma | La misma | Conjunto propio y coherente por perfil |
| Compartir con el equipo | No | No | Roles y acceso compartido |

## ¿Cuándo basta el modo incógnito?

Cuando quieres que la sesión no deje rastro en el dispositivo: iniciar sesión en un ordenador compartido, ver cómo se muestra una página a un visitante sin sesión o abrir un enlace sin tu cuenta vinculada.

## ¿Cuándo necesito perfiles separados?

Cuando las sesiones tienen que durar. Cuentas de trabajo y personales, dos cuentas en el mismo servicio, un entorno limpio para pruebas. Los perfiles normales de Chrome o Firefox lo hacen bien y son gratuitos.

## ¿Cuándo no bastan los perfiles normales?

Cuando el dispositivo y la dirección también deben ser distintos, o cuando varias personas trabajan con las mismas sesiones:

- una agencia mantiene separadas las sesiones de cada cliente y pasa un perfil de un gestor a otro;
- un equipo de QA prueba un sitio como visitante de otro país, con la zona horaria y el idioma que corresponden;
- un vendedor gestiona varias tiendas, cada una con su sesión de administración y su propia dirección.

Eso es lo que añade un navegador antidetect: un proxy y una huella coherente para cada perfil, y acceso de equipo. Consulta [¿Qué es un navegador antidetect?](/blog/what-is-an-antidetect-browser/) y el escenario para [agencias](/use-cases/agencies/). No cambia las reglas de los sitios que usas.

## ¿Cómo compruebo qué ve un sitio?

Abre [/check/](/check/) en una ventana normal, en una ventana privada y en otro perfil. La dirección IP y la mayoría de los valores de la huella serán iguales en los tres. Esa es la parte que ni el modo incógnito ni un perfil normal cambian.

## ¿De dónde salen estos datos?

- [Browse in Incognito mode, Google Chrome Help](https://support.google.com/chrome/answer/95464)
- [Private Browsing: use Firefox without saving history, Mozilla Support](https://support.mozilla.org/en-US/kb/private-browsing-use-firefox-without-history)
- [Common myths about private browsing, Mozilla Support](https://support.mozilla.org/en-US/kb/common-myths-about-private-browsing)
- [Profiles: where Firefox stores your user data, Mozilla Support](https://support.mozilla.org/en-US/kb/profiles-where-firefox-stores-user-data)
