// Copy of the interactive blocks on the home and feature pages: the fingerprint builder and the
// agent policy editor. Russian must have exactly the same keys.
import type { Locale } from "../lib/legal.js";
import { ES_DEMOS } from "./es.js";
import { PT_DEMOS } from "./pt.js";
import { UK_DEMOS } from "./uk.js";

const en = {
  fingerprint: {
    title: "Build a consistent device",
    lead: "Pick where the proxy exits and which system the profile runs. Mirage puts together values that belong to one real device, and here they sit next to what your own browser says right now.",
    country: "Proxy exit",
    os: "System",
    another: "Another device",
    columns: { value: "Value", profile: "Mirage profile", yours: "Your browser now" },
    rows: {
      zone: "Time zone",
      language: "Languages",
      platform: "Platform",
      screen: "Screen",
      gpu: "Graphics (WebGL)",
      fonts: "Fonts",
    },
    differs: "differs from the proxy country",
    note: "Your browser's values are read on this page and go nowhere. A site compares them in the same way.",
    countries: {
      DE: "Germany",
      GB: "United Kingdom",
      US: "United States",
      BR: "Brazil",
      JP: "Japan",
      UA: "Ukraine",
    },
  },
  policy: {
    title: "Set an AI agent's limits",
    lead: "A profile's policy decides every step an agent takes through MCP. Change the policy and see what happens to the same six steps.",
    interact: "May click and type",
    domains: "Allowed domains",
    otherwise: "Other domains",
    classes: "Actions",
    decisions: { allow: "Allow", ask: "Ask", deny: "Deny" },
    classNames: { SEND: "Send messages", DOWNLOAD: "Download files", SPEND: "Payments" },
    always: "always asks",
    steps: [
      "Read shop.example/orders",
      "Click “Track order” on shop.example",
      "Open news.example",
      "Send a message on mail.example",
      "Download invoice.pdf from shop.example",
      "Pay for the order on shop.example",
    ],
    result: "What the agent gets",
    outcome: { allow: "Allowed", ask: "Asks you first", deny: "Denied" },
    note: "Payments, saved passwords and granting access always need your approval, whatever the policy says. The agent never sees passwords.",
  },
};

export type DemoStrings = typeof en;

const ru: DemoStrings = {
  fingerprint: {
    title: "Соберите согласованное устройство",
    lead: "Выберите, где выходит прокси и на какой системе работает профиль. Mirage подбирает значения одного реального устройства, а здесь они стоят рядом с тем, что сейчас говорит ваш браузер.",
    country: "Выход прокси",
    os: "Система",
    another: "Другое устройство",
    columns: { value: "Значение", profile: "Профиль Mirage", yours: "Ваш браузер сейчас" },
    rows: {
      zone: "Часовой пояс",
      language: "Языки",
      platform: "Платформа",
      screen: "Экран",
      gpu: "Графика (WebGL)",
      fonts: "Шрифты",
    },
    differs: "не совпадает со страной прокси",
    note: "Значения вашего браузера читаются на этой странице и никуда не уходят. Сайт сравнивает их так же.",
    countries: {
      DE: "Германия",
      GB: "Великобритания",
      US: "США",
      BR: "Бразилия",
      JP: "Япония",
      UA: "Украина",
    },
  },
  policy: {
    title: "Задайте границы ИИ-агента",
    lead: "Политика профиля решает судьбу каждого шага агента через MCP. Измените политику и посмотрите, что станет с теми же шестью шагами.",
    interact: "Может кликать и печатать",
    domains: "Разрешённые домены",
    otherwise: "Другие домены",
    classes: "Действия",
    decisions: { allow: "Разрешить", ask: "Спросить", deny: "Запретить" },
    classNames: { SEND: "Отправка сообщений", DOWNLOAD: "Скачивание файлов", SPEND: "Платежи" },
    always: "всегда спрашивает",
    steps: [
      "Прочитать shop.example/orders",
      "Нажать «Отследить заказ» на shop.example",
      "Открыть news.example",
      "Отправить сообщение на mail.example",
      "Скачать invoice.pdf с shop.example",
      "Оплатить заказ на shop.example",
    ],
    result: "Что получит агент",
    outcome: { allow: "Разрешено", ask: "Сначала спросит вас", deny: "Запрещено" },
    note: "Платежи, сохранённые пароли и выдача доступа всегда требуют вашего подтверждения, что бы ни было в политике. Паролей агент не видит.",
  },
};

export const DEMOS: Record<Locale, DemoStrings> = { en, ru, uk: UK_DEMOS, pt: PT_DEMOS, es: ES_DEMOS };
