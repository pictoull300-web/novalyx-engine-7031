import { useState } from "react";
import { Link, useLocation } from "wouter";
import { LogoFull } from "./logo";
import { LanguageSelector } from "./language-selector";
import { authClient } from "@/lib/auth";
import { useLang } from "@/lib/useLanguage";
import { Menu, X } from "lucide-react";

export function Header() {
  const [location] = useLocation();
  const { data: session } = authClient.useSession();
  const [mobileOpen, setMobileOpen] = useState(false);
  const { t } = useLang();

  const NAV = [
    { href: "/discovery", label: t("header.discovery") },
    { href: "/vault",     label: t("header.vault")      },
    { href: "/pricing",   label: t("header.pricing")    },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-gold/10 bg-royal-black/90 backdrop-blur-xl">
      <div className="mx-auto max-w-7xl px-6 flex items-center justify-between h-16">

        {/* Logo */}
        <Link href="/"><LogoFull /></Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8">
          {NAV.map(link => (
            <Link key={link.href} href={link.href}>
              <span className={`text-sm font-body tracking-wide transition-colors duration-300 ${
                location === link.href ? "text-gold" : "text-muted-foreground hover:text-foreground"
              }`}>
                {link.label}
              </span>
            </Link>
          ))}
        </nav>

        {/* Desktop right side */}
        <div className="hidden md:flex items-center gap-4">
          <LanguageSelector />
          {session ? (
            <Link href="/dashboard">
              <div className="w-8 h-8 rounded-full bg-gold/20 border border-gold/30 flex items-center justify-center cursor-pointer hover:border-gold/60 transition-colors">
                <span className="text-xs font-semibold text-gold">
                  {session.user?.name?.charAt(0)?.toUpperCase() || "U"}
                </span>
              </div>
            </Link>
          ) : (
            <div className="flex items-center gap-3">
              <Link href="/sign-in">
                <span className="text-sm text-muted-foreground hover:text-foreground transition-colors cursor-pointer">
                  {t("header.signIn")}
                </span>
              </Link>
              <Link href="/sign-up">
                <span className="inline-flex items-center px-4 py-2 text-sm font-semibold bg-gold text-royal-black hover:bg-gold-light transition-colors duration-300 cursor-pointer">
                  {t("header.signUp")}
                </span>
              </Link>
            </div>
          )}
        </div>

        {/* Mobile controls */}
        <div className="md:hidden flex items-center gap-3">
          <LanguageSelector />
          <button
            className="text-foreground p-1"
            onClick={() => setMobileOpen(o => !o)}
            aria-label="Menu"
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden border-t border-gold/10 bg-royal-black/98 backdrop-blur-xl">
          <nav className="flex flex-col px-6 py-4 gap-1">
            {NAV.map(link => (
              <Link key={link.href} href={link.href} onClick={() => setMobileOpen(false)}>
                <span className={`block py-3 text-sm border-b border-gold/5 ${
                  location === link.href ? "text-gold" : "text-muted-foreground"
                }`}>
                  {link.label}
                </span>
              </Link>
            ))}
            <div className="pt-4 flex flex-col gap-2">
              {session ? (
                <Link href="/dashboard" onClick={() => setMobileOpen(false)}>
                  <span className="block py-2 text-sm text-gold">{t("header.dashboard")}</span>
                </Link>
              ) : (
                <>
                  <Link href="/sign-in" onClick={() => setMobileOpen(false)}>
                    <span className="block py-2 text-sm text-muted-foreground">{t("header.signIn")}</span>
                  </Link>
                  <Link href="/sign-up" onClick={() => setMobileOpen(false)}>
                    <span className="block py-2 text-sm text-gold font-semibold">{t("header.signUp")}</span>
                  </Link>
                </>
              )}
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
