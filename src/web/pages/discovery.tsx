import { useState, useEffect, useRef } from "react";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { AudioPlayer } from "@/components/audio-player";
import { Music, Download, X, Gift, ArrowRight, Check, Mail } from "lucide-react";

interface Track {
  id: string;
  title: string;
  artist: string;
  genre?: string | null;
  duration?: number | null;
  bpm?: number | null;
  key?: string | null;
  mp3Url?: string | null;
  description?: string | null;
}

// ─── Email capture modal ────────────────────────────
function EmailCaptureModal({
  open,
  onClose,
  trackTitle,
  downloadUrl,
}: {
  open: boolean;
  onClose: () => void;
  trackTitle: string;
  downloadUrl: string;
}) {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const backdropRef = useRef<HTMLDivElement>(null);

  if (!open) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    // Fire-and-forget email capture
    try {
      await fetch("/api/email-capture", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, source: "discovery_download", trackTitle }),
      });
    } catch {}
    setSubmitted(true);
  };

  const handleSkip = () => {
    onClose();
    setSubmitted(false);
    setEmail("");
  };

  return (
    <div
      ref={backdropRef}
      onClick={(e) => e.target === backdropRef.current && handleSkip()}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4"
    >
      <div className="relative w-full max-w-md glass-card gold-border-gradient p-8 animate-fade-up" style={{ animationDelay: "0ms" }}>
        {/* Close button */}
        <button
          onClick={handleSkip}
          className="absolute top-4 right-4 text-muted-foreground hover:text-foreground transition-colors"
        >
          <X size={16} />
        </button>

        {submitted ? (
          /* ─── Success state ─── */
          <div className="text-center py-4">
            <div className="w-14 h-14 mx-auto mb-5 flex items-center justify-center border border-green-500/30 bg-green-500/5">
              <Check size={24} className="text-green-400" />
            </div>
            <h3 className="font-display text-2xl text-foreground mb-2">Merci !</h3>
            <p className="text-sm text-muted-foreground mb-6">
              Vous recevrez 5 versions exclusives a <span className="text-gold">{email}</span>
            </p>
            <p className="text-xs text-muted-foreground mb-6">
              Votre telechargement de <span className="text-foreground">{trackTitle}</span> est pret.
            </p>
            <a
              href={downloadUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => { setTimeout(() => { onClose(); setSubmitted(false); setEmail(""); }, 500); }}
              className="inline-flex items-center gap-2 px-6 py-3 bg-gold text-royal-black font-semibold text-sm hover:bg-gold-light transition-colors"
            >
              <Download size={14} />
              Telecharger maintenant
            </a>
          </div>
        ) : (
          /* ─── Email capture form ─── */
          <>
            <div className="text-center mb-6">
              <div className="w-14 h-14 mx-auto mb-5 flex items-center justify-center border border-gold/20 bg-gold/5">
                <Gift size={24} className="text-gold" />
              </div>
              <h3 className="font-display text-2xl text-foreground mb-2">
                Vous aimez la qualite <span className="text-gold">Novalyx</span> ?
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Entrez votre email pour recevoir <span className="text-gold font-semibold">5 autres versions exclusives</span> gratuitement !
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="relative">
                <Mail size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gold/40" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="votre@email.com"
                  className="w-full pl-10 pr-4 py-3 bg-royal-black border border-gold/20 text-foreground text-sm placeholder:text-muted-foreground/40 focus:border-gold/50 focus:outline-none transition-colors"
                />
              </div>

              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-gold text-royal-black font-semibold text-sm hover:bg-gold-light transition-all duration-300"
              >
                Recevoir mes 5 bonus gratuits
                <ArrowRight size={14} />
              </button>
            </form>

            {/* Skip option */}
            <button
              onClick={handleSkip}
              className="w-full mt-3 text-center text-xs text-muted-foreground/50 hover:text-muted-foreground transition-colors py-2"
            >
              Non merci, juste telecharger
            </button>
          </>
        )}
      </div>
    </div>
  );
}

