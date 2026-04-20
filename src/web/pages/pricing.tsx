import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { useLang } from "@/lib/useLanguage";
import { Check, Sparkles, ChevronRight } from "lucide-react";
import { Link } from "wouter";

const SHOPIFY_URL = "https://novalyxdesigns.com/collections/all";

export default function Pricing() {
  const { t } = useLang();

  const plans = [
    {
      id: "basic",
      name: t("pricing.basic"),
      subtitle: t("pricing.basicSubtitle"),
      price: 15,
      features: t("pricing.features.basic") as unknown as string[],
      cta: t("pricing.basicCta"),
      featured: false,
    },
    {
      id: "pro",
      name: t("pricing.pro"),
      subtitle: t("pricing.proSubtitle"),
      price: 39,
      features: t("pricing.features.pro") as unknown as string[],
      cta: t("pricing.proCta"),
      featured: true,
      label: t("pricing.proLabel"),
    },
    {
      id: "elite",
      name: t("pricing.elite"),
      subtitle: t("pricing.eliteSubtitle"),
      price: 99,
      features: t("pricing.features.elite") as unknown as string[],
      cta: t("pricing.eliteCta"),
      featured: false,
    },
  ];

  const faqs = [
    { q: t("pricing.faq.q1"), a: t("pricing.faq.a1") },
    { q: t("pricing.faq.q2"), a: t("pricing.faq.a2") },
    { q: t("pricing.faq.q3"), a: t("pricing.faq.a3") },
  ];

  return (
    <div className="min-h-screen bg-royal-black">
      <Header />

      <main className="pt-16">
        <section className="relative py-24 overflow-hidden noise-overlay">
          <div className="absolute inset-0 bg-gradient-to-b from-deep-black via-royal-black to-royal-black" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[600px] bg-gold/[0.02] rounded-full blur-[150px]" />

          <div className="relative z-10 mx-auto max-w-7xl px-6">
            {/* Header */}
            <div className="text-center mb-16 px-4 sm:px-0">
              <p className="text-xs uppercase tracking-[0.35em] text-gold/60 mb-4 font-body">
                NOVALYX RENAISSANCE
              </p>
              <h1 className="font-display text-3xl sm:text-4xl md:text-6xl font-semibold text-foreground mb-5 leading-tight">
                {t("pricing.title").split("&")[0].trim()}
                {" & "}
                <span className="text-gold italic">
                  {t("pricing.title").split("&")[1]?.trim()}
                </span>
              </h1>
              <div className="w-12 h-px bg-gradient-to-r from-transparent via-gold/60 to-transparent mx-auto mb-6" />
              <p className="text-muted-foreground text-base sm:text-lg leading-relaxed max-w-xl mx-auto">
                {t("pricing.description")}
              </p>
            </div>

            {/* Pricing Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
              {plans.map(plan => (
                <div
                  key={plan.id}
                  className={`relative glass-card p-8 flex flex-col ${plan.featured ? "gold-glow border border-gold/40" : ""}`}
                >
                  {plan.featured && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-gold text-royal-black text-[10px] uppercase tracking-wider font-semibold">
                        <Sparkles size={10} />
                        {plan.label}
                      </span>
                    </div>
                  )}

                  <div className="mb-6">
                    <p className="text-xs uppercase tracking-[0.2em] text-gold/60 mb-1 font-body">{plan.subtitle}</p>
                    <h3 className="font-display text-2xl text-foreground">{plan.name}</h3>
                  </div>

                  <div className="flex items-baseline gap-1 mb-8">
                    <span className="font-display text-5xl font-semibold text-gold">${plan.price}</span>
                    <span className="text-sm text-muted-foreground">{t("pricing.perMonth")}</span>
                  </div>

                  <ul className="space-y-3 mb-8 flex-1">
                    {(Array.isArray(plan.features) ? plan.features : []).map((feature: string, i: number) => (
                      <li key={i} className="flex items-start gap-3">
                        <Check size={14} className="text-gold mt-0.5 shrink-0" />
                        <span className="text-sm text-muted-foreground">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <a
                    href={SHOPIFY_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`w-full px-6 py-3 text-sm font-semibold font-body tracking-wide transition-all duration-300 shopify-button-glow text-center block ${
                      plan.featured
                        ? "bg-gold text-royal-black hover:bg-gold-light shadow-lg shadow-gold/30"
                        : "border border-gold/30 text-gold hover:bg-gold/5 hover:border-gold/60 hover:shadow-lg hover:shadow-gold/20"
                    }`}
                  >
                    {plan.cta}
                  </a>
                </div>
              ))}
            </div>

            {/* Cercle Renaissance Banner */}
            <div className="mt-16 max-w-4xl mx-auto">
              <div className="relative overflow-hidden rounded-xl border border-gold/50 p-10 text-center"
                style={{ background: "linear-gradient(135deg, rgba(212,175,55,0.08) 0%, rgba(0,0,0,0.6) 50%, rgba(212,175,55,0.08) 100%)" }}>
                <div className="absolute inset-0 bg-gradient-to-r from-gold/5 via-transparent to-gold/5 pointer-events-none" />
                <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/60 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent" />
                <div className="relative z-10">
                  <p className="text-xs uppercase tracking-[0.4em] text-gold/50 mb-4 font-body">CERCLE NOVALYX</p>
                  <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-semibold text-foreground mb-6 leading-snug max-w-2xl mx-auto">
                    {t("pricing.cercleTitle").split(":")[0]}
                    <span className="text-gold italic">{t("pricing.cercleTitle").includes(":") ? " : " + t("pricing.cercleTitle").split(":").slice(1).join(":") : ""}</span>
                  </h2>
                  <a
                    href={SHOPIFY_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-8 py-4 font-semibold text-sm tracking-widest uppercase font-body bg-gold text-royal-black hover:bg-gold-light hover:shadow-xl hover:shadow-gold/40 transition-all duration-300 shopify-button-glow"
                  >
                    {t("pricing.cercleCta")}
                    <ChevronRight size={16} className="transition-transform group-hover:translate-x-1" />
                  </a>
                </div>
              </div>
            </div>

            {/* MONDE INFINI Banner */}
            <div className="mt-20 max-w-3xl mx-auto">
              <div className="relative overflow-hidden rounded-xl border border-amber-400/30 p-10 text-center bg-gradient-to-br from-slate-900/60 to-slate-900/20">
                <div className="absolute inset-0 bg-gradient-to-r from-amber-500/10 via-transparent to-amber-500/10" />
                <div className="relative z-10">
                  <p className="text-xs uppercase tracking-[0.3em] text-amber-300/60 mb-3 font-body">
                    {t("pricing.mondInfini.label")}
                  </p>
                  <h2 className="font-display text-3xl md:text-4xl font-bold mb-4 text-foreground">
                    {t("pricing.mondInfini.title").split(" ").slice(0, -1).join(" ")}{" "}
                    <span className="text-amber-300">
                      {t("pricing.mondInfini.title").split(" ").slice(-1)}
                    </span>
                  </h2>
                  <p className="text-lg text-muted-foreground mb-8 max-w-xl mx-auto">
                    {t("pricing.mondInfini.description")}
                  </p>
                  <Link href="/monde-infini">
                    <button className="inline-flex items-center gap-2 px-8 py-4 font-semibold text-base tracking-wide bg-gradient-to-r from-amber-500 to-yellow-400 text-black hover:shadow-xl hover:shadow-amber-500/40 transition-all duration-300 group shopify-button-glow">
                      {t("pricing.mondInfini.cta")}
                      <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
                    </button>
                  </Link>
                </div>
              </div>
            </div>

            {/* FAQ */}
            <div className="mt-20 max-w-2xl mx-auto glass-card p-8">
              <h3 className="font-display text-xl text-foreground mb-6 text-center">FAQ</h3>
              <div className="space-y-6">
                {faqs.map((faq, i) => (
                  <div key={i}>
                    <p className="text-sm font-semibold text-foreground mb-1">{faq.q}</p>
                    <p className="text-sm text-muted-foreground leading-relaxed">{faq.a}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
