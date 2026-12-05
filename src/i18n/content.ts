// Chrome of the content pages (comparisons, use cases). The pages themselves are data in content/.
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
  tryIt: "Try it here",
  tryItNote: "A working model of the app's screen. Nothing is sent anywhere.",
  blogNav: "Blog",
  blogTitle: "Mirage Browser blog",
  blogDescription:
    "Plain explanations of browser profiles, fingerprints, proxies and the rules around them, from the team that builds Mirage Browser.",
  blogLead: "Plain explanations of browser profiles, fingerprints and proxies, and of the rules around them.",
  published: "Published {date}",
  useCasesTitle: "What do teams use Mirage Browser for?",
  useCasesDescription:
    "How agencies, online stores, QA teams, data teams and developers of AI agents work with separate browser profiles in Mirage Browser.",
  useCasesLead:
    "Each page describes one kind of work: the problem, how separate profiles solve it, what the free plan covers and where the limits are.",
  updated: "Updated {date}",
  cta: "Join the waitlist",
  ctaNote: "Mirage Browser is in closed alpha. Builds go out by invitation.",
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
  tryIt: "Попробуйте здесь",
  tryItNote: "Рабочая модель экрана приложения. Ничего никуда не отправляется.",
  blogNav: "Блог",
  blogTitle: "Блог Mirage Browser",
  blogDescription:
    "Простые объяснения профилей браузера, отпечатков, прокси и правил вокруг них от команды, которая делает Mirage Browser.",
  blogLead: "Простые объяснения профилей браузера, отпечатков и прокси, а также правил вокруг них.",
  published: "Опубликовано {date}",
  useCasesTitle: "Для чего команды используют Mirage Browser?",
  useCasesDescription:
    "Как агентства, интернет-магазины, QA, команды сбора данных и разработчики ИИ-агентов работают с отдельными профилями браузера в Mirage Browser.",
  useCasesLead:
    "Каждая страница описывает один вид работы: задачу, как её решают отдельные профили, что входит в бесплатный тариф и где ограничения.",
  updated: "Обновлено {date}",
  cta: "Записаться в лист ожидания",
  ctaNote: "Mirage Browser в закрытой альфе. Сборки рассылаются по приглашениям.",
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
