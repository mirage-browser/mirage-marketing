// Chrome of the content pages (comparisons, use cases). The pages themselves are data in content/.
import type { Locale } from "../lib/legal.js";

const en = {
  compareNav: "Comparisons",
  useCasesNav: "Use cases",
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
};

const ru: typeof en = {
  compareNav: "Сравнения",
  useCasesNav: "Сценарии",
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
};

export const CONTENT_UI: Record<Locale, typeof en> = { en, ru };
