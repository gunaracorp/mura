"use client";

export function Logo({ className = "", showText = true }: { className?: string; showText?: boolean }) {
  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      <div className="relative h-10 w-10 shrink-0">
        <svg viewBox="0 0 48 48" className="h-full w-full" aria-hidden>
          <defs>
            <linearGradient id="mura-g" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="oklch(0.45 0.1 162)" />
              <stop offset="100%" stopColor="oklch(0.32 0.06 168)" />
            </linearGradient>
            <linearGradient id="mura-gold" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="oklch(0.82 0.13 85)" />
              <stop offset="100%" stopColor="oklch(0.7 0.14 60)" />
            </linearGradient>
          </defs>
          <circle cx="24" cy="24" r="22" fill="url(#mura-g)" />
          <path
            d="M24 6 L27.5 16.5 L38 13 L34.5 23.5 L45 24 L34.5 24.5 L38 35 L27.5 31.5 L24 42 L20.5 31.5 L10 35 L13.5 24.5 L3 24 L13.5 23.5 L10 13 L20.5 16.5 Z"
            fill="none"
            stroke="url(#mura-gold)"
            strokeWidth="1.5"
            opacity="0.7"
          />
          <path d="M24 12 C 20 16, 18 20, 18 24 L30 24 C30 20, 28 16, 24 12 Z" fill="url(#mura-gold)" />
          <rect x="19" y="24" width="10" height="9" fill="url(#mura-gold)" />
          <path d="M24 8 L24 12" stroke="url(#mura-gold)" strokeWidth="1.5" strokeLinecap="round" />
          <circle cx="24" cy="7.5" r="1.2" fill="url(#mura-gold)" />
          <path d="M22 33 L22 28 C22 26.5, 23 25.5, 24 25.5 C25 25.5, 26 26.5, 26 28 L26 33 Z" fill="url(#mura-g)" />
        </svg>
      </div>
      {showText && (
        <div className="flex flex-col leading-tight">
          <span className="font-extrabold text-base tracking-tight text-foreground">MURA</span>
          <span className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
            Majelis Umroh Nusantara
          </span>
        </div>
      )}
    </div>
  );
}
