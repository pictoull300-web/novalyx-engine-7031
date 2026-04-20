import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight, Play } from "lucide-react";
import { useLang } from "@/lib/useLanguage";

interface Video {
  id: string;
  title: string;
  thumbnail: string;
  youtubeId?: string;
  duration: string;
}

// Placeholder luxury videos (until YouTube connector is set up)
const PLACEHOLDER_VIDEOS: Video[] = [
  {
    id: "1",
    title: "NOVALYX Renaissance - Masterclass",
    thumbnail: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=400&h=225&fit=crop",
    duration: "12:45",
  },
  {
    id: "2",
    title: "Pachelbel Engine™ - Production Walkthrough",
    thumbnail: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=400&h=225&fit=crop",
    duration: "18:30",
  },
  {
    id: "3",
    title: "Elite Audio Mastering - Behind the Scenes",
    thumbnail: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=225&fit=crop",
    duration: "15:20",
  },
  {
    id: "4",
    title: "Commercial Licensing Guide - Full Tutorial",
    thumbnail: "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=400&h=225&fit=crop",
    duration: "22:10",
  },
  {
    id: "5",
    title: "MONDE INFINI - First Look",
    thumbnail: "https://images.unsplash.com/photo-1487180144351-b8472da7d491?w=400&h=225&fit=crop",
    duration: "9:55",
  },
  {
    id: "6",
    title: "NOVALYX 2026 - What's New",
    thumbnail: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=400&h=225&fit=crop",
    duration: "16:40",
  },
];

export function VideoCarousel() {
  const { t } = useLang();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [visibleCount, setVisibleCount] = useState(3);

  useEffect(() => {
    const updateVisibleCount = () => {
      if (window.innerWidth < 768) setVisibleCount(1);
      else if (window.innerWidth < 1024) setVisibleCount(2);
      else setVisibleCount(3);
    };
    updateVisibleCount();
    window.addEventListener("resize", updateVisibleCount);
    return () => window.removeEventListener("resize", updateVisibleCount);
  }, []);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % (PLACEHOLDER_VIDEOS.length - visibleCount + 1));
  };

  const prevSlide = () => {
    setCurrentIndex((prev) =>
      prev === 0 ? PLACEHOLDER_VIDEOS.length - visibleCount : prev - 1
    );
  };

  const visibleVideos = PLACEHOLDER_VIDEOS.slice(currentIndex, currentIndex + visibleCount);

  return (
    <section className="relative py-20 px-6 bg-gradient-to-b from-royal-black via-deep-black to-royal-black noise-overlay">
      <div className="absolute inset-0 bg-gradient-to-r from-gold/[0.02] via-transparent to-gold/[0.02]" />

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <p className="text-xs uppercase tracking-[0.3em] text-gold/60 mb-3 font-body">{t("novalyxTv.label")}</p>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-2">
            NOVALYX <span className="text-gold">TV</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">{t("novalyxTv.subtitle")}</p>
        </div>

        {/* Carousel */}
        <div className="relative">
          {/* Videos Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-6">
            {visibleVideos.map((video) => (
              <div
                key={video.id}
                className="group relative animate-fade-in"
              >
                <div className="relative aspect-video overflow-hidden rounded-lg bg-white/5 border border-gold/10 hover:border-gold/30 transition-all duration-300">
                  {/* Thumbnail */}
                  <img
                    src={video.thumbnail}
                    alt={video.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />

                  {/* Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                  {/* Play Button */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <button className="w-16 h-16 bg-gold/20 backdrop-blur-sm border border-gold/50 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-gold/30 hover:border-gold group-hover:scale-110">
                      <Play size={28} className="text-gold fill-gold ml-1" />
                    </button>
                  </div>

                  {/* Duration Badge */}
                  <div className="absolute bottom-2 right-2 px-2 py-1 bg-black/80 rounded text-xs font-mono text-gold">
                    {video.duration}
                  </div>
                </div>

                {/* Title */}
                <h3 className="mt-3 font-semibold text-sm text-foreground group-hover:text-gold transition-colors line-clamp-2">
                  {video.title}
                </h3>
              </div>
            ))}
          </div>

          {/* Navigation Buttons */}
          <div className="flex items-center justify-between">
            <button
              onClick={prevSlide}
              className="flex items-center justify-center w-10 h-10 rounded-full border border-gold/30 text-gold hover:bg-gold/10 hover:border-gold transition-all duration-200 group"
              aria-label="Previous videos"
            >
              <ChevronLeft size={20} className="group-hover:scale-110 transition-transform" />
            </button>

            {/* Dots */}
            <div className="flex gap-2">
              {Array.from({ length: Math.ceil(PLACEHOLDER_VIDEOS.length - visibleCount + 1) }).map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentIndex(i)}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    i === currentIndex ? "w-8 bg-gold" : "w-2 bg-gold/30 hover:bg-gold/50"
                  }`}
                  aria-label={`Go to slide ${i + 1}`}
                />
              ))}
            </div>

            <button
              onClick={nextSlide}
              className="flex items-center justify-center w-10 h-10 rounded-full border border-gold/30 text-gold hover:bg-gold/10 hover:border-gold transition-all duration-200 group"
              aria-label="Next videos"
            >
              <ChevronRight size={20} className="group-hover:scale-110 transition-transform" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