// ─── Discovery track list item with download button ──
function DiscoveryTrackItem({
  track,
  index,
  isActive,
  onClick,
  onDownload,
}: {
  track: Track;
  index: number;
  isActive: boolean;
  onClick: () => void;
  onDownload: () => void;
}) {
  const hasAudio = !!track.mp3Url;

  return (
    <div
      className={`flex items-center gap-3 px-4 py-3 transition-all duration-200 group ${
        isActive
          ? "bg-gold/5 border-l-2 border-gold"
          : "border-l-2 border-transparent hover:bg-white/[0.02]"
      }`}
    >
      {/* Clickable track info */}
      <button onClick={onClick} className="flex items-center gap-3 flex-1 min-w-0 text-left">
        <span className={`text-xs font-mono w-6 shrink-0 ${isActive ? "text-gold" : "text-muted-foreground"}`}>
          {String(index + 1).padStart(2, "0")}
        </span>
        <div className="flex-1 min-w-0">
          <p className={`text-sm truncate ${isActive ? "text-foreground" : "text-muted-foreground group-hover:text-foreground"} transition-colors`}>
            {track.title}
          </p>
        </div>
      </button>

      {/* Streamable dot */}
      {hasAudio && (
        <span className="shrink-0 w-1.5 h-1.5 rounded-full bg-gold/60" title="Streamable" />
      )}

      {/* Genre */}
      {track.genre && (
        <span className="hidden md:inline text-[10px] uppercase tracking-wider text-gold/40 shrink-0">
          {track.genre}
        </span>
      )}

      {/* Duration */}
      <span className="text-[10px] text-muted-foreground font-mono shrink-0">
        {track.duration ? `${Math.floor(track.duration / 60)}:${String(track.duration % 60).padStart(2, "0")}` : "—"}
      </span>

      {/* Download Free Sample button */}
      {hasAudio && (
        <button
          onClick={(e) => { e.stopPropagation(); onDownload(); }}
          title="Download Free Sample"
          className="shrink-0 flex items-center gap-1.5 px-2.5 py-1.5 border border-gold/30 text-gold/70 text-[10px] uppercase tracking-wider font-semibold hover:border-gold hover:text-gold hover:bg-gold/5 transition-all duration-200"
        >
          <Download size={11} />
          <span className="hidden sm:inline">Download</span>
        </button>
      )}
    </div>
  );
}

