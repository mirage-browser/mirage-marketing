---
slug: "no-code-scenarios"
title: "¿Cómo automatizar una tarea en el navegador sin escribir código?"
description: "Escenarios de Mirage: crea automatización de navegador con bloques o JSON, grábala a partir de tus propias acciones, ejecútala en muchos perfiles con horario y expórtala como código Playwright."
answer: "Crea un escenario en Mirage: pasos como abrir una página, rellenar un campo, pulsar un botón o leer un valor, hechos con bloques o grabados de lo que haces en un perfil. Ejecútalo en uno o muchos perfiles, con horario y entrada parecida a la humana. Un escenario no contiene código, así que un archivo recibido no daña tu equipo."
updated: "2026-12-05"
order: 6
demo: "scenario"
---

## ¿Cómo creo mi primer escenario?

1. Abre **Automatización › Escenarios** y elige **Escenario nuevo**.
2. Añade pasos con **Añadir paso**: páginas y pestañas, acciones, espera, datos y lógica.
3. Para un paso que actúa sobre un elemento, elige cómo encontrarlo: rol y nombre, etiqueta, placeholder, texto, test id o selector CSS.
4. Pulsa **Ejecutar**, elige un perfil y rellena las variables. **Sin ventana (headless)** ejecuta un perfil detenido en segundo plano.
5. Abre la ejecución en **Ejecuciones recientes** para leer su registro.

## ¿Cómo es un archivo de escenario?

El mismo escenario también es JSON, que puedes guardar en git o enviar a un colega:

```json
{
  "format": "mirage.scenario",
  "version": 1,
  "name": "Check order status",
  "variables": { "order": "10045" },
  "steps": [
    { "type": "open", "url": "https://shop.example/orders" },
    { "type": "fill", "target": { "label": "Order number" }, "value": "{{order}}" },
    { "type": "click", "target": { "role": "button", "name": "Find" } },
    { "type": "extract", "target": { "css": ".status" }, "into": "status" },
    { "type": "log", "message": "Order {{order}}: {{status}}" }
  ]
}
```

## ¿Qué pasos hay?

| Grupo | Pasos |
|---|---|
| Páginas y pestañas | `open`, `newTab`, `switchTab`, `closeTab`, `back`, `reload`, `browse` |
| Acciones | `click`, `fill`, `press`, `select`, `check`, `hover`, `scroll` |
| Espera | `wait`, `waitFor`, `waitUrl` |
| Datos | `extract`, `set`, `http`, `log` |
| Lógica | `if`, `repeat`, `forEach`, `stop` |

Las condiciones combinan `exists`, `visible`, `urlContains`, `equals` y `contains` con `not`, `all` y `any`. Una **Tabla de datos** importada desde CSV alimenta `forEach`, una fila por pasada.

## ¿Puedo grabar un escenario en lugar de crearlo?

Sí. **Grabar** en la tarjeta **Escenarios** abre un perfil; haz la tarea, pulsa **Listo**, y Mirage convierte las páginas en pasos `open` y `waitUrl`, los clics en `click` y el texto escrito en pasos `fill` con variables. Las contraseñas y los campos ocultos nunca se graban. Una [grabación de sesión](/features/session-recordings/) puede convertirse en escenario del mismo modo.

## ¿Cómo lo ejecuto en muchos perfiles o con horario?

En el diálogo **Ejecutar**, marca varios perfiles y fija **A la vez**. **Repetir** convierte la ejecución en un horario: cada N minutos, o ciertos días de la semana a una hora. Mirage debe estar abierto para que el horario se dispare. Un [webhook](/features/webhooks/) o el [bot de Telegram](/features/telegram-bot/) pueden avisarte cuando una ejecución falla.

## ¿Y si los bloques se me quedan cortos?

**Exportar** convierte un escenario en código Playwright para TypeScript o Python sobre el [SDK](/features/automation-sdk/), con la misma búsqueda de elementos y entrada parecida a la humana:

```sh
MIRAGE_API_KEY=mrg_... npx tsx check-order.ts "Client A"
```

La referencia completa de pasos está en la [guía de escenarios](/docs/automation/scenarios/). Para perfiles nuevos, mira el [calentamiento de perfiles](/features/profile-warm-up/). Antes de ejecutarlo en muchos perfiles, lee [qué cambia el calentamiento y qué no](/blog/what-does-profile-warm-up-do/).
