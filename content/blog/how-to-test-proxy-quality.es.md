---
slug: "how-to-test-proxy-quality"
title: "¿Cómo probar un proxy antes de abrir un perfil de navegador?"
description: "Cómo probar un proxy antes de iniciar: revisa latencia, estabilidad de IP de salida, tipo de ASN, ubicación GeoIP, fugas DNS y WebRTC y cambios de IP."
answer: "Antes de abrir un perfil de navegador, comprueba cinco cosas a través del propio proxy: latencia de ida y vuelta, estabilidad de la IP de salida en peticiones seguidas, tipo de red ASN, país y ciudad GeoIP frente a la zona horaria y fugas de DNS o WebRTC."
updated: "2026-12-08"
published: "2026-12-08"
tags: ["proxy", "how-to"]
author: "Mirage Browser"
---

## ¿Qué cinco comprobaciones separan un proxy sano de uno arriesgado?

Un proxy que responde sin más a un handshake TCP puede seguir rompiendo una sesión por latencia alta, rotación inesperada de IP o geolocalización incoherente. Pasar cinco comprobaciones antes de abrir los sitios de destino detecta casi todos los fallos por adelantado:

| Comprobación | Qué mides | Señal de alerta |
|---|---|---|
| Latencia | Tiempo de respuesta de ida y vuelta por el proxy | Pausas de varios segundos o tiempos de espera agotados |
| Estabilidad de IP de salida | Si peticiones repetidas devuelven la misma IP | La dirección cambia a mitad de prueba en un endpoint supuestamente estático |
| ASN y tipo de IP | A quién pertenece el bloque IP en los registros | ASN de hosting vendido como residencial o móvil |
| Coincidencia de GeoIP y reloj | País y ciudad frente a zona horaria e idioma del perfil | Salida en otro país o desfase horario incorrecto |
| Fugas de DNS y WebRTC | Qué resolvedor DNS y candidatos ICE aparecen | IP real doméstica, DNS del proveedor o IPv6 sin proxy visibles |

## ¿Cómo comprobar la titularidad del ASN y la clasificación de la IP?

Cada dirección IP pública pertenece a un Sistema Autónomo (AS) registrado en los registros regionales de internet (ARIN, RIPE, APNIC, LACNIC, AFRINIC). Los sitios consultan bases comerciales de inteligencia IP para clasificar cada ASN como hosting/centro de datos, proveedor doméstico residencial o operador móvil.

Al probar un proxy recién comprado, revisa la organización del ASN y el tipo de uso de la IP de salida en lugar de fiarte solo de la etiqueta del proveedor. Un proxy vendido como «residencial» que sale desde un ASN de hosting en la nube se comporta como un proxy de centro de datos en tiendas y plataformas publicitarias estrictas.

## ¿Por qué probar la estabilidad de la IP de salida en varias peticiones?

Una sola comprobación con `curl` solo muestra una foto instantánea. Lanza de tres a cinco peticiones consecutivas separadas por unos segundos a través del proxy:

- Si la IP de salida cambia en cada petición, tienes un pool rotativo por solicitud, inadecuado para sesiones iniciadas.
- Si unas peticiones pasan y otras agotan el tiempo o devuelven `502`/`407`, la pasarela está saturada o tus credenciales/lista blanca IP están mal configuradas.

## ¿Cómo verificar la precisión GeoIP y la alineación de señales?

Distintos proveedores GeoIP a veces discrepan en la ciudad o región de una subred recién reasignada. Antes de trabajar en un perfil regional, confirma el país y la ciudad de salida que reporta tu comprobador y verifica que la zona horaria IANA y `Accept-Language` del perfil coincidan con esa región.

En cuanto arranque el perfil, abre [/check/](/check/) dentro de él. Confirma que la IP HTTP visible, los candidatos WebRTC, la zona horaria y la lista de idiomas apunten al país del proxy sin exponer a tu proveedor local.

## ¿Cómo comprueba Mirage los proxies y avisa si cambia la IP de salida?

En el [gestor de proxies de Mirage](/features/proxy-manager/), al pegar una lista y pulsar **Comprobar**, la aplicación consulta servicios públicos de IP estrictamente a través de cada proxy y resuelve país, ciudad y tipo de red (residencial, móvil o centro de datos) con una base GeoIP local. Cada proxy recibe un estado claro —**Funciona**, **Lento**, **No funciona** o **IP cambiada**— junto con la latencia medida.

Al iniciar un perfil, Mirage comprueba el proxy asignado automáticamente, reintenta una vez si no responde y llama al enlace de cambio de IP en proxies móviles si está configurado, deteniendo el inicio en lugar de volver a tu conexión real si el proxy sigue caído. Activar la columna **Última IP de salida** en la tabla de perfiles también muestra un icono de aviso cada vez que un proxy sale ahora por una IP distinta a la de la ejecución anterior.

## ¿De dónde salen estos datos?

- [RFC 9110: HTTP Semantics](https://www.rfc-editor.org/rfc/rfc9110.html)
- [RFC 1928: SOCKS Protocol Version 5](https://www.rfc-editor.org/rfc/rfc1928.html)
- [Proxy server, glosario de MDN Web Docs](https://developer.mozilla.org/en-US/docs/Glossary/Proxy_server)
