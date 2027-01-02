// Public roadmap. Edited by pull request; ids are stable because votes refer to them.
// Keep it in step with ROADMAP.md, in words a user understands, without dates we cannot keep.
import type { Locale } from "../locales.js";

// "built" is finished work that is not in the downloads yet; it becomes "shipped" once its release opens.
export const ROADMAP_STATUSES = ["built", "in_progress", "planned", "considering", "shipped"] as const;
export type RoadmapStatus = (typeof ROADMAP_STATUSES)[number];
export const ROADMAP_STAGES = ["beta", "v1", "later"] as const;
export type RoadmapStage = (typeof ROADMAP_STAGES)[number];

export interface RoadmapItem {
  id: string;
  status: RoadmapStatus;
  stage: RoadmapStage;
  title: Record<Locale, string>;
  summary: Record<Locale, string>;
}

export const ROADMAP_ITEMS: readonly RoadmapItem[] = [
  {
    id: "local-profiles",
    status: "shipped",
    stage: "beta",
    title: {
      en: "Local profiles and fingerprints",
      ru: "Локальные профили и отпечатки",
      uk: "Локальні профілі та відбитки",
      pt: "Perfis locais e impressões digitais",
      es: "Perfiles locales y huellas",
    },
    summary: {
      en: "Isolated profiles on a Firefox-based core with consistent fingerprints, folders, tags, templates, bulk edits and a self-check page.",
      ru: "Изолированные профили на ядре Firefox с согласованными отпечатками, папки, теги, шаблоны, массовая правка и страница самопроверки.",
      uk: "Ізольовані профілі на ядрі Firefox з узгодженими відбитками, папками, тегами, шаблонами, масовим редагуванням і сторінкою самоперевірки.",
      pt: "Perfis isolados em um núcleo baseado no Firefox com impressões digitais consistentes, pastas, tags, modelos, edição em lote e uma página de autoverificação.",
      es: "Perfiles aislados sobre un núcleo basado en Firefox con huellas coherentes, carpetas, etiquetas, plantillas, edición en lote y una página de autocomprobación.",
    },
  },
  {
    id: "proxy-manager",
    status: "shipped",
    stage: "beta",
    title: {
      en: "Proxy manager",
      ru: "Менеджер прокси",
      uk: "Менеджер проксі",
      pt: "Gerenciador de proxies",
      es: "Gestor de proxies",
    },
    summary: {
      en: "HTTP, HTTPS and SOCKS5 proxies with checks, bulk import and DNS that goes through the proxy.",
      ru: "Прокси HTTP, HTTPS и SOCKS5 с проверкой, массовым импортом и DNS через прокси.",
      uk: "Проксі HTTP, HTTPS і SOCKS5 з перевірками, масовим імпортом і DNS через проксі.",
      pt: "Proxies HTTP, HTTPS e SOCKS5 com verificações, importação em lote e DNS que passa pelo proxy.",
      es: "Proxies HTTP, HTTPS y SOCKS5 con comprobaciones, importación en lote y DNS que pasa por el proxy.",
    },
  },
  {
    id: "local-api",
    status: "in_progress",
    stage: "beta",
    title: {
      en: "Local API and Playwright",
      ru: "Local API и Playwright",
      uk: "Local API і Playwright",
      pt: "Local API e Playwright",
      es: "Local API y Playwright",
    },
    summary: {
      en: "Start, stop and control profiles from your own scripts on every plan, with SDKs for TypeScript and Python and a CLI.",
      ru: "Запуск, остановка и управление профилями из своих скриптов на любом тарифе, SDK для TypeScript и Python, CLI.",
      uk: "Запускайте, зупиняйте й керуйте профілями з власних скриптів на будь-якому тарифі, з SDK для TypeScript і Python та CLI.",
      pt: "Abra, pare e controle perfis pelos seus próprios scripts em todos os planos, com SDKs para TypeScript e Python e uma CLI.",
      es: "Inicia, detén y controla perfiles desde tus propios scripts en todos los planes, con SDK para TypeScript y Python y una CLI.",
    },
  },
  {
    id: "cloud-sync",
    status: "shipped",
    stage: "beta",
    title: {
      en: "End-to-end encrypted cloud sync",
      ru: "Облачная синхронизация со сквозным шифрованием",
      uk: "Хмарна синхронізація з наскрізним шифруванням",
      pt: "Sincronização na nuvem com criptografia de ponta a ponta",
      es: "Sincronización en la nube con cifrado de extremo a extremo",
    },
    summary: {
      en: "Profiles follow you between devices. They are encrypted on your device; our servers hold only ciphertext.",
      ru: "Профили доступны на всех ваших устройствах. Шифруются на устройстве, на серверах только шифротекст.",
      uk: "Профілі переходять за вами між пристроями. Вони шифруються на вашому пристрої; наші сервери зберігають лише шифротекст.",
      pt: "Os perfis acompanham você entre dispositivos. São criptografados no seu dispositivo; nossos servidores guardam só texto cifrado.",
      es: "Los perfiles te siguen entre dispositivos. Se cifran en tu dispositivo; nuestros servidores solo guardan texto cifrado.",
    },
  },
  {
    id: "teams",
    status: "shipped",
    stage: "beta",
    title: {
      en: "Teams, roles and profile sharing",
      ru: "Команды, роли и передача профилей",
      uk: "Команди, ролі та спільний доступ до профілів",
      pt: "Equipes, papéis e compartilhamento de perfis",
      es: "Equipos, roles y perfiles compartidos",
    },
    summary: {
      en: "Invite teammates, share or hand over profiles, limit what each role can see, and keep an activity log.",
      ru: "Приглашайте коллег, делитесь профилями или передавайте их, ограничивайте права ролей, смотрите журнал действий.",
      uk: "Запрошуйте колег, діліться профілями або передавайте їх, обмежуйте, що бачить кожна роль, і ведіть журнал дій.",
      pt: "Convide colegas, compartilhe ou transfira perfis, limite o que cada papel vê e mantenha um registro de atividades.",
      es: "Invita a compañeros, comparte o traspasa perfiles, limita lo que ve cada rol y guarda un registro de actividad.",
    },
  },
  {
    id: "mcp-agents",
    status: "shipped",
    stage: "beta",
    title: {
      en: "MCP server for AI agents",
      ru: "MCP-сервер для ИИ-агентов",
      uk: "MCP-сервер для ШІ-агентів",
      pt: "Servidor MCP para agentes de IA",
      es: "Servidor MCP para agentes de IA",
    },
    summary: {
      en: "Let Claude, Cursor and other agents work in a profile with allowed sites, actions that need your approval and a full log.",
      ru: "Claude, Cursor и другие агенты работают в профиле: разрешённые сайты, подтверждение опасных действий, полный журнал.",
      uk: "Дозвольте Claude, Cursor та іншим агентам працювати в профілі з дозволеними сайтами, діями, що потребують вашого схвалення, і повним журналом.",
      pt: "Deixe o Claude, o Cursor e outros agentes trabalharem em um perfil com sites permitidos, ações que precisam da sua aprovação e um registro completo.",
      es: "Deja que Claude, Cursor y otros agentes trabajen en un perfil con sitios permitidos, acciones que necesitan tu aprobación y un registro completo.",
    },
  },
  {
    id: "synchronizer",
    status: "shipped",
    stage: "beta",
    title: {
      en: "Window synchronizer",
      ru: "Синхронизатор окон",
      uk: "Синхронізатор вікон",
      pt: "Sincronizador de janelas",
      es: "Sincronizador de ventanas",
    },
    summary: {
      en: "Repeat one window's actions in dozens of profiles, built into the browser core.",
      ru: "Повтор действий одного окна в десятках профилей, встроенный в ядро браузера.",
      uk: "Повторюйте дії одного вікна в десятках профілів, вбудовано в ядро браузера.",
      pt: "Repita as ações de uma janela em dezenas de perfis, embutido no núcleo do navegador.",
      es: "Repite las acciones de una ventana en decenas de perfiles, integrado en el núcleo del navegador.",
    },
  },
  {
    id: "blackbox",
    status: "shipped",
    stage: "beta",
    title: {
      en: "Black Box session recorder",
      ru: "«Чёрный ящик» сессий",
      uk: "Записувач сесій «Чорна скринька»",
      pt: "Gravador de sessões Caixa-preta",
      es: "Grabador de sesiones Caja negra",
    },
    summary: {
      en: "An encrypted record of pages, clicks and network errors in a profile, with a player to see what happened.",
      ru: "Зашифрованная запись страниц, кликов и сетевых ошибок профиля и плеер, чтобы увидеть, что произошло.",
      uk: "Зашифрований запис сторінок, кліків і мережевих помилок у профілі з програвачем, щоб побачити, що сталося.",
      pt: "Um registro criptografado de páginas, cliques e erros de rede em um perfil, com um player para ver o que aconteceu.",
      es: "Un registro cifrado de páginas, clics y errores de red en un perfil, con un reproductor para ver qué pasó.",
    },
  },
  {
    id: "migration-dolphin",
    status: "shipped",
    stage: "beta",
    title: {
      en: "Move from Dolphin Anty and AdsPower",
      ru: "Переезд из Dolphin Anty и AdsPower",
      uk: "Переїзд із Dolphin Anty і AdsPower",
      pt: "Migração do Dolphin Anty e do AdsPower",
      es: "Migración desde Dolphin Anty y AdsPower",
    },
    summary: {
      en: "Import profiles, cookies and proxies with an honest report of what moves over and what changes with the engine.",
      ru: "Импорт профилей, cookies и прокси с честным отчётом о том, что переносится и что меняется при смене движка.",
      uk: "Імпорт профілів, cookies і проксі з чесним звітом про те, що переноситься і що змінюється разом із рушієм.",
      pt: "Importação de perfis, cookies e proxies com um relatório honesto do que é transferido e do que muda com o motor.",
      es: "Importa perfiles, cookies y proxies con un informe honesto de lo que se traslada y lo que cambia con el motor.",
    },
  },
  {
    id: "payments",
    status: "in_progress",
    stage: "beta",
    title: {
      en: "Paid plans",
      ru: "Платные тарифы",
      uk: "Платні тарифи",
      pt: "Planos pagos",
      es: "Planes de pago",
    },
    summary: {
      en: "Pro, Team and Agency plans, paid in crypto first. Card payments come later. An email is all you need to sign up.",
      ru: "Тарифы Pro, Team и Agency: сначала оплата криптовалютой, оплата картой появится позже. Для регистрации достаточно почты.",
      uk: "Тарифи Pro, Team і Agency: спочатку оплата криптовалютою, оплата карткою з’явиться пізніше. Для реєстрації достатньо email.",
      pt: "Planos Pro, Team e Agency, primeiro com pagamento em cripto. O pagamento com cartão vem depois. Basta um email para se cadastrar.",
      es: "Planes Pro, Team y Agency, primero con pago en cripto. El pago con tarjeta llegará más adelante. Solo necesitas un email para registrarte.",
    },
  },
  {
    id: "signed-builds",
    status: "in_progress",
    stage: "beta",
    title: {
      en: "Signed builds for Windows and macOS",
      ru: "Подписанные сборки для Windows и macOS",
      uk: "Підписані збірки для Windows і macOS",
      pt: "Versões assinadas para Windows e macOS",
      es: "Versiones firmadas para Windows y macOS",
    },
    summary: {
      en: "Installers without SmartScreen and Gatekeeper warnings, with automatic updates.",
      ru: "Установщики без предупреждений SmartScreen и Gatekeeper, с автообновлением.",
      uk: "Інсталятори без попереджень SmartScreen і Gatekeeper, з автоматичними оновленнями.",
      pt: "Instaladores sem avisos do SmartScreen e do Gatekeeper, com atualizações automáticas.",
      es: "Instaladores sin avisos de SmartScreen ni Gatekeeper, con actualizaciones automáticas.",
    },
  },
  {
    id: "ukrainian",
    status: "planned",
    stage: "beta",
    title: {
      en: "Help centre in Ukrainian",
      ru: "Справка на украинском",
      uk: "Довідковий центр українською",
      pt: "Central de ajuda em ucraniano",
      es: "Centro de ayuda en ucraniano",
    },
    summary: {
      en: "The app and the website already speak Ukrainian. The help centre comes next.",
      ru: "Приложение и сайт уже на украинском. Следующая на очереди справка.",
      uk: "Застосунок і сайт уже українською. Далі довідковий центр.",
      pt: "O app e o site já estão em ucraniano. O próximo passo é a central de ajuda.",
      es: "La app y el sitio ya están en ucraniano. Lo siguiente es el centro de ayuda.",
    },
  },
  {
    id: "no-code-scenarios",
    status: "shipped",
    stage: "beta",
    title: {
      en: "No-code scenarios",
      ru: "Сценарии без кода",
      uk: "Сценарії без коду",
      pt: "Cenários sem código",
      es: "Escenarios sin código",
    },
    summary: {
      en: "Record and build scenarios without code, run them on a schedule and export them to Playwright.",
      ru: "Запись и сборка сценариев без кода, запуск по расписанию и экспорт в Playwright.",
      uk: "Записуйте й збирайте сценарії без коду, запускайте їх за розкладом і експортуйте в Playwright.",
      pt: "Grave e monte cenários sem código, rode-os em uma agenda e exporte para o Playwright.",
      es: "Graba y monta escenarios sin código, ejecútalos con un calendario y expórtalos a Playwright.",
    },
  },
  {
    id: "warmup",
    status: "shipped",
    stage: "beta",
    title: {
      en: "Profile warm-up and cookie robot",
      ru: "Прогрев профилей и cookie-робот",
      uk: "Прогрів профілів і cookie-робот",
      pt: "Aquecimento de perfis e robô de cookies",
      es: "Calentamiento de perfiles y robot de cookies",
    },
    summary: {
      en: "Build a natural browsing history for new profiles automatically.",
      ru: "Автоматически набирать естественную историю для новых профилей.",
      uk: "Автоматично створюйте природну історію перегляду для нових профілів.",
      pt: "Crie automaticamente um histórico de navegação natural para perfis novos.",
      es: "Crea automáticamente un historial de navegación natural para perfiles nuevos.",
    },
  },
  {
    id: "integrations",
    status: "shipped",
    stage: "beta",
    title: {
      en: "Webhooks, n8n, Make and Zapier",
      ru: "Вебхуки, n8n, Make и Zapier",
      uk: "Вебхуки, n8n, Make і Zapier",
      pt: "Webhooks, n8n, Make e Zapier",
      es: "Webhooks, n8n, Make y Zapier",
    },
    summary: {
      en: "Profile events go to n8n, Make, Zapier or your own server. n8n on the same computer can also start and stop profiles. Plus a Telegram bot.",
      ru: "События профилей приходят в n8n, Make, Zapier или на ваш сервер. n8n на том же компьютере может запускать и останавливать профили. Есть и Telegram-бот.",
      uk: "Події профілів надходять у n8n, Make, Zapier або на ваш сервер. n8n на тому самому комп’ютері може запускати й зупиняти профілі. Є і Telegram-бот.",
      pt: "Os eventos de perfis chegam ao n8n, Make, Zapier ou ao seu servidor. O n8n no mesmo computador também pode abrir e parar perfis. E há um bot no Telegram.",
      es: "Los eventos de perfiles llegan a n8n, Make, Zapier o a tu servidor. n8n en el mismo ordenador también puede iniciar y detener perfiles. Además, un bot de Telegram.",
    },
  },
  {
    id: "cloud-runner",
    status: "built",
    stage: "v1",
    title: {
      en: "Cloud API and headless runner",
      ru: "Облачный API и headless-раннер",
      uk: "Хмарний API і headless-раннер",
      pt: "API na nuvem e executor headless",
      es: "API en la nube y ejecutor headless",
    },
    summary: {
      en: "Run profiles on a server or in Docker without the desktop app.",
      ru: "Запуск профилей на сервере или в Docker без настольного приложения.",
      uk: "Запускайте профілі на сервері або в Docker без десктопного застосунку.",
      pt: "Rode perfis em um servidor ou no Docker sem o app de desktop.",
      es: "Ejecuta perfiles en un servidor o en Docker sin la app de escritorio.",
    },
  },
  {
    id: "mobile-fingerprints",
    status: "in_progress",
    stage: "later",
    title: {
      en: "Mobile fingerprints",
      ru: "Мобильные отпечатки",
      uk: "Мобільні відбитки",
      pt: "Impressões digitais móveis",
      es: "Huellas móviles",
    },
    summary: {
      en: "Profiles that sites see as Chrome on an Android phone. They need the Chromium-based core and open after it. iPhone profiles are still under consideration.",
      ru: "Профили, которые сайты видят как Chrome на телефоне Android. Им нужно ядро на Chromium, поэтому они откроются после него. Профили iPhone пока рассматриваем.",
      uk: "Профілі, які сайти бачать як Chrome на телефоні Android. Їм потрібне ядро на Chromium, тому вони відкриються після нього. Профілі iPhone поки розглядаємо.",
      pt: "Perfis que os sites veem como o Chrome em um celular Android. Eles precisam do núcleo baseado em Chromium e chegam depois dele. Perfis de iPhone ainda estão em avaliação.",
      es: "Perfiles que los sitios ven como Chrome en un teléfono Android. Necesitan el núcleo basado en Chromium y llegarán después de él. Los perfiles de iPhone siguen en estudio.",
    },
  },
  {
    id: "import-more",
    status: "in_progress",
    stage: "beta",
    title: {
      en: "Import from GoLogin, Octo and Multilogin",
      ru: "Импорт из GoLogin, Octo и Multilogin",
      uk: "Імпорт із GoLogin, Octo і Multilogin",
      pt: "Importação do GoLogin, Octo e Multilogin",
      es: "Importación desde GoLogin, Octo y Multilogin",
    },
    summary: {
      en: "The same honest migration for more antidetect browsers.",
      ru: "Тот же честный перенос из других антидетект-браузеров.",
      uk: "Така сама чесна міграція для інших антидетект-браузерів.",
      pt: "A mesma migração honesta para mais navegadores antidetect.",
      es: "La misma migración honesta para más navegadores antidetect.",
    },
  },
  {
    id: "chromium-core",
    status: "in_progress",
    stage: "beta",
    title: {
      en: "Chromium-based core",
      ru: "Ядро на Chromium",
      uk: "Ядро на Chromium",
      pt: "Núcleo baseado em Chromium",
      es: "Núcleo basado en Chromium",
    },
    summary: {
      en: "Chrome profiles for sites that expect Chrome, with Chrome extensions and CDP for Puppeteer and Selenium. They will reach accounts in stages.",
      ru: "Профили Chrome для сайтов, которые ждут Chrome, с расширениями Chrome и CDP для Puppeteer и Selenium. Откроем их аккаунтам поэтапно.",
      uk: "Профілі Chrome для сайтів, які чекають на Chrome, з розширеннями Chrome і CDP для Puppeteer і Selenium. Вони доходитимуть до акаунтів поетапно.",
      pt: "Perfis Chrome para sites que esperam o Chrome, com extensões do Chrome e CDP para Puppeteer e Selenium. Eles chegarão às contas em etapas.",
      es: "Perfiles Chrome para sitios que esperan Chrome, con extensiones de Chrome y CDP para Puppeteer y Selenium. Llegarán a las cuentas por etapas.",
    },
  },
  {
    id: "mobile-app",
    status: "considering",
    stage: "later",
    title: {
      en: "Mobile companion app",
      ru: "Мобильное приложение-компаньон",
      uk: "Мобільний застосунок-компаньйон",
      pt: "App móvel complementar",
      es: "App móvil complementaria",
    },
    summary: {
      en: "Approve agent actions, see team activity and get alerts on your phone.",
      ru: "Подтверждение действий агента, активность команды и уведомления на телефоне.",
      uk: "Схвалюйте дії агентів, дивіться активність команди й отримуйте сповіщення на телефоні.",
      pt: "Aprove ações de agentes, veja a atividade da equipe e receba alertas no celular.",
      es: "Aprueba acciones de agentes, mira la actividad del equipo y recibe alertas en el móvil.",
    },
  },
  {
    id: "self-hosted",
    status: "in_progress",
    stage: "later",
    title: {
      en: "Self-hosted server and SSO",
      ru: "Свой сервер и SSO",
      uk: "Власний сервер і SSO",
      pt: "Servidor próprio e SSO",
      es: "Servidor propio y SSO",
    },
    summary: {
      en: "Run the sync server in your own infrastructure, with single sign-on for enterprise teams.",
      ru: "Сервер синхронизации в вашей инфраструктуре и единый вход для крупных команд.",
      uk: "Запускайте сервер синхронізації у своїй інфраструктурі з єдиним входом для корпоративних команд.",
      pt: "Rode o servidor de sincronização na sua própria infraestrutura, com login único para equipes corporativas.",
      es: "Ejecuta el servidor de sincronización en tu propia infraestructura, con inicio de sesión único para equipos empresariales.",
    },
  },
];

const byId = new Map(ROADMAP_ITEMS.map((item) => [item.id, item]));

/** Items people can vote for: known and not shipped yet. */
export function isVotable(id: string): boolean {
  const item = byId.get(id);
  return item !== undefined && item.status !== "shipped";
}
