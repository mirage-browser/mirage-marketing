---
slug: "geo-qa-testing-with-browser-profiles"
title: "¿Cómo prueban los equipos de QA sitios locales por región?"
description: "Cómo verifica QA precios regionales, IVA, avisos de cookies, rutas CDN y resultados de búsqueda usando perfiles con proxy, zona horaria e idioma acordes."
answer: "Para probar precios regionales, impuestos, avisos de consentimiento y búsquedas con precisión, combina en un perfil aislado un proxy del país con zona horaria, Accept-Language y sesión acordes. Los equipos de QA mantienen un perfil por región para revisiones manuales y usan los mismos perfiles con Playwright en regresión."
updated: "2026-12-08"
published: "2026-12-08"
tags: ["automation", "qa"]
author: "Mirage Browser"
---

## ¿Por qué no basta con cambiar una VPN o la cabecera Accept-Language?

Los sitios modernos y las CDN combinan señales de red con señales del navegador antes de elegir una moneda, un idioma o un aviso legal. Una consulta geo-IP decide el enrutamiento por país en el borde de la CDN, mientras que JavaScript inspecciona `Intl.DateTimeFormat().resolvedOptions().timeZone`, `navigator.languages` y las cookies de consentimiento guardadas.

Cuando un tester activa una salida VPN en Alemania pero deja su navegador en `en-US` y con zona horaria de EE. UU., el sitio recibe señales contradictorias. El checkout puede mostrar euros con formato de fecha inglés o redirigir de vuelta a la tienda estadounidense al recargar. Un perfil regional de prueba mantiene alineados el proxy de salida, la zona horaria y el idioma para que la página se comporte tal como la ve un visitante local.

## ¿Qué debe incluir cada perfil regional de QA?

| Ajuste | Función en el QA regional | Cómo lo gestiona Mirage |
|---|---|---|
| Salida de proxy | Activa el enrutamiento geo de la CDN, la moneda local y el idioma de búsqueda | Conecta tu propio proxy HTTP o SOCKS5; Mirage verifica el país de salida |
| Zona horaria | Coincide con horarios de corte de envío, promociones y formato `Intl` | Se deriva automáticamente de la salida del proxy o se fija a mano |
| `Accept-Language` y locale | Controla redirecciones del servidor, textos de interfaz y formatos numéricos | Alineado con la región para que coincidan las cabeceras HTTP y `navigator.languages` |
| Cookies y almacenamiento | Prueba visitantes recurrentes, carritos guardados y avisos descartados | Se conservan en perfiles persistentes o se limpian con ejecuciones `--temporary` |

Mirage no vende proxies; los equipos de QA conectan sus propios endpoints corporativos o de prueba. Antes de empezar una ronda de pruebas, puedes abrir la [comprobación del navegador](/check/) dentro del perfil para confirmar que la región de IP, la zona horaria y las cabeceras de idioma coinciden.

## ¿Qué fallos de localización detectan los perfiles regionales aislados?

- **Reglas de moneda, IVA e impuestos**: verificar precios con IVA incluido en la UE frente a cálculo de impuestos en el pago en EE. UU., así como métodos de envío restringidos por código postal.
- **Avisos de cookies y consentimiento**: probar los avisos de aceptación previa (opt-in) del RGPD en Europa frente a los avisos de exclusión en California sin que cookies de otra región se filtren entre pestañas.
- **Enrutamiento CDN y redirecciones geográficas**: confirmar que los workers del borde envían al visitante al origen regional más cercano y respetan el selector manual de país guardado en cookies.
- **Resultados de búsqueda y fragmentos SERP regionales**: comprobar títulos localizados, etiquetas `hreflang` y posiciones locales desde la IP de salida del país objetivo.

## ¿Cómo ejecutan los equipos pruebas automatizadas en varios países?

Los testers manuales pueden abrir un perfil compartido del equipo como `QA - DE` o `QA - JP` con un clic. Para CI y regresiones nocturnas, los ingenieros de QA inician cada perfil regional a través de la Local API y conectan Playwright para correr la misma suite de verificación en cada país:

```ts
import { Mirage } from "@mirage-browser/sdk";

const mirage = new Mirage();
for (const name of ["QA - DE", "QA - UK", "QA - BR"]) {
  const profile = await mirage.profiles.find(name);
  const { browser, context } = await mirage.profiles.connect(profile!.id);
  const page = context.pages()[0] ?? (await context.newPage());
  await page.goto("https://example.com/pricing/");
  // comprobar símbolo de moneda, nota de IVA y estado del aviso de cookies
  await browser.close();
  await mirage.profiles.stop(profile!.id);
}
```

Cuando necesitas probar una primera visita limpia sin cookies previas, la [línea de comandos](/features/command-line/) incluye perfiles `--temporary` que borran su estado local automáticamente al cerrar el navegador.

## ¿Cómo comparten los equipos de QA evidencias de errores y entornos?

Guardar los perfiles regionales en un espacio compartido de Mirage permite que cada ingeniero reproduzca fallos exactamente bajo los mismos ajustes en lugar de copiar listas largas de flags de Chrome en los tickets. Cuando aparece un error de diseño o de checkout, la grabación Blackbox de Mirage captura páginas, clics y errores de red en un registro cifrado que puedes adjuntar a la incidencia.

## ¿Cuáles son los límites prácticos del geo QA basado en perfiles?

Mirage ofrece solo perfiles de escritorio, así que los viewports móviles específicos y los WebViews nativos siguen requiriendo dispositivos móviles o emuladores dedicados. El renderizado gráfico y de fuentes también depende de tu sistema operativo anfitrión, por lo que un perfil configurado para otro escritorio sigue siendo una aproximación. Prueba solo tus propios sitios o destinos donde tengas permiso explícito; consulta [QA y pruebas geográficas](/use-cases/qa-geo-testing/) para ver el flujo completo.

## ¿De dónde salen estos datos?

- [Cabecera HTTP Accept-Language, MDN Web Docs](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Accept-Language)
- [Intl.DateTimeFormat, MDN Web Docs](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/DateTimeFormat)
- [Emulación y pruebas de locale, documentación de Playwright](https://playwright.dev/docs/emulation)