// ─── Main Discovery page ────────────────────────────
export default function Discovery() {
  const [tracks, setTracks] = useState<Track[]>([]);
  const [currentTrack, setCurrentTrack] = useState(0);
  const [loading, setLoading] = useState(true);

  // Modal state
  const [modalOpen, setModalOpen] = useState(false);
  const [downloadTrack, setDownloadTrack] = useState<Track | null>(null);

  useEffect(() => {
    fetch("/api/tracks/free")
      .then((r) => r.json())
      .then((data) => { setTracks(data); setLoading(false); })
      .catch(() => setLoading(false));
  }, []);

  const track = tracks[currentTrack];

  const handleDownloadClick = (t: Track) => {
    setDownloadTrack(t);
    setModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-royal-black">
      <Header />

      {/* Email capture pop-up */}
      <EmailCaptureModal
        open={modalOpen}
        onClose={() => { setModalOpen(false); setDownloadTrack(null); }}
        trackTitle={downloadTrack?.title || ""}
        downloadUrl={downloadTrack?.mp3Url || "#"}
      />

      <main className="pt-16">
        {/* Hero */}
        <section className="relative py-20 overflow-hidden noise-overlay">
          <div className="absolute inset-0 bg-gradient-to-b from-deep-black via-royal-black to-royal-black" />
          <div className="absolute top-1/2 left-0 w-[600px] h-[400px] bg-sapphire/[0.03] rounded-full blur-[120px]" />

          <div className="relative z-10 mx-auto max-w-7xl px-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 flex items-center justify-center border border-gold/20">
                <Music size={14} className="text-gold" />
              </div>
              <p className="text-xs uppercase tracking-[0.3em] text-gold/60 font-body">Discovery Area</p>
            </div>
            <h1 className="font-display text-4xl md:text-6xl font-light text-foreground">
              Free <span className="text-gold font-semibold">Suno Remixes</span>
            </h1>
            <p className="mt-4 text-muted-foreground max-w-xl">
              10 exclusive AI-generated remixes of Pachelbel's Canon. Stream freely, discover new sounds.
              No account required.
            </p>
          </div>
        </section>

        {/* Player + List */}
        <section className="py-12 mx-auto max-w-7xl px-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Tracklist */}
            <div className="lg:col-span-1">
              <div className="glass-card overflow-hidden sticky top-24">
                <div className="p-4 border-b border-gold/10 flex items-center justify-between">
                  <h3 className="text-xs uppercase tracking-[0.2em] text-gold/70 font-body font-semibold">
                    Tracklist
                  </h3>
                  <span className="text-[10px] text-muted-foreground font-mono">
                    {tracks.length} tracks
                  </span>
                </div>
                <div className="max-h-[600px] overflow-y-auto">
                  {loading ? (
                    Array.from({ length: 10 }).map((_, i) => (
                      <div key={i} className="flex items-center gap-4 px-4 py-3">
                        <div className="w-6 h-3 bg-white/5 rounded animate-pulse" />
                        <div className="flex-1 h-3 bg-white/5 rounded animate-pulse" />
                      </div>
                    ))
                  ) : (
                    tracks.map((t, i) => (
                      <DiscoveryTrackItem
                        key={t.id}
                        track={t}
                        index={i}
                        isActive={i === currentTrack}
                        onClick={() => setCurrentTrack(i)}
                        onDownload={() => handleDownloadClick(t)}
                      />
                    ))
                  )}
                </div>
              </div>
            </div>

            {/* Player + Details */}
            <div className="lg:col-span-2 space-y-6">
              {tracks.length > 0 ? (
                <>
                  <AudioPlayer
                    tracks={tracks}
                    currentIndex={currentTrack}
                    onTrackChange={setCurrentTrack}
                  />

                  {track && (
                    <div className="glass-card p-6">
                      <div className="flex items-start justify-between mb-4">
                        <h3 className="text-xs uppercase tracking-[0.2em] text-gold/70 font-body font-semibold">
                          About This Track
                        </h3>
                        {/* Download button in details panel */}
                        {track.mp3Url && (
                          <button
                            onClick={() => handleDownloadClick(track)}
                            className="inline-flex items-center gap-2 px-4 py-2 border border-gold/30 text-gold text-xs font-semibold uppercase tracking-wider hover:border-gold hover:bg-gold/5 transition-all duration-200"
                          >
                            <Download size={13} />
                            Download Free Sample
                          </button>
                        )}
                      </div>
                      <p className="text-sm text-muted-foreground leading-relaxed mb-6">
                        {track.description || "A unique reimagination of Pachelbel's Canon in D Major."}
                      </p>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        <div>
                          <p className="text-[10px] uppercase tracking-wider text-gold/40 mb-1">Genre</p>
                          <p className="text-sm text-foreground">{track.genre || "—"}</p>
                        </div>
                        <div>
                          <p className="text-[10px] uppercase tracking-wider text-gold/40 mb-1">BPM</p>
                          <p className="text-sm text-foreground">{track.bpm || "—"}</p>
                        </div>
                        <div>
                          <p className="text-[10px] uppercase tracking-wider text-gold/40 mb-1">Key</p>
                          <p className="text-sm text-foreground">{track.key || "—"}</p>
                        </div>
                        <div>
                          <p className="text-[10px] uppercase tracking-wider text-gold/40 mb-1">Duration</p>
                          <p className="text-sm text-foreground">
                            {track.duration ? `${Math.floor(track.duration / 60)}:${String(track.duration % 60).padStart(2, "0")}` : "—"}
                          </p>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* CTA */}
                  <div className="glass-card p-6 text-center gold-glow">
                    <p className="text-xs uppercase tracking-[0.2em] text-gold/60 mb-2">Want more?</p>
                    <h3 className="font-display text-2xl text-foreground mb-2">
                      Unlock <span className="text-gold">50+ Master Tracks</span>
                    </h3>
                    <p className="text-sm text-muted-foreground mb-6">
                      Subscribe to access the full Cover Persona collection in the Licensing Vault.
                    </p>
                    <a href="/pricing" className="inline-flex items-center gap-2 px-6 py-3 bg-gold text-royal-black font-body font-semibold text-sm hover:bg-gold-light transition-colors">
                      View Plans
                    </a>
                  </div>
                </>
              ) : (
                <div className="glass-card p-12 text-center">
                  <p className="text-muted-foreground">Loading tracks...</p>
                </div>
              )}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
