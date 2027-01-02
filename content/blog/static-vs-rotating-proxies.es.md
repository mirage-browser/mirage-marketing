---
slug: "static-vs-rotating-proxies"
title: "Proxy estático vs rotativo: ¿cuál conviene a una sesión larga?"
description: "Cuándo usar una IP estática o sticky frente a un pool rotativo, por qué cambiar de IP a mitad de sesión rompe el acceso y cómo funcionan los enlaces."
answer: "Usa un proxy estático o sticky para sesiones iniciadas en el navegador y mantén la misma IP entre accesos y pasos. Los proxies rotativos asignan una IP nueva por petición o cada poco tiempo, útil para recopilar datos públicos sin sesión, pero invalidan tokens y activan verificaciones."
updated: "2026-12-08"
published: "2026-12-08"
tags: ["basics", "proxy"]
author: "Mirage Browser"
---

## ¿En qué se diferencian los proxies estáticos, sticky y rotativos?

Los proveedores venden tres modelos principales de duración de IP, sin importar si la dirección pertenece a un centro de datos, a un proveedor doméstico o a un operador móvil:

| Modelo | Cuánto dura la misma IP | Uso habitual |
|---|---|---|
| Estático | Días, semanas o meses en una dirección dedicada | Perfiles duraderos con sesión iniciada, paneles de administración, cuentas de clientes |
| Sticky | Minutos u horas (a menudo 10–30 minutos) mediante un parámetro de sesión | Flujos de varios pasos que necesitan una sola IP durante una ventana |
| Rotativo | Cambia en cada petición HTTP o cada pocos segundos | Comprobación de páginas públicas y consultas de alto volumen sin inicio de sesión |

## ¿Por qué los cambios de IP a mitad de sesión rompen las sesiones iniciadas?

Las aplicaciones web suelen vincular los tokens activos, las comprobaciones CSRF o la puntuación de riesgo a la red donde empezó el acceso. Cuando un proxy rotativo cambia la IP de salida a otra ciudad u otro sistema autónomo (ASN) entre dos clics de la misma página:

- Los formularios de pago, paneles publicitarios y portales bancarios o SaaS pueden invalidar la cookie de sesión al instante y exigir otro acceso.
- Las peticiones consecutivas de HTML, API e imágenes llegan desde IPs distintas en el mismo segundo, un patrón propio de un pool de proxies y no de un navegador normal.
- Incluso si el sitio acepta el cambio, los saltos geográficos repetidos entre aperturas acumulan señales de riesgo sobre la cuenta.

Para perfiles persistentes que conservan cookies durante días o semanas, una IP estática —o cambios poco frecuentes y controlados— mantiene la sesión coherente.

## ¿Cuándo son la opción adecuada los pools de proxies rotativos?

Los proxies rotativos destacan cuando no hay una sesión autenticada que conservar. Si compruebas cómo cargan listados públicos de productos, resultados de búsqueda o catálogos abiertos por región con Playwright o un script HTTP, rotar entre peticiones reparte la carga y mantiene cada solicitud independiente.

Ese patrón encaja con tareas de [recopilación de datos](/use-cases/data-collection/) públicas y sin estado, siempre respetando `robots.txt`, las condiciones del sitio y frecuencias razonables. En cuanto la tarea exija iniciar sesión, guardar un carrito o reanudar las cookies de ayer, pasa de un pool rotativo a un proxy estático o sticky largo.

## ¿Cómo funcionan las sesiones sticky y los enlaces de cambio de IP móvil?

Los proxies sticky quedan a medio camino entre los estáticos y los rotativos. Los proveedores suelen permitir conservar la misma IP durante una ventana —por ejemplo, de 10 a 60 minutos— pasando un identificador de sesión en el usuario del proxy. Cuando vence el temporizador o cae el nodo doméstico, la pasarela asigna otra IP automáticamente.

Los proxies móviles funcionan de otra forma. Como las operadoras celulares reasignan la IP del abonado al reconectar el módem, el proveedor entrega un puerto dedicado y un **enlace de cambio de IP** (una URL de API HTTP). La IP permanece fija mientras navegas y solo rota cuando tú —o tu automatización— llamas a esa URL. Para ver cómo afecta el titular de la dirección a la confianza y la velocidad, consulta [Proxy residencial, móvil o de centro de datos: ¿cuál necesito?](/blog/residential-vs-datacenter-proxies/).

## ¿Cómo detecta Mirage si un proxy cambia de IP entre inicios?

En Mirage puedes activar la columna **Última IP de salida** en la lista de perfiles para comparar la IP de salida actual de un proxy con la dirección que usó el perfil en su ejecución anterior. Si la IP cambió, un icono de aviso te alerta antes de abrir una sesión sensible.

Los proxies móviles pueden incluir su enlace de cambio de IP directamente entre corchetes al final de la línea al importarlos. Si un proxy móvil deja de responder al iniciar un perfil, Mirage reintenta una vez, llama al enlace de cambio de IP para obtener una dirección nueva, verifica esa salida y cancela el inicio en lugar de exponer tu conexión real si el proxy sigue inaccesible.

## ¿De dónde salen estos datos?

- [RFC 9110: HTTP Semantics](https://www.rfc-editor.org/rfc/rfc9110.html)
- [RFC 6265: HTTP State Management Mechanism (Cookies)](https://www.rfc-editor.org/rfc/rfc6265.html)
- [Proxy server, glosario de MDN Web Docs](https://developer.mozilla.org/en-US/docs/Glossary/Proxy_server)
