// Sign-in link for roadmap voting. One email per request; no list, so no unsubscribe header.
import { sendViaResend } from "../waitlist/mail.js";
import type { WaitlistLocale } from "../waitlist/types.js";
import type { VoterLinkMail, VoterMailer } from "./types.js";

const TEXT: Record<WaitlistLocale, { subject: string; body: (link: string) => string }> = {
  en: {
    subject: "Your link to vote on the Mirage Browser roadmap",
    body: (link) =>
      [
        "Hi,",
        "",
        "Open this link to confirm your email and vote on the Mirage Browser roadmap. It works for 7 days:",
        link,
        "",
        "We do not keep your address: only a one-way code of it, so the same email counts once.",
        "If it wasn't you, ignore this email and nothing will happen.",
      ].join("\n"),
  },
  ru: {
    subject: "Ссылка для голосования в роадмапе Mirage Browser",
    body: (link) =>
      [
        "Здравствуйте!",
        "",
        "Откройте ссылку, чтобы подтвердить почту и голосовать в роадмапе Mirage Browser. Она действует 7 дней:",
        link,
        "",
        "Мы не храним ваш адрес, только его необратимый код, чтобы одна почта считалась один раз.",
        "Если это были не вы, просто проигнорируйте письмо, ничего не произойдёт.",
      ].join("\n"),
  },
  uk: {
    subject: "Посилання для голосування в роадмапі Mirage Browser",
    body: (link) =>
      [
        "Вітаємо!",
        "",
        "Відкрийте посилання, щоб підтвердити пошту й голосувати в роадмапі Mirage Browser. Воно діє 7 днів:",
        link,
        "",
        "Ми не зберігаємо вашу адресу, лише її незворотний код, щоб одна пошта рахувалася один раз.",
        "Якщо це були не ви, просто проігноруйте лист, нічого не станеться.",
      ].join("\n"),
  },
  pt: {
    subject: "Seu link para votar no roteiro do Mirage Browser",
    body: (link) =>
      [
        "Olá,",
        "",
        "Abra este link para confirmar seu e-mail e votar no roteiro do Mirage Browser. Ele vale por 7 dias:",
        link,
        "",
        "Não guardamos seu endereço, só um código irreversível dele, para que o mesmo e-mail conte uma vez.",
        "Se não foi você, ignore este e-mail e nada acontecerá.",
      ].join("\n"),
  },
  es: {
    subject: "Tu enlace para votar en la hoja de ruta de Mirage Browser",
    body: (link) =>
      [
        "Hola:",
        "",
        "Abre este enlace para confirmar tu correo y votar en la hoja de ruta de Mirage Browser. Es válido durante 7 días:",
        link,
        "",
        "No guardamos tu dirección, solo un código irreversible de ella, para que el mismo correo cuente una vez.",
        "Si no fuiste tú, ignora este correo y no pasará nada.",
      ].join("\n"),
  },
};

export function renderVoterLink(m: VoterLinkMail): { subject: string; text: string } {
  const t = TEXT[m.locale];
  return { subject: t.subject, text: t.body(m.link) };
}

export class ResendVoterMailer implements VoterMailer {
  constructor(
    private readonly apiKey: string,
    private readonly from: string,
    private readonly fetchImpl: typeof fetch = fetch,
  ) {}

  async sendVoterLink(m: VoterLinkMail): Promise<void> {
    await sendViaResend(this.apiKey, this.from, { to: m.to, ...renderVoterLink(m) }, this.fetchImpl);
  }
}
