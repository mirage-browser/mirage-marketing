---
slug: "proxy-manager"
title: "¿Cómo gestionar proxies para muchos perfiles de navegador?"
description: "Gestor de proxies de Mirage: pega una lista en cualquier formato común, comprueba la velocidad y la ubicación de salida, asigna un proxy por perfil, cambia la IP de proxies móviles y mantén las contraseñas del proxy fuera del navegador."
answer: "Pega tus proxies en Mirage una vez, en cualquier formato común, y comprueba cada uno: latencia, IP de salida, país, ciudad y tipo. Asígnalos uno por perfil o por etiqueta. La zona horaria y el idioma del perfil siguen a la salida del proxy, el navegador nunca ve su contraseña y los proxies móviles cambian de IP con un enlace."
updated: "2026-12-05"
order: 3
demo: "proxy-check"
---

## ¿Qué formatos puedo pegar?

Un proxy por línea, en cualquiera de estas formas:

```text
203.0.113.10:8080
203.0.113.10:8080:user:pass
user:pass@203.0.113.10:8080
socks5://user:pass@203.0.113.10:1080
203.0.113.20:8000:user:pass[https://provider.example/change?key=abc]
```

El enlace entre corchetes es el enlace de cambio de IP de un proxy móvil. Mirage informa cuántas líneas reconoció, cuáles están duplicadas y cuáles tienen errores, con el número de línea y el motivo.

## ¿Qué muestra la comprobación de un proxy?

| Campo | Significado |
|---|---|
| Latencia | Cuánto tarda el proxy en responder |
| IP de salida, país, ciudad | Dónde creerán los sitios que estás |
| Tipo | Residencial, móvil o de centro de datos |
| Estado | Working, Slow, Dead o IP changed |

La ubicación sale de una base GeoIP local, así que la comprobación solo habla con servicios públicos de IP a través del proxy. ¿No sabes qué tipo necesitas? Mira [Proxy residencial, móvil o de centro de datos](/blog/residential-vs-datacenter-proxies/).

## ¿Cómo asigno proxies a perfiles?

1. En la página **Perfiles**, selecciona los perfiles.
2. Elige **Asignar proxy…**.
3. Elige un proxy para todos, o varios y **Repartir uno por perfil** para repartirlos por turnos.

Las plantillas pueden usar **Proxies por etiqueta**: cada perfil nuevo recibe el proxy menos usado con esa etiqueta. La autocomprobación avisa cuando varios perfiles comparten un proxy, porque las cuentas detrás de una IP se pueden vincular.

## ¿Por qué el navegador nunca ve la contraseña del proxy?

Cada perfil habla con un relé local dentro de Mirage, y el relé se conecta a tu proxy. El navegador solo conoce el relé, así que ni una extensión ni una página pueden leer el usuario del proxy. WebRTC va por el proxy o está apagado, así que tu propia dirección no se filtra.

## ¿Qué pasa cuando un proxy deja de funcionar?

Un perfil no arranca en silencio con tu propia conexión. Al iniciar, Mirage da a un proxy mudo una oportunidad más. Con un enlace de cambio de IP abre el enlace y comprueba la nueva salida, porque un proxy móvil a menudo solo está atascado en una IP mala. Si el proxy sigue muerto, el inicio se detiene y dice por qué. Un [webhook](/features/webhooks/) o el [bot de Telegram](/features/telegram-bot/) pueden avisarte cuando un perfil en marcha pierde su proxy.

## ¿Cómo sé por dónde salió un perfil la última vez?

Activa la columna **Última IP de salida**. Una señal de aviso a su lado significa que el proxy ahora sale por otra dirección, y los sitios que recuerdan la IP de la cuenta verán el cambio en el siguiente inicio.

## ¿Puedo gestionar proxies desde un script?

```sh
mirage proxies import list.txt --type socks5 --tag de
mirage proxies list --status dead
mirage proxies delete PROXY_ID --replace-with OTHER_ID
```

El SDK tiene las mismas llamadas: `proxies.import`, `check`, `changeIp` y más. Mira la [guía de proxies](/docs/guides/proxies/) y [Cómo configurar un proxy en un perfil de navegador](/blog/proxy-in-browser-profile/).
