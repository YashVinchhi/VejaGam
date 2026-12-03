import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import { gu } from "./gu";
import { en } from "./en";

export const LANGUAGE_STORAGE_KEY = "vejagam_language";
export type SupportedLanguage = "gu" | "en";

export function normalizeLanguage(value: unknown): SupportedLanguage {
  if (typeof value === "string" && value.trim().toLowerCase().startsWith("en")) {
    return "en";
  }
  return "gu";
}

export function getSavedLanguage(): SupportedLanguage {
  try {
    const saved =
      typeof window !== "undefined" && window.localStorage
        ? window.localStorage.getItem(LANGUAGE_STORAGE_KEY)
        : typeof localStorage !== "undefined"
        ? localStorage.getItem(LANGUAGE_STORAGE_KEY)
        : null;
    if (saved) {
      return normalizeLanguage(saved);
    }
  } catch {
    // Fallback safely to Gujarati when storage is inaccessible
  }
  return "gu";
}

export function persistLanguage(lang: SupportedLanguage): boolean {
  const normalized = normalizeLanguage(lang);
  try {
    if (typeof window !== "undefined" && window.localStorage) {
      window.localStorage.setItem(LANGUAGE_STORAGE_KEY, normalized);
      return true;
    } else if (typeof localStorage !== "undefined") {
      localStorage.setItem(LANGUAGE_STORAGE_KEY, normalized);
      return true;
    }
  } catch {
    return false;
  }
  return false;
}

const initialLanguage = getSavedLanguage();

i18n.use(initReactI18next).init({
  resources: {
    gu: { translation: gu },
    en: { translation: en },
  },
  lng: initialLanguage,
  fallbackLng: "en",
  interpolation: {
    escapeValue: false,
  },
});

if (typeof document !== "undefined") {
  document.documentElement.lang = initialLanguage;
}

i18n.on("languageChanged", (nextLng) => {
  const normalized = normalizeLanguage(nextLng);
  persistLanguage(normalized);
  if (typeof document !== "undefined") {
    document.documentElement.lang = normalized;
  }
});

export default i18n;
