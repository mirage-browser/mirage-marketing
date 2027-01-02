// Headline test on the home page. Variant "a" is the page's own title (hero.title) and is what crawlers
// and visitors without JavaScript see; "b" and "c" are the alternatives. Only the languages listed here
// take part, and only while MIRAGE_HEADLINE_TEST=1.
import type { HeadlineVariant } from "../lib/waitlist/types.js";

type Alternatives = Record<Exclude<HeadlineVariant, "a">, string>;

export const HEADLINES = {
  en: {
    b: "One browser profile per client account, end-to-end encrypted.",
    c: "A separate browser profile for every AI agent, with an API and MCP from day one.",
  },
  ru: {
    b: "Отдельный профиль браузера для каждого аккаунта клиента, со сквозным шифрованием.",
    c: "Отдельный профиль браузера для каждого ИИ-агента, с API и MCP с первого дня.",
  },
} satisfies Record<string, Alternatives>;
