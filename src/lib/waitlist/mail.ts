// Confirmation email text and the Resend sender (free tier: 3 000 emails a month).
import type { ConfirmationMail, Mailer, WaitlistLocale } from "./types.js";

const TEXT: Record<WaitlistLocale, { subject: string; body: (m: ConfirmationMail) => string }> = {
  en: {
    subject: "Confirm your place on the Mirage Browser waitlist",
    body: (m) =>
      [
        "Hi,",
        "",
        "Someone (hopefully you) asked to join the Mirage Browser waitlist with this address.",
        "Confirm it here — the link works for 7 days:",
        m.confirmUrl,
        "",
        "If it wasn't you, ignore this email: unconfirmed addresses are deleted after 30 days.",
        "",
        `Unsubscribe at any time: ${m.unsubscribeUrl}`,
      ].join("\n"),
  },
  ru: {
    subject: "Подтвердите место в листе ожидания Mirage Browser",
    body: (m) =>
      [
        "Здравствуйте!",
        "",
        "Кто-то (надеемся, вы) записал этот адрес в лист ожидания Mirage Browser.",
        "Подтвердите по ссылке — она действует 7 дней:",
        m.confirmUrl,
        "",
        "Если это были не вы, просто проигнорируйте письмо: неподтверждённые адреса удаляются через 30 дней.",
        "",
        `Отписаться можно в любой момент: ${m.unsubscribeUrl}`,
      ].join("\n"),
  },
};

export function renderConfirmation(m: ConfirmationMail): { subject: string; text: string } {
  const t = TEXT[m.locale];
  return { subject: t.subject, text: t.body(m) };
}

export interface OutgoingMail {
  to: string;
  subject: string;
  text: string;
  headers?: Record<string, string>;
}

/** Sends one plain-text email through the Resend API; throws on a non-2xx answer. */
export async function sendViaResend(
  apiKey: string,
  from: string,
  mail: OutgoingMail,
  fetchImpl: typeof fetch = fetch,
): Promise<void> {
  const response = await fetchImpl("https://api.resend.com/emails", {
    method: "POST",
    headers: { authorization: `Bearer ${apiKey}`, "content-type": "application/json" },
    body: JSON.stringify({
      from,
      to: [mail.to],
      subject: mail.subject,
      text: mail.text,
      headers: mail.headers,
    }),
  });
  if (!response.ok) throw new Error(`Resend responded ${response.status}`);
}

export class ResendMailer implements Mailer {
  constructor(
    private readonly apiKey: string,
    private readonly from: string,
    private readonly fetchImpl: typeof fetch = fetch,
  ) {}

  async sendConfirmation(m: ConfirmationMail): Promise<void> {
    const { subject, text } = renderConfirmation(m);
    await sendViaResend(
      this.apiKey,
      this.from,
      {
        to: m.to,
        subject,
        text,
        headers: {
          "List-Unsubscribe": `<${m.oneClickUnsubscribeUrl}>`,
          "List-Unsubscribe-Post": "List-Unsubscribe=One-Click",
        },
      },
      this.fetchImpl,
    );
  }
}
