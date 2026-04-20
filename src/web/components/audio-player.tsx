import { useState, useRef, useEffect, useCallback } from "react";
import { Play, Pause, SkipForward, SkipBack, Volume2, VolumeX, Download } from "lucide-react";

interface Track {
  id: string;
  title: string;
  artist: string;
  genre?: string | null;
  duration?: number | null;
  bpm?: number | null;
  key?: string | null;
  mp3Url?: string | null;
}

interface AudioPlayerProps {
  tracks: Track[];
  currentIndex: number;
  onTrackChange: (index: number) => void;
  locked?: boolean;
}

function formatTime(seconds: number): string {
  if (!isFinite(seconds) || seconds < 0) return "0:00";
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${s.toString().padStart(2, "0")}`;
}

// Animated waveform bars
function WaveformBars({ playing, barCount = 48 }: { playing: boolean; barCount?: number }) {
  return (
    <div className="flex items-end gap-[2px] h-10">
      {Array.from({ length: barCount }).map((_, i) => (
        <div
          key={i}
          className={`w-[2px] rounded-full transition-all duration-150 ${
            playing ? "bg-gold/70 wave-bar" : "bg-gold/20"
          }`}
          style={{
            height: playing ? undefined : `${15 + Math.sin(i * 0.4) * 12 + Math.cos(i * 0.7) * 8}%`,
            animationDelay: playing ? `${i * 40}ms` : undefined,
            animationDuration: playing ? `${700 + Math.random() * 500}ms` : undefined,
          }}
        />
      ))}
    </div>
  );
}

export function AudioPlayer({ tracks, currentIndex, onTrackChange, locked }: AudioPlayerProps) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [playing, setPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(1);
  const [muted, setMuted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [buffered, setBuffered] = useState(0);

  const track = tracks[currentIndex];
  const hasAudio = !!track?.mp3Url;
  const progress = duration > 0 ? (currentTime / duration) * 100 : 0;

  // Create / destroy the <audio> element per track
  useEffect(() => {
    // Reset state
    setPlaying(false);
    setCurrentTime(0);
    setDuration(0);
    setBuffered(0);
    setLoading(false);

    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.src = "";
      audioRef.current.load();
      audioRef.current = null;
    }

    if (!track?.mp3Url) return;

    const audio = new Audio();
    audio.crossOrigin = "anonymous";
    audio.preload = "metadata";
    audio.volume = muted ? 0 : volume;
    audioRef.current = audio;

    const onLoadedMetadata = () => {
      setDuration(audio.duration);
      setLoading(false);
    };
    const onTimeUpdate = () => setCurrentTime(audio.currentTime);
    const onEnded = () => {
      setPlaying(false);
      // Auto-advance to next track
      if (currentIndex < tracks.length - 1) {
        onTrackChange(currentIndex + 1);
      }
    };
    const onProgress = () => {
      if (audio.buffered.length > 0) {
        setBuffered((audio.buffered.end(audio.buffered.length - 1) / (audio.duration || 1)) * 100);
      }
    };
    const onWaiting = () => setLoading(true);
    const onCanPlay = () => setLoading(false);

    audio.addEventListener("loadedmetadata", onLoadedMetadata);
    audio.addEventListener("timeupdate", onTimeUpdate);
    audio.addEventListener("ended", onEnded);
    audio.addEventListener("progress", onProgress);
    audio.addEventListener("waiting", onWaiting);
    audio.addEventListener("canplay", onCanPlay);

    audio.src = track.mp3Url;
    audio.load();

    return () => {
      audio.removeEventListener("loadedmetadata", onLoadedMetadata);
      audio.removeEventListener("timeupdate", onTimeUpdate);
      audio.removeEventListener("ended", onEnded);
      audio.removeEventListener("progress", onProgress);
      audio.removeEventListener("waiting", onWaiting);
      audio.removeEventListener("canplay", onCanPlay);
      audio.pause();
      audio.src = "";
    };
  }, [track?.id, track?.mp3Url]);

  // Sync volume / mute
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = muted ? 0 : volume;
    }
  }, [volume, muted]);

  const togglePlay = useCallback(() => {
    if (locked || !audioRef.current) return;
    if (playing) {
      audioRef.current.pause();
      setPlaying(false);
    } else {
      audioRef.current.play().then(() => setPlaying(true)).catch(() => {});
    }
  }, [playing, locked]);

  const seek = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (locked || !audioRef.current || !duration) return;
      const rect = e.currentTarget.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const pct = x / rect.width;
      audioRef.current.currentTime = pct * duration;
      setCurrentTime(pct * duration);
    },
    [locked, duration]
  );

  // Download track (WAV or MP3)
  const handleDownload = useCallback(async () => {
    if (!track) return;
    
    try {
      // Try to download WAV if available, otherwise MP3
      const downloadUrl = (track as any).wavUrl || track.mp3Url;
      if (!downloadUrl) return;
      
      const link = document.createElement('a');
      link.href = downloadUrl;
      link.download = `${track.title.replace(/[^a-z0-9]/gi, '_').toLowerCase()}.${(track as any).wavUrl ? 'wav' : 'mp3'}`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch (err) {
      console.error('Download failed:', err);
    }
  }, [track]);

  // Simulated mode for tracks without mp3Url
  const simIntervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const [simProgress, setSimProgress] = useState(0);

  useEffect(() => {
    if (hasAudio) return;
    setSimProgress(0);
    setPlaying(false);
    if (simIntervalRef.current) clearInterval(simIntervalRef.current);
  }, [currentIndex, hasAudio]);

  useEffect(() => {
    if (hasAudio) return;
    if (playing) {
      simIntervalRef.current = setInterval(() => {
        setSimProgress((prev) => {
          if (prev >= 100) { setPlaying(false); return 0; }
          return prev + 100 / ((track?.duration || 240) * 10);
        });
      }, 100);
    } else if (simIntervalRef.current) {
      clearInterval(simIntervalRef.current);
    }
    return () => { if (simIntervalRef.current) clearInterval(simIntervalRef.current); };
  }, [playing, hasAudio, track]);

  if (!track) return null;

  const displayTime = hasAudio ? currentTime : (simProgress / 100) * (track.duration || 240);
  const displayDuration = hasAudio ? (duration || track.duration || 0) : (track.duration || 240);
  const displayProgress = hasAudio ? progress : simProgress;

  return (
    <div className="glass-card p-4 md:p-6">
      {/* Track info */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            {hasAudio && (
              <span className="inline-flex items-center px-1.5 py-0.5 text-[9px] uppercase tracking-wider bg-gold/10 text-gold border border-gold/20 font-mono">
                Live
              </span>
            )}
            {loading && (
              <span className="inline-flex items-center gap-1 text-[9px] text-sapphire">
                <span className="w-2 h-2 border border-sapphire/50 border-t-sapphire rounded-full animate-spin" />
                Buffering
              </span>
            )}
          </div>
          <h3 className="font-display text-lg md:text-xl text-foreground truncate">{track.title}</h3>
          <p className="text-sm text-muted-foreground">{track.artist}</p>
        </div>
        <div className="flex items-center gap-3 ml-4 shrink-0">
          {track.bpm && (
            <span className="text-[10px] uppercase tracking-wider text-gold/60 font-mono">{track.bpm} BPM</span>
          )}
          {track.key && (
            <span className="text-[10px] uppercase tracking-wider text-sapphire/60 font-mono">{track.key}</span>
          )}
          {track.genre && (
            <span className="hidden sm:inline px-2 py-0.5 text-[10px] uppercase tracking-wider border border-gold/20 text-gold/70">
              {track.genre}
            </span>
          )}
        </div>
      </div>

      {/* Waveform visualization */}
      <div className="mb-4">
        <WaveformBars playing={playing} />
      </div>

      {/* Progress bar */}
      <div className="mb-3">
        <div
          className="w-full h-1.5 bg-white/5 cursor-pointer group relative"
          onClick={hasAudio ? seek : (e) => {
            if (locked) return;
            const rect = e.currentTarget.getBoundingClientRect();
            setSimProgress((e.clientX - rect.left) / rect.width * 100);
          }}
        >
          {/* Buffered indicator (real audio only) */}
          {hasAudio && (
            <div
              className="absolute h-full bg-white/[0.04] transition-all duration-300"
              style={{ width: `${buffered}%` }}
            />
          )}
          {/* Progress */}
          <div
            className="h-full bg-gradient-to-r from-gold to-gold-light transition-all duration-100 relative z-10"
            style={{ width: `${displayProgress}%` }}
          >
            <div className="absolute right-0 top-1/2 -translate-y-1/2 w-3 h-3 bg-gold rounded-full opacity-0 group-hover:opacity-100 transition-opacity shadow-[0_0_8px_rgba(212,175,55,0.4)]" />
          </div>
        </div>
        <div className="flex justify-between mt-1.5">
          <span className="text-[10px] text-muted-foreground font-mono">{formatTime(displayTime)}</span>
          <span className="text-[10px] text-muted-foreground font-mono">{formatTime(displayDuration)}</span>
        </div>
      </div>

      {/* Controls */}
      <div className="flex items-center justify-between">
        {/* Volume */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => setMuted(!muted)}
            className="text-muted-foreground hover:text-foreground transition-colors"
          >
            {muted ? <VolumeX size={16} /> : <Volume2 size={16} />}
          </button>
          {hasAudio && (
            <input
              type="range"
              min={0}
              max={1}
              step={0.05}
              value={muted ? 0 : volume}
              onChange={(e) => { setVolume(parseFloat(e.target.value)); setMuted(false); }}
              className="w-16 h-1 accent-gold appearance-none bg-white/10 rounded-full cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-2.5 [&::-webkit-slider-thumb]:h-2.5 [&::-webkit-slider-thumb]:bg-gold [&::-webkit-slider-thumb]:rounded-full"
            />
          )}
        </div>

        {/* Playback controls */}
        <div className="flex items-center gap-4">
          <button
            onClick={() => onTrackChange(Math.max(0, currentIndex - 1))}
            className="text-muted-foreground hover:text-foreground transition-colors disabled:opacity-30"
            disabled={currentIndex === 0}
          >
            <SkipBack size={18} />
          </button>

          <button
            onClick={() => {
              if (locked) return;
              if (hasAudio) {
                togglePlay();
              } else {
                setPlaying(!playing);
              }
            }}
            className={`w-12 h-12 flex items-center justify-center transition-all duration-300 ${
              locked
                ? "bg-white/5 text-muted-foreground cursor-not-allowed"
                : "bg-gold text-royal-black hover:bg-gold-light hover:scale-105 active:scale-95"
            }`}
          >
            {loading ? (
              <span className="w-5 h-5 border-2 border-royal-black/30 border-t-royal-black rounded-full animate-spin" />
            ) : playing ? (
              <Pause size={20} />
            ) : (
              <Play size={20} className="ml-0.5" />
            )}
          </button>

          <button
            onClick={() => onTrackChange(Math.min(tracks.length - 1, currentIndex + 1))}
            className="text-muted-foreground hover:text-foreground transition-colors disabled:opacity-30"
            disabled={currentIndex === tracks.length - 1}
          >
            <SkipForward size={18} />
          </button>
        </div>

        {/* Download button */}
        <button
          onClick={handleDownload}
          title="Download track"
          className="flex items-center gap-1.5 px-3 py-1.5 text-xs uppercase tracking-wider font-semibold text-gold hover:text-gold-light bg-white/[0.05] hover:bg-gold/10 border border-gold/30 hover:border-gold/60 rounded transition-all duration-200"
        >
          <Download size={14} />
          <span className="hidden sm:inline">Download</span>
        </button>

        {/* Track counter */}
        <span className="text-[10px] text-muted-foreground font-mono">
          {currentIndex + 1}/{tracks.length}
        </span>
      </div>
    </div>
  );
}

// Compact track list item
export function TrackListItem({
  track,
  index,
  isActive,
  onClick,
  locked,
}: {
  track: Track;
  index: number;
  isActive: boolean;
  onClick: () => void;
  locked?: boolean;
}) {
  const hasAudio = !!track.mp3Url;

  return (
    <button
      onClick={onClick}
      className={`w-full flex items-center gap-4 px-4 py-3 transition-all duration-200 text-left group ${
        isActive
          ? "bg-gold/5 border-l-2 border-gold"
          : "border-l-2 border-transparent hover:bg-white/[0.02]"
      } ${locked ? "opacity-50" : ""}`}
    >
      <span className={`text-xs font-mono w-6 ${isActive ? "text-gold" : "text-muted-foreground"}`}>
        {String(index + 1).padStart(2, "0")}
      </span>
      <div className="flex-1 min-w-0">
        <p className={`text-sm truncate ${isActive ? "text-foreground" : "text-muted-foreground group-hover:text-foreground"}`}>
          {track.title}
        </p>
      </div>
      {hasAudio && (
        <span className="shrink-0 w-1.5 h-1.5 rounded-full bg-gold/60" title="Streamable" />
      )}
      {track.genre && (
        <span className="hidden md:inline text-[10px] uppercase tracking-wider text-gold/40 shrink-0">
          {track.genre}
        </span>
      )}
      <span className="text-[10px] text-muted-foreground font-mono shrink-0">
        {formatTime(track.duration || 240)}
      </span>
      {locked && (
        <svg className="w-3.5 h-3.5 text-gold/40 shrink-0" fill="currentColor" viewBox="0 0 20 20">
          <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
        </svg>
      )}
    </button>
  );
}
