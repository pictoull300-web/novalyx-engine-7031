export function Logo({ size = "md" }: { size?: "sm" | "md" | "lg" }) {
  const dims = { sm: 32, md: 44, lg: 72 };
  const s = dims[size];

  return (
    <svg width={s} height={s} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Diamond frame */}
      <path d="M50 5 L95 50 L50 95 L5 50 Z" stroke="url(#goldGrad)" strokeWidth="1.5" fill="none" />
      <path d="M50 12 L88 50 L50 88 L12 50 Z" stroke="rgba(212,175,55,0.3)" strokeWidth="0.5" fill="none" />

      {/* Musical staff lines inside diamond */}
      <line x1="25" y1="38" x2="75" y2="38" stroke="rgba(212,175,55,0.15)" strokeWidth="0.5" />
      <line x1="22" y1="44" x2="78" y2="44" stroke="rgba(212,175,55,0.15)" strokeWidth="0.5" />
      <line x1="20" y1="50" x2="80" y2="50" stroke="rgba(212,175,55,0.15)" strokeWidth="0.5" />
      <line x1="22" y1="56" x2="78" y2="56" stroke="rgba(212,175,55,0.15)" strokeWidth="0.5" />
      <line x1="25" y1="62" x2="75" y2="62" stroke="rgba(212,175,55,0.15)" strokeWidth="0.5" />

      {/* N letterform — stylized */}
      <path
        d="M35 65 L35 35 L65 65 L65 35"
        stroke="url(#goldGrad)"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />

      {/* Small sapphire circuit dots */}
      <circle cx="35" cy="35" r="2" fill="#1E90FF" opacity="0.8" />
      <circle cx="65" cy="35" r="2" fill="#1E90FF" opacity="0.8" />
      <circle cx="50" cy="50" r="1.5" fill="#D4AF37" opacity="0.6" />

      {/* Holographic circuit lines */}
      <path d="M35 35 L28 28" stroke="#1E90FF" strokeWidth="0.5" opacity="0.4" />
      <path d="M65 35 L72 28" stroke="#1E90FF" strokeWidth="0.5" opacity="0.4" />
      <path d="M35 65 L28 72" stroke="#1E90FF" strokeWidth="0.5" opacity="0.4" />
      <path d="M65 65 L72 72" stroke="#1E90FF" strokeWidth="0.5" opacity="0.4" />

      <defs>
        <linearGradient id="goldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#D4AF37" />
          <stop offset="50%" stopColor="#F5D76E" />
          <stop offset="100%" stopColor="#D4AF37" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function LogoFull() {
  return (
    <div className="flex items-center gap-3">
      <img 
        src="/novalyx-logo.jpg" 
        alt="NOVALYX RENAISSANCE" 
        className="w-12 h-12 object-contain"
      />
      <div className="flex flex-col">
        <span className="font-display text-lg font-semibold tracking-wide text-gold leading-tight">
          NOVALYX
        </span>
        <span className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground font-body">
          Renaissance
        </span>
      </div>
    </div>
  );
}
