---
slug: "qa-geo-testing"
title: "Cómo probar un sitio web desde distintos países y dispositivos"
description: "Cómo los equipos de QA comprueban un sitio tal como lo ven visitantes de otras regiones, idiomas y dispositivos, con perfiles de navegador con proxy y una huella que encaja."
answer: "Para ver tu sitio como un visitante de otro país, ábrelo en un perfil de navegador cuyo proxy sale en ese país y cuyo idioma, zona horaria y pantalla encajan. En Mirage cada perfil guarda esa configuración, así que un tester abre al visitante alemán o brasileño con un clic, y Playwright puede controlar el perfil en comprobaciones automáticas."
updated: "2026-12-05"
---

## ¿Por qué no basta una VPN para las pruebas regionales?

Un sitio decide qué mostrar a partir de algo más que la dirección IP. Lee el idioma del navegador, la zona horaria, el tamaño de pantalla y las fuentes. Si la IP dice Brasil mientras el navegador dice inglés y una zona horaria europea, puedes recibir una página mezclada que ningún visitante real ve. Un perfil de prueba debe ser coherente.

## ¿Qué contiene un perfil de prueba?

| Ajuste | De dónde sale |
|---|---|
| Región de salida | El proxy que asignas al perfil. Mirage lo comprueba y muestra el país |
| Idioma y zona horaria | Siguen la salida del proxy, o se fijan a mano |
| Sistema operativo y pantalla | Se eligen al crear el perfil |
| Cookies y almacenamiento | Se conservan entre ejecuciones, o usa un perfil de un solo uso que empieza limpio |

Mirage no vende proxies. Conectas los que tengas.

## ¿Qué puede comprobar así un equipo de QA?

- Precios, moneda e impuestos que se muestran a una región.
- Selección de idioma y redirecciones.
- Banners de consentimiento que cambian según la ley, como en la UE.
- Contenido regional, opciones de envío y métodos de pago.
- Cómo se trata a un visitante que vuelve frente a uno nuevo.

## ¿Cómo automatizo las comprobaciones?

Inicia un perfil desde un script con la Local API y conecta Playwright a él. El SDK para TypeScript y Python lo hace en pocas líneas, y la línea de comandos sirve para scripts de shell y CI en un ejecutor de escritorio. Después la misma prueba se ejecuta contra el perfil de cada región. Consulta [automatización](/docs/automation/).

## ¿Cómo comparte un equipo las configuraciones de prueba?

Pon los perfiles regionales en un espacio de trabajo del equipo. Todos los testers abren el mismo perfil con los mismos ajustes, así que un informe de error dice "perfil DE desktop" en lugar de una lista de ajustes. El grabador Caja negra puede guardar un registro cifrado de la sesión con páginas, clics y errores de red para adjuntarlo al informe.

## ¿Cuáles son los límites?

Mirage solo tiene perfiles de escritorio, así que no cubre dispositivos móviles. Las fuentes y los gráficos los dibuja tu ordenador, así que un perfil con otro sistema operativo es una aproximación. Hasta que la versión headless para servidor llegue con la beta pública, las ejecuciones automáticas necesitan un ordenador de escritorio. Prueba tus propios sitios o sitios que tengas permiso para probar.

## ¿Cómo empiezo?

El plan gratuito tiene {free.profiles} con la API incluida. Mirage sigue en desarrollo: la alfa cerrada aún no ha empezado. Consulta los [precios](/pricing/).
