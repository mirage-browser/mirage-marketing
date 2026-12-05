// Support email template. The app opens /support/?app=<version>&os=<platform>,
// and the page fills these into the email; nothing is sent anywhere by the page itself.
import type { MainLocale } from "./locales.js";

/** Version and platform strings as the app reports them, e.g. "0.3.1-beta.2" and "win32-x64". */
const SAFE = /^[\w.+-]{1,40}$/;

export function safeParam(value: string | null | undefined): string | undefined {
  return value && SAFE.test(value) ? value : undefined;
}

const TEMPLATE: Record<
  MainLocale,
  { subject: string; lines: (app: string, os: string) => string[]; unknown: string }
> = {
  en: {
    subject: "Mirage Browser: problem report",
    unknown: "(please fill in)",
    lines: (app, os) => [
      `App version: ${app}`,
      `Operating system: ${os}`,
      "",
      "What I did:",
      "",
      "What I expected:",
      "",
      "What happened instead (exact error text):",
      "",
      "Please do not send passwords, cookies, proxy logins or your recovery key.",
    ],
  },
  ru: {
    subject: "Mirage Browser: сообщение о проблеме",
    unknown: "(укажите, пожалуйста)",
    lines: (app, os) => [
      `Версия приложения: ${app}`,
      `Операционная система: ${os}`,
      "",
      "Что я делал(а):",
      "",
      "Что ожидал(а):",
      "",
      "Что произошло (точный текст ошибки):",
      "",
      "Не присылайте пароли, cookies, логины прокси и ключ восстановления.",
    ],
  },
  uk: {
    subject: "Mirage Browser: повідомлення про проблему",
    unknown: "(вкажіть, будь ласка)",
    lines: (app, os) => [
      `Версія застосунку: ${app}`,
      `Операційна система: ${os}`,
      "",
      "Що я робив(ла):",
      "",
      "Що очікував(ла):",
      "",
      "Що сталося (точний текст помилки):",
      "",
      "Не надсилайте паролі, cookies, логіни проксі та ключ відновлення.",
    ],
  },
};

export function supportMailto(
  to: string,
  locale: MainLocale,
  context: { app?: string | null; os?: string | null } = {},
): string {
  const t = TEMPLATE[locale];
  const app = safeParam(context.app) ?? t.unknown;
  const os = safeParam(context.os) ?? t.unknown;
  const query = new URLSearchParams({ subject: t.subject, body: t.lines(app, os).join("\n") });
  // mailto wants %20, not "+", for spaces (RFC 6068).
  return `mailto:${to}?${query.toString().replace(/\+/g, "%20")}`;
}
