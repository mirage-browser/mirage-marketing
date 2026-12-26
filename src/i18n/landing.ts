// Copy that only the landing and the site chrome use: the product demo, the short answer,
// the encryption diagram, plan cards and the cost calculator. Everything else stays in strings.ts.
// Russian must have exactly the same keys; test/compliance-copy.test.ts reads this file too.
import type { PlanId } from "../lib/billing.js";
import type { Locale } from "../lib/legal.js";
import { ES_LANDING, ES_LANDING_MAIN } from "./es.js";
import { PT_LANDING, PT_LANDING_MAIN } from "./pt.js";
import { UK_LANDING } from "./uk.js";
import { count, FREE_PROFILES, PACK_GB, PACK_PROFILES, trialDays } from "./plan-figures.js";

const en = {
  nav: {
    main: "Main",
    menu: "Menu",
  },
  stats: [
    { title: "Encrypted on your device", text: "Our servers store ciphertext only" },
    {
      title: `${count("en", FREE_PROFILES, { one: "free profile", other: "free profiles" })}`,
      text: "With the local API and MCP",
    },
    { title: "API on every plan", text: "Playwright, SDK, CLI and MCP" },
    { title: "macOS and Linux first", text: "Windows later. Local profiles work without an account" },
  ],
  tour: {
    label: "Screens of the Mirage Browser app",
    note: "Screens of the current build with demo data, not a mock-up.",
    theme: { label: "App theme", dark: "Dark", light: "Light" },
    kicker: "Inside the app",
    title: "This is what you will work in",
    lead: "Real screens of the current build. The names, proxies and addresses are demo data.",
    screens: {
      profiles: {
        title: "Profiles",
        text: "Every profile is a separate browser: folders, tags, status, its proxy with the exit country, and a consistency score.",
      },
      editor: {
        title: "Profile editor",
        text: "One screen per profile: name, folder, status, tags, notes and start pages, next to a summary of what sites will see.",
      },
      fingerprint: {
        title: "Fingerprint",
        text: "The device comes from a database of real ones, so the user agent, platform, screen, CPU threads and graphics fit together.",
      },
      proxies: {
        title: "Proxies",
        text: "Paste a list in any common format: Mirage checks each proxy and shows the exit city, IP type and latency.",
      },
      bulk: {
        title: "Bulk actions",
        text: "Select profiles and act on all of them at once: launch, stop, move, change the proxy, tag or delete.",
      },
      scenarios: {
        title: "Scenarios",
        text: "Scenarios without code open pages, fill fields, read values and loop, then run on any profile.",
      },
      agents: {
        title: "AI agents",
        text: "AI agents reach only the profiles with a policy, and payments, passwords and access changes wait for you by default.",
      },
    },
    rows: [
      {
        title: "Hundreds of profiles in one table",
        text: "Folders, tags, statuses and favorites keep clients and projects apart. The proxy column shows the exit country, and the consistency score warns you before a site notices a mismatch.",
      },
      {
        title: "A fingerprint from a real device",
        text: "Mirage takes a recorded device, so the user agent, platform, screen and graphics agree with each other. Time zone and language follow the proxy exit, and the summary on the right shows what a site will see.",
      },
      {
        title: "Proxies checked before you launch",
        text: "Paste HTTP or SOCKS5 proxies once. Each one is checked for latency, exit IP, city and type, and the list shows how many profiles use it.",
      },
      {
        title: "Routine work as scenarios",
        text: "Record steps or write them without code, run them on one profile or many, and start them from the API, the CLI or the SDK.",
      },
      {
        title: "AI agents under your rules",
        text: "Claude, Cursor and other MCP clients work only in the profiles you allowed. Spending money, entering passwords and granting access wait for your answer by default.",
      },
      {
        title: "One action for many profiles",
        text: "Select any number of profiles to launch, stop, move to a folder, change the proxy or tag them in one step.",
      },
    ],
    alt: {
      profiles: "Mirage Browser: the profile list with folders, tags, proxies and consistency scores",
      editor: "Mirage Browser: the profile editor",
      fingerprint: "Mirage Browser: the fingerprint tab of a profile",
      editorProxy: "Mirage Browser: the proxy tab of a profile with the place the profile will claim",
      proxies: "Mirage Browser: the proxy list with location, IP type and health",
      bulk: "Mirage Browser: three selected profiles and the bulk actions bar",
      scenarios: "Mirage Browser: the list of scenarios",
      api: "Mirage Browser: the local API and API keys",
      agents: "Mirage Browser: agent policies for each profile",
      templates: "Mirage Browser: profile templates",
      palette: "Mirage Browser: the command palette",
      integrations: "Mirage Browser: webhooks and the Telegram bot",
      quickstart: "Mirage Browser: the quick start for the CLI, TypeScript and Python",
      recordings: "Mirage Browser: recording settings",
    },
  },
  answer: {
    kicker: "Short answer",
    text: "Mirage Browser is an antidetect browser for people who run many clients, stores and projects from one computer. Every profile is a separate browser with its own cookies, fingerprint and proxy; cloud copies are encrypted on your device, and an API lets scripts and AI agents work in profiles under your rules.",
    more: "What an antidetect browser is and how it works",
    facts: [
      { name: "Category", value: "Antidetect browser, browser automation" },
      {
        name: "Platforms",
        value: "macOS 12+, Ubuntu 22.04+ and other Linux x64 first; Windows 10 and 11 later",
      },
      {
        name: "Plans",
        value: `Free, Pro, Team, Agency. Team free for ${trialDays("en")}: you turn it on in the app`,
      },
      {
        name: "Status",
        value: "In development, the closed alpha has not started yet. Public downloads open with the beta",
      },
    ],
  },
  features: {
    kicker: "What is inside",
    tags: ["Encryption", "Free plan", "Automation", "AI agents", "Synchronizer", "Black Box"],
    all: "Every feature on its own page",
    tryKicker: "Try it here",
  },
  how: {
    kicker: "How it works",
    codeLabel: "A script opens a profile through the SDK",
    codeComment: "the key comes from MIRAGE_API_KEY",
  },
  security: {
    kicker: "Privacy",
    title: "End-to-end encryption is the access boundary here, not a label",
    lead: "Our servers sync profiles and keep teams together, but they never become a trusted reader of your data.",
    nodes: [
      {
        title: "Your device",
        text: "Keys are made and kept here. Profiles are encrypted before they leave.",
      },
      {
        title: "Mirage cloud",
        text: "Stores ciphertext and wrapped keys. It has nothing to read them with.",
      },
      {
        title: "Your team",
        text: "Each member unlocks only what their role allows, on devices you approved.",
      },
    ],
    plain: "cookies · fingerprint · proxy",
    points: [
      {
        title: "Traffic never goes through Mirage",
        text: "Sites open directly or through your proxy. We are not a point from which sessions can be watched.",
      },
      {
        title: "Works without an account",
        text: "The app runs offline with local profiles. An account is only for cloud sync and teams.",
      },
      {
        title: "Reports you control",
        text: "Crash reports and product analytics are both off until you turn them on. Crash reports are cleaned of addresses, paths and proxy data on your device.",
      },
    ],
    more: "What we can and cannot see, in full",
  },
  who: { kicker: "Who it is for" },
  compare: {
    kicker: "Comparison",
    source: "Source",
    checked: "public pricing page, checked {date}",
  },
  pricing: {
    monthly: "3 months",
    yearly: "Yearly",
    billing: "Billing period",
    save: "save up to {saving}%",
    free: "Free",
    forever: "no time limit",
    trialBadge: "{days} days free",
    perMonth: "/ mo",
    yearlyNote: "per month, billed yearly",
    monthlyNote: "per month, billed every 3 months",
    monthlyCard: "Monthly",
    monthlyNoteCard: "per month: monthly by card, every 3 months in crypto",
    blurbs: {
      free: "To try everything and for small work",
      pro: "For one person with many profiles",
      team: "For a team with shared folders and roles",
      agency: "For agencies with many clients",
    } satisfies Record<PlanId, string>,
    bullets: {
      profilesAll: "{n} profiles, all of them can be in the cloud",
      profiles: "{n} profiles",
      local: "Unlimited local profiles",
      cloud: "{n} cloud profiles",
      cloudUnlimited: "Cloud profiles by contract",
      seats: "{n} seats included",
      seatOne: "For one person",
      api: "{n} parallel API/MCP browsers",
      apiUnlimited: "API/MCP browsers by contract",
      workspaces: "{n} workspaces",
      workspacesUnlimited: "Unlimited workspaces",
      roles: "Custom roles and permissions",
    },
    savings: { title: "Yearly billing saves", perYear: "{amount} a year" },
    calc: {
      title: "What will your team pay?",
      lead: "Set the size of your team, the cloud profiles and the cloud storage you need. The calculator picks the cheapest plan with add-ons.",
      profiles: "Cloud profiles",
      seats: "People",
      storage: "Cloud storage, GB",
      perMonthYearly: "per month, billed yearly",
      yearTotal: "{amount} for 12 months",
      quarterTotal: "{amount} for 3 months",
      result: "Cheapest fit",
      perMonthQuarterly: "per month, billed every 3 months",
      bundles: `{n} × capacity add-on (${count("en", PACK_PROFILES, { one: "profile", other: "profiles" })}, ${PACK_GB} GB)`,
      extraSeats: "{n} extra seats",
      free: "Free plan covers this",
      enterprise: "More than Agency holds: write to us",
    },
  },
  cta: {
    kicker: "Closed alpha soon",
    waiting: "Already on the waitlist: {count}.",
  },
  news: {
    title: "What's new",
    building: "Being built now",
    posts: "New on the blog",
    roadmap: "Full roadmap",
    blog: "All articles",
  },
};

