// Chrome of the content pages (comparisons, use cases). The pages themselves are data in content/.
import type { BlogClusterId } from "../lib/blog.js";
import type { Locale } from "../lib/legal.js";
import { ES_CONTENT } from "./es.js";
import { PT_CONTENT } from "./pt.js";
import { UK_CONTENT } from "./uk.js";

const en = {
  compareNav: "Comparisons",
  useCasesNav: "Use cases",
  featuresNav: "Features",
  featuresTitle: "What can Mirage Browser do?",
  featuresDescription:
    "Every part of Mirage Browser on its own page: profiles, fingerprints, proxies, cores, synchronizer, scenarios, AI agents, SDK, CLI, webhooks, Telegram, Docker, cloud sync, teams and recordings.",
  featuresLead:
    "Every part of the app on its own page: what it does, how to use it, with examples you can copy.",
  copy: "Copy",
  copied: "Copied",
  inApp: "In the app",
  inAppNote: "Screens of the current build with demo data, not a mock-up.",
  blogNav: "Blog",
  blogTitle: "Mirage Browser blog",
  blogDescription:
    "Plain explanations of browser profiles, fingerprints, proxies and the rules around them, from the team that builds Mirage Browser.",
  blogLead: "Plain explanations of browser profiles, fingerprints and proxies, and of the rules around them.",
  blogAll: "All topics",
  blogRss: "RSS feed",
  changelogNav: "What's new",
  changelogTitle: "What's new in Mirage Browser",
  changelogDescription:
    "A monthly summary of what changed in Mirage Browser: new features, fixes and the state of the browser cores.",
  changelogLead:
    "One summary a month of what changed in the app. Version numbers start with the public beta.",
  coreStatus: {
    title: "Browser core",
    core: "Firefox-based core",
    stable: "Current stable Firefox",
    released: "Firefox {major}, released {date}",
    releasesBehind: "Firefox releases behind",
    daysBetween: "Days between the two releases",
    noVersion: "The core version could not be read from our update server when this page was built.",
    noGap:
      "Firefox release dates could not be read from Mozilla when this page was built, so the gap is not shown.",
    checked:
      "The core version comes from our update server, Firefox versions and dates come from Mozilla. Checked on {date}.",
  },
  blogRelated: "Read next",
  blogFilterLabel: "Filter articles by topic",
  blogClusters: {
    fingerprints: {
      title: "Browser fingerprints and signals",
      lead: "What websites read from Canvas, WebGL, fonts, audio, TLS and system headers, and why consistency matters.",
      cta: "Check your current browser signals",
    },
    proxies: {
      title: "Proxies, DNS and network leaks",
      lead: "Protocols, IP types, WebRTC, DNS and IPv6 leaks, and how to test a proxy before using a profile.",
      cta: "See how Mirage checks and isolates proxies",
    },
    "ai-agents": {
      title: "AI agents and MCP",
      lead: "Connecting Claude, Cursor or Codex to isolated browser profiles with domain allowlists, approvals and audit logs.",
      cta: "Explore AI agent policies and MCP",
    },
    automation: {
      title: "Automation, Docker and QA",
      lead: "Playwright, WebDriver BiDi, headless containers, webhooks, HAR debugging and reproducible geo testing.",
      cta: "Explore the local API, SDK and CLI",
    },
    "security-teams": {
      title: "Security, encryption and teams",
      lead: "End-to-end encrypted sync, role-based access, offboarding, extensions and legal boundaries.",
      cta: "Read the security architecture",
    },
    choosing: {
      title: "Architecture, migration and choosing",
      lead: "Firefox and Chromium cores, engine updates, window synchronizers and moving existing profiles.",
      cta: "Compare antidetect browsers side by side",
    },
  } satisfies Record<BlogClusterId, { title: string; lead: string; cta: string }>,
  published: "Published {date}",
  useCasesTitle: "What do teams use Mirage Browser for?",
  useCasesDescription:
    "How agencies, online stores, QA teams, data teams and developers of AI agents work with separate browser profiles in Mirage Browser.",
  useCasesLead:
    "Each page describes one kind of work: the problem, how separate profiles solve it, what the free plan covers and where the limits are.",
  updated: "Updated {date}",
  cta: "Join the waitlist",
  ctaNote: "Mirage Browser is in development. The closed alpha opens to the waitlist first.",
  packagesNote:
    "The Mirage SDK, command line and Docker image are not published yet: npm, PyPI and the image registry do not have them. The code on this page shows how they will work.",
  checkNav: "Browser check",
  check: {
    noscript: "This check reads values with JavaScript. Turn it on for this page to see the result.",
    summaryTitle: "Do the values agree?",
    tzRow: "Browser time zone and time zone of the IP address",
    rtcRow: "WebRTC public address and IP address",
    reading: "Reading…",
    match: "Match",
    mismatch: "Differ",
    unknown: "Not enough data",
    runAgain: "Check again",
    learnMore: "Read more",
    unavailable: "Not available in this browser",
    ipUnavailable: "Could not get the address. Try again later.",
    ipZone: "time zone {zone}",
    fontsFound: "{n} fonts from the test list",
    cores: "{n} processor cores",
    memory: "about {n} GB of memory",
    hash: "hash",
    rtcNone: "WebRTC returned no addresses",
    rtcPublic: "public",
    rtcLocal: "local",
    dnsNone: "No resolver reached our name server in time. Run the check again.",
  },
};

