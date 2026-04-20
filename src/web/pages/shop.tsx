import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Logo } from "@/components/logo";
import { ExternalLink, Check, Music, Shield, Download, Infinity } from "lucide-react";

const SHOPIFY_URL = "#"; // Placeholder — user will add their Shopify URL

export default function Shop() {
  return (
    <div className="min-h-screen bg-royal-black">
      <Header />

      <main className="pt-16">
        <section className="relative py-32 overflow-hidden noise-overlay">
          <div className="absolute inset-0 bg-gradient-to-b from-deep-black via-royal-black to-royal-black" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-gold/[0.03] rounded-full blur-[150px]" />

          <div className="relative z-10 mx-auto max-w-4xl px-6">
            {/* Product showcase */}
            <div className="text-center mb-16">
              <div className="flex justify-center mb-6">
                <Logo size="lg" />
              </div>
              <p className="text-xs uppercase tracking-[0.4em] text-gold/60 mb-4 font-body">
                Shopify Exclusive
              </p>
              <h1 className="font-display text-4xl md:text-6xl font-light text-foreground mb-4">
                The Complete <span className="gold-shimmer font-semibold">4K Audio Pack</span>
              </h1>
              <p className="text-muted-foreground max-w-xl mx-auto text-lg">
                Every master track. Every remix. Lifetime commercial license.
                One purchase, unlimited use — forever.
              </p>
            </div>

            {/* Product card */}
            <div className="glass-card p-10 gold-border-gradient gold-glow max-w-2xl mx-auto">
              <div className="text-center mb-8">
                <div className="inline-flex items-center gap-2 px-4 py-1.5 border border-gold/30 text-gold text-xs uppercase tracking-wider mb-6">
                  <Infinity size={12} />
                  Lifetime License
                </div>
                <h2 className="font-display text-3xl text-foreground mb-2">
                  Canon Master Series — Full Collection
                </h2>
                <p className="text-sm text-muted-foreground">
                  50+ Cover Persona Master Tracks + 10 Suno Remixes in 4K Audio Quality
                </p>
              </div>

              {/* Features list */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-10">
                {[
                  { icon: <Music size={14} />, text: "60+ High-Definition Tracks" },
                  { icon: <Shield size={14} />, text: "Lifetime Commercial License" },
                  { icon: <Download size={14} />, text: "Instant Digital Download" },
                  { icon: <Check size={14} />, text: "No Monthly Fees" },
                  { icon: <Check size={14} />, text: "Multi-Project Usage" },
                  { icon: <Check size={14} />, text: "Free Future Updates" },
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <span className="text-gold">{item.icon}</span>
                    <span className="text-sm text-muted-foreground">{item.text}</span>
                  </div>
                ))}
              </div>

              {/* CTA */}
              <div className="text-center">
                <a
                  href={SHOPIFY_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 px-10 py-4 bg-gold text-royal-black font-body font-bold text-base tracking-wide hover:bg-gold-light transition-all duration-300 gold-shimmer-bg"
                >
                  Buy the Full 4K Audio Pack
                  <ExternalLink size={16} />
                </a>
                <p className="mt-4 text-xs text-muted-foreground">
                  Redirects to our secure Shopify checkout
                </p>
              </div>
            </div>

            {/* Comparison table */}
            <div className="mt-20 glass-card overflow-hidden max-w-2xl mx-auto">
              <div className="p-6 border-b border-gold/10">
                <h3 className="font-display text-xl text-foreground text-center">
                  Subscription vs One-Time Purchase
                </h3>
              </div>
              <div className="divide-y divide-gold/5">
                {[
                  { feature: "Access to all tracks", sub: "✓", shop: "✓" },
                  { feature: "Commercial license", sub: "While active", shop: "Lifetime" },
                  { feature: "Certificate generation", sub: "✓", shop: "Included" },
                  { feature: "Future track updates", sub: "✓", shop: "✓" },
                  { feature: "4K Audio quality", sub: "Streaming", shop: "Download" },
                  { feature: "Cancel anytime", sub: "✓", shop: "N/A — Yours forever" },
                ].map((row, i) => (
                  <div key={i} className="grid grid-cols-3 px-6 py-3">
                    <span className="text-sm text-muted-foreground">{row.feature}</span>
                    <span className="text-sm text-center text-foreground">{row.sub}</span>
                    <span className="text-sm text-center text-gold">{row.shop}</span>
                  </div>
                ))}
                <div className="grid grid-cols-3 px-6 py-2 bg-gold/5">
                  <span className="text-xs uppercase tracking-wider text-muted-foreground font-semibold" />
                  <span className="text-xs uppercase tracking-wider text-center text-muted-foreground font-semibold">Subscription</span>
                  <span className="text-xs uppercase tracking-wider text-center text-gold font-semibold">Shopify Pack</span>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
