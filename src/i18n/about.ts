// Copy of the About page. English and Russian only: other languages link to the English page.
// The operator's legal wording comes from the site config, never from here.
import type { FullLocale } from "../lib/locales.js";

interface Principle {
  title: string;
  text: string;
  /** Site page that shows the principle at work. */
  path: string;
  link: string;
}

interface AboutCopy {
  title: string;
  metaDescription: string;
  lead: string;
  whoTitle: string;
  /** "{operator}" is replaced with the operator from the site config. */
  who: string;
  whyTitle: string;
  why: string[];
  principlesTitle: string;
  principles: Principle[];
  contactTitle: string;
  contact: string;
  support: string;
}

export const ABOUT: Record<FullLocale, AboutCopy> = {
  en: {
    title: "About Mirage Browser",
    metaDescription:
      "Who builds Mirage Browser, why, and the rules we hold ourselves to: encrypted profiles, a public telemetry list, honest comparisons and an open roadmap.",
    lead: "Mirage Browser is an antidetect browser for teams and automation. It asks you to trust it with cookies, sessions and accounts, so here is who is behind it and what we promise in return.",
    whoTitle: "Who builds it",
    who: "Mirage is run by {operator}. It is a small independent project, not a subsidiary of another antidetect vendor, and it is funded by its plans, not by your data.",
    whyTitle: "Why we started",
    why: [
      "When a browser syncs profiles through a server that can read them, one breach of that server or one request to its owner exposes every account inside.",
      "We wanted the opposite: profiles encrypted on your computer before they reach the cloud, an API and MCP server for automation and AI agents from the first day, and a free plan that includes all three.",
    ],
    principlesTitle: "What we hold ourselves to",
    principles: [
      {
        title: "Your profiles are yours",
        text: "Cloud profiles are encrypted end to end. Our servers store and sync them but cannot read them.",
        path: "/security/",
        link: "How the encryption works",
      },
      {
        title: "Nothing hidden in telemetry",
        text: "The list of everything the app sends is generated from the code that checks each event, and you can switch it off.",
        path: "/telemetry/",
        link: "What the app sends",
      },
      {
        title: "Honest claims",
        text: "We do not promise that anything is undetectable. Every competitor figure on the site names its source and the date we checked it.",
        path: "/compare/",
        link: "Comparisons with sources",
      },
      {
        title: "Planning in the open",
        text: "The roadmap is public and your votes change the order of work.",
        path: "/roadmap/",
        link: "Roadmap",
      },
    ],
    contactTitle: "Talk to us",
    contact: "Questions, ideas or criticism: write to",
    support: "Help and support",
  },
  ru: {
    title: "О проекте Mirage Browser",
    metaDescription:
      "Кто делает Mirage Browser, зачем и каких правил мы держимся: зашифрованные профили, открытый список телеметрии, честные сравнения и публичный роадмап.",
    lead: "Mirage Browser — антидетект-браузер для команд и автоматизации. Вы доверяете ему куки, сессии и аккаунты, поэтому вот кто за ним стоит и что мы обещаем взамен.",
    whoTitle: "Кто делает",
    who: "Оператор Mirage — {operator}. Это небольшой независимый проект, а не дочерний продукт другого антидетекта, и он живёт на тарифы, а не на ваши данные.",
    whyTitle: "Зачем мы начали",
    why: [
      "Если браузер синхронизирует профили через сервер, который может их прочитать, одна утечка с этого сервера или один запрос к его владельцу открывают все аккаунты внутри.",
      "Мы хотели наоборот: профили шифруются на вашем компьютере до отправки в облако, API и MCP-сервер для автоматизации и ИИ-агентов с первого дня, бесплатный тариф, в который входит всё это.",
    ],
    principlesTitle: "Каких правил держимся",
    principles: [
      {
        title: "Ваши профили — ваши",
        text: "Облачные профили зашифрованы сквозным шифрованием. Наши серверы хранят и синхронизируют их, но прочитать не могут.",
        path: "/security/",
        link: "Как устроено шифрование",
      },
      {
        title: "Ничего скрытого в телеметрии",
        text: "Список всего, что отправляет приложение, генерируется из кода, который проверяет каждое событие, и её можно выключить.",
        path: "/telemetry/",
        link: "Что отправляет приложение",
      },
      {
        title: "Честные обещания",
        text: "Мы не обещаем, что что-то невозможно обнаружить. У каждой цифры о конкурентах на сайте указаны источник и дата проверки.",
        path: "/compare/",
        link: "Сравнения с источниками",
      },
      {
        title: "Планы в открытую",
        text: "Роадмап открыт, и ваши голоса меняют порядок работы.",
        path: "/roadmap/",
        link: "Роадмап",
      },
    ],
    contactTitle: "Связаться с нами",
    contact: "Вопросы, идеи или критика — пишите на",
    support: "Помощь и поддержка",
  },
};
