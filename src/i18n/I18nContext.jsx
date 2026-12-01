import { useState, useMemo, useCallback } from "react";
import { I18nContext } from "./context.js";
import en from "./translations/en.js";
import sv from "./translations/sv.js";

const STORAGE_KEY = "developer_bible_lang";
const MODE_STORAGE_KEY = "developer_bible_mode";

const translations = {
  en,
  sv,
};

export function I18nProvider({
  children,
  initialLanguage = "en",
  initialMode = "interview",
}) {
  const [language, setLanguageState] = useState(() => {
    try {
      if (typeof window !== "undefined" && window.localStorage) {
        const stored = window.localStorage.getItem(STORAGE_KEY);
        if (stored === "sv" || stored === "en") {
          return stored;
        }
      }
    } catch {
      // LocalStorage access may fail in some environments
    }
    return initialLanguage;
  });

  const [mode, setModeState] = useState(() => {
    try {
      if (typeof window !== "undefined" && window.localStorage) {
        const stored = window.localStorage.getItem(MODE_STORAGE_KEY);
        if (stored === "practice" || stored === "interview") {
          return stored;
        }
      }
    } catch {
      // LocalStorage access may fail in some environments
    }
    return initialMode === "practice" ? "practice" : "interview";
  });

  const setLanguage = useCallback((newLang) => {
    const lang = newLang === "sv" ? "sv" : "en";
    setLanguageState(lang);
    try {
      if (typeof window !== "undefined" && window.localStorage) {
        window.localStorage.setItem(STORAGE_KEY, lang);
      }
    } catch {
      // Ignore localStorage errors
    }
  }, []);

  const setMode = useCallback((newMode) => {
    const nextMode = newMode === "practice" ? "practice" : "interview";
    setModeState(nextMode);
    try {
      if (typeof window !== "undefined" && window.localStorage) {
        window.localStorage.setItem(MODE_STORAGE_KEY, nextMode);
      }
    } catch {
      // Ignore localStorage errors
    }
  }, []);

  const t = useMemo(() => {
    return (key, fallback = "") => {
      const currentDict = translations[language] || translations.en;
      if (currentDict && currentDict[key] !== undefined) {
        return currentDict[key];
      }
      if (translations.en && translations.en[key] !== undefined) {
        return translations.en[key];
      }
      return fallback || key;
    };
  }, [language]);

  const value = useMemo(
    () => ({
      language,
      setLanguage,
      mode,
      setMode,
      isPracticeMode: mode === "practice",
      t,
    }),
    [language, setLanguage, mode, setMode, t],
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}
