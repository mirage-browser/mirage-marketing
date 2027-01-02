// Spanish copy. Spanish carries every page but the legal texts and the waitlist and billing pages,
// which stay in English.
import type { LegalDoc } from "../lib/legal.js";
import type { ContentUi } from "./content.js";
import type { DemoStrings } from "./demos.js";
import type { LandingStrings } from "./landing.js";
import type { Strings, WaitlistPages } from "./strings.js";
import {
  count,
  FREE_CLOUD_PROFILES,
  FREE_PROFILES,
  PACK_GB,
  PACK_PROFILES,
  TRIAL_GB,
  trialDays,
} from "./plan-figures.js";

export const ES_STRINGS: Pick<Strings, "meta" | "nav" | "footer" | "legal"> = {
  meta: {
    title: "Mirage Browser: navegador antidetect con perfiles cifrados",
    description: `Perfiles de navegador aislados para equipos y automatización. Sincronización en la nube cifrada de extremo a extremo, ${count("es", FREE_PROFILES, { one: "perfil gratis", other: "perfiles gratis" })} con API y MCP para agentes de IA.`,
    ogLocale: "es_ES",
  },
  nav: {
    features: "Funciones",
    pricing: "Precios",
    faq: "Preguntas",
    download: "Descargar",
    telemetry: "Qué envía la app",
    roadmap: "Hoja de ruta",
    support: "Soporte",
    docs: "Documentación",
    docsShort: "Docs",
    security: "Seguridad",
    join: "Unirse a la lista de espera",
    downloadFree: "Descargar gratis",
    language: "Idioma",
    languageName: "Español",
    skip: "Saltar al contenido",
  },
  footer: {
    tagline:
      "Navegador multiperfil para equipos: perfiles aislados, cifrado de extremo a extremo y automatización controlada.",
    telegram: "Novedades y chat en Telegram",
    about: "Sobre el proyecto",
    legal: "Legal",
    product: "Producto",
    contact: "Contacto",
    rights: "Mirage Browser",
    trademarks:
      "Firefox es una marca de la Mozilla Foundation. Los demás nombres de productos son marcas de sus dueños. Mirage Browser no está afiliado ni respaldado por ellos.",
    draft: "Borrador",
    version: "Versión",
    updated: "Actualizado",
    draftNote: "Este documento es un borrador y puede cambiar antes de la beta pública.",
    consentText:
      "Este sitio cuenta las visitas sin cookies. ¿Podemos usar también Google Analytics, que instala cookies, para ver cómo se usa el sitio?",
    consentAllow: "Permitir",
    consentDeny: "No, gracias",
    consentSettings: "Configuración de cookies",
  },
  legal: {
    privacy: "Política de privacidad",
    aup: "Política de uso aceptable",
    terms: "Términos del servicio",
    refunds: "Política de reembolsos",
    dpa: "Anexo de Tratamiento de Datos",
    "open-source": "Código abierto",
  } satisfies Record<LegalDoc, string>,
};

export const ES_LANDING: Pick<LandingStrings, "nav" | "tour"> = {
  nav: { main: "Principal", menu: "Menú" },
  tour: {
    label: "Pantallas de la aplicación Mirage Browser",
    note: "Pantallas de la versión actual con datos de demostración, no una maqueta.",
    theme: { label: "Tema de la aplicación", dark: "Oscuro", light: "Claro" },
    kicker: "Dentro de la aplicación",
    title: "Aquí es donde vas a trabajar",
    lead: "Pantallas reales de la versión actual. Nombres, proxies y direcciones son datos de demostración.",
    screens: {
      profiles: {
        title: "Perfiles",
        text: "Cada perfil es un navegador aparte: carpetas, etiquetas, estado, su proxy con el país de salida y una nota de coherencia.",
      },
      editor: {
        title: "Editor de perfil",
        text: "Todo sobre el perfil en una pantalla: nombre, carpeta, estado, etiquetas, notas y páginas de inicio, junto a lo que verán los sitios.",
      },
      fingerprint: {
        title: "Huella digital",
        text: "El dispositivo sale de una base de dispositivos reales, así que user agent, plataforma, pantalla, hilos de CPU y gráficos encajan entre sí.",
      },
      proxies: {
        title: "Proxies",
        text: "Pega una lista en cualquier formato habitual: Mirage comprueba cada proxy y muestra la ciudad de salida, el tipo de IP y la latencia.",
      },
      bulk: {
        title: "Acciones en bloque",
        text: "Selecciona perfiles y actúa sobre todos a la vez: abrir, detener, mover, cambiar el proxy, etiquetar o eliminar.",
      },
      scenarios: {
        title: "Escenarios",
        text: "Los escenarios sin código abren páginas, rellenan campos, leen valores y repiten pasos en cualquier perfil.",
      },
      agents: {
        title: "Agentes de IA",
        text: "Los agentes de IA solo usan perfiles con una política, y los pagos, las contraseñas y la concesión de acceso siempre te esperan.",
      },
    },
    rows: [
      {
        title: "Cientos de perfiles en una tabla",
        text: "Carpetas, etiquetas, estados y favoritos separan clientes y proyectos. La columna de proxy muestra el país de salida, y la nota de coherencia avisa antes de que un sitio note una incoherencia.",
      },
      {
        title: "Huella de un dispositivo real",
        text: "Mirage usa un dispositivo grabado, así que user agent, plataforma, pantalla y gráficos concuerdan. Zona horaria e idioma siguen la salida del proxy, y el resumen de la derecha muestra lo que verá un sitio.",
      },
      {
        title: "Proxies comprobados antes de abrir",
        text: "Pega proxies HTTP o SOCKS5 una vez. Cada uno se comprueba en latencia, IP de salida, ciudad y tipo, y la lista muestra cuántos perfiles lo usan.",
      },
      {
        title: "La rutina, en escenarios",
        text: "Graba los pasos o créalos sin código, ejecútalos en un perfil o en muchos, y también desde la API, la CLI o el SDK.",
      },
      {
        title: "Agentes de IA con tus reglas",
        text: "Claude, Cursor y otros clientes MCP solo trabajan en los perfiles que permitiste. Gastar dinero, escribir contraseñas y conceder acceso siempre esperan tu respuesta.",
      },
      {
        title: "Una acción para muchos perfiles",
        text: "Selecciona tantos perfiles como quieras para abrir, detener, mover a una carpeta, cambiar el proxy o etiquetarlos en un paso.",
      },
    ],
    alt: {
      profiles: "Mirage Browser: la lista de perfiles con carpetas, etiquetas, proxies y notas de coherencia",
      editor: "Mirage Browser: el editor de perfil",
      fingerprint: "Mirage Browser: la pestaña de huella digital de un perfil",
      editorProxy:
        "Mirage Browser: la pestaña de proxy de un perfil con el lugar que el perfil va a declarar",
      proxies: "Mirage Browser: la lista de proxies con ubicación, tipo de IP y estado",
      bulk: "Mirage Browser: tres perfiles seleccionados y la barra de acciones en bloque",
      scenarios: "Mirage Browser: la lista de escenarios",
      api: "Mirage Browser: la API local y las claves de API",
      agents: "Mirage Browser: políticas de agentes para cada perfil",
      templates: "Mirage Browser: plantillas de perfil",
      palette: "Mirage Browser: la paleta de comandos",
      integrations: "Mirage Browser: webhooks y el bot de Telegram",
      quickstart: "Mirage Browser: el inicio rápido para la CLI, TypeScript y Python",
      recordings: "Mirage Browser: ajustes de grabación",
    },
  },
};

