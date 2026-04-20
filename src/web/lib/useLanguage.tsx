import { useState, useEffect, useCallback, createContext, useContext } from "react";
import type { ReactNode } from "react";
import fr from "./translations/fr.json";
import en from "./translations/en.json";

export type Language = "fr" | "en";
const translations = { fr, en } as const;

interface LangCtx {
  lang: Language;
  setLang: (l: Language) => void;
  t: (path: string) => string;
}

const Ctx = createContext<LangCtx | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Language>("fr");

  useEffect(() => {
    const saved = localStorage.getItem("novalyx_lang") as Language | null;
    if (saved === "fr" || saved === "en") { setLangState(saved); return; }
    const browser = navigator.language.split("-")[0].toLowerCase();
    const detected: Language = browser === "en" ? "en" : "fr";
    setLangState(detected);
    localStorage.setItem("novalyx_lang", detected);
  }, []);

  const setLang = useCallback((l: Language) => {
    setLangState(l);
    localStorage.setItem("novalyx_lang", l);
  }, []);

  const t = useCallback((path: string): string => {
    const keys = path.split(".");
    let v: any = translations[lang];
    for (const k of keys) v = v?.[k];
    // fallback to fr if missing
    if (!v) {
      let fb: any = translations["fr"];
      for (const k of keys) fb = fb?.[k];
      return fb ?? path;
    }
    return v;
  }, [lang]);

  return <Ctx.Provider value={{ lang, setLang, t }}>{children}</Ctx.Provider>;
}

export function useLang() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useLang must be inside LanguageProvider");
  return ctx;
}
