---
title: Proxies
description: Añade proxies en bloque, compruébalos, asígnalos a perfiles y cambia la IP de los proxies móviles.
---

Añade los proxies una vez en la página **Proxies** y asígnalos a tantos perfiles como quieras. Mirage comprueba la velocidad y la ubicación de salida de cada proxy y, a partir de ellas, rellena la zona horaria, el idioma y las coordenadas del perfil.

Mirage nunca entrega el proxy directamente al navegador. Cada perfil habla con un relé local dentro de la aplicación, que es quien se conecta a tu proxy. El navegador nunca ve el usuario y la contraseña del proxy. WebRTC se envía a través del proxy o se desactiva, así que tu IP real no se filtra.

## Añadir proxies

**Pegar una lista** acepta un proxy por línea en cualquiera de estas formas:

- `host:port`
- `host:port:user:pass`
- `user:pass@host:port`
- `socks5://user:pass@host:port`, `http://…`, `https://…`

El enlace para cambiar la IP de un proxy móvil va entre corchetes al final de la línea: `host:port:user:pass[https://example.com/change?key=…]`.

Mirage muestra cuántas líneas ha reconocido, cuáles están duplicadas y cuáles tienen errores, con el número de línea y el motivo. **Tipo si no se indica** fija el protocolo de las líneas sin esquema. **Omitir duplicados** deja fuera los proxies que ya tienes. **Comprobar tras añadir** comprueba los nuevos de inmediato.

**Añadir un proxy** abre un formulario para un solo proxy con nombre, etiquetas y un enlace para cambiar la IP.

## Comprobar proxies

**Comprobar** y **Comprobar todos** miden la latencia y averiguan la IP de salida, su país y ciudad, y su tipo: residencial, móvil o de centro de datos. La columna de estado muestra **Funciona**, **Lento**, **No funciona** o **IP cambiada**.

La ubicación sale de una base de datos GeoIP local. **Descargar la base de datos GeoIP** la instala una sola vez (geolocalización de IP de DB-IP, CC BY 4.0). La comprobación en sí solo accede, a través del proxy, a servicios públicos de IP.

## Asignar a perfiles

Selecciona perfiles en la página **Perfiles** y elige **Asignar proxy…**. Elige un proxy para todos, o varios y **Repartir uno por perfil** para entregarlos por turnos. **Sin proxy** quita el proxy. Un perfil sin proxy usa la conexión, la zona horaria y el idioma de este ordenador.

Las cuentas detrás de una misma IP pueden quedar vinculadas. La autocomprobación avisa cuando un proxy lo comparten varios perfiles.

## Proxies móviles: cambiar la IP

Si un proxy tiene un enlace para cambiar la IP, **Cambiar IP** en su menú de la página **Proxies** abre ese enlace. Después Mirage muestra la nueva IP de salida.

Un proxy que no responde al iniciar un perfil tiene una oportunidad más antes de que se abra el navegador. Con un enlace de cambio de IP, Mirage abre el enlace y comprueba la nueva salida, porque a menudo un proxy móvil solo se ha quedado atascado en una mala IP. Sin enlace, Mirage vuelve a comprobar el proxy tras una breve pausa.

## Por dónde salió un perfil

La columna **Última IP de salida** de la página **Perfiles** muestra la dirección y el país del último arranque detrás de un proxy. Actívala en **Columnas**. Un icono de advertencia a su lado indica que el proxy ahora sale desde otra dirección: los sitios que recuerdan la IP de la cuenta verán un cambio en el próximo arranque. La Local API devuelve el mismo valor como `lastExit`.

## Eliminar y reemplazar

Al eliminar un proxy que usan perfiles, Mirage pregunta qué hacer con ellos. Pueden quedarse **Sin proxy**, o **Reemplazar en los perfiles por** otro proxy en un solo paso.

## Copiar como lista

**Copiar como lista** y **Copiar todo como lista** ponen los proxies en el portapapeles con el mismo formato de texto, para una copia de seguridad u otra herramienta. **Copiar usuario y contraseña** copia las credenciales de un proxy.
