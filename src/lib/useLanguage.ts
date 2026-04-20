import { useState, useEffect, useCallback, createContext, ReactNode, useContext } from "react";
import fr from "./translations/fr.json";
import en from "./translations/en.json";

type Language = "fr" | "en";

const translations = { fr, en };

export function useLanguage() {
  const [language, setLanguageState] = useState<Language>("fr");

  // Initialize language on mount
  useEffect(() => {
    // Check localStorage first
    const saved = localStorage.getItem("language") as Language | null;
    if (saved && (saved === "fr" || saved === "en")) {
      setLanguageState(saved);
      return;
    }

    // Detect browser language
    const browserLang = navigator.language.split("-")[0].toLowerCase();
    if (browserLang === "en") {
      setLanguageState("en");
      localStorage.setItem("language", "en");
    } else {
      // Default to FR for anything else (fallback)
      setLanguageState("fr");
      localStorage.setItem("language", "fr");
    }
  }, []);

  const setLanguage = useCallback((lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem("language", lang);
  }, []);

  const t = useCallback(
    (path: string, fallback: string = "") => {
      const keys = path.split(".");
      let value: any = translations[language];

      for (const key of keys) {
        value = value?.[key];
      }

      return value || fallback;
    },
    [language]
  );

  return {
    language,
    setLanguage,
    t,
    dict: translations[language],
  };
}

// Create a context for global language management
interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (path: string, fallback?: string) => string;
  dict: typeof fr;
}

export const LanguageContext = createContext<LanguageContextType | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const { language, setLanguage, t, dict } = useLanguage();

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t, dict }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguageContext() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguageContext must be used within LanguageProvider");
  }
  return context;
}
