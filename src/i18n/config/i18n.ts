import i18n from "i18next";

import { initReactI18next } from "react-i18next";

import LanguageDetector from "i18next-browser-languagedetector";

import HttpBackend from "i18next-http-backend";

import { DEFAULT_LANGUAGE } from "./language";

import { DEFAULT_NAMESPACE } from "./namespaces";

i18n
  // Load translations dynamically
  .use(HttpBackend)

  // Detect browser/user language
  .use(LanguageDetector)

  // Connect with React
  .use(initReactI18next)

  .init({
    // Default fallback language
    fallbackLng: DEFAULT_LANGUAGE,

    // Default namespace
    defaultNS: DEFAULT_NAMESPACE,

    // All available namespaces
    ns: ["common", "dashboard", "profile"],

    // Debug mode
    debug: true,

    // React already escapes values
    interpolation: {
      escapeValue: false,
    },

    // Translation file loading path
    backend: {
      loadPath: "/locales/{{lng}}/{{ns}}.json",
    },

    // Language detection configuration
    detection: {
      order: ["localStorage", "navigator"],

      caches: ["localStorage"],
    },

    // React suspense support
    react: {
      useSuspense: true,
    },

    // Save missing translations
    saveMissing: true,

    // Handle missing translation keys
    missingKeyHandler: (lng, ns, key) => {
      console.warn(
        `Missing translation:
Language: ${lng}
Namespace: ${ns}
Key: ${key}`,
      );
    },
  });

export default i18n;
