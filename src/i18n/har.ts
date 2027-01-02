// Labels of the HAR viewer. English and Russian only: other languages link to the English page.
import type { HarError, RequestType, StatusFilter } from "../lib/har/parse.js";
import type { FullLocale } from "../lib/locales.js";

export interface HarStrings {
  nav: string;
  noscript: string;
  choose: string;
  drop: string;
  privacy: string;
  reading: string;
  errors: Record<HarError | "unreadable", string>;
  summary: string;
  failed: string;
  search: string;
  type: string;
  status: string;
  types: Record<RequestType | "all", string>;
  statuses: Record<StatusFilter, string>;
  columns: { method: string; address: string; status: string; type: string; size: string; time: string };
  tableLabel: string;
  noAnswer: string;
  shown: string;
  more: string;
  nothing: string;
  details: {
    general: string;
    address: string;
    started: string;
    query: string;
    cookies: string;
    requestHeaders: string;
    requestBody: string;
    responseHeaders: string;
    responseBody: string;
    timings: string;
    binary: string;
    cut: string;
  };
  clean: {
    title: string;
    intro: string;
    bodies: string;
    run: string;
    running: string;
    done: string;
    none: string;
    warning: string;
    save: string;
  };
}

export const HAR: Record<FullLocale, HarStrings> = {
  en: {
    nav: "HAR viewer",
    noscript: "The viewer reads the file with JavaScript. Turn it on for this page to open a file.",
    choose: "Choose a HAR file",
    drop: "or drop it here. Up to {max} MB.",
    privacy:
      "The file stays in your browser. Before reading it, this page blocks its own network requests until you reload it.",
    reading: "Reading the file…",
    errors: {
      tooBig:
        "This file is {size} MB, and the viewer opens files up to {max} MB. Record a shorter session and export it again.",
      empty: "This file is empty. Export it again from the Network tab.",
      notJson: "This file is not valid JSON, so it is damaged, cut short or not a HAR file. Export it again.",
      notHar: "This is a JSON file, but not a HAR file: it has no list of requests in log.entries.",
      unreadable: "The browser could not read this file. Check that it still exists and try again.",
    },
    summary: "{name}: {count} requests, {size}",
    failed: "{count} failed",
    search: "Search addresses, headers and bodies",
    type: "Type",
    status: "Status",
    types: {
      all: "All types",
      document: "Document",
      api: "API",
      script: "Script",
      style: "Style",
      image: "Image",
      font: "Font",
      media: "Media",
      other: "Other",
    },
    statuses: {
      all: "All statuses",
      "2": "2xx, success",
      "3": "3xx, redirect",
      "4": "4xx, request error",
      "5": "5xx, server error",
      "0": "No answer",
    },
    columns: {
      method: "Method",
      address: "Address",
      status: "Status",
      type: "Type",
      size: "Size",
      time: "Time",
    },
    tableLabel: "Requests in the file",
    noAnswer: "None",
    shown: "Showing {shown} of {count}",
    more: "Show more",
    nothing: "No request matches. Change the search or the filters.",
    details: {
      general: "General",
      address: "Address",
      started: "Started",
      query: "Query parameters",
      cookies: "Cookies",
      requestHeaders: "Request headers",
      requestBody: "Request body",
      responseHeaders: "Response headers",
      responseBody: "Response body",
      timings: "Timings, ms",
      binary: "Binary data, not shown.",
      cut: "Only the beginning is shown here. The file itself is not cut.",
    },
    clean: {
      title: "Remove secrets before you share it",
      intro:
        "Takes out cookies, authorization headers, and the tokens and passwords it can recognize in addresses and bodies. Your original file does not change.",
      bodies: "Also remove all request and response bodies (the safer choice)",
      run: "Remove secrets",
      running: "Cleaning…",
      done: "{count} values removed. The list below now shows the clean copy.",
      none: "Nothing that looks like a secret was found. The list below shows the copy that will be saved.",
      warning:
        "Cleaning can miss secrets in fields with unusual names, and it does not look for personal data such as names and emails. Search the list for your own email, login and tokens before you send the file.",
      save: "Save the clean copy",
    },
  },
  ru: {
    nav: "Просмотр HAR",
    noscript: "Страница читает файл через JavaScript. Включите его, чтобы открыть файл.",
    choose: "Выбрать HAR-файл",
    drop: "или перетащите его сюда. До {max} МБ.",
    privacy:
      "Файл остаётся в вашем браузере. Перед чтением страница сама запрещает себе сетевые запросы, пока вы её не обновите.",
    reading: "Читаю файл…",
    errors: {
      tooBig:
        "Размер файла {size} МБ, а открыть можно до {max} МБ. Запишите более короткую сессию и сохраните файл заново.",
      empty: "Файл пустой. Сохраните его заново на вкладке Network.",
      notJson: "В файле неверный JSON: он повреждён, обрезан или это не HAR. Сохраните его заново.",
      notHar: "Это JSON, но не HAR: в нём нет списка запросов log.entries.",
      unreadable: "Браузер не смог прочитать файл. Проверьте, что он на месте, и попробуйте ещё раз.",
    },
    summary: "{name}: запросов {count}, {size}",
    failed: "с ошибкой: {count}",
    search: "Поиск по адресам, заголовкам и телам",
    type: "Тип",
    status: "Статус",
    types: {
      all: "Все типы",
      document: "Документ",
      api: "API",
      script: "Скрипт",
      style: "Стили",
      image: "Картинка",
      font: "Шрифт",
      media: "Медиа",
      other: "Другое",
    },
    statuses: {
      all: "Все статусы",
      "2": "2xx, успех",
      "3": "3xx, перенаправление",
      "4": "4xx, ошибка запроса",
      "5": "5xx, ошибка сервера",
      "0": "Без ответа",
    },
    columns: {
      method: "Метод",
      address: "Адрес",
      status: "Статус",
      type: "Тип",
      size: "Размер",
      time: "Время",
    },
    tableLabel: "Запросы в файле",
    noAnswer: "Нет",
    shown: "Показано {shown} из {count}",
    more: "Показать ещё",
    nothing: "Ничего не найдено. Измените поиск или фильтры.",
    details: {
      general: "Общее",
      address: "Адрес",
      started: "Начало",
      query: "Параметры адреса",
      cookies: "Cookies",
      requestHeaders: "Заголовки запроса",
      requestBody: "Тело запроса",
      responseHeaders: "Заголовки ответа",
      responseBody: "Тело ответа",
      timings: "Этапы, мс",
      binary: "Двоичные данные, не показаны.",
      cut: "Здесь показано только начало. Сам файл не обрезан.",
    },
    clean: {
      title: "Уберите секреты, прежде чем отправлять файл",
      intro:
        "Удаляет cookies, заголовки авторизации, а также токены и пароли, которые удаётся распознать в адресах и телах. Исходный файл не меняется.",
      bodies: "Удалить и все тела запросов и ответов (так надёжнее)",
      run: "Удалить секреты",
      running: "Очищаю…",
      done: "Удалено значений: {count}. Список ниже показывает очищенную копию.",
      none: "Ничего похожего на секреты не нашлось. Список ниже показывает копию, которая будет сохранена.",
      warning:
        "Очистка может пропустить секреты в полях с необычными именами и не ищет личные данные, например имена и почту. Перед отправкой поищите в списке свою почту, логин и токены.",
      save: "Сохранить очищенную копию",
    },
  },
};