const ru: typeof en = {
  compareNav: "Сравнения",
  useCasesNav: "Сценарии",
  featuresNav: "Возможности",
  featuresTitle: "Что умеет Mirage Browser?",
  featuresDescription:
    "Каждая часть Mirage Browser на своей странице: профили, отпечатки, прокси, ядра, синхронизатор, сценарии, ИИ-агенты, SDK, CLI, вебхуки, Telegram, Docker, облачная синхронизация, команды и записи.",
  featuresLead:
    "Каждая часть приложения на своей странице: что она делает, как ей пользоваться, с примерами, которые можно скопировать.",
  copy: "Копировать",
  copied: "Скопировано",
  inApp: "В приложении",
  inAppNote: "Экраны текущей сборки с демо-данными, не макет.",
  blogNav: "Блог",
  blogTitle: "Блог Mirage Browser",
  blogDescription:
    "Простые объяснения профилей браузера, отпечатков, прокси и правил вокруг них от команды, которая делает Mirage Browser.",
  blogLead: "Простые объяснения профилей браузера, отпечатков и прокси, а также правил вокруг них.",
  blogAll: "Все темы",
  blogRss: "RSS-лента",
  changelogNav: "Что нового",
  changelogTitle: "Что нового в Mirage Browser",
  changelogDescription:
    "Ежемесячная сводка изменений в Mirage Browser: новые функции, исправления и состояние ядер браузера.",
  changelogLead:
    "Одна сводка в месяц о том, что изменилось в приложении. Номера версий появятся с публичной бетой.",
  coreStatus: {
    title: "Ядро браузера",
    core: "Ядро на основе Firefox",
    stable: "Текущий стабильный Firefox",
    released: "Firefox {major}, вышел {date}",
    releasesBehind: "Отставание в выпусках Firefox",
    daysBetween: "Дней между этими выпусками",
    noVersion: "При сборке страницы не удалось прочитать версию ядра с нашего сервера обновлений.",
    noGap:
      "При сборке страницы не удалось прочитать у Mozilla даты выпусков Firefox, поэтому отставание не показано.",
    checked:
      "Версия ядра взята с нашего сервера обновлений, версии и даты Firefox — у Mozilla. Проверено {date}",
  },
  blogRelated: "Читайте также",
  blogFilterLabel: "Фильтр статей по темам",
  blogClusters: {
    fingerprints: {
      title: "Отпечатки и сигналы браузера",
      lead: "Что сайты читают из Canvas, WebGL, шрифтов, звука, TLS и заголовков, и почему важна согласованность.",
      cta: "Проверить сигналы вашего браузера",
    },
    proxies: {
      title: "Прокси, DNS и утечки сети",
      lead: "Протоколы, типы IP, утечки WebRTC, DNS и IPv6, а также проверка прокси до запуска профиля.",
      cta: "Как Mirage проверяет и изолирует прокси",
    },
    "ai-agents": {
      title: "ИИ-агенты и MCP",
      lead: "Подключение Claude, Cursor или Codex к изолированным профилям со списком доменов, подтверждениями и журналом.",
      cta: "Подробнее про ИИ-агентов и MCP",
    },
    automation: {
      title: "Автоматизация, Docker и QA",
      lead: "Playwright, WebDriver BiDi, контейнеры, вебхуки, разбор HAR и воспроизводимое гео-тестирование.",
      cta: "Локальный API, SDK и CLI в Mirage",
    },
    "security-teams": {
      title: "Безопасность, шифрование и команды",
      lead: "Сквозное шифрование, ролевой доступ, передача профилей, отключение подрядчиков и правовые рамки.",
      cta: "Как устроена безопасность Mirage",
    },
    choosing: {
      title: "Выбор, ядра и переезд",
      lead: "Ядра Firefox и Chromium, обновления версий, синхронизатор окон и перенос существующих профилей.",
      cta: "Сравнить антидетект-браузеры",
    },
  } satisfies Record<BlogClusterId, { title: string; lead: string; cta: string }>,
  published: "Опубликовано {date}",
  useCasesTitle: "Для чего команды используют Mirage Browser?",
  useCasesDescription:
    "Как агентства, интернет-магазины, QA, команды сбора данных и разработчики ИИ-агентов работают с отдельными профилями браузера в Mirage Browser.",
  useCasesLead:
    "Каждая страница описывает один вид работы: задачу, как её решают отдельные профили, что входит в бесплатный тариф и где ограничения.",
  updated: "Обновлено {date}",
  cta: "Записаться в лист ожидания",
  ctaNote: "Mirage Browser в разработке. Закрытая альфа сначала откроется для листа ожидания.",
  packagesNote:
    "SDK, командная строка и Docker-образ Mirage ещё не опубликованы: в npm, PyPI и реестре образов их нет. Код на этой странице показывает, как они будут работать.",
  checkNav: "Проверка браузера",
  check: {
    noscript:
      "Проверка читает значения через JavaScript. Включите его для этой страницы, чтобы увидеть результат.",
    summaryTitle: "Согласованы ли значения?",
    tzRow: "Часовой пояс браузера и часовой пояс IP-адреса",
    rtcRow: "Публичный адрес WebRTC и IP-адрес",
    reading: "Читаю…",
    match: "Совпадают",
    mismatch: "Различаются",
    unknown: "Недостаточно данных",
    runAgain: "Проверить ещё раз",
    learnMore: "Подробнее",
    unavailable: "Недоступно в этом браузере",
    ipUnavailable: "Не удалось получить адрес. Попробуйте позже.",
    ipZone: "часовой пояс {zone}",
    fontsFound: "Шрифтов из тестового списка: {n}",
    cores: "Ядер процессора: {n}",
    memory: "памяти около {n} ГБ",
    hash: "хеш",
    rtcNone: "WebRTC не вернул адресов",
    rtcPublic: "публичный",
    rtcLocal: "локальный",
    dnsNone: "Ни один резолвер не дошёл до нашего DNS-сервера вовремя. Запустите проверку ещё раз.",
  },
};

export type ContentUi = typeof en;

export const CONTENT_UI: Record<Locale, ContentUi> = {
  en,
  ru,
  uk: { ...en, ...UK_CONTENT },
  pt: { ...en, ...PT_CONTENT },
  es: { ...en, ...ES_CONTENT },
};
