---
slug: "synchronizer"
title: "¿Cómo repetir las mismas acciones en muchas ventanas del navegador a la vez?"
seoTitle: "Repetir acciones en muchas ventanas del navegador"
description: "El sincronizador de Mirage repite clics, escritura, desplazamiento, páginas y pestañas de una ventana de perfil en muchas otras, con pausas aleatorias y una parada cuando una ventana no puede seguir."
answer: "Usa el sincronizador de Mirage. Inicia varios perfiles, elige una ventana principal y trabaja en ella: clics, escritura, desplazamiento, páginas y pestañas se repiten en las demás. Actúa dentro del núcleo del navegador, sin mover el ratón, así que las ventanas pueden estar en cualquier sitio. Cada ventana espera una pausa aleatoria, y la que se pierde se detiene."
updated: "2026-12-22"
order: 5
demo: "sync"
---

## ¿Qué repite el sincronizador?

Clics, escritura, desplazamiento, páginas abiertas y pestañas. Se pueden mezclar perfiles Firefox y Chrome en una sesión. Como la repetición ocurre dentro del núcleo del navegador, las ventanas no tienen que estar delante ni en el mismo lugar de la pantalla.

## ¿Cómo inicio una sesión?

1. Inicia dos o más perfiles.
2. Abre **Sincronizador**, marca los perfiles en **Ventanas** y elige la ventana **Principal**.
3. Si quieres, ordena las ventanas: **Cuadrícula** o **Cascada** en el monitor que elijas, luego **Organizar**. Las ventanas del mismo tamaño repiten el desplazamiento con más precisión.
4. En **Repetición**, fija el rango de pausa. Cada ventana espera una pausa aleatoria en ese rango antes de cada acción, para no actuar en el mismo instante.
5. Pulsa **Iniciar sincronización** y trabaja en la ventana principal.

Un pequeño panel muestra la ventana principal, el número de acciones y las ventanas que esperan, con **Pausar todas las ventanas**, **Mostrar ventanas** y **Detener**.

## ¿Y si una ventana no puede seguir?

Se pausa en lugar de hacer clic al azar. Esto no se puede desactivar. La ventana dice por qué espera: no encontró el elemento, una pestaña no se abrió, un diálogo necesita respuesta o el navegador rechazó la acción. Para cada ventana en espera eliges **Reintentar**, **Omitir paso**, **Reanudar** o **Excluir**.

## ¿Qué precisión tiene si las ventanas son distintas?

Lo medimos en nuestra propia página de prueba con 12 botones: seis clics en cada una de siete situaciones, en una pareja de perfiles Firefox y en otra de perfiles Chrome. Para comparar, miramos qué hay en las mismas coordenadas de la otra ventana en el momento del clic.

| La otra ventana | Mirage | Mismas coordenadas |
|---|---|---|
| Muestra la misma página | botón correcto, 12 de 12 | botón correcto, 10 de 12 |
| Tiene una página más estrecha | botón correcto, 12 de 12 | botón correcto, 2 de 12 |
| Está desplazada a otro punto | botón correcto, 12 de 12 | espacio vacío, 12 de 12 |
| Dibuja los botones con retraso | botón correcto, 12 de 12 | espacio vacío, 12 de 12 |
| Tiene otra pestaña delante | botón correcto, 12 de 12 | espacio vacío, 12 de 12 |
| Tiene un banner sobre los botones | en pausa, 12 de 12 | el banner, 12 de 12 |
| No tiene esa pestaña | en pausa, 12 de 12 | lugar equivocado, 10 de 12 |

Mirage no hizo ningún clic equivocado. Es una prueba pequeña y solo de clics: 22 de diciembre de 2026, Linux, perfiles Firefox 159 y Chrome 158, una página escrita por nosotros. No medimos otros productos y aún no la hemos hecho en Windows ni macOS.

## ¿Qué no repite?

- El clic derecho: el menú contextual se abre solo en la ventana principal.
- Arrastrar y soltar.
- La subida de archivos: elige el archivo en cada ventana.
- En los perfiles Chrome, los clics y el texto dentro de un marco de otro sitio, como un formulario de pago integrado o un captcha.

Si dirige Firefox y la sigue una ventana de Chrome, el clic repetido lleva el teclado a la ventana de Chrome. En una sesión mixta, elige un perfil Chrome como ventana principal.

## ¿Cómo escribo un texto distinto en cada ventana?

Usa **Texto para las ventanas**:

1. Haz clic en un campo de texto de la ventana principal.
2. Rellena un texto para cada ventana en **Por ventana**, o da una lista con un texto por línea y elige **En el orden de las ventanas** o **Al azar**. **Números aleatorios** crea un número para cada ventana.
3. Pulsa **Escribir el grupo 1**. **Grupos de texto** deja listos los textos del campo siguiente, y **Escribir en todas** envía un mismo texto a todas las ventanas.

Así rellenas un formulario con nombres, direcciones o búsquedas distintas en cada perfil.

## ¿Cuándo es el sincronizador la herramienta adecuada?

| Tarea | Mejor herramienta |
|---|---|
| La misma revisión manual en diez perfiles de clientes, hoy | Sincronizador |
| Los mismos pasos cada día, con horario | [Escenarios sin código](/features/no-code-scenarios/) |
| Lógica, datos de tus sistemas, cientos de perfiles | [SDK](/features/automation-sdk/) |
| Una tarea descrita con palabras | [Agente de IA](/features/ai-agents-mcp/) |

## ¿Cuántas ventanas puedo sincronizar?

Tu plan fija cuántas ventanas se pueden sincronizar a la vez; los límites actuales están en la [página de precios](/pricing/). El paso a paso está en la [guía del sincronizador](/docs/guides/synchronizer/).
