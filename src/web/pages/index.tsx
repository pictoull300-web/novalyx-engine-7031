import { useState, useEffect } from "react";
import { Link } from "wouter";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Logo } from "@/components/logo";
import { AudioPlayer, TrackListItem } from "@/components/audio-player";
import { VideoCarousel } from "@/components/video-carousel";
import { useLang } from "@/lib/useLanguage";
import { Play, Shield, ChevronRight, Music, Award, ExternalLink, Download } from "lucide-react";

interface Track {
  id: string;
  title: string;
  artist: string;
  genre?: string | null;
  duration?: number | null;
  bpm?: number | null;
  key?: string | null;
  mp3Url?: string | null;
  category?: string;
}

/* ─── Hero ─────────────────────────────────────────── */
function HeroSection() {
  const { t } = useLang();
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden noise-overlay">
      <div className="absolute inset-0 bg-gradient-to-b from-royal-black via-deep-black to-royal-black" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gold/[0.03] rounded-full blur-[120px]" />
      <div className="absolute top-1/4 right-1/4 w-[400px] h-[400px] bg-sapphire/[0.02] rounded-full blur-[100px]" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-32 bg-gradient-to-b from-transparent via-gold/20 to-transparent" />
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-px h-32 bg-gradient-to-t from-transparent via-gold/20 to-transparent" />

      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        <div className="animate-fade-up flex justify-center mb-8">
          <Logo size="lg" />
        </div>

        <p className="animate-fade-up text-xs uppercase tracking-[0.4em] text-gold/60 font-body mb-4" style={{ animationDelay: "100ms" }}>
          {t("hero.subtitle")} NOVALYX RENAISSANCE
        </p>

        <h1 className="animate-fade-up font-display" style={{ animationDelay: "200ms" }}>
          <span className="block text-4xl md:text-6xl lg:text-7xl font-bold text-foreground leading-[0.9] mb-4 tracking-tight">
            NOVALYX_PACHELBEL_ENGINE™
          </span>
          <span className="block text-xl md:text-3xl font-light gold-shimmer leading-[1.3]">
            {t("hero.description")}
          </span>
        </h1>

        <p className="animate-fade-up mt-6 text-base md:text-lg text-muted-foreground max-w-2xl mx-auto font-body leading-relaxed" style={{ animationDelay: "300ms" }}>
          {t("hero.tagline")}
        </p>

        <div className="animate-fade-up flex flex-col sm:flex-row items-center justify-center gap-4 mt-12" style={{ animationDelay: "400ms" }}>
          <Link href="/vault">
            <span className="inline-flex items-center gap-2 px-8 py-3.5 bg-gold text-royal-black font-body font-semibold text-sm tracking-wide hover:bg-gold-light transition-all duration-300 group shopify-button-glow cursor-pointer">
              <Play size={16} />
              {t("hero.cta_vault")}
              <ChevronRight size={14} className="group-hover:translate-x-1 transition-transform" />
            </span>
          </Link>
          <Link href="/discovery">
            <span className="inline-flex items-center gap-2 px-8 py-3.5 border border-gold/30 text-gold font-body font-medium text-sm tracking-wide hover:border-gold/60 hover:bg-gold/5 transition-all duration-300 cursor-pointer">
              {t("hero.cta_discover")}
            </span>
          </Link>
        </div>

        <div className="animate-fade-up mt-16 flex items-center justify-center gap-8 text-xs text-muted-foreground flex-wrap" style={{ animationDelay: "500ms" }}>
          <span className="flex items-center gap-2"><Music size={12} className="text-gold/60" />{t("discovery.stats_versions")}</span>
          <span className="w-1 h-1 bg-gold/20 rounded-full" />
          <span className="flex items-center gap-2"><Shield size={12} className="text-gold/60" />{t("discovery.stats_license")}</span>
          <span className="w-1 h-1 bg-gold/20 rounded-full" />
          <span className="flex items-center gap-2"><Award size={12} className="text-gold/60" />{t("discovery.stats_mastery")}</span>
        </div>
      </div>
    </section>
  );
}

