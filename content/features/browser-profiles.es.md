---
slug: "browser-profiles"
title: "¿Cómo mantener separados muchos perfiles de navegador?"
description: "Perfiles de navegador en Mirage: cada uno tiene su propia huella digital, cookies, almacenamiento, extensiones y proxy. Crea uno o mil, usa plantillas y muévelos a otro equipo."
answer: "En Mirage cada perfil es un navegador aparte con su propia huella digital, cookies, almacenamiento, extensiones y proxy, así que los sitios ven cada uno como otro equipo. Crea un perfil con un clic, cientos desde una plantilla o un CSV, ordénalos en carpetas y etiquetas y llévalos a otro equipo en un archivo cifrado."
updated: "2026-12-05"
order: 1
demo: "none"
---

## ¿Qué mantiene separado un perfil?

| Parte | Propia de cada perfil |
|---|---|
| Cookies, almacenamiento local, caché, historial | Sí |
| Huella del dispositivo: SO, pantalla, gráficos, fuentes, audio | Sí, un dispositivo real y coherente |
| Proxy, zona horaria, idioma, coordenadas | Sí, según la salida del proxy |
| Extensiones | Sí, desde una biblioteca común |
| Contraseñas guardadas, tareas, notas, páginas de inicio | Sí |

Nada se comparte entre dos perfiles salvo que lo copies tú.

## ¿Cómo creo perfiles?

- **Perfil rápido**: un clic, el SO de este equipo, sin proxy.
- **Crear perfil**: un formulario con nombre, navegador, SO y proxy. La carpeta, las etiquetas y el resto se ajustan después.
- **Perfil temporal**: se abre al instante y se borra con todos sus datos al cerrarlo. Útil para echar un vistazo a un sitio.
- **Crear varios…**: muchos perfiles a la vez. Nómbralos con un patrón, `Shop-{n:3}` da `Shop-001`, `Shop-002` y así sucesivamente, o crea un perfil por fila de un archivo CSV, TXT o XLSX con columnas de nombre, proxy, cookies, etiquetas y notas.

Un archivo para **Crear varios…** puede verse así:

```csv
name,proxy,tags,notes
Client A,socks5://user:pass@203.0.113.10:1080,client-a;eu,Main account
Client B,http://user:pass@203.0.113.11:8080,client-b;us,Ads preview
```

## ¿Qué es una plantilla?

Una plantilla guarda el navegador, el SO, la regla de proxy, los ajustes, las extensiones, la carpeta y las etiquetas para perfiles nuevos. **Guardar como plantilla** convierte un perfil existente en plantilla, sin sus cookies ni su historial. La regla de proxy puede ser **Proxies por etiqueta**: cada perfil nuevo recibe el proxy menos usado con esa etiqueta. Cada perfil creado desde una plantilla recibe igualmente su propio dispositivo.

## ¿Cómo trabajo con cientos de perfiles?

1. Filtra por **En ejecución**, **Favoritos**, **Sin proxy**, carpeta, etiqueta o estado.
2. Elige y ordena las **Columnas**, luego **Guardar vista**.
3. Selecciona perfiles y actúa sobre todos a la vez: iniciar, detener, abrir enlaces, cambiar carpeta, etiquetas, estado, color o proxy, darles dispositivos nuevos.
4. Si un cambio masivo fue un error, **Historial de acciones** guarda los últimos 7 días y **Deshacer** devuelve los valores anteriores.

**Proteger contra eliminación** mantiene un perfil importante fuera de la papelera, incluso cuando un script pide borrarlo.

## ¿Cómo muevo perfiles a otro equipo?

**Exportar a un archivo…** escribe los perfiles seleccionados en un archivo cifrado y genera su contraseña. Mirage no guarda la contraseña, así que cópiala de inmediato. **Importar** en el otro equipo pregunta por la carpeta, las etiquetas y los proxies, y avisa si allí ya existe un perfil con el mismo dispositivo, porque dos gemelos de un dispositivo son fáciles de vincular.

Para tener perfiles en varios equipos todo el tiempo, usa la [sincronización en la nube](/features/cloud-sync/) en lugar de archivos.

## ¿Qué pasa después de un cierre inesperado?

Si Mirage se cierra sin aviso, el siguiente inicio lista los perfiles que estaban abiertos. **Abrir de nuevo** los vuelve a abrir con sus pestañas, de cuatro en cuatro para no saturar el equipo.

## ¿Pueden los scripts crear perfiles?

Sí. Las mismas acciones están en el [SDK](/features/automation-sdk/) y en la [línea de comandos](/features/command-line/):

```sh
mirage profiles create "Client C" --os windows --folder Clients --tag eu --proxy PROXY_ID
mirage profiles list --folder Clients --tag eu
```

Los pasos completos están en la [guía de perfiles](/docs/guides/profiles/).
