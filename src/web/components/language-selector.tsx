import { useState } from "react";
import { useLang } from "@/lib/useLanguage";
import { ChevronDown } from "lucide-react";

const LANGS = [
  { code: "fr" as const, name: "Français", flag: "🇫🇷" },
  { code: "en" as const, name: "English",  flag: "🇬🇧" },
];

export function LanguageSelector() {
  const { lang, setLang } = useLang();
  const [open, setOpen] = useState(false);
  const current = LANGS.find(l => l.code === lang)!;

  return (
    <div className="relative">
      <button
        onClick={() => setOpen(o => !o)}
        className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-gold/20 hover:border-gold/50 text-gold hover:text-gold-light transition-all duration-200 text-sm font-medium"
      >
        <span className="text-base leading-none">{current.flag}</span>
        <span className="hidden sm:inline tracking-wider">{lang.toUpperCase()}</span>
        <ChevronDown size={12} className={`transition-transform duration-200 ${open ? "rotate-180" : ""}`} />
      </button>

      {open && (
        <>
          <div className="fixed inset-0 z-40" onClick={() => setOpen(false)} />
          <div className="absolute right-0 mt-2 w-44 bg-[#07050A] border border-gold/30 rounded-lg shadow-2xl shadow-black/50 overflow-hidden z-50">
            {LANGS.map(l => (
              <button
                key={l.code}
                onClick={() => { setLang(l.code); setOpen(false); }}
                className={`w-full flex items-center gap-3 px-4 py-3 text-sm transition-colors duration-150 ${
                  lang === l.code
                    ? "bg-gold/10 text-gold border-l-2 border-gold"
                    : "text-muted-foreground hover:bg-white/5 hover:text-foreground"
                }`}
              >
                <span className="text-lg">{l.flag}</span>
                <span className="font-medium">{l.name}</span>
                {lang === l.code && <span className="ml-auto text-gold text-xs">✓</span>}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