export type LandingStrings = typeof en;

const ru: LandingStrings = {
  nav: {
    main: "Основное",
    menu: "Меню",
  },
  stats: [
    { title: "Шифрование на устройстве", text: "На наших серверах только шифротекст" },
    {
      title: `${count("ru", FREE_PROFILES, { one: "профиль", few: "профиля", many: "профилей", other: "профиля" })} бесплатно`,
      text: "С локальным API и MCP",
    },
    { title: "API на любом тарифе", text: "Playwright, SDK, CLI и MCP" },
    { title: "Сначала macOS и Linux", text: "Windows позже. Локальные профили работают без аккаунта" },
  ],
  tour: {
    label: "Экраны приложения Mirage Browser",
    note: "Экраны текущей сборки с демо-данными, не макет.",
    theme: { label: "Тема приложения", dark: "Тёмная", light: "Светлая" },
    kicker: "Внутри приложения",
    title: "Вот в чём вы будете работать",
    lead: "Настоящие экраны текущей сборки. Имена, прокси и адреса здесь демонстрационные.",
    screens: {
      profiles: {
        title: "Профили",
        text: "Каждый профиль — отдельный браузер: папки, теги, статус, прокси со страной выхода и оценка согласованности.",
      },
      editor: {
        title: "Редактор профиля",
        text: "Всё о профиле на одном экране: имя, папка, статус, теги, заметки и стартовые страницы, а рядом — что увидят сайты.",
      },
      fingerprint: {
        title: "Отпечаток",
        text: "Устройство берётся из базы реальных, поэтому User-Agent, платформа, экран, потоки процессора и графика сходятся между собой.",
      },
      proxies: {
        title: "Прокси",
        text: "Вставьте список в любом привычном формате: Mirage проверит каждый прокси и покажет город выхода, тип IP и задержку.",
      },
      bulk: {
        title: "Массовые действия",
        text: "Выделите профили и сделайте действие сразу со всеми: запуск, остановка, перенос, смена прокси, теги или удаление.",
      },
      scenarios: {
        title: "Сценарии",
        text: "Сценарии без кода открывают страницы, заполняют поля, читают значения и повторяют шаги на любом профиле.",
      },
      agents: {
        title: "AI-агенты",
        text: "AI-агенты работают только в профилях с политикой, а оплата, пароли и выдача доступа по умолчанию ждут вашего ответа.",
      },
    },
    rows: [
      {
        title: "Сотни профилей в одной таблице",
        text: "Папки, теги, статусы и избранное разводят клиентов и проекты. В колонке прокси видна страна выхода, а оценка согласованности предупредит раньше, чем сайт заметит несостыковку.",
      },
      {
        title: "Отпечаток реального устройства",
        text: "Mirage берёт записанное устройство, поэтому User-Agent, платформа, экран и графика согласованы. Часовой пояс и язык следуют за выходом прокси, а справа видно, что увидит сайт.",
      },
      {
        title: "Прокси проверены до запуска",
        text: "Вставьте HTTP- или SOCKS5-прокси один раз. Для каждого проверяются задержка, IP выхода, город и тип, а в списке видно, сколько профилей его используют.",
      },
      {
        title: "Рутина — в сценарии",
        text: "Запишите шаги или соберите их без кода, запускайте на одном профиле или на многих, а также из API, CLI или SDK.",
      },
      {
        title: "AI-агенты по вашим правилам",
        text: "Claude, Cursor и другие MCP-клиенты работают только в разрешённых профилях. Траты, ввод паролей и выдача доступа по умолчанию ждут вашего ответа.",
      },
      {
        title: "Одно действие для многих профилей",
        text: "Выделите сколько угодно профилей, чтобы запустить, остановить, перенести в папку, сменить прокси или поставить теги за один шаг.",
      },
    ],
    alt: {
      profiles: "Mirage Browser: список профилей с папками, тегами, прокси и оценкой согласованности",
      editor: "Mirage Browser: редактор профиля",
      fingerprint: "Mirage Browser: вкладка отпечатка профиля",
      editorProxy: "Mirage Browser: вкладка прокси профиля и место, за которое профиль себя выдаёт",
      proxies: "Mirage Browser: список прокси с местом, типом IP и состоянием",
      bulk: "Mirage Browser: три выделенных профиля и панель массовых действий",
      scenarios: "Mirage Browser: список сценариев",
      api: "Mirage Browser: локальный API и ключи API",
      agents: "Mirage Browser: политики агентов для каждого профиля",
      templates: "Mirage Browser: шаблоны профилей",
      palette: "Mirage Browser: палитра команд",
      integrations: "Mirage Browser: вебхуки и бот в Telegram",
      quickstart: "Mirage Browser: быстрый старт для CLI, TypeScript и Python",
      recordings: "Mirage Browser: настройки записи",
    },
  },
  answer: {
    kicker: "Короткий ответ",
    text: "Mirage Browser — антидетект-браузер для тех, кто ведёт много клиентов, магазинов и проектов с одного компьютера. Каждый профиль — отдельный браузер со своими cookies, отпечатком и прокси; облачные копии шифруются на вашем устройстве, а через API в профилях работают скрипты и ИИ-агенты по вашим правилам.",
    more: "Что такое антидетект-браузер и как он работает",
    facts: [
      { name: "Категория", value: "Антидетект-браузер, автоматизация браузера" },
      {
        name: "Платформы",
        value: "Сначала macOS 12+, Ubuntu 22.04+ и другой Linux x64; Windows 10 и 11 позже",
      },
      {
        name: "Тарифы",
        value: `Free, Pro, Team, Agency. Team бесплатно на ${trialDays("ru")}: проба включается в приложении`,
      },
      {
        name: "Статус",
        value: "В разработке, закрытая альфа ещё не началась. Публичные загрузки откроются с бетой",
      },
    ],
  },
  features: {
    kicker: "Что внутри",
    tags: ["Шифрование", "Бесплатный тариф", "Автоматизация", "ИИ-агенты", "Синхронизатор", "Чёрный ящик"],
    all: "Каждая возможность на своей странице",
    tryKicker: "Попробуйте здесь",
  },
  how: {
    kicker: "Как это работает",
    codeLabel: "Скрипт открывает профиль через SDK",
    codeComment: "ключ берётся из MIRAGE_API_KEY",
  },
  security: {
    kicker: "Приватность",
    title: "Сквозное шифрование здесь не надпись, а граница доступа",
    lead: "Наши серверы синхронизируют профили и связывают команду, но не становятся доверенным читателем ваших данных.",
    nodes: [
      { title: "Ваше устройство", text: "Ключи создаются и хранятся здесь. Профили шифруются до отправки." },
      { title: "Облако Mirage", text: "Хранит шифротекст и обёрнутые ключи. Прочитать их ему нечем." },
      {
        title: "Ваша команда",
        text: "Каждый открывает только то, что разрешает роль, на одобренных вами устройствах.",
      },
    ],
    plain: "cookies · отпечаток · прокси",
    points: [
      {
        title: "Трафик не идёт через Mirage",
        text: "Сайты открываются напрямую или через ваш прокси. Мы не точка, с которой можно наблюдать за сессиями.",
      },
      {
        title: "Работает без аккаунта",
        text: "Приложение работает офлайн с локальными профилями. Аккаунт нужен только для облака и команды.",
      },
      {
        title: "Отчёты под вашим контролем",
        text: "Отчёты об ошибках и продуктовая аналитика выключены, пока вы их не включите. Отчёты очищаются от адресов, путей и данных прокси на устройстве.",
      },
    ],
    more: "Что мы видим и чего не видим, полностью",
  },
  who: { kicker: "Для кого" },
  compare: {
    kicker: "Сравнение",
    source: "Источник",
    checked: "публичная страница тарифов, проверено {date}",
  },
  pricing: {
    monthly: "3 месяца",
    yearly: "За год",
    billing: "Период оплаты",
    save: "экономия до {saving}%",
    free: "Бесплатно",
    forever: "без ограничения по времени",
    trialBadge: "{days} дней бесплатно",
    perMonth: "/ мес",
    yearlyNote: "в месяц при оплате за год",
    monthlyNote: "в месяц при оплате за 3 месяца",
    monthlyCard: "Месяц",
    monthlyNoteCard: "в месяц: картой помесячно, криптовалютой за 3 месяца",
    blurbs: {
      free: "Попробовать всё и для небольшой работы",
      pro: "Одному человеку с большим числом профилей",
      team: "Команде с общими папками и ролями",
      agency: "Агентству со множеством клиентов",
    },
    bullets: {
      profilesAll: "{n} профилей, все могут быть облачными",
      profiles: "{n} профилей",
      local: "Локальные профили без лимита",
      cloud: "{n} облачных профилей",
      cloudUnlimited: "Облачные профили по договору",
      seats: "Мест включено: {n}",
      seatOne: "Для одного человека",
      api: "{n} параллельных браузеров API/MCP",
      apiUnlimited: "Браузеры API/MCP по договору",
      workspaces: "Рабочих пространств: {n}",
      workspacesUnlimited: "Рабочие пространства без лимита",
      roles: "Свои роли и права",
    },
    savings: { title: "Годовая оплата экономит", perYear: "{amount} в год" },
    calc: {
      title: "Сколько заплатит ваша команда?",
      lead: "Укажите размер команды, сколько нужно облачных профилей и места в облаке. Калькулятор подберёт самый дешёвый тариф с дополнениями.",
      profiles: "Облачные профили",
      seats: "Люди",
      storage: "Облачное хранилище, ГБ",
      perMonthYearly: "в месяц при оплате за год",
      yearTotal: "{amount} за 12 месяцев",
      quarterTotal: "{amount} за 3 месяца",
      result: "Самый выгодный вариант",
      perMonthQuarterly: "в месяц при оплате за 3 месяца",
      bundles: `{n} × пакет ёмкости (${count("ru", PACK_PROFILES, { one: "профиль", few: "профиля", many: "профилей", other: "профиля" })}, ${PACK_GB} ГБ)`,
      extraSeats: "доп. мест: {n}",
      free: "Хватит бесплатного тарифа",
      enterprise: "Больше, чем вмещает Agency: напишите нам",
    },
  },
  cta: {
    kicker: "Скоро закрытая альфа",
    waiting: "Уже в листе ожидания: {count}.",
  },
  news: {
    title: "Что нового",
    building: "Сейчас в работе",
    posts: "Новое в блоге",
    roadmap: "Вся дорожная карта",
    blog: "Все статьи",
  },
};

export const LANDING: Record<Locale, LandingStrings> = {
  en,
  ru,
  uk: UK_LANDING,
  pt: { ...en, ...PT_LANDING, ...PT_LANDING_MAIN },
  es: { ...en, ...ES_LANDING, ...ES_LANDING_MAIN },
};