export const ES_CONTENT: Partial<ContentUi> = {
  check: {
    noscript: "Esta prueba lee valores con JavaScript. Actívalo en esta página para ver el resultado.",
    summaryTitle: "¿Coinciden los valores?",
    tzRow: "Zona horaria del navegador y zona horaria de la dirección IP",
    rtcRow: "Dirección pública de WebRTC y dirección IP",
    reading: "Leyendo…",
    match: "Coinciden",
    mismatch: "Difieren",
    unknown: "Datos insuficientes",
    runAgain: "Comprobar de nuevo",
    learnMore: "Más información",
    unavailable: "No disponible en este navegador",
    ipUnavailable: "No se pudo obtener la dirección. Inténtalo más tarde.",
    ipZone: "zona horaria {zone}",
    fontsFound: "{n} fuentes de la lista de prueba",
    cores: "{n} núcleos de procesador",
    memory: "unos {n} GB de memoria",
    hash: "hash",
    rtcNone: "WebRTC no devolvió direcciones",
    rtcPublic: "pública",
    rtcLocal: "local",
    dnsNone: "Ningún resolver llegó a nuestro servidor DNS a tiempo. Vuelve a ejecutar la comprobación.",
  },
  useCasesTitle: "¿Para qué usan los equipos Mirage Browser?",
  useCasesDescription:
    "Cómo agencias, tiendas online, equipos de QA, equipos de datos y desarrolladores de agentes de IA trabajan con perfiles de navegador separados en Mirage Browser.",
  useCasesLead:
    "Cada página describe un tipo de trabajo: el problema, cómo lo resuelven los perfiles separados, qué cubre el plan gratuito y dónde están los límites.",
  blogTitle: "Blog de Mirage Browser",
  blogDescription:
    "Explicaciones claras sobre perfiles de navegador, huellas digitales, proxies y las reglas que los rodean, del equipo que hace Mirage Browser.",
  blogLead:
    "Explicaciones claras sobre perfiles de navegador, huellas digitales y proxies, y sobre las reglas que los rodean.",
  blogAll: "Todos los temas",
  blogRss: "Feed RSS",
  changelogNav: "Novedades",
  changelogTitle: "Novedades de Mirage Browser",
  changelogDescription:
    "Un resumen mensual de lo que cambió en Mirage Browser: nuevas funciones, correcciones y el estado de los núcleos del navegador.",
  changelogLead:
    "Un resumen al mes de lo que cambió en la app. Los números de versión empiezan con la beta pública.",
  coreStatus: {
    title: "Núcleo del navegador",
    core: "Núcleo basado en Firefox",
    stable: "Firefox estable actual",
    released: "Firefox {major}, publicado el {date}",
    releasesBehind: "Versiones de Firefox de retraso",
    daysBetween: "Días entre los dos lanzamientos",
    noVersion:
      "No se pudo leer la versión del núcleo en nuestro servidor de actualizaciones cuando se generó esta página.",
    noGap:
      "No se pudieron leer en Mozilla las fechas de lanzamiento de Firefox cuando se generó esta página, por eso no se muestra el retraso.",
    checked:
      "La versión del núcleo viene de nuestro servidor de actualizaciones; las versiones y fechas de Firefox vienen de Mozilla. Comprobado el {date}.",
  },
  blogRelated: "Sigue leyendo",
  blogFilterLabel: "Filtrar artículos por tema",
  blogClusters: {
    fingerprints: {
      title: "Huellas digitales y señales del navegador",
      lead: "Qué leen los sitios de Canvas, WebGL, fuentes, audio, TLS y cabeceras, y por qué importa la coherencia.",
      cta: "Comprueba las señales de tu navegador",
    },
    proxies: {
      title: "Proxies, DNS y fugas de red",
      lead: "Protocolos, tipos de IP, fugas de WebRTC, DNS e IPv6, y cómo probar un proxy antes de abrir un perfil.",
      cta: "Cómo Mirage comprueba y aísla proxies",
    },
    "ai-agents": {
      title: "Agentes de IA y MCP",
      lead: "Conecta Claude, Cursor o Codex a perfiles aislados con dominios permitidos, aprobaciones y registro.",
      cta: "Explorar agentes de IA y MCP",
    },
    automation: {
      title: "Automatización, Docker y QA",
      lead: "Playwright, WebDriver BiDi, contenedores, webhooks, depuración con HAR y pruebas geográficas reproducibles.",
      cta: "Explorar la API local, el SDK y la CLI",
    },
    "security-teams": {
      title: "Seguridad, cifrado y equipos",
      lead: "Sincronización cifrada de extremo a extremo, roles, bajas de colaboradores, extensiones y marco legal.",
      cta: "Ver la arquitectura de seguridad",
    },
    choosing: {
      title: "Arquitectura, migración y elección",
      lead: "Motores Firefox y Chromium, actualizaciones de versión, sincronizador de ventanas y traslado de perfiles.",
      cta: "Comparar navegadores antidetect",
    },
  },
  published: "Publicado el {date}",
  compareNav: "Comparativas",
  useCasesNav: "Casos de uso",
  blogNav: "Blog",
  featuresNav: "Funciones",
  featuresTitle: "¿Qué hace Mirage Browser?",
  featuresDescription:
    "Cada parte de Mirage Browser en su propia página: perfiles, huellas digitales, proxies, motores, sincronizador, escenarios, agentes de IA, SDK, CLI, webhooks, Telegram, Docker, sincronización en la nube, equipos y grabaciones.",
  featuresLead: "Cada parte de la app en su propia página: qué hace, cómo usarla, con ejemplos para copiar.",
  copy: "Copiar",
  copied: "Copiado",
  inApp: "En la app",
  inAppNote: "Pantallas de la versión actual con datos de demostración, no una maqueta.",
  updated: "Actualizado el {date}",
  cta: "Unirse a la lista de espera",
  ctaNote: "Mirage Browser está en desarrollo. La alfa cerrada se abre primero para la lista de espera.",
  packagesNote:
    "El SDK, la línea de comandos y la imagen de Docker de Mirage aún no están publicados: no están en npm, PyPI ni en el registro de imágenes. El código de esta página muestra cómo funcionarán.",
  checkNav: "Prueba del navegador",
};

