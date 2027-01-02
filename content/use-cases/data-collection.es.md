---
slug: "data-collection"
title: "Un navegador con perfiles para recopilar datos públicos de la web"
description: "Cómo recopilar datos públicos de la web con perfiles de navegador reales controlados por Playwright, y las reglas a seguir: robots.txt, términos de servicio, límites de frecuencia y datos personales."
answer: "Para datos públicos que necesitan un navegador real, Mirage ejecuta perfiles que controlas con Playwright mediante la Local API, cada uno con sus cookies, proxy y huella coherente. Recopila solo lo público y permitido: respeta robots.txt y los términos de los sitios, mantén baja la frecuencia y evita datos personales. Una versión headless para servidor llega con la beta pública."
updated: "2026-12-05"
---

## ¿Cuándo necesita la recopilación de datos un navegador real?

Muchas páginas las construye JavaScript, cargan datos al desplazarte o necesitan una sesión. Un cliente HTTP simple recibe una cáscara vacía. Un perfil de navegador muestra la página como la ve un visitante y conserva las cookies entre ejecuciones, así que un recopilador para vigilar precios, comprobar disponibilidad o investigar lee la misma página que leería una persona.

## ¿Cómo controlo un perfil desde código?

Inicia el perfil con la Local API y conecta Playwright. El SDK lo hace en pocas líneas:

| Paso | Con el SDK |
|---|---|
| Buscar o crear un perfil | Listar perfiles por etiqueta o crear uno con proxy |
| Iniciarlo | La llamada devuelve una conexión de Playwright |
| Trabajar | Tu código de Playwright de siempre |
| Detenerlo | Las cookies y el almacenamiento se guardan en el perfil |

Hay SDK para TypeScript y Python, una línea de comandos y una referencia HTTP. Consulta [automatización](/docs/automation/).

## ¿Qué reglas debe seguir un recopilador?

- Lee el `robots.txt` y no entres en las rutas que cierra.
- Lee los términos del sitio. Si prohíben el acceso automatizado, pide permiso o usa la API oficial.
- Mantén la frecuencia lo bastante baja para no cargar el sitio, y trabaja en horas tranquilas.
- No recopiles datos personales sin una base legal. Las leyes de privacidad, como el RGPD, también se aplican a los datos recopilados.
- No inicies sesión para recopilar datos que solo se muestran a usuarios registrados, salvo que los términos lo permitan.
- Identifícate y deja un contacto cuando el dueño del sitio lo pida.

Nuestra política de uso aceptable prohíbe usar Mirage para infringir la ley o los derechos de otras personas.

## ¿Por qué usar perfiles en lugar de un solo navegador?

Los perfiles separados mantienen aparte los trabajos distintos: cada uno tiene sus cookies, su región de proxy y su almacenamiento, así que una comprobación de precios regional para Alemania no comparte estado con otra para Brasil. Las claves de API pueden limitarse a perfiles y permisos concretos, así que un script recopilador no toca los perfiles con los que tu equipo trabaja a mano.

## ¿Cuáles son los límites?

Hoy Mirage es una app de escritorio. Un ejecutor headless y una imagen Docker para servidores Linux llegan con la beta pública; hasta entonces, para flotas grandes son mejores las herramientas hechas para eso. El plan gratuito permite {free.apiBrowsers} por la API a la vez, Pro {pro.apiBrowsers#} y Team {team.apiBrowsers#}. El primer núcleo está basado en Firefox y se controla con Playwright.

## ¿Cómo empiezo?

El plan gratuito incluye la API. Mirage sigue en desarrollo: la alfa cerrada aún no ha empezado. Consulta los [precios](/pricing/).
