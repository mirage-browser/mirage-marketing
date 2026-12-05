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
