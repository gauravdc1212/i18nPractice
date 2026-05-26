export const LANGUAGES = {
  en: {
    code: "en",
    label: "English",
  },

  hi: {
    code: "hi",
    label: "हिन्दी",
  },

  fr: {
    code: "fr",
    label: "Français",
  },

  ar: {
    code: "ar",
    label: "العربية",
  },
} as const;

export type Language = keyof typeof LANGUAGES;

export const DEFAULT_LANGUAGE: Language = "en";
