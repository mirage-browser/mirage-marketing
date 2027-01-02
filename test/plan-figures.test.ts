import { describe, expect, it, vi } from "vitest";

// Copy quotes plan figures from billing.ts (CLAUDE.md). With other limits in billing.ts every sentence that
// names one must change: a figure written into the copy stays behind and fails here.
vi.mock("../src/lib/billing.js", async (importOriginal) => {
  const real = await importOriginal<typeof import("../src/lib/billing.js")>();
  return {
    ...real,
    PLAN_LIMITS: {
      ...real.PLAN_LIMITS,
      free: { ...real.PLAN_LIMITS.free, profiles: 3, cloudProfiles: 2 },
      pro: { ...real.PLAN_LIMITS.pro, storageBytes: 12 * 1024 ** 3 },
    },
    TRIAL_DAYS: 21,
    ADDONS: {
      ...real.ADDONS,
      cloud_profiles_50: {
        ...real.ADDONS.cloud_profiles_50,
        adds: { cloudProfiles: 21, storageBytes: 6 * 1024 ** 3 },
      },
    },
  };
});

const { STRINGS } = await import("../src/i18n/strings.js");
const { LANDING } = await import("../src/i18n/landing.js");
const { CONTENT_UI } = await import("../src/i18n/content.js");

const copy = (locale: keyof typeof STRINGS) =>
  JSON.stringify([STRINGS[locale], LANDING[locale], CONTENT_UI[locale]]);

/** The figures billing.ts really has: in copy only next to a word of the plan they describe. */
const WRITTEN_IN =
  /\b(?:10|5|50)\s+(?:free\s+|безплатн\w+\s+|облачн\w+\s+|хмарн\w+\s+)?(?:profiles?|профил\w*|профіл\w*|perf(?:il|is|iles)\b)|\b5\s*(?:GB|ГБ)\b|\b5 (?:of them|deles|de ellos)|из них 5|з них 5|\b10\s*(?:GB|ГБ)\b/iu;

describe("plan figures in the copy come from billing.ts", () => {
  it.each(["en", "ru", "uk", "pt", "es"] as const)("%s copy has no figure written in", (locale) => {
    expect(copy(locale)).not.toMatch(WRITTEN_IN);
  });

  it("names the Free limits and the add-on with the plural form each language needs", () => {
    expect(copy("en")).toContain("3 free profiles");
    expect(copy("en")).toContain("3 profiles, 2 of them in the cloud");
    expect(copy("en")).toContain("+21 cloud profiles and +6 GB storage");
    expect(copy("ru")).toContain("3 профиля бесплатно");
    expect(copy("ru")).toContain("3 профиля, из них 2 в облаке");
    expect(copy("ru")).toContain("+21 облачный профиль и +6 ГБ хранилища");
    expect(copy("uk")).toContain("3 безплатні профілі");
    expect(copy("uk")).toContain("+21 хмарний профіль і +6 ГБ сховища");
    expect(copy("pt")).toContain("3 perfis, 2 deles na nuvem");
    expect(copy("es")).toContain("(21 perfiles, 6 GB)");
  });

  it("names the Team trial length and its cloud storage, and that the trial is turned on in the app", () => {
    expect(copy("en")).toContain("Team free for 21 days: you turn it on in the app");
    expect(copy("en")).toContain("During the trial cloud storage is 12 GB, as on Pro");
    expect(copy("ru")).toContain("Team бесплатно на 21 день: проба включается в приложении");
    expect(copy("ru")).toContain("Облако в пробе — 12 ГБ");
    expect(copy("uk")).toContain("Team безплатно на 21 день");
    expect(copy("pt")).toContain("Team grátis por 21 dias");
    expect(copy("es")).toContain("Team gratis durante 21 días");
  });
});