export const ES_DEMOS: DemoStrings = {
  fingerprint: {
    title: "Monte un dispositivo coherente",
    lead: "Elija dónde sale el proxy y en qué sistema corre el perfil. Mirage reúne valores de un único dispositivo real, y aquí aparecen junto a lo que dice ahora su propio navegador.",
    country: "Salida del proxy",
    os: "Sistema",
    another: "Otro dispositivo",
    columns: { value: "Valor", profile: "Perfil de Mirage", yours: "Su navegador ahora" },
    rows: {
      zone: "Zona horaria",
      language: "Idiomas",
      platform: "Plataforma",
      screen: "Pantalla",
      gpu: "Gráficos (WebGL)",
      fonts: "Fuentes",
    },
    differs: "no coincide con el país del proxy",
    note: "Los valores de su navegador se leen en esta página y no van a ninguna parte. Un sitio los compara de la misma forma.",
    countries: {
      DE: "Alemania",
      GB: "Reino Unido",
      US: "Estados Unidos",
      BR: "Brasil",
      JP: "Japón",
      UA: "Ucrania",
    },
  },
  policy: {
    title: "Fije los límites de un agente de IA",
    lead: "La política del perfil decide cada paso que da un agente por MCP. Cambie la política y vea qué pasa con los mismos seis pasos.",
    interact: "Puede hacer clic y escribir",
    domains: "Dominios permitidos",
    otherwise: "Otros dominios",
    classes: "Acciones",
    decisions: { allow: "Permitir", ask: "Preguntar", deny: "Denegar" },
    classNames: { SEND: "Enviar mensajes", DOWNLOAD: "Descargar archivos", SPEND: "Pagos" },
    always: "siempre pregunta",
    steps: [
      "Leer shop.example/orders",
      "Pulsar “Seguir pedido” en shop.example",
      "Abrir news.example",
      "Enviar un mensaje en mail.example",
      "Descargar invoice.pdf de shop.example",
      "Pagar el pedido en shop.example",
    ],
    result: "Qué obtiene el agente",
    outcome: { allow: "Permitido", ask: "Le pregunta antes", deny: "Denegado" },
    note: "Los pagos, las contraseñas guardadas y la concesión de acceso siempre necesitan su aprobación, diga lo que diga la política. El agente nunca ve contraseñas.",
  },
};

