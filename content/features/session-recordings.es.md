---
slug: "session-recordings"
title: "¿Cómo averiguar qué pasó en un perfil de navegador?"
description: "Mirage graba las páginas, peticiones de red, errores y la pantalla de un perfil, marca momentos con un atajo, mapea la API del sitio y convierte una grabación en escenario. Las grabaciones quedan cifradas en tu equipo."
answer: "Activa la grabación de un perfil en Mirage. Guarda las páginas abiertas, peticiones de red, errores, diálogos y capturas de pantalla, tanto si trabaja una persona como un script o un agente de IA. Marca momentos raros con un atajo, revisa la línea de tiempo, exporta HAR o convierte la grabación en escenario. Las grabaciones quedan cifradas en tu equipo."
updated: "2026-12-05"
order: 16
demo: "recording"
---

## ¿Cuándo sirve una grabación?

- Una cuenta fue restringida y quieres ver qué pasó antes.
- Un script o un agente de IA hizo algo inesperado.
- Necesitas mostrar un problema a un desarrollador o al soporte.
- Quieres saber qué peticiones envía la página de un sitio.

## ¿Cómo la activo?

1. Abre **Grabaciones** y usa **Añadir un perfil…** en **Grabar al iniciar**. **Añadir una plantilla…** graba todo perfil creado desde una plantilla.
2. Trabaja como siempre. El perfil muestra **Grabando**.
3. Pulsa **Ctrl+Shift+M** (**Cmd+Shift+M** en macOS) para marcar un momento. Se guarda una captura con la marca.

Las contraseñas y los números de tarjeta se enmascaran, y cada grabación se cifra con la clave de este dispositivo: solo se abre en el equipo que la hizo.

## ¿Qué hay en el reproductor?

| Pestaña | Muestra |
|---|---|
| Momentos | Probables puntos de inflexión, cada uno con por qué importa |
| Solicitudes, Conexiones | Peticiones de red y WebSockets, filtrados por dirección, método o estado |
| Actividad de la página | Mensajes de consola, errores y diálogos |
| Captura de pantalla, Reproducción de la página | Lo que había en pantalla; la repetición reconstruye una página desde su marcado grabado |
| Agente | Los pasos de un agente de IA, cuando trabajó uno en el perfil |
| API | Endpoints que llamó la página, agrupados y comparados entre grabaciones |

## ¿Qué es el mapa de la API?

Las peticiones se agrupan en endpoints por método, host y ruta, con los ids sustituidos por `{id}`, `{uuid}` y `{token}`. Cada endpoint lista sus llamadas, estados, parámetros y campos JSON. Las credenciales aparecen por nombre y tipo, nunca por valor. **Comparar con la grabación** muestra qué endpoints aparecieron, desaparecieron o cambiaron. **Guardar HAR** escribe [HAR 1.2](/blog/what-is-a-har-file/) para DevTools, con cookies y tokens ocultos salvo que los marques. **Guardar Markdown** escribe el mapa como texto, por ejemplo para un agente de IA.

## ¿Puedo seguir una lista de comprobación durante una grabación?

Sí. Carga desde un archivo JSON los eventos que quieres marcar en un sitio, y pulsa **Inicio** y **Fin** a medida que ocurre cada uno:

```json
{
  "programId": "my-shop",
  "version": 1,
  "title": "Checkout",
  "steps": [
    { "stepId": "sign-in", "title": "Sign in" },
    { "stepId": "add-to-cart", "title": "Add to cart" },
    { "stepId": "pay", "title": "Pay" }
  ]
}
```

## ¿Puede una grabación convertirse en automatización?

**Crear un escenario** convierte las páginas en pasos `open` y `waitUrl`, los clics en `click` y el texto escrito en pasos `fill` con variables. Las contraseñas nunca se trasladan. Las pestañas **TypeScript** y **Python** muestran los mismos pasos como código Playwright. Mira [escenarios sin código](/features/no-code-scenarios/).

## ¿Cuánto tiempo se guardan las grabaciones?

Tantos días como fijes, o hasta que las borres. Guía completa: [grabaciones](/docs/guides/recordings/).
