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
- `ssh://user:pass@host:port` para un servidor SSH (ver abajo)

El enlace para cambiar la IP de un proxy móvil va entre corchetes al final de la línea: `host:port:user:pass[https://example.com/change?key=…]`.

Mirage muestra cuántas líneas ha reconocido, cuáles están duplicadas y cuáles tienen errores, con el número de línea y el motivo. **Tipo si no se indica** fija el protocolo de las líneas sin esquema. **Omitir duplicados** deja fuera los proxies que ya tienes. **Comprobar tras añadir** comprueba los nuevos de inmediato.

**Añadir un proxy** abre un formulario para un solo proxy con nombre, etiquetas y un enlace para cambiar la IP.

## Servidores SSH

Cualquier servidor SSH en el que puedas iniciar sesión sirve como proxy. Añádelo con **Añadir un proxy**, tipo SSH. **Iniciar sesión con** es **Contraseña** o **Clave privada**: pega una clave OpenSSH o PEM o elige el archivo, con su frase de contraseña si la tiene. La clave se guarda cifrada, igual que las contraseñas de los proxies.

Mirage comprueba la identidad del servidor antes de enviar ningún dato de acceso. Después de añadirlo, **Mostrar la clave del servidor** muestra su huella SHA256. Compárala con la que te dio tu proveedor y pulsa **Confiar en esta clave**. Si ya tienes la huella, escríbela en **Huella de la clave del servidor** al añadir el servidor. Hasta que la clave sea de confianza, los perfiles detrás del servidor no se inician.

Si más adelante el servidor muestra otra clave, los perfiles detrás de él dejan de conectarse y el formulario del proxy muestra la nueva clave. Pulsa **Confiar en la nueva clave** solo si tu proveedor sustituyó de verdad el servidor. Las páginas viajan por la conexión SSH como túneles TCP; los nombres se resuelven en el servidor y no se envía UDP.

## VPN: WireGuard y VLESS

**Añadir VPN (WireGuard, VLESS…)** en el menú **Añadir** acepta un archivo `.conf` de WireGuard, un enlace `vless://`, `vmess://`, `trojan://` o `ss://`, o un JSON de Xray con un solo outbound. Pégalo o usa **Abrir archivo…**. Antes de guardar, Mirage muestra el formato y el servidor, marca WireGuard y VLESS como **Recomendado** y los demás protocolos como **Experimental**, e indica las líneas del archivo que no ejecuta, como `PostUp`.

Cada perfil detrás de una VPN obtiene su propio túnel, sin permisos de administrador y sin cambiar la red del ordenador. Si el túnel se cierra, las conexiones del perfil se bloquean hasta reiniciarlo; nunca salen directas. Los archivos de OpenVPN y los que envían solo parte del tráfico por la VPN se rechazan con el motivo. Las claves de la VPN se guardan como las contraseñas de los proxies.

## Elegir un proveedor

Mirage funciona con cualquier proxy que tengas. De dónde sale el proxy lo decides tú, y es importante:

- Las IP residenciales y móviles suelen ser dispositivos domésticos y teléfonos de otras personas. Los buenos proveedores obtienen el consentimiento de sus dueños, les pagan y no dejan entrar tráfico en su red doméstica. Otros usan aplicaciones gratuitas que convierten teléfonos en proxies sin avisar, o televisores y routers infectados.
- Los sitios ven el tráfico del proxy como tuyo. Si una IP forma parte de una botnet, tus cuentas comparten su reputación.
- Pregunta al proveedor de dónde salen sus IP y cómo dan su consentimiento los dueños, si comprueba a sus clientes, cómo atiende las denuncias de abuso y dónde está registrado. Evita a los proveedores que no sepan responder.
- Los proxies de centro de datos y de ISP vienen de empresas de alojamiento y operadores, no de dispositivos de personas.

## Comprobar proxies

**Comprobar** y **Comprobar todos** miden la latencia y averiguan la IP de salida, su país y ciudad, y su tipo: residencial, móvil o de centro de datos. La columna de estado muestra **Funciona**, **Lento**, **No funciona** o **IP cambiada**.

La ubicación sale de una base de datos GeoIP local. **Descargar la base de datos GeoIP** la instala una sola vez (geolocalización de IP de DB-IP, CC BY 4.0). La comprobación en sí solo accede, a través del proxy, a servicios públicos de IP.

## Asignar a perfiles

Selecciona perfiles en la página **Perfiles** y elige **Asignar proxy…**. Elige un proxy para todos, o varios y **Repartir uno por perfil** para entregarlos por turnos. **Sin proxy** quita el proxy. Un perfil sin proxy usa la conexión, la zona horaria y el idioma de este ordenador.

Las cuentas detrás de una misma IP pueden quedar vinculadas. La autocomprobación avisa cuando un proxy lo comparten varios perfiles.

## Proxies móviles: cambiar la IP

Si un proxy tiene un enlace para cambiar la IP, **Cambiar IP** en su menú de la página **Proxies** abre ese enlace. Después Mirage muestra la nueva IP de salida.

Un proxy que no responde al iniciar un perfil tiene una oportunidad más antes de que se abra el navegador. Con un enlace de cambio de IP, Mirage abre el enlace y comprueba la nueva salida, porque a menudo un proxy móvil solo se ha quedado atascado en una mala IP. Sin enlace, o cuando otro perfil ya trabaja detrás del mismo proxy, Mirage no cambia la IP y vuelve a comprobar el proxy tras una breve pausa.

## Por dónde salió un perfil

La columna **Última IP de salida** de la página **Perfiles** muestra la dirección y el país del último arranque detrás de un proxy. Actívala en **Columnas**. Un icono de advertencia a su lado indica que el proxy ahora sale desde otra dirección: los sitios que recuerdan la IP de la cuenta verán un cambio en el próximo arranque. La Local API devuelve el mismo valor como `lastExit`.

## Eliminar y reemplazar

Al eliminar un proxy que usan perfiles, Mirage pregunta qué hacer con ellos. Pueden quedarse **Sin proxy**, o **Reemplazar en los perfiles por** otro proxy en un solo paso.

## Copiar como lista

**Copiar como lista** y **Copiar todo como lista** ponen los proxies en el portapapeles con el mismo formato de texto, para una copia de seguridad u otra herramienta. **Copiar usuario y contraseña** copia las credenciales de un proxy.