/** The main pages, the roadmap and the telemetry list in Spanish. */
export const ES_MAIN: Omit<Strings, "meta" | "nav" | "footer" | "legal" | "pages"> = {
  hero: {
    badge: "En desarrollo · alfa cerrada pronto",
    title: "Navegador antidetect para cientos de perfiles. Las claves solo las tienes tú.",
    agentQa:
      "Tu agente de IA te ayuda a probar tu propio producto. Tú decides qué sitios puede visitar y qué puede hacer, y compruebas el resultado en una captura de pantalla.",
    agentGuide: "Cómo supervisar a un agente en el navegador",
    lead: `Mirage Browser es un navegador antidetect para equipos y automatización: perfiles aislados sobre un núcleo basado en Firefox, sincronización en la nube con cifrado de extremo a extremo, un plan gratuito con ${count("es", FREE_PROFILES, { one: "perfil", other: "perfiles" })}, y API y servidor MCP para agentes de IA desde el primer día.`,
    primary: "Unirse a la lista de espera",
    secondary: "Ver precios",
    note: "Primero macOS y Linux, Windows después. Solo hace falta un email.",
  },
  features: {
    title: "Hecho para equipos que gestionan muchos clientes, tiendas y proyectos",
    items: [
      {
        title: "No podemos leer tus perfiles",
        text: "Cookies, huellas digitales, proxies y notas se cifran en tu dispositivo antes de llegar a la nube. Nuestros servidores guardan texto cifrado y nunca tienen las claves.",
      },
      {
        title: "Un plan gratuito con el que se puede trabajar",
        text: `${count("es", FREE_PROFILES, { one: "perfil", other: "perfiles" })}, ${FREE_CLOUD_PROFILES} de ellos en la nube, la API y el MCP. Pagas por la escala, no por funciones básicas.`,
      },
      {
        title: "Automatización desde el primer día",
        text: "Local API, Playwright, SDK y CLI en todos los planes. Abre, controla y cierra perfiles desde tus propios scripts.",
      },
      {
        title: "Agentes de IA con límites",
        text: "Conecta agentes por MCP con una política por perfil: sitios permitidos, acciones que necesitan tu aprobación y ningún acceso a contraseñas.",
      },
      {
        title: "Sincronizador a nivel de motor",
        text: "Repite las acciones de una ventana en decenas de perfiles, integrado en el núcleo del navegador y no añadido como extensión.",
      },
      {
        title: "Grabador de sesiones Caja negra",
        text: "Mira después qué pasó en un perfil: un registro cifrado de páginas, clics y errores de red, guardado donde tú elijas.",
      },
    ],
  },
  how: {
    title: "De la instalación a un perfil funcionando en un minuto",
    steps: [
      {
        title: "Instala, sin cuenta",
        text: "Mirage funciona sin conexión desde el primer inicio. Los perfiles locales nunca salen de tu equipo.",
      },
      {
        title: "Crea y abre un perfil",
        text: "Elige una plantilla o usa la huella generada: pantalla, fuentes, WebGL y zona horaria coinciden entre sí y con tu proxy.",
      },
      {
        title: "Añade la nube cuando la necesites",
        text: "Inicia sesión para sincronizar perfiles entre equipos y compartirlos con tu equipo. Antes se cifran en tu dispositivo.",
      },
    ],
  },
  who: {
    title: "Hecho para",
    items: [
      {
        title: "Agencias",
        text: "Cuentas de clientes separadas, roles por carpeta, perfiles compartidos sin pasarse contraseñas.",
      },
      {
        title: "E-commerce y marketplaces",
        text: "Un navegador estable y separado para cada tienda y cuenta de vendedor.",
      },
      {
        title: "Marketing de afiliados y compra de medios",
        text: "Campañas de cada cliente separadas, un proxy por perfil y el sincronizador para el trabajo repetido.",
      },
      {
        title: "Automatización y agentes de IA",
        text: "Playwright, SDK, CLI y MCP, con políticas que mantienen a los agentes dentro de los límites que marques.",
      },
      {
        title: "Pruebas y QA",
        text: "Mira un sitio como lo ven visitantes de otros dispositivos, idiomas y regiones.",
      },
    ],
  },
  compare: {
    title: "Más barato para equipos, sin letra pequeña",
    lead: "Ejemplo: 100 perfiles en la nube para un equipo de tres personas, al mes.",
    product: "Producto",
    price: "Precio al mes",
    mirage: ["Mirage Browser", "29 $ (Team: 300 perfiles en la nube, 3 puestos incluidos)"],
    note: "Los precios de la competencia salen de sus páginas públicas de precios de diciembre de 2026 y pueden cambiar.",
  },
  pricing: {
    title: "Precios",
    metaDescription: `Planes y límites de Mirage Browser: plan gratuito con ${count("es", FREE_PROFILES, { one: "perfil", other: "perfiles" })}, Pro con perfiles ilimitados, Team y Agency, puestos, complementos, pago en cripto.`,
    lead: `Free cubre ${count("es", FREE_PROFILES, { one: "perfil", other: "perfiles" })} y todo lo que necesitas para trabajar por tu cuenta. Pagas por escala: más perfiles, nube, personas y navegadores en paralelo. Precios preliminares; se fijan antes de la beta pública.`,
    perMonth: "/ mes",
    yearly: "facturación anual",
    onRequest: "Bajo pedido",
    rows: {
      profiles: "Perfiles, locales y en la nube",
      cloud: "de ellos en la nube (E2E)",
      members: "Puestos incluidos",
      creations: "Perfiles nuevos al mes",
      workspaces: "Espacios de trabajo",
      api: "Navegadores API/MCP en paralelo",
      storage: "Almacenamiento en la nube",
      syncUpload: "Subida de sincronización al mes",
      maxProfile: "Perfil en la nube más grande",
      syncWindows: "Ventanas sincronizadas",
      trash: "La papelera guarda perfiles borrados",
      roles: "Roles y permisos personalizados",
    },
    unlimited: "Ilimitado",
    days: "{n} días",
    yes: "Sí",
    no: "No",
    trial: `Con el email confirmado, activa Team durante ${trialDays("es")} en Ajustes → Plan y facturación: una vez por dirección y sin tarjeta. Durante la prueba la nube guarda ${TRIAL_GB} GB, como en Pro.`,
    allLimits: "Todos los límites, complementos y pagos",
    addonsTitle: "Complementos",
    addonsLead: "Añade capacidad a un plan de pago sin pasar al siguiente.",
    addon: "Complemento",
    addonPrice: "Precio",
    addonPlans: "Planes",
    addons: {
      cloud_profiles_50: `+${count("es", PACK_PROFILES, { one: "perfil en la nube", other: "perfiles en la nube" })} y +${PACK_GB} GB de almacenamiento`,
      api_browsers_50: "+50 navegadores API/MCP en paralelo",
      workspace_1: "+1 espacio de trabajo de equipo",
      seat_1: "+1 puesto (una persona en todos tus espacios de equipo)",
    },
    addonCap: "Hasta {n} en {plan}: con {n}, {next} ya sale más barato.",
    limitsTitle: "Todos los límites por plan",
    payForTitle: "Qué pagas",
    payForLead:
      "Free incluye todo lo que necesitas para trabajar por tu cuenta. Los planes de pago te dan espacio para crecer, y Team añade personas y roles propios.",
    payFor: [
      {
        title: "Perfiles",
        text: "Free admite {free} perfiles. Los planes de pago no limitan los perfiles guardados en tu equipo.",
      },
      {
        title: "Nube",
        text: "Un perfil en la nube va cifrado de extremo a extremo y se sincroniza entre tus dispositivos y tu equipo. Los planes cambian en cuántos perfiles en la nube y cuántos gigabytes caben.",
      },
      {
        title: "Personas",
        text: "Un puesto es una persona en todos tus espacios de equipo, en hasta {devices} dispositivos a la vez. Los puestos extra son un complemento.",
      },
      {
        title: "Automatización",
        text: "Navegadores en paralelo que la API, el SDK, Playwright o un agente de IA por MCP pueden abrir a la vez.",
      },
    ],
    freeAll:
      "En todos los planes: API local, SDK, CLI, Playwright, MCP, el sincronizador de ventanas, plantillas, extensiones, la autocomprobación, la importación desde otros navegadores y el asistente con tu propia clave de IA.",
    groups: {
      profiles: "Perfiles",
      cloud: "Nube",
      team: "Equipo",
      automation: "Automatización",
      history: "Historial",
    },
    payTitle: "Cómo funciona el pago",
    steps: [
      {
        title: "Empieza gratis",
        text: "Cada cuenta nueva empieza en Free. Cuando quieras, activa {trial} días de Team en la app, sin tarjeta. Al terminar, la cuenta vuelve sola a Free y no se cobra nada.",
      },
      {
        title: "Elige un plan en la aplicación",
        text: "En Ajustes → Plan y facturación elige un plan, un año o 3 meses y complementos. Necesitas una cuenta de Mirage con el email confirmado.",
      },
      {
        title: "Paga en cripto",
        text: "El pago va por NOWPayments en USDT u otra moneda. El plan se activa cuando la red confirma el pago, normalmente en 30 minutos. El pago con tarjeta llegará más adelante.",
      },
      {
        title: "Renueva cuando quieras",
        text: "Un plan no se renueva solo, salvo que actives la renovación desde tu saldo de Mirage. Te escribimos desde {reminder} días antes del final. Paga otra vez y el nuevo periodo empieza donde acaba el actual.",
      },
      {
        title: "Cambia de plan",
        text: "Una subida empieza al momento y pagas el precio nuevo menos la parte sin usar del periodo actual. Una bajada empieza cuando termina el periodo pagado.",
      },
      {
        title: "Si no pagas",
        text: "Tras el final conservas el plan {grace} días más. Luego la cuenta pasa a Free: no se borra nada de inmediato y los perfiles en la nube por encima del nuevo límite se pueden descargar durante {overlimit} días.",
      },
    ],
    card: {
      choose: {
        title: "Elige un plan en la aplicación",
        text: "En Ajustes → Plan y facturación elige un plan, complementos y el periodo: un mes o un año con tarjeta, 3 meses o un año en cripto. Necesitas una cuenta de Mirage con el email confirmado.",
      },
      pay: {
        title: "Paga con tarjeta o en cripto",
        text: "Los pagos con tarjeta pasan por Paddle, que vende el plan como merchant of record: añade el impuesto sobre ventas o el IVA de tu país y te envía el recibo. Las cripto pasan por NOWPayments en USDT u otra moneda y cuentan cuando la red confirma el pago, normalmente en 30 minutos.",
      },
      extend: {
        title: "Renovación",
        text: "Un plan pagado con tarjeta se renueva solo al final de cada periodo hasta que desactives la renovación en la aplicación; en el portal de cliente de Paddle cambias la tarjeta y descargas las facturas. Un plan pagado en cripto solo se renueva desde tu saldo de Mirage, si lo activas; te escribimos desde {reminder} días antes del final.",
      },
      refundsText:
        "El primer pago se reembolsa en un plazo de 14 días: a la tarjeta de la que vino, o en USDT menos la comisión de la red. Detalles en la",
    },
    payStatus: "Los pagos se abren con la beta pública. Hasta entonces no se cobra nada.",
    refunds: "Política de Reembolsos",
    refundsText:
      "El primer pago se reembolsa en un plazo de 14 días, en USDT menos la comisión de la red. Detalles en la",
  },
  faq: {
    title: "Preguntas",
    items: [
      {
        q: "¿Es legal?",
        a: "Sí. Gestionar varias cuentas, probar sitios web y proteger tu privacidad son actividades legítimas. El fraude, el robo de cuentas, el spam y otros abusos están prohibidos por nuestra Política de Uso Aceptable, y cerramos las cuentas que la incumplen.",
      },
      {
        q: "¿Qué motor de navegador usa Mirage?",
        a: "El núcleo principal está basado en Firefox, construido sobre el proyecto de código abierto Camoucat (antes Camoufox), que cambia los valores de la huella dentro del motor y no con scripts en la página. Un núcleo Chromium construido igual está en desarrollo.",
      },
      {
        q: "¿Podéis ver lo que hago en los perfiles?",
        a: "No. El tráfico de navegación va directo o por tu proxy, nunca por nosotros, y los perfiles en la nube están cifrados de extremo a extremo. Los informes de fallos solo se envían si los activas y, antes de enviarse, se limpian de direcciones, rutas y datos de proxy en tu dispositivo.",
      },
      {
        q: "¿Necesito una cuenta?",
        a: "No. La app funciona totalmente sin conexión con perfiles locales. La cuenta solo hace falta para la sincronización en la nube y los equipos.",
      },
      {
        q: "¿Puedo pasarme desde Dolphin u otro navegador?",
        a: "Sí. Mirage trae perfiles de Dolphin Anty y AdsPower con sus proxies, cookies, carpetas y etiquetas, y muestra antes qué cambia cuando el motor es distinto.",
      },
      {
        q: "¿Cuándo puedo probarlo?",
        a: "La alfa cerrada se abre primero para quienes están en la lista de espera. Apúntate y te enviaremos una invitación por email.",
      },
    ],
  },
  waitlist: {
    title: "Unirse a la lista de espera",
    lead: "Las invitaciones a la alfa van primero a la lista de espera. Un email de confirmación y después solo noticias del lanzamiento. Date de baja cuando quieras.",
    email: "Email",
    emailPlaceholder: "tu@ejemplo.com",
    useCase: "¿Para qué usarás Mirage? (opcional)",
    useCaseNone: "Prefiero no decirlo",
    useCases: {
      agency: "Agencia: cuentas de clientes",
      ecommerce: "E-commerce y marketplaces",
      affiliate: "Marketing de afiliados y compra de medios",
      automation: "Automatización y agentes de IA",
      privacy: "Privacidad",
      qa: "Pruebas y QA",
      other: "Otra cosa",
    },
    submit: "Unirme",
    sending: "Enviando…",
    share: "Enviar el enlace a un amigo",
    shareCopied: "Enlace copiado",
    consent: "Al unirte aceptas recibir emails sobre Mirage Browser. Consulta la",
    privacyLink: "Política de Privacidad",
    platform: "¿Para qué sistema necesitas la versión?",
    platforms: {
      macos: {
        name: "macOS",
        requirement: "12 o posterior, Apple silicon e Intel",
        note: "Versión alfa para macOS como DMG. El enlace y su checksum SHA-256 llegan con la invitación.",
      },
      linux: {
        name: "Linux",
        requirement: "Ubuntu 22.04 o posterior, x64",
        note: "Versión alfa para Linux como AppImage o DEB. El enlace y su checksum SHA-256 llegan con la invitación.",
      },
      windows: {
        name: "Windows",
        requirement: "10 y 11, x64 · después",
        note: "Windows llega después de macOS y Linux, cuando su versión esté firmada. Le escribiremos cuando esté lista; todavía no hay nada que instalar.",
      },
    },
    success: "Revisa tu bandeja de entrada: te hemos enviado un enlace de confirmación.",
    errors: {
      invalid: "Esa dirección de email no parece correcta.",
      bot: "La comprobación anti-bots ha fallado. Recarga la página e inténtalo de nuevo.",
      check_again:
        "La comprobación anti-bots ha fallado. Repítela encima del botón y envía de nuevo el formulario.",
      check_first:
        "Falta un paso: completa la comprobación anti-bots encima del botón. Después el formulario se envía solo.",
      check_blocked:
        "La comprobación anti-bots no ha terminado. Si no se repite sola, desactiva el bloqueador en esta página y recárgala, o escribe a {contact}.",
      mail_failed: "No hemos podido enviar el email. Inténtalo de nuevo en unos minutos.",
      not_configured: "La lista de espera abre muy pronto. Vuelve en uno o dos días.",
      network: "Error de red. Inténtalo de nuevo.",
    },
  },
  support: {
    title: "Soporte",
    metaDescription:
      "Cómo obtener ayuda con Mirage Browser: centro de ayuda, email de soporte, chat de la comunidad y tiempos de respuesta.",
    lead: "La mayoría de las respuestas está en el centro de ayuda. Si la tuya no está, escríbenos: un email con los datos de abajo suele resolverse en una sola respuesta.",
    helpTitle: "Centro de ayuda",
    helpText: "Problemas al iniciar, falsos positivos del antivirus, dónde se guardan tus datos.",
    commonTitle: "Problemas frecuentes (en inglés)",
    helpLink: "Abrir el centro de ayuda",
    channelsTitle: "Canales y tiempos de respuesta",
    channel: "Canal",
    who: "Para",
    response: "Respuesta",
    rows: {
      email: ["Email de soporte", "Todos", "1 día laborable en Pro y superiores, 3 días laborables en Free"],
      chat: ["Chat de la comunidad en Telegram", "Todos", "Sin garantía: responden la comunidad y el equipo"],
    },
    write: "Escribir a soporte",
    includeTitle: "Qué incluir",
    include: [
      "La versión de la app y tu sistema operativo. Se rellenan cuando abres esta página desde la app.",
      "Qué hiciste, qué esperabas y qué pasó en su lugar.",
      "El texto exacto del error o una captura, con el email, el proxy y los nombres de cuentas ocultos.",
    ],
    never:
      "Soporte nunca te pide contraseñas, cookies, credenciales de proxy ni la clave de recuperación. No se las envíes a nadie que las pida en nuestro nombre.",
    otherTitle: "Otras solicitudes",
    privacy: "Tus datos personales: acceso, exportación, borrado",
    abuse: "Denunciar un abuso de Mirage Browser",
  },
  roadmap: {
    title: "Hoja de ruta",
    metaDescription:
      "Qué estamos construyendo en Mirage Browser y qué viene después. Vota las funciones que necesitas primero.",
    lead: "Lo que ya está hecho, en lo que trabajamos ahora y lo que estamos valorando. La etiqueta de cada tarjeta indica para qué versión está prevista la función. Vota lo que necesitas primero: cambia nuestro orden de trabajo.",
    statuses: {
      built: "Listo",
      in_progress: "En curso",
      planned: "Planificado",
      considering: "En estudio",
      shipped: "Lanzado",
    },
    stages: { alpha: "Alfa", beta: "Beta", v1: "1.0", later: "Más adelante" },
    builtNote:
      "El trabajo está terminado, pero aún no hay descarga pública. Cada función estará disponible, como muy tarde, con la versión de su etiqueta.",
    shippedEmpty: "Aún no hay nada aquí: las primeras funciones llegan con la alfa cerrada.",
    vote: "Votar",
    voted: "Votado",
    votesLabel: "votos",
    signInTitle: "Confirma tu email para votar",
    signInText:
      "Un email con un enlace, una vez por dispositivo. Solo guardamos un código irreversible de tu dirección, así que el mismo email cuenta una vez.",
    signInSubmit: "Enviar enlace",
    signInSuccess:
      "Revisa tu bandeja de entrada: abre el enlace de nuestro email en este dispositivo para votar.",
    signedIn: "Puedes votar en este dispositivo.",
    forget: "Olvidar mis datos",
    forgotten: "Tus votos y el registro sobre ti se han borrado.",
    suggest: "¿Falta algo? Escríbenos a",
    errors: {
      invalid: "Esa dirección de email no parece correcta.",
      bot: "La comprobación anti-bots ha fallado. Recarga la página e inténtalo de nuevo.",
      mail_failed: "No hemos podido enviar el email. Inténtalo de nuevo en unos minutos.",
      not_configured: "La votación abre junto con la lista de espera. Vuelve pronto.",
      network: "Error de red. Inténtalo de nuevo.",
      expired: "Este enlace ha caducado. Pide uno nuevo abajo.",
      session: "Este dispositivo ya no tiene la sesión iniciada. Pide un enlace nuevo abajo.",
    },
  },
  download: {
    betaLead:
      "Mirage Browser está en beta abierta. Descárgalo gratis para tu sistema y comprueba el checksum SHA-256 antes de instalarlo.",
    stableLead:
      "Descarga Mirage Browser gratis para tu sistema y comprueba el checksum SHA-256 antes de instalarlo.",
    version: "Versión",
    checksums: "Checksums SHA-256 de todos los archivos",
    yours: "Tu sistema",
    platforms: { windows: "Windows", macos: "macOS", linux: "Linux (x64)", "linux-arm64": "Linux (ARM64)" },
    title: "Descargar",
    metaDescription:
      "Mirage Browser para macOS y Linux, Windows después: cuándo se podrá descargar, sistemas compatibles y cómo verificar una versión.",
    lead: "Todavía no hay descarga pública. Mirage Browser está en desarrollo. La alfa cerrada aún no ha empezado: se abrirá para macOS y Linux, y quienes están en la lista de espera recibirán primero las invitaciones. Windows llega cuando su versión esté firmada. Las descargas públicas se abren con la beta.",
    systems: "Sistemas compatibles",
    systemsList: [
      "macOS 12 o posterior (Apple silicon e Intel): con la alfa cerrada",
      "Ubuntu 22.04 o posterior y otros Linux modernos (x64): con la alfa cerrada",
      "Windows 10 y 11 (x64): después",
    ],
    warningsTitle: "Por qué tu sistema puede avisarte",
    warnings: [
      {
        title: "macOS",
        text: "Las versiones finales estarán firmadas con Developer ID y notarizadas por Apple, así que se abren con normalidad. Las primeras versiones alfa pueden no estar firmadas: la primera vez, haga clic derecho en la app y elija Abrir.",
      },
      {
        title: "Alertas del antivirus",
        text: "Los navegadores antidetect cambian cómo se presenta el navegador, y algunos antivirus lo marcan por heurística. Descargue solo desde este sitio o los enlaces de nuestros emails y compare el checksum SHA-256.",
      },
      {
        title: "Windows SmartScreen, cuando llegue la versión para Windows",
        text: "Las apps nuevas para Windows empiezan sin reputación en SmartScreen, aunque estén firmadas. Si ve “Windows protegió su PC”, compruebe que el editor coincide con el nombre de esta página y elija Más información → Ejecutar de todas formas.",
      },
    ],
    guidesTitle: "Guías de instalación (en inglés)",
    verifyTitle: "Verifica la descarga",
    verifyText:
      "Cada versión trae su checksum SHA-256. En macOS y Linux ejecute shasum -a 256 <archivo> y compare el resultado.",
  },
  telemetry: {
    title: "Qué envía la app",
    metaDescription:
      "La lista completa de lo que envía Mirage Browser: informes de errores y analítica de producto, ambos opcionales, generada a partir del código.",
    lead: "Mirage envía dos tipos de datos, y controlas ambos en Ajustes → Privacidad. Esta lista se genera a partir del código que valida cada evento, así que siempre está completa.",
    crashTitle: "Informes de errores: solo si los activas",
    crashText:
      "Cuando la app se cierra de golpe o encuentra un error, envía el tipo y el mensaje del error, la traza de nuestro propio código, la versión de la app, el sistema y la arquitectura, y un id aleatorio de la instalación. Antes de enviarlo, la app sustituye por *** direcciones web, rutas de archivos de tu carpeta personal, direcciones IP, credenciales de proxy, emails y tokens largos. No se envían volcados de memoria.",
    analyticsTitle: "Analítica de producto: solo si aceptas",
    analyticsText:
      "Si activas la analítica, la app envía los eventos de abajo por lotes, con la versión de la app, la plataforma, el canal de actualización, el plan y el id aleatorio de la instalación. Las horas se redondean hacia abajo a la hora entera. Los eventos no llevan texto libre ni identificadores de perfiles, sitios o cuentas.",
    event: "Evento",
    meaning: "Qué significa",
    props: "Propiedades",
    none: "ninguna",
    events: {
      "app.first_run": "La app se abrió por primera vez tras la instalación.",
      "app.started": "La app se inició.",
      "profile.created":
        "Se crearon perfiles, y cómo: rápido, personalizado, desde una plantilla, por importación o en lote; la cantidad es un rango.",
      "profile.launched": "Se abrió un perfil, y con qué núcleo de navegador.",
      "core.launch_failed":
        "El núcleo del navegador no arrancó, y el motivo general. Sirve para detener el despliegue de una actualización defectuosa.",
      "account.signed_in": "Alguien inició sesión en una cuenta de Mirage en la app.",
      "cloud.enabled": "Se activó la sincronización en la nube.",
      "plan.changed": "El plan cambió de un nivel a otro.",
      "automation.used": "Se usó la automatización: Local API, SDK, CLI o MCP.",
      "app.recovered":
        "Tras un cierre de toda la app, el usuario respondió a la ventana de recuperación: cuántos perfiles estaban abiertos (un rango) y si se reabrieron ninguno, algunos o todos.",
      "onboarding.source":
        "La respuesta en el primer inicio sobre desde qué navegador llegas, o si empiezas de cero: una de las opciones de la lista, nunca texto libre.",
      "onboarding.step":
        "Un paso terminado del primer inicio (política, nube, origen, primer perfil, listo) y la elección hecha en él, como «más tarde» para la sincronización en la nube o «iniciado» para el primer perfil: solo valores de la lista, nunca texto libre.",
      "update.installed": "Se instaló una actualización de la app desde el canal estable o beta.",
    },
  },
  security: {
    title: "Seguridad: qué podemos y qué no podemos ver",
    metaDescription:
      "Cómo cifra Mirage Browser los perfiles en tu dispositivo, qué ven nuestros servidores, quién tiene las claves y qué pasa si las pierdes.",
    lead: "Mirage está hecho para que una brecha en nuestros servidores, o una petición que nos hagan, no exponga tus perfiles. Esto es exactamente lo que sale de tu equipo, en qué forma y quién puede leerlo.",
    tableTitle: "Adónde van tus datos",
    data: "Datos",
    leaves: "Sale de tu equipo",
    form: "En qué forma",
    reader: "Quién puede leerlo",
    rows: [
      [
        "Nombres de perfiles, etiquetas, notas",
        "Solo perfiles en la nube",
        "Cifrados en tu dispositivo",
        "Miembros del espacio de trabajo",
      ],
      [
        "Huellas y ajustes de proxy",
        "Solo perfiles en la nube",
        "Cifrados en tu dispositivo",
        "Miembros que pueden ver el perfil",
      ],
      [
        "Cookies y almacenamiento de sitios",
        "Solo perfiles en la nube",
        "Cifrados en tu dispositivo",
        "Miembros que pueden abrir el perfil",
      ],
      [
        "Grabaciones de la caja negra",
        "No, se quedan en tu dispositivo",
        "Cifradas en tu dispositivo",
        "Solo tú, en ese dispositivo",
      ],
      [
        "Sitios que visitas, contenido de las páginas",
        "Nunca a través de Mirage",
        "Directo o por tu proxy",
        "Nadie en Mirage",
      ],
      ["Email, métodos de inicio de sesión", "Sí, para una cuenta", "Texto plano", "Mirage"],
      ["Datos de la tarjeta", "Solo al socio de pagos", "—", "El socio de pagos, nunca Mirage"],
      ["Tamaños, revisiones, horas, ids", "Sí, para la sincronización", "Texto plano", "Mirage"],
    ],
    keysTitle: "Quién tiene las claves",
    keys: [
      "Cada perfil tiene su propia clave. Se envuelve con la clave de tu espacio de trabajo, que se envuelve para cada miembro. Nuestros servidores solo guardan claves envueltas y texto cifrado.",
      "Iniciar sesión y desbloquear tus claves son cosas distintas: tu contraseña nunca se usa para derivar una clave, así que nosotros tampoco podemos derivarla.",
      "Un equipo nuevo se aprueba desde uno en el que ya confías: muestra un código que confirmas en el de confianza.",
      "Al activar la nube guardas una clave de recuperación de 24 palabras. Es la última vía de vuelta si pierdes todos los equipos de confianza.",
      "Cuando alguien deja un equipo, la clave del espacio de trabajo se sustituye, así que no puede leer lo que se escriba después.",
    ],
    cannotTitle: "Qué no podemos hacer",
    cannot: [
      "Leer ni entregar tus perfiles en la nube, proxies o cookies: no tenemos las claves.",
      "Recuperar tus datos cifrados si pierdes todos los equipos de confianza y la clave de recuperación. Los perfiles locales de tu equipo no se ven afectados.",
      "Ver qué sitios abres: el tráfico de navegación nunca pasa por nosotros.",
    ],
    limitsTitle: "Límites honestos",
    limits: [
      "Los miembros del equipo que pueden abrir un perfil también pueden descifrarlo. Ocultar proxies o huellas a un rol es una regla de la interfaz, no cifrado.",
      "Vemos cuántos perfiles tienes, su tamaño y cuándo cambian, porque la sincronización lo necesita.",
      "Hay prevista una auditoría independiente de la criptografía antes del lanzamiento público.",
    ],
    moreTitle: "Más",
    privacy: "Política de Privacidad",
    telemetry: "Qué envía la app",
    cloudGuide: "Guía de sincronización en la nube",
    report: "¿Has encontrado una vulnerabilidad? Escribe a",
  },
  legalDescriptions: {
    privacy:
      "Qué datos personales recoge Mirage Browser, por qué, cuánto tiempo los guarda y cómo pedir su borrado.",
    aup: "Qué puedes y qué no puedes hacer con Mirage Browser y qué pasa cuando se incumplen las reglas.",
    terms: "Las condiciones de uso de Mirage Browser, su servicio en la nube y los planes de pago.",
    refunds: "Cuándo y cómo reembolsa Mirage Browser los pagos de planes y complementos.",
    dpa: "Cómo Mirage Browser trata datos personales en espacios de equipo por cuenta de organizaciones (artículo 28 del RGPD).",
    "open-source":
      "Componentes de código abierto de Mirage Browser, sus licencias y dónde obtener el código fuente del núcleo del navegador.",
  },
};

