---
slug: "proxy-in-browser-profile"
title: "Cómo configurar un proxy en un perfil de navegador"
description: "Cómo dar a cada perfil de navegador su propio proxy: tipos de proxy, formatos para pegar, cómo comprobar la ubicación de salida y cómo evitar fugas de WebRTC y DNS."
answer: "Para configurar un proxy en un perfil de navegador, añade el proxy al gestor de proxies, comprueba que funciona y por dónde sale, y asígnalo al perfil. El perfil envía entonces todo su tráfico por ese proxy, y la zona horaria y el idioma siguen la ubicación de salida. En Mirage la contraseña del proxy nunca llega al navegador."
updated: "2026-12-05"
published: "2026-12-05"
tags: ["how-to", "proxy"]
author: "Mirage Browser"
---

## ¿Qué tipo de proxy necesito?

| Tipo | Qué es | Uso típico |
|---|---|---|
| HTTP o HTTPS | Reenvía el tráfico web | Navegación general |
| SOCKS5 | Reenvía cualquier tráfico TCP, puede llevar el DNS | Cuando quieres que el DNS también pase por el proxy |
| Residencial | Dirección de salida de un proveedor de internet doméstico | Parecer un visitante doméstico normal |
| Móvil | Dirección de salida de un operador móvil, a menudo con enlace de cambio de IP | Parecer un visitante de red móvil |
| Centro de datos | Dirección de salida de un proveedor de hosting | Velocidad y precio, cuando el tipo de dirección no importa |

Los dos primeros son protocolos, los tres últimos indican a quién pertenece la dirección de salida. Mirage no vende proxies. Traes los tuyos, de cualquier proveedor.

## ¿Cómo añado un proxy?

1. Abre **Proxies** y elige **Pegar una lista**. Un proxy por línea, en cualquiera de estos formatos: `host:port`, `host:port:user:pass`, `user:pass@host:port` o con esquema, como `socks5://user:pass@host:port`.
2. Pulsa **Comprobar**. Mirage mide la latencia y muestra la IP de salida, el país, la ciudad y el tipo.
3. Abre el perfil y elige el proxy. Un proxy puede servir a varios perfiles, pero un proxy distinto por perfil los mantiene desvinculados.

El enlace de cambio de IP de un proxy móvil va entre corchetes al final de la línea.

## ¿Cómo sé que el proxy funciona de verdad?

Mira el estado tras la comprobación: **Funciona**, **Lento**, **No funciona** o **IP cambiada**. Después inicia el perfil y abre una página que muestre tu IP, por ejemplo nuestra comprobación gratuita en [/check/](/check/). La dirección y el país deben ser los del proxy, no los tuyos. Un proxy que funciona aún puede ser malo: [cómo probar la calidad del proxy](/blog/how-to-test-proxy-quality/) trata la velocidad, el cambio de dirección y el tipo de red.

## ¿Qué son las fugas de WebRTC y DNS?

WebRTC es la tecnología del navegador para llamadas. Para conectar dos participantes puede revelar direcciones locales y públicas por fuera del proxy. Una fuga de DNS ocurre cuando el navegador resuelve los nombres de los sitios a través de tu propio proveedor en lugar del proxy, así que el proveedor ve qué sitios abres.

En Mirage cada perfil habla con un relay local dentro de la aplicación, y el relay se conecta a tu proxy. WebRTC se envía por el proxy o se desactiva para el perfil.

## ¿Por qué la zona horaria y el idioma deben coincidir con el proxy?

Un sitio compara lo que dice la red con lo que dice el navegador. Una IP en Brasil con una zona horaria europea es una contradicción que los sistemas antifraude detectan. Mirage rellena la zona horaria, el idioma y las coordenadas del perfil a partir de la salida de su proxy. Puedes fijarlos a mano si tienes un motivo.

## ¿Y si el proxy cae?

Un perfil con un proxy muerto no debe arrancar por tu conexión real. Mirage comprueba el proxy al iniciar, reintenta una vez y, para un proxy móvil con enlace de cambio de IP, llama al enlace y comprueba la nueva salida. Si el proxy sigue muerto, el inicio se detiene y te dice por qué.

## ¿De dónde salen estos datos?

- [WebRTC API, MDN Web Docs](https://developer.mozilla.org/en-US/docs/Web/API/WebRTC_API)
- [Proxy server, MDN Web Docs glossary](https://developer.mozilla.org/en-US/docs/Glossary/Proxy_server)