/* ─── MONDE INFINI promo banner ─────────────────────── */
function MondeInfiniBanner() {
  const { t } = useLang();
  return (
    <section className="relative py-16 px-6 bg-gradient-to-b from-slate-900/20 to-black border-t border-b border-amber-500/20">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">
        <div>
          <div className="inline-block mb-4 px-3 py-1 text-xs uppercase tracking-widest text-amber-400 border border-amber-400/40 rounded-full">
            ✨ {t("pricing.mondInfini.label")}
          </div>
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-amber-300 to-yellow-400 bg-clip-text text-transparent">
              MONDE INFINI
            </span>
          </h2>
          <p className="text-lg text-gray-300 mb-6 leading-relaxed">{t("pricing.mondInfini.description")}</p>
          <ul className="space-y-2 mb-8 text-gray-400 text-sm">
            {["4K (3840×2160) @ 60fps","32-bit / 192kHz WAV",t("common.commercialUse"),t("common.download")].map(f => (
              <li key={f} className="flex items-center gap-3"><span className="text-amber-400">✓</span>{f}</li>
            ))}
          </ul>
          <Link href="/monde-infini">
            <span className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-amber-500 to-yellow-400 text-black font-semibold hover:shadow-lg hover:shadow-amber-500/40 transition-all duration-300 group cursor-pointer shopify-button-glow">
              {t("pricing.mondInfini.cta")}
              <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </span>
          </Link>
        </div>
        <div className="relative h-72 flex items-center justify-center">
          <div className="absolute inset-0 bg-gradient-to-r from-amber-500/10 to-transparent blur-3xl rounded-2xl" />
          <div className="relative border border-amber-400/30 rounded-2xl p-10 bg-slate-900/50 backdrop-blur text-center">
            <div className="text-5xl mb-4">💎</div>
            <h3 className="font-display text-2xl font-bold text-amber-300 mb-2">{t("mondeInfini.title")}</h3>
            <p className="text-sm text-gray-400 mb-5">{t("mondeInfini.titleBold")}</p>
            <div className="inline-block px-4 py-2 bg-amber-500/20 border border-amber-400/40 rounded-lg">
              <p className="text-xs font-semibold text-amber-300">500 {t("mondeInfini.finalCta")}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── Discovery preview ─────────────────────────────── */
function DiscoveryPreview() {
  const { t } = useLang();
  const [tracks, setTracks] = useState<Track[]>([]);
  const [currentTrack, setCurrentTrack] = useState(0);

  useEffect(() => {
    fetch("/api/tracks/free")
      .then(r => r.json())
      .then(data => setTracks(Array.isArray(data) ? data : []))
      .catch(() => {});
  }, []);

  return (
    <section className="relative py-24 noise-overlay">
      <div className="absolute inset-0 bg-gradient-to-b from-royal-black via-deep-black/50 to-royal-black" />
      <div className="relative z-10 mx-auto max-w-7xl px-6">
        <div className="text-center mb-14">
          <p className="text-xs uppercase tracking-[0.3em] text-gold/60 mb-3 font-body">{t("discovery.title")}</p>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground">
            NOVALYX <span className="text-gold">DISCOVERY AREA</span>
          </h2>
          <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">{t("discovery.subtitle")}</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          {/* Tracklist */}
          <div className="lg:col-span-2 glass-card overflow-hidden">
            <div className="p-4 border-b border-gold/10">
              <h3 className="text-xs uppercase tracking-[0.2em] text-gold/70 font-body font-semibold">{t("discovery.tracklist")}</h3>
            </div>
            <div className="max-h-[480px] overflow-y-auto">
              {tracks.length > 0 ? tracks.map((track, i) => (
                <TrackListItem key={track.id} track={track} index={i} isActive={i === currentTrack} onClick={() => setCurrentTrack(i)} />
              )) : Array.from({ length: 8 }).map((_, i) => (
                <div key={i} className="flex items-center gap-4 px-4 py-3">
                  <div className="w-6 h-3 bg-white/5 rounded animate-pulse" />
                  <div className="flex-1 h-3 bg-white/5 rounded animate-pulse" />
                  <div className="w-10 h-3 bg-white/5 rounded animate-pulse" />
                </div>
              ))}
            </div>
          </div>

          {/* Player */}
          <div className="lg:col-span-3">
            {tracks.length > 0 ? (
              <AudioPlayer tracks={tracks} currentIndex={currentTrack} onTrackChange={setCurrentTrack} />
            ) : (
              <div className="glass-card p-8 flex items-center justify-center h-64">
                <div className="text-center">
                  <div className="w-8 h-8 border-2 border-gold/30 border-t-gold rounded-full animate-spin mx-auto mb-3" />
                  <p className="text-muted-foreground text-sm">Chargement...</p>
                </div>
              </div>
            )}
            <div className="mt-4 text-center">
              <Link href="/discovery">
                <span className="inline-flex items-center gap-2 text-sm text-gold hover:text-gold-light transition-colors cursor-pointer">
                  {t("discovery.openFull")} <ChevronRight size={14} />
                </span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── Features ──────────────────────────────────────── */
function FeaturesSection() {
  const { t } = useLang();

  const features = [
    {
      icon: <Shield size={24} />,
      titleKey: "vault.title",
      descKey: "vault.description",
      link: "/vault",
    },
    {
      icon: <Award size={24} />,
      titleKey: "common.license",
      descKey: "common.commercialUse",
      link: "/dashboard",
    },
    {
      icon: <ExternalLink size={24} />,
      title: "Shopify",
      desc: "novalyxdesigns.com",
      link: "https://novalyxdesigns.com/collections/all",
      external: true,
    },
    {
      icon: <Download size={24} />,
      titleKey: "common.download",
      descKey: "common.masterQuality",
      link: "/vault",
    },
  ];

  return (
    <section className="relative py-28 noise-overlay">
      <div className="absolute inset-0 bg-gradient-to-b from-royal-black via-deep-black to-royal-black" />
      <div className="relative z-10 mx-auto max-w-7xl px-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((f, i) => (
            <a
              key={i}
              href={f.link}
              target={f.external ? "_blank" : undefined}
              rel={f.external ? "noopener noreferrer" : undefined}
              className="group glass-card p-6 hover:border-gold/40 transition-all duration-300 block"
            >
              <div className="text-gold/60 group-hover:text-gold mb-4 transition-colors">{f.icon}</div>
              <h3 className="font-display text-lg text-foreground mb-2 group-hover:text-gold transition-colors">
                {f.titleKey ? t(f.titleKey) : f.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {f.descKey ? t(f.descKey) : f.desc}
              </p>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── Pricing CTA ───────────────────────────────────── */
function PricingCTA() {
  const { t } = useLang();
  return (
    <section className="relative py-24 noise-overlay">
      <div className="absolute inset-0 bg-gradient-to-b from-royal-black via-deep-black to-royal-black" />
      <div className="relative z-10 mx-auto max-w-3xl px-4 sm:px-6 text-center">

        {/* Eyebrow */}
        <p className="text-xs uppercase tracking-[0.35em] text-gold/60 mb-4 font-body">
          NOVALYX RENAISSANCE
        </p>

        {/* Title — Serif luxe, mobile-first */}
        <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-semibold text-foreground mb-5 leading-tight">
          {t("pricing.title").split("&")[0].trim()}
          {" & "}
          <span className="text-gold italic">{t("pricing.title").split("&")[1]?.trim()}</span>
        </h2>

        {/* Divider */}
        <div className="w-12 h-px bg-gradient-to-r from-transparent via-gold/60 to-transparent mx-auto mb-6" />

        {/* Subtitle */}
        <p className="text-muted-foreground text-base sm:text-lg leading-relaxed mb-10 max-w-xl mx-auto px-2">
          {t("pricing.description")}
        </p>

        {/* Buttons — stacked on mobile, row on sm+ */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full px-4 sm:px-0">
          <Link href="/pricing" className="w-full sm:w-auto">
            <span className="flex items-center justify-center gap-2 w-full sm:w-auto px-8 py-4 bg-gold text-royal-black font-display font-semibold text-sm tracking-widest uppercase hover:bg-gold-light transition-all duration-300 shopify-button-glow cursor-pointer">
              {t("pricing.proCta")}
            </span>
          </Link>
          <a
            href="https://novalyxdesigns.com/collections/all"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 w-full sm:w-auto px-8 py-4 border border-gold/40 text-gold font-body font-medium text-sm tracking-widest uppercase hover:border-gold hover:bg-gold/5 hover:shadow-lg hover:shadow-gold/20 transition-all duration-300 shopify-button-glow"
          >
            <Download size={14} />
            {t("common.shopCta")}
          </a>
        </div>
      </div>
    </section>
  );
}

/* ─── Root ──────────────────────────────────────────── */
export default function Index() {
  useEffect(() => {
    fetch("/api/admin/seed", { method: "POST" }).catch(() => {});
  }, []);

  return (
    <div className="min-h-screen bg-royal-black">
      <Header />
      <HeroSection />
      <MondeInfiniBanner />
      <DiscoveryPreview />
      <VideoCarousel />
      <FeaturesSection />
      <PricingCTA />
      <Footer />
    </div>
  );
}
