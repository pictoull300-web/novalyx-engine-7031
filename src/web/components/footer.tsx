import { Logo } from "./logo";

export function Footer() {
  return (
    <footer className="border-t border-gold/10 bg-royal-black">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <Logo size="sm" />
              <span className="font-display text-xl font-semibold text-gold">NOVALYX RENAISSANCE</span>
            </div>
            <p className="text-sm text-muted-foreground max-w-sm leading-relaxed">
              Premium music licensing platform. Pachelbel's Canon reimagined through 50+ 
              high-definition master tracks. Licensed for commercial use worldwide.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-xs uppercase tracking-[0.2em] text-gold mb-4 font-body font-semibold">Platform</h4>
            <ul className="space-y-2">
              {["Discovery", "Licensing Vault", "Pricing", "Shop"].map((item) => (
                <li key={item}>
                  <span className="text-sm text-muted-foreground hover:text-foreground transition-colors cursor-pointer">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs uppercase tracking-[0.2em] text-gold mb-4 font-body font-semibold">Legal</h4>
            <ul className="space-y-2">
              {["Terms of Service", "Privacy Policy", "License Agreement", "Contact"].map((item) => (
                <li key={item}>
                  <span className="text-sm text-muted-foreground hover:text-foreground transition-colors cursor-pointer">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-gold/5 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} NOVALYX RENAISSANCE. All rights reserved.
          </p>
          <p className="text-xs text-gold/40 font-mono">
            CANON MASTER SERIES™
          </p>
        </div>
      </div>
    </footer>
  );
}
