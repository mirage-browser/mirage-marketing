---
slug: "profile-warm-up"
title: "¿Cómo calentar un perfil de navegador nuevo?"
description: "El calentamiento de Mirage abre una lista de sitios en un perfil nuevo y los lee como una persona: desplazamiento, pausas, enlaces y avisos de cookies, en muchos perfiles y con horario."
answer: "Un perfil nuevo no tiene historial ni cookies, y los sitios lo tratan con más desconfianza. El calentamiento de Mirage abre una lista de sitios en el perfil y lee cada uno como una persona: se desplaza en cantidades variadas, hace pausas, mueve el ratón, sigue algunos enlaces y acepta avisos de cookies. Ejecútalo en muchos perfiles cada día."
updated: "2026-12-05"
order: 7
demo: "scenario"
---

## ¿Qué hace un calentamiento en un perfil?

En cada sitio:

- se desplaza en cantidades variadas con pausas, a veces hacia arriba;
- mueve el ratón;
- sigue algunos enlaces del mismo sitio;
- acepta el aviso de cookies, si lo permites.

Nunca sigue enlaces que cierran sesión, cancelan suscripciones, borran algo, abren una pestaña nueva o descargan un archivo. Un sitio que no abre se salta y la ejecución sigue.

## ¿Cómo configuro uno?

1. Abre **Automatización › Escenarios** y elige **Calentar**.
2. Elige un **Conjunto de sitios** por nicho, como noticias, compras, tecnología, Europa o Ucrania, o escribe **Mi lista**, un sitio por línea.
3. Fija cuánto tiempo quedarse en un sitio (un tiempo aleatorio entre dos números), **Enlaces por sitio** y **Aceptar avisos de cookies**. El diálogo muestra cuánto dura una ejecución.
4. Pulsa **Crear y elegir perfiles**, marca los perfiles y cuántos se ejecutan a la vez.
5. Añade un horario si el calentamiento debe repetirse, por ejemplo cada día.

## ¿Qué hay dentro del escenario de calentamiento?

Un [escenario](/features/no-code-scenarios/) normal construido sobre el paso `browse`. Puedes abrirlo y cambiarlo como cualquier otro:

```json
{
  "format": "mirage.scenario",
  "version": 1,
  "name": "Warm up: news",
  "steps": [
    { "type": "open", "url": "https://news.example" },
    { "type": "browse", "seconds": 40, "maxSeconds": 90, "links": 2, "acceptCookies": true },
    { "type": "open", "url": "https://weather.example" },
    { "type": "browse", "seconds": 30, "maxSeconds": 60, "links": 1, "acceptCookies": true }
  ]
}
```

`browse` funciona en cualquier escenario, así que una tarea tuya también puede incluir unos minutos de lectura normal.

## ¿Un calentamiento hace que un perfil sea de confianza?

No, y nadie puede prometerlo. Da a un perfil nuevo historial y cookies normales, para que parezca menos un navegador que apareció hace un minuto. Los sitios también valoran el dispositivo, la dirección, el comportamiento y la propia cuenta. Una [huella digital](/features/browser-fingerprints/) coherente y un [proxy](/features/proxy-manager/) adecuado importan al menos lo mismo. Lo vemos con detalle en [qué hace de verdad el calentamiento de un perfil](/blog/what-does-profile-warm-up-do/).

## ¿Puedo calentar perfiles desde un script?

Sí. Inicia el escenario de calentamiento desde la aplicación con horario, o escribe el mismo patrón de lectura con el [SDK](/features/automation-sdk/) y su entrada parecida a la humana:

```ts
const human = humanize(page);
await page.goto("https://news.example");
await human.scroll(900);
await human.scroll(-300);
```

## ¿Cómo sé que una ejecución de calentamiento falló?

Cada ejecución tiene un registro en **Ejecuciones recientes**. Un evento `scenario.failed` puede ir a tu [webhook](/features/webhooks/) o a [Telegram](/features/telegram-bot/).