/** The landing blocks besides the header and the app demo. */
export const ES_LANDING_MAIN: Omit<LandingStrings, "nav" | "tour"> = {
  stats: [
    { title: "Cifrado en tu dispositivo", text: "Nuestros servidores solo guardan texto cifrado" },
    {
      title: `${count("es", FREE_PROFILES, { one: "perfil gratis", other: "perfiles gratis" })}`,
      text: "Con la API local y el MCP",
    },
    { title: "API en todos los planes", text: "Playwright, SDK, CLI y MCP" },
    { title: "Primero macOS y Linux", text: "Windows después. Los perfiles locales funcionan sin cuenta" },
  ],
  answer: {
    kicker: "Respuesta corta",
    text: "Mirage Browser es un navegador antidetect para quienes gestionan muchos clientes, tiendas y proyectos desde un solo equipo. Cada perfil es un navegador separado con sus propias cookies, huella y proxy; las copias en la nube se cifran en tu dispositivo, y una API permite que scripts y agentes de IA trabajen en los perfiles con tus reglas.",
    more: "Qué es un navegador antidetect y cómo funciona",
    facts: [
      { name: "Categoría", value: "Navegador antidetect, automatización del navegador" },
      {
        name: "Plataformas",
        value: "Primero macOS 12+, Ubuntu 22.04+ y otros Linux x64; Windows 10 y 11 después",
      },
      {
        name: "Planes",
        value: `Free, Pro, Team, Agency. Team gratis durante ${trialDays("es")}: la prueba se activa en la app`,
      },
      {
        name: "Estado",
        value:
          "En desarrollo, la alfa cerrada aún no ha empezado. Las descargas públicas se abren con la beta",
      },
    ],
  },
  features: {
    kicker: "Qué hay dentro",
    tags: ["Cifrado", "Plan gratuito", "Automatización", "Agentes de IA", "Sincronizador", "Caja negra"],
    all: "Cada función en su propia página",
    tryKicker: "Pruébalo aquí",
  },
  how: {
    kicker: "Cómo funciona",
    codeLabel: "Un script abre un perfil con el SDK",
    codeComment: "la clave sale de MIRAGE_API_KEY",
  },
  security: {
    kicker: "Privacidad",
    title: "Aquí el cifrado de extremo a extremo es el límite de acceso, no una etiqueta",
    lead: "Nuestros servidores sincronizan perfiles y mantienen unidos a los equipos, pero nunca se convierten en lectores de confianza de tus datos.",
    nodes: [
      {
        title: "Tu dispositivo",
        text: "Las claves se crean y se guardan aquí. Los perfiles se cifran antes de salir.",
      },
      { title: "Nube de Mirage", text: "Guarda texto cifrado y claves envueltas. No tiene con qué leerlos." },
      {
        title: "Tu equipo",
        text: "Cada miembro desbloquea solo lo que su rol permite, en dispositivos que aprobaste.",
      },
    ],
    plain: "cookies · huella · proxy",
    points: [
      {
        title: "El tráfico nunca pasa por Mirage",
        text: "Los sitios se abren directamente o por tu proxy. No somos un punto desde el que se puedan vigilar sesiones.",
      },
      {
        title: "Funciona sin cuenta",
        text: "La app funciona sin conexión con perfiles locales. La cuenta solo sirve para la sincronización en la nube y los equipos.",
      },
      {
        title: "Informes que controlas tú",
        text: "Los informes de fallos y la analítica de producto están desactivados hasta que los actives. Los informes se limpian de direcciones, rutas y datos de proxy en tu dispositivo.",
      },
    ],
    more: "Qué podemos y qué no podemos ver, completo",
  },
  who: { kicker: "Para quién es" },
  compare: {
    kicker: "Comparación",
    source: "Fuente",
    checked: "página pública de precios, revisada el {date}",
  },
  pricing: {
    monthly: "3 meses",
    yearly: "Anual",
    billing: "Periodo de facturación",
    save: "ahorra hasta un {saving} %",
    free: "Gratis",
    forever: "sin límite de tiempo",
    trialBadge: "{days} días gratis",
    perMonth: "/ mes",
    yearlyNote: "al mes, facturación anual",
    monthlyNote: "al mes, facturación cada 3 meses",
    monthlyCard: "Mensual",
    monthlyNoteCard: "al mes: mensual con tarjeta, cada 3 meses en cripto",
    blurbs: {
      free: "Para probarlo todo y para trabajos pequeños",
      pro: "Para una persona con muchos perfiles",
      team: "Para un equipo con carpetas compartidas y roles",
      agency: "Para agencias con muchos clientes",
    },
    bullets: {
      profilesAll: "{n} perfiles, todos pueden estar en la nube",
      profiles: "{n} perfiles",
      local: "Perfiles locales ilimitados",
      cloud: "{n} perfiles en la nube",
      cloudUnlimited: "Perfiles en la nube por contrato",
      seats: "{n} puestos incluidos",
      seatOne: "Para una persona",
      api: "{n} navegadores API/MCP en paralelo",
      apiUnlimited: "Navegadores API/MCP por contrato",
      workspaces: "{n} espacios de trabajo",
      workspacesUnlimited: "Espacios de trabajo ilimitados",
      roles: "Roles y permisos personalizados",
    },
    savings: { title: "La facturación anual ahorra", perYear: "{amount} al año" },
    calc: {
      title: "¿Cuánto pagará tu equipo?",
      lead: "Indica el tamaño del equipo, los perfiles en la nube y el almacenamiento que necesitas. La calculadora elige el plan más barato con complementos.",
      profiles: "Perfiles en la nube",
      seats: "Personas",
      storage: "Almacenamiento en la nube, GB",
      perMonthYearly: "al mes, facturación anual",
      yearTotal: "{amount} por 12 meses",
      quarterTotal: "{amount} por 3 meses",
      result: "Opción más barata",
      perMonthQuarterly: "al mes, facturación cada 3 meses",
      bundles: `{n} × complemento de capacidad (${count("es", PACK_PROFILES, { one: "perfil", other: "perfiles" })}, ${PACK_GB} GB)`,
      extraSeats: "{n} puestos extra",
      free: "El plan gratuito lo cubre",
      enterprise: "Más de lo que cabe en Agency: escríbenos",
    },
  },
  cta: { kicker: "Alfa cerrada pronto", waiting: "Ya en la lista de espera: {count}." },
  news: {
    title: "Novedades",
    building: "En desarrollo ahora",
    posts: "Nuevo en el blog",
    roadmap: "Hoja de ruta completa",
    blog: "Todos los artículos",
  },
};

