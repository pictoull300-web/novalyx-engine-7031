import { useState, useEffect } from "react";
import { Link } from "wouter";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { AudioPlayer, TrackListItem } from "@/components/audio-player";
import { authClient } from "@/lib/auth";
import { useCustomer } from "autumn-js/react";
import { useLang } from "@/lib/useLanguage";
import { Lock, Shield, Search, Download, FileAudio } from "lucide-react";

interface Track {
  id: string; title: string; artist: string;
  genre?: string | null; duration?: number | null;
  bpm?: number | null; key?: string | null;
  mp3Url?: string | null; wavUrl?: string | null;
  description?: string | null; category?: string;
}

function fmt(s: number) {
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}

export default function Vault() {
  const { t } = useLang();
  const { data: session } = authClient.useSession();
  const { data: customer } = useCustomer();
  const hasAccess = (customer?.subscriptions?.[0]?.planId ?? "free") !== "free";

  const [tracks, setTracks] = useState<Track[]>([]);
  const [currentTrack, setCurrentTrack] = useState(0);
  const [filter, setFilter] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const endpoint = hasAccess ? "/api/tracks/premium" : "/api/tracks";
    fetch(endpoint, { credentials: "include" })
      .then(r => r.json())
      .then(data => {
        const premium = Array.isArray(data)
          ? data.filter((tr: Track) => tr.category === "premium")
          : [];
        setTracks(premium);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [hasAccess]);

  const filtered = tracks.filter(tr =>
    tr.title.toLowerCase().includes(filter.toLowerCase()) ||
    (tr.genre || "").toLowerCase().includes(filter.toLowerCase())
  );

  const activeTrack = filtered[currentTrack];

  return (
    <div className="min-h-screen bg-royal-black">
      <Header />
      <main className="pt-16">

        {/* ── Hero Banner ─────────────────────────────── */}
        <section className="relative py-20 overflow-hidden noise-overlay">
          <div className="absolute inset-0 bg-gradient-to-b from-deep-black via-royal-black to-royal-black" />
          <div className="absolute top-1/3 right-0 w-[500px] h-[500px] bg-gold/[0.02] rounded-full blur-[120px]" />
          <div className="relative z-10 mx-auto max-w-7xl px-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 flex items-center justify-center border border-gold/20">
                <Shield size={14} className="text-gold" />
              </div>
              <p className="text-xs uppercase tracking-[0.3em] text-gold/60 font-body">Licensing Vault</p>
            </div>
            <h1 className="font-display text-4xl md:text-6xl font-light text-foreground">
              NOVALYX{" "}
              <span className="text-gold font-semibold">VAULT</span>
            </h1>
            <p className="mt-4 text-muted-foreground max-w-xl">
              {t("vault.description")}
              {!hasAccess && (
                <span className="block mt-2 text-gold/70">
                  {t("vault.unlockRequired")}
                </span>
              )}
            </p>
            {/* Licence tag */}
            <div className="mt-6 inline-flex items-center gap-2 px-3 py-1.5 border border-gold/20 text-xs text-gold/70 uppercase tracking-widest">
              <Shield size={10} /> {t("discovery.stats_license")}
            </div>
          </div>
        </section>

        {!hasAccess ? (
          /* ─── Locked ───────────────────────────────── */
          <section className="py-20 mx-auto max-w-4xl px-6">
            <div className="glass-card p-12 text-center border border-gold/20">
              <div className="w-16 h-16 mx-auto mb-6 flex items-center justify-center border border-gold/20">
                <Lock size={24} className="text-gold" />
              </div>
              <h2 className="font-display text-3xl text-foreground mb-4">
                {t("vault.title")} — <span className="text-gold">{t("vault.locked")}</span>
              </h2>
              <p className="text-muted-foreground max-w-md mx-auto mb-8">
                {session
                  ? t("vault.unlockRequired")
                  : `${t("header.signIn")} → ${t("vault.unlockRequired")}`}
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                {!session && (
                  <Link href="/sign-in">
                    <span className="inline-flex items-center gap-2 px-6 py-3 border border-gold/30 text-gold text-sm font-medium hover:bg-gold/5 transition-colors cursor-pointer">
                      {t("header.signIn")}
                    </span>
                  </Link>
                )}
                <Link href="/pricing">
                  <span className="inline-flex items-center gap-2 px-6 py-3 bg-gold text-royal-black text-sm font-semibold hover:bg-gold-light transition-colors cursor-pointer shopify-button-glow">
                    {t("pricing.title")}
                  </span>
                </Link>
              </div>

              {/* Locked preview */}
              <div className="mt-12 border-t border-gold/10 pt-8">
                <p className="text-xs uppercase tracking-[0.2em] text-gold/40 mb-6">Preview</p>
                <div className="space-y-1 max-h-[300px] overflow-y-auto opacity-60">
                  {tracks.slice(0, 15).map((tr, i) => (
                    <TrackListItem key={tr.id} track={tr} index={i} isActive={false} onClick={() => {}} locked />
                  ))}
                </div>
              </div>
            </div>
          </section>
        ) : (
          /* ─── Unlocked ─────────────────────────────── */
          <section className="py-12 mx-auto max-w-7xl px-6">
            {/* Search bar */}
            <div className="mb-8 flex flex-col sm:flex-row items-start sm:items-center gap-4">
              <div className="relative flex-1 max-w-md">
                <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                <input
                  type="text"
                  value={filter}
                  onChange={e => setFilter(e.target.value)}
                  placeholder={`${t("common.masterQuality")}...`}
                  className="w-full pl-10 pr-4 py-2.5 bg-deep-black border border-gold/10 text-sm text-foreground placeholder:text-muted-foreground/50 focus:border-gold/30 focus:outline-none transition-colors"
                />
              </div>
              <div className="flex items-center gap-2 text-[10px] text-gold/50 uppercase tracking-wider">
                <FileAudio size={12} />
                {t("common.download")} WAV — {t("discovery.stats_license")}
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Track list */}
              <div className="lg:col-span-1">
                <div className="glass-card overflow-hidden sticky top-24">
                  <div className="p-4 border-b border-gold/10 flex items-center justify-between">
                    <h3 className="text-xs uppercase tracking-[0.2em] text-gold/70 font-body font-semibold">
                      NOVALYX_PACHELBEL_ENGINE™
                    </h3>
                    <span className="text-[10px] text-muted-foreground font-mono">
                      {filtered.length} tracks
                    </span>
                  </div>
                  <div className="max-h-[600px] overflow-y-auto">
                    {loading
                      ? Array.from({ length: 10 }).map((_, i) => (
                          <div key={i} className="flex items-center gap-4 px-4 py-3">
                            <div className="w-6 h-3 bg-white/5 rounded animate-pulse" />
                            <div className="flex-1 h-3 bg-white/5 rounded animate-pulse" />
                          </div>
                        ))
                      : filtered.map((tr, i) => (
                          <VaultItem key={tr.id} track={tr} index={i} isActive={i === currentTrack} onClick={() => setCurrentTrack(i)} downloadLabel={t("common.download")} />
                        ))}
                  </div>
                </div>
              </div>

              {/* Player + Details */}
              <div className="lg:col-span-2 space-y-6">
                {filtered.length > 0 && (
                  <>
                    <AudioPlayer tracks={filtered} currentIndex={currentTrack} onTrackChange={setCurrentTrack} />
                    {activeTrack && (
                      <div className="glass-card p-6">
                        <div className="flex items-start justify-between mb-4">
                          <h3 className="text-xs uppercase tracking-[0.2em] text-gold/70 font-body font-semibold">
                            Track Details
                          </h3>
                          {activeTrack.wavUrl && (
                            <a
                              href={activeTrack.wavUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-2 px-4 py-2 bg-gold text-royal-black text-xs font-semibold uppercase tracking-wider hover:bg-gold-light transition-all duration-300 group shopify-button-glow"
                            >
                              <Download size={13} className="group-hover:translate-y-0.5 transition-transform" />
                              {t("common.download")} WAV
                            </a>
                          )}
                        </div>
                        <p className="text-sm text-muted-foreground leading-relaxed mb-6">
                          {activeTrack.description}
                        </p>
                        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                          {[
                            { label: "Genre", value: activeTrack.genre },
                            { label: "BPM", value: activeTrack.bpm },
                            { label: "Key", value: activeTrack.key },
                            { label: t("common.license"), value: t("common.commercialUse") },
                            { label: "Format", value: "WAV 32-bit" },
                          ].map(({ label, value }) => (
                            <div key={label}>
                              <p className="text-[10px] uppercase tracking-wider text-gold/40 mb-1">{label}</p>
                              <p className="text-sm text-foreground">{value ?? "—"}</p>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </>
                )}
              </div>
            </div>
          </section>
        )}
      </main>
      <Footer />
    </div>
  );
}

/* ─── Vault track row with download ────────────────── */
function VaultItem({ track, index, isActive, onClick, downloadLabel }: {
  track: Track; index: number; isActive: boolean; onClick: () => void; downloadLabel: string;
}) {
  return (
    <div className={`flex items-center gap-3 px-4 py-3 group ${
      isActive ? "bg-gold/5 border-l-2 border-gold" : "border-l-2 border-transparent hover:bg-white/[0.02]"
    }`}>
      <button onClick={onClick} className="flex items-center gap-3 flex-1 min-w-0 text-left">
        <span className={`text-xs font-mono w-6 shrink-0 ${isActive ? "text-gold" : "text-muted-foreground"}`}>
          {String(index + 1).padStart(2, "0")}
        </span>
        <div className="flex-1 min-w-0">
          <p className={`text-sm truncate ${isActive ? "text-foreground" : "text-muted-foreground group-hover:text-foreground"}`}>
            {track.title}
          </p>
          <p className="text-[10px] text-muted-foreground/50">{track.genre}</p>
        </div>
      </button>
      <span className="text-[10px] text-muted-foreground font-mono shrink-0">
        {track.duration ? fmt(track.duration) : "—"}
      </span>
      {track.wavUrl ? (
        <a href={track.wavUrl} target="_blank" rel="noopener noreferrer"
          onClick={e => e.stopPropagation()} title={`${downloadLabel} WAV`}
          className="shrink-0 w-7 h-7 flex items-center justify-center border border-gold/20 text-gold/50 hover:text-gold hover:border-gold/50 hover:bg-gold/5 transition-all duration-200">
          <Download size={12} />
        </a>
      ) : <div className="shrink-0 w-7 h-7" />}
    </div>
  );
}
