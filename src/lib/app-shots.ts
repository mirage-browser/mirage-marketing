// Screenshots of the desktop app (public/app/<lang>/, made by scripts/app-shots.py). The app speaks
// English, Russian and Ukrainian; pages in other languages show the English screens.
import type { Locale } from "./locales.js";

/** A whole 1440×900 window. */
export const WINDOWS = [
  "profiles",
  "editor",
  "fingerprint",
  "proxies",
  "bulk",
  "scenarios",
  "agents",
] as const;
export type WindowShot = (typeof WINDOWS)[number];

/** Part of a window without the app sidebar, as [width, height] at 1x. */
export const CROPS = {
  profiles: [1216, 560],
  fingerprint: [1216, 600],
  editorProxy: [1216, 600],
  proxies: [1216, 400],
  scenarios: [1216, 460],
  api: [1216, 620],
  agents: [1216, 620],
  bulk: [1216, 600],
  templates: [1216, 300],
  palette: [1216, 700],
  integrations: [1216, 700],
  quickstart: [1216, 500],
  recordings: [1216, 500],
} as const;
export type CropShot = keyof typeof CROPS;

/** The crops of the home page tour, in the order of LANDING.tour.rows. */
export const TOUR_ROWS: readonly CropShot[] = [
  "profiles",
  "fingerprint",
  "proxies",
  "scenarios",
  "agents",
  "bulk",
];

/** The screens a feature page shows under its short answer, by page slug. */
export const FEATURE_SHOTS: Partial<Record<string, readonly CropShot[]>> = {
  "ai-agents-mcp": ["agents", "api"],
  "automation-sdk": ["quickstart", "api"],
  "browser-cores": ["fingerprint"],
  "browser-fingerprints": ["fingerprint"],
  "browser-profiles": ["profiles", "bulk", "templates"],
  "command-line": ["quickstart"],
  "import-from-other-browsers": ["palette"],
  "no-code-scenarios": ["scenarios"],
  "profile-warm-up": ["scenarios"],
  "proxy-manager": ["proxies", "editorProxy"],
  "session-recordings": ["recordings"],
  "telegram-bot": ["integrations"],
  webhooks: ["integrations"],
};

const APP_LANGUAGES: readonly Locale[] = ["en", "ru", "uk"];
const kebab = (name: string): string => name.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`);

export interface ShotImage {
  src: string;
  srcset: string;
  width: number;
  height: number;
}

/** The app's theme in a shot. Light shots exist for the whole windows only: the hero tour switches them. */
export type ShotTheme = "dark" | "light";

/** The image of a whole window or a crop in the page language, with its 2x source for `srcset`. */
export function shotImage(
  locale: Locale,
  name: WindowShot | CropShot,
  crop: boolean,
  theme: ShotTheme = "dark",
): ShotImage {
  const lang = APP_LANGUAGES.includes(locale) ? locale : "en";
  const [width, height] = crop ? CROPS[name as CropShot] : [1440, 900];
  const base = `/app/${lang}/${kebab(name)}${crop ? "-crop" : ""}${theme === "light" ? "-light" : ""}`;
  return {
    src: `${base}-${width}.webp`,
    srcset: `${base}-${width}.webp ${width}w, ${base}-${width * 2}.webp ${width * 2}w`,
    width,
    height,
  };
}