/** The waitlist pages: check your inbox, confirm, unsubscribe and the error page. */
export const ES_PAGES: WaitlistPages = {
  checkEmail: {
    title: "Revisa tu correo",
    text: "Te enviamos un enlace de confirmación. Es válido durante 7 días. ¿No lo encuentras? Mira en spam o vuelve a apuntarte dentro de 10 minutos para recibir otro.",
  },
  confirm: {
    title: "Confirma tu correo",
    text: "Pulsa el botón para confirmar tu lugar en la lista de espera.",
    button: "Confirmar",
    confirmed: "¡Listo! Estás en la lista de espera. Te escribiremos cuando abra la alfa.",
    already: "Esta dirección ya está confirmada.",
    expired: "Este enlace ha caducado. Vuelve a apuntarte para recibir otro.",
    invalid: "Este enlace no es válido. Vuelve a apuntarte para recibir otro.",
  },
  unsubscribe: {
    title: "Darse de baja",
    text: "Pulsa el botón para quitar tu dirección de la lista de espera. La borramos al momento.",
    button: "Darme de baja",
    done: "Tu dirección se ha borrado. Sentimos que te vayas.",
    invalid: "Este enlace no es válido o la dirección ya se borró.",
  },
  error: {
    title: "Algo ha salido mal",
    back: "Volver al formulario",
  },
};
