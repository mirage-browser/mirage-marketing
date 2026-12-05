// Public roadmap. Edited by pull request; ids are stable because votes refer to them.
// Keep it in step with ROADMAP.md, in words a user understands, without dates we cannot keep.
import type { FullLocale } from "../locales.js";

export const ROADMAP_STATUSES = ["in_progress", "planned", "considering", "shipped"] as const;
export type RoadmapStatus = (typeof ROADMAP_STATUSES)[number];
export const ROADMAP_STAGES = ["alpha", "beta", "v1", "later"] as const;
export type RoadmapStage = (typeof ROADMAP_STAGES)[number];

export interface RoadmapItem {
  id: string;
  status: RoadmapStatus;
  stage: RoadmapStage;
  title: Record<FullLocale, string>;
  summary: Record<FullLocale, string>;
}

export const ROADMAP_ITEMS: readonly RoadmapItem[] = [
  {
    id: "local-profiles",
    status: "in_progress",
    stage: "alpha",
    title: { en: "Local profiles and fingerprints", ru: "Локальные профили и отпечатки" },
    summary: {
      en: "Isolated profiles on a Firefox-based core with consistent fingerprints, folders, tags, templates, bulk edits and a self-check page.",
      ru: "Изолированные профили на ядре Firefox с согласованными отпечатками, папки, теги, шаблоны, массовая правка и страница самопроверки.",
    },
  },
  {
    id: "proxy-manager",
    status: "in_progress",
    stage: "alpha",
    title: { en: "Proxy manager", ru: "Менеджер прокси" },
    summary: {
      en: "HTTP, HTTPS and SOCKS5 proxies with checks, bulk import and DNS that goes through the proxy.",
      ru: "Прокси HTTP, HTTPS и SOCKS5 с проверкой, массовым импортом и DNS через прокси.",
    },
  },
  {
    id: "local-api",
    status: "in_progress",
    stage: "alpha",
    title: { en: "Local API and Playwright", ru: "Local API и Playwright" },
    summary: {
      en: "Start, stop and control profiles from your own scripts on every plan, with SDKs for TypeScript and Python and a CLI.",
      ru: "Запуск, остановка и управление профилями из своих скриптов на любом тарифе, SDK для TypeScript и Python, CLI.",
    },
  },
  {
    id: "cloud-sync",
    status: "planned",
    stage: "alpha",
    title: { en: "End-to-end encrypted cloud sync", ru: "Облачная синхронизация со сквозным шифрованием" },
    summary: {
      en: "Profiles follow you between devices. They are encrypted on your device; our servers hold only ciphertext.",
      ru: "Профили доступны на всех ваших устройствах. Шифруются на устройстве, на серверах только шифротекст.",
    },
  },
  {
    id: "teams",
    status: "planned",
    stage: "alpha",
    title: { en: "Teams, roles and profile sharing", ru: "Команды, роли и передача профилей" },
    summary: {
      en: "Invite teammates, share or hand over profiles, limit what each role can see, and keep an activity log.",
      ru: "Приглашайте коллег, делитесь профилями или передавайте их, ограничивайте права ролей, смотрите журнал действий.",
    },
  },
  {
    id: "mcp-agents",
    status: "planned",
    stage: "beta",
    title: { en: "MCP server for AI agents", ru: "MCP-сервер для ИИ-агентов" },
    summary: {
      en: "Let Claude, Cursor and other agents work in a profile with allowed sites, actions that need your approval and a full log.",
      ru: "Claude, Cursor и другие агенты работают в профиле: разрешённые сайты, подтверждение опасных действий, полный журнал.",
    },
  },
  {
    id: "synchronizer",
    status: "planned",
    stage: "beta",
    title: { en: "Window synchronizer", ru: "Синхронизатор окон" },
    summary: {
      en: "Repeat one window's actions in dozens of profiles, built into the browser core.",
      ru: "Повтор действий одного окна в десятках профилей, встроенный в ядро браузера.",
    },
  },
  {
    id: "blackbox",
    status: "planned",
    stage: "beta",
    title: { en: "Blackbox session recorder", ru: "«Чёрный ящик» сессий" },
    summary: {
      en: "An encrypted record of pages, clicks and network errors in a profile, with a player to see what happened.",
      ru: "Зашифрованная запись страниц, кликов и сетевых ошибок профиля и плеер, чтобы увидеть, что произошло.",
    },
  },
  {
    id: "migration-dolphin",
    status: "in_progress",
    stage: "beta",
    title: { en: "Move from Dolphin Anty and AdsPower", ru: "Переезд из Dolphin Anty и AdsPower" },
    summary: {
      en: "Import profiles, cookies and proxies with an honest report of what moves over and what changes with the engine.",
      ru: "Импорт профилей, cookies и прокси с честным отчётом о том, что переносится и что меняется при смене движка.",
    },
  },
  {
    id: "payments",
    status: "planned",
    stage: "beta",
    title: { en: "Paid plans by card and crypto", ru: "Оплата картой и криптовалютой" },
    summary: {
      en: "Pro, Team and Agency plans with card payments and crypto; an email is all you need to sign up.",
      ru: "Тарифы Pro, Team и Agency, оплата картой и криптовалютой; для регистрации достаточно почты.",
    },
  },
  {
    id: "signed-builds",
    status: "planned",
    stage: "beta",
    title: { en: "Signed builds for Windows and macOS", ru: "Подписанные сборки для Windows и macOS" },
    summary: {
      en: "Installers without SmartScreen and Gatekeeper warnings, with automatic updates.",
      ru: "Установщики без предупреждений SmartScreen и Gatekeeper, с автообновлением.",
    },
  },
  {
    id: "ukrainian",
    status: "planned",
    stage: "beta",
    title: { en: "Ukrainian interface", ru: "Украинский интерфейс" },
    summary: {
      en: "The app, website and help centre in Ukrainian, alongside English and Russian.",
      ru: "Приложение, сайт и справка на украинском, вместе с английским и русским.",
    },
  },
  {
    id: "no-code-scenarios",
    status: "considering",
    stage: "later",
    title: { en: "No-code scenarios", ru: "Сценарии без кода" },
    summary: {
      en: "Record and build scenarios without code, run them on a schedule and export them to Playwright.",
      ru: "Запись и сборка сценариев без кода, запуск по расписанию и экспорт в Playwright.",
    },
  },
  {
    id: "warmup",
    status: "considering",
    stage: "later",
    title: { en: "Profile warm-up and cookie robot", ru: "Прогрев профилей и cookie-робот" },
    summary: {
      en: "Build a natural browsing history for new profiles automatically.",
      ru: "Автоматически набирать естественную историю для новых профилей.",
    },
  },
  {
    id: "integrations",
    status: "considering",
    stage: "later",
    title: { en: "Webhooks, n8n, Make and Zapier", ru: "Вебхуки, n8n, Make и Zapier" },
    summary: {
      en: "Trigger and react to profile events from your automation tools, plus a Telegram bot.",
      ru: "Запуск и реакция на события профилей из ваших инструментов автоматизации и Telegram-бот.",
    },
  },
  {
    id: "cloud-runner",
    status: "considering",
    stage: "later",
    title: { en: "Cloud API and headless runner", ru: "Облачный API и headless-раннер" },
    summary: {
      en: "Run profiles on a server or in Docker without the desktop app.",
      ru: "Запуск профилей на сервере или в Docker без настольного приложения.",
    },
  },
  {
    id: "mobile-fingerprints",
    status: "considering",
    stage: "later",
    title: { en: "Mobile fingerprints", ru: "Мобильные отпечатки" },
    summary: {
      en: "Profiles that look like Android and iOS browsers.",
      ru: "Профили, которые выглядят как браузеры Android и iOS.",
    },
  },
  {
    id: "import-more",
    status: "considering",
    stage: "later",
    title: { en: "Import from GoLogin, Octo and Multilogin", ru: "Импорт из GoLogin, Octo и Multilogin" },
    summary: {
      en: "The same honest migration for more antidetect browsers.",
      ru: "Тот же честный перенос из других антидетект-браузеров.",
    },
  },
  {
    id: "chromium-core",
    status: "in_progress",
    stage: "alpha",
    title: {
      en: "Chromium-based core: rolling out gradually",
      ru: "Ядро на Chromium: выкатываем постепенно",
    },
    summary: {
      en: "Chrome profiles for sites that expect Chrome, with Chrome extensions and CDP for Puppeteer and Selenium. They reach accounts in stages.",
      ru: "Профили Chrome для сайтов, которые ждут Chrome, с расширениями Chrome и CDP для Puppeteer и Selenium. Открываем их аккаунтам поэтапно.",
    },
  },
  {
    id: "mobile-app",
    status: "considering",
    stage: "later",
    title: { en: "Mobile companion app", ru: "Мобильное приложение-компаньон" },
    summary: {
      en: "Approve agent actions, see team activity and get alerts on your phone.",
      ru: "Подтверждение действий агента, активность команды и уведомления на телефоне.",
    },
  },
  {
    id: "self-hosted",
    status: "considering",
    stage: "later",
    title: { en: "Self-hosted server and SSO", ru: "Свой сервер и SSO" },
    summary: {
      en: "Run the sync server in your own infrastructure, with single sign-on for enterprise teams.",
      ru: "Сервер синхронизации в вашей инфраструктуре и единый вход для крупных команд.",
    },
  },
];

const byId = new Map(ROADMAP_ITEMS.map((item) => [item.id, item]));

/** Items people can vote for: known and not shipped yet. */
export function isVotable(id: string): boolean {
  const item = byId.get(id);
  return item !== undefined && item.status !== "shipped";
}
