"use client";

import { useI18n } from "@/lib/i18n";

/**
 * Inline SVG logos for MURA partners, associations, and certifications.
 * These are stylized emblem representations (not exact corporate logos)
 * to convey trust and recognition without trademark issues.
 */

interface LogoDef {
  key: string;
  name: string;
  render: () => React.ReactNode;
  category: "gov" | "assoc" | "industry" | "cert";
}

const EmeraldGrad = ({ id }: { id: string }) => (
  <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
    <stop offset="0%" stopColor="#10b981" />
    <stop offset="100%" stopColor="#047857" />
  </linearGradient>
);
const GoldGrad = ({ id }: { id: string }) => (
  <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
    <stop offset="0%" stopColor="#f59e0b" />
    <stop offset="100%" stopColor="#d97706" />
  </linearGradient>
);

const logos: LogoDef[] = [
  // Government
  {
    key: "kemenag",
    name: "Kemenag RI",
    category: "gov",
    render: () => (
      <svg viewBox="0 0 64 64" className="h-full w-full">
        <circle cx="32" cy="32" r="30" fill="#0e7490" />
        <path d="M32 12 L36 22 L46 22 L38 28 L41 38 L32 32 L23 38 L26 28 L18 22 L28 22 Z" fill="#fff" />
        <rect x="24" y="40" width="16" height="10" rx="1" fill="#fff" />
        <path d="M28 50 L28 44 Q28 42 32 42 Q36 42 36 44 L36 50 Z" fill="#0e7490" />
      </svg>
    ),
  },
  {
    key: "bpkh",
    name: "BPKH",
    category: "gov",
    render: () => (
      <svg viewBox="0 0 64 64" className="h-full w-full">
        <defs>
          <linearGradient id="bpkh-g" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#059669" />
            <stop offset="100%" stopColor="#065f46" />
          </linearGradient>
        </defs>
        <rect x="6" y="6" width="52" height="52" rx="10" fill="url(#bpkh-g)" />
        <text x="32" y="30" textAnchor="middle" fontSize="13" fontWeight="800" fill="#fbbf24">BPKH</text>
        <path d="M14 40 L50 40" stroke="#fbbf24" strokeWidth="2" strokeLinecap="round" />
        <text x="32" y="50" textAnchor="middle" fontSize="6" fill="#fff">Haji Indonesia</text>
      </svg>
    ),
  },
  // Associations
  {
    key: "amphuri",
    name: "AMPHURI",
    category: "assoc",
    render: () => (
      <svg viewBox="0 0 64 64" className="h-full w-full">
        <circle cx="32" cy="32" r="29" fill="#fff" stroke="#0f766e" strokeWidth="2" />
        <path d="M32 10 C 24 18, 20 26, 20 32 L44 32 C44 26, 40 18, 32 10 Z" fill="#0f766e" />
        <rect x="22" y="32" width="20" height="14" fill="#0f766e" />
        <text x="32" y="42" textAnchor="middle" fontSize="7" fontWeight="700" fill="#fff">AMPHURI</text>
        <circle cx="32" cy="14" r="2" fill="#f59e0b" />
      </svg>
    ),
  },
  {
    key: "himpuh",
    name: "HIMPUH",
    category: "assoc",
    render: () => (
      <svg viewBox="0 0 64 64" className="h-full w-full">
        <defs><EmeraldGrad id="himpuh-g" /></defs>
        <rect x="6" y="6" width="52" height="52" rx="8" fill="url(#himpuh-g)" />
        <path d="M32 14 L38 24 L48 24 L40 30 L43 40 L32 34 L21 40 L24 30 L16 24 L26 24 Z" fill="#fbbf24" />
        <text x="32" y="50" textAnchor="middle" fontSize="8" fontWeight="800" fill="#fff">HIMPUH</text>
      </svg>
    ),
  },
  {
    key: "asita",
    name: "ASITA",
    category: "assoc",
    render: () => (
      <svg viewBox="0 0 64 64" className="h-full w-full">
        <circle cx="32" cy="32" r="29" fill="#b45309" />
        <path d="M20 44 L20 20 L32 30 L44 20 L44 44" fill="none" stroke="#fbbf24" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" />
        <text x="32" y="52" textAnchor="middle" fontSize="7" fontWeight="800" fill="#fff">ASITA</text>
      </svg>
    ),
  },
  {
    key: "mui",
    name: "MUI",
    category: "cert",
    render: () => (
      <svg viewBox="0 0 64 64" className="h-full w-full">
        <circle cx="32" cy="32" r="29" fill="#065f46" />
        <path d="M32 12 C 26 18, 22 24, 22 30 C 22 36, 26 40, 32 40 C 38 40, 42 36, 42 30 C 42 24, 38 18, 32 12 Z" fill="#fbbf24" />
        <text x="32" y="33" textAnchor="middle" fontSize="9" fontWeight="800" fill="#065f46">حلال</text>
        <text x="32" y="50" textAnchor="middle" fontSize="6" fontWeight="700" fill="#fff">MUI HALAL</text>
      </svg>
    ),
  },
  // Industry partners
  {
    key: "bsi",
    name: "Bank Syariah",
    category: "industry",
    render: () => (
      <svg viewBox="0 0 64 64" className="h-full w-full">
        <defs><EmeraldGrad id="bsi-g" /></defs>
        <rect x="6" y="6" width="52" height="52" rx="10" fill="url(#bsi-g)" />
        <path d="M32 14 L40 26 L24 26 Z" fill="#fbbf24" />
        <rect x="22" y="28" width="20" height="4" fill="#fff" />
        <rect x="22" y="34" width="20" height="4" fill="#fff" />
        <rect x="22" y="40" width="20" height="4" fill="#fff" />
        <text x="32" y="52" textAnchor="middle" fontSize="6" fontWeight="700" fill="#fbbf24">BSI</text>
      </svg>
    ),
  },
  {
    key: "garuda",
    name: "Garuda",
    category: "industry",
    render: () => (
      <svg viewBox="0 0 64 64" className="h-full w-full">
        <circle cx="32" cy="32" r="29" fill="#0f766e" />
        <path d="M32 16 C 26 20, 22 28, 24 36 C 26 40, 30 42, 32 42 C 34 42, 38 40, 40 36 C 42 28, 38 20, 32 16 Z" fill="#fbbf24" />
        <path d="M32 22 L30 30 L34 30 Z" fill="#0f766e" />
        <path d="M22 38 L42 38 L40 44 L24 44 Z" fill="#fff" />
      </svg>
    ),
  },
  {
    key: "saudia",
    name: "Saudia",
    category: "industry",
    render: () => (
      <svg viewBox="0 0 64 64" className="h-full w-full">
        <rect x="6" y="6" width="52" height="52" rx="10" fill="#065f46" />
        <path d="M32 16 L36 28 L48 28 L38 36 L42 48 L32 40 L22 48 L26 36 L16 28 L28 28 Z" fill="#fbbf24" />
        <rect x="20" y="50" width="24" height="3" fill="#fff" />
      </svg>
    ),
  },
  {
    key: "sertifikasi",
    name: "Sertifikasi MURA",
    category: "cert",
    render: () => (
      <svg viewBox="0 0 64 64" className="h-full w-full">
        <defs><GoldGrad id="sert-g" /></defs>
        <circle cx="32" cy="28" r="20" fill="url(#sert-g)" />
        <path d="M24 28 L30 34 L42 22" fill="none" stroke="#fff" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M22 44 L32 50 L42 44 L46 56 L32 50 L18 56 Z" fill="#047857" />
      </svg>
    ),
  },
];

export function PartnersLogos({ compact = false }: { compact?: boolean }) {
  const { t } = useI18n();
  const display = compact ? logos.slice(0, 6) : logos;
  return (
    <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-4 sm:gap-x-8">
      {display.map((l) => (
        <div
          key={l.key}
          className="group flex flex-col items-center gap-1.5"
          title={l.name}
        >
          <div className="h-12 w-12 transition-transform group-hover:scale-110 sm:h-14 sm:w-14">
            {l.render()}
          </div>
          <span className="text-[10px] font-medium text-muted-foreground sm:text-xs">{l.name}</span>
        </div>
      ))}
    </div>
  );
}

export { logos as partnerLogos };
