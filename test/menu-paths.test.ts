import { globSync, readFileSync } from "node:fs";
import { expect, it } from "vitest";

/** The sections of the app's Automation screen. API keys, webhooks and the Telegram bot are blocks inside them. */
const AUTOMATION: Record<string, [screen: string, ...sections: string[]]> = {
  en: ["Automation", "API and keys", "Scenarios", "Integrations", "Cloud access", "Quick start"],
  ru: ["Автоматизация", "API и ключи", "Сценарии", "Интеграции", "Облачный доступ", "Быстрый старт"],
  es: ["Automatización", "API y claves", "Escenarios", "Integraciones", "Acceso a la nube", "Inicio rápido"],
  pt: ["Automação", "API e chaves", "Cenários", "Integrações", "Acesso à nuvem", "Início rápido"],
  uk: ["Автоматизація", "API і ключі", "Сценарії", "Інтеграції", "Хмарний доступ", "Швидкий старт"],
};

it("a path into Automation names a section the app has", () => {
  const wrong: string[] = [];
  let seen = 0;
  for (const file of globSync("content/{blog,features,use-cases}/*.md")) {
    const [screen, ...sections] = AUTOMATION[file.split(".").at(-2) ?? ""] ?? [];
    if (!screen) continue;
    for (const [, rest = ""] of readFileSync(file, "utf8").matchAll(
      new RegExp(`\\*\\*${screen} › ([^\\n]{0,40})`, "gu"),
    )) {
      seen++;
      if (!sections.some((name) => rest.startsWith(name))) wrong.push(`${file}: ${rest}`);
    }
  }
  expect(seen).toBeGreaterThan(20);
  expect(wrong).toEqual([]);
});
