"use client";

/**
 * MURA — VerifyView (Cek Keanggotaan)
 * Pilgrim protection: verify that a travel organizer is a registered, active
 * MURA member before signing up. Searches members client-side by name OR
 * license number, and renders a status-coded result card.
 *
 * Design language: Nusantara Emerald (emerald / gold / sand / teal).
 * RTL-aware, fully responsive, motion-rich. NO indigo/blue.
 */

import { useMemo, useState } from "react";
import { useI18n, ml } from "@/lib/i18n";
import { useNav } from "@/lib/nav-store";
import { useMembers, type Member } from "@/lib/api";
import { SectionHeading, OrnamentDivider } from "@/components/shared/section";
import { MemberTypeBadge, StatusBadge } from "@/components/shared/badges";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { Separator } from "@/components/ui/separator";
import { motion, AnimatePresence, type Variants } from "framer-motion";
import {
  Search,
  ShieldCheck,
  Wallet,
  Scale,
  Gavel,
  AlertTriangle,
  CheckCircle2,
  XCircle,
  ArrowRight,
  MapPin,
  BadgeCheck,
  Building2,
  Loader2,
  PhoneCall,
} from "lucide-react";
import { cn } from "@/lib/utils";

/* ------------------------------------------------------------------ */
/* Animation primitives                                                */
/* ------------------------------------------------------------------ */

const EASE = [0.22, 1, 0.36, 1] as const;

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: EASE } },
};

const stagger: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.04 } },
};

type SearchResult =
  | { kind: "idle" }
  | { kind: "loading" }
  | { kind: "found"; member: Member }
  | { kind: "notfound" };

/* ------------------------------------------------------------------ */
/* Helpers                                                             */
/* ------------------------------------------------------------------ */

function memberInitials(name: string) {
  const cleaned = name.replace(/[^\p{L}\s]/gu, "").trim();
  const parts = cleaned.split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "M";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[1][0]).toUpperCase();
}

const typeAccent: Record<string, { gradient: string; ring: string }> = {
  PPIU: { gradient: "from-emerald-500 to-emerald-700", ring: "ring-emerald-500/25" },
  PIHK: { gradient: "from-amber-400 to-amber-600", ring: "ring-amber-500/25" },
  BPW: { gradient: "from-teal-400 to-teal-600", ring: "ring-teal-500/25" },
};

/* ------------------------------------------------------------------ */
/* HERO HEADER                                                         */
/* ------------------------------------------------------------------ */

function HeroHeader() {
  const { t } = useI18n();
  return (
    <section className="relative isolate overflow-hidden">
      {/* Emerald gradient + pattern overlay */}
      <div className="absolute inset-0 -z-10 bg-gradient-emerald" />
      <div className="absolute inset-0 -z-10 pattern-overlay opacity-40" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-transparent via-transparent to-background" />
      {/* Decorative gold glow */}
      <div className="absolute -top-24 start-1/4 -z-10 h-72 w-72 rounded-full bg-amber-400/20 blur-3xl" />
      <div className="absolute -bottom-24 end-1/4 -z-10 h-72 w-72 rounded-full bg-emerald-400/15 blur-3xl" />

      <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <motion.div
          initial="hidden"
          animate="show"
          variants={stagger}
          className="flex flex-col items-center gap-4 text-center"
        >
          <motion.div variants={fadeUp}>
            <div className="inline-flex items-center gap-2 rounded-full border border-amber-300/40 bg-amber-300/10 px-4 py-1.5 backdrop-blur-md">
              <ShieldCheck className="h-3.5 w-3.5 text-amber-300" />
              <span className="text-xs font-semibold uppercase tracking-wider text-amber-100">
                {t("verify.tag")}
              </span>
            </div>
          </motion.div>

          <motion.h1
            variants={fadeUp}
            className="text-balance text-3xl font-extrabold leading-[1.15] text-white drop-shadow-[0_2px_8px_rgba(0,0,0,0.35)] sm:text-4xl lg:text-5xl"
          >
            {t("verify.title")}
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="max-w-2xl text-pretty text-base leading-relaxed text-emerald-50/90 drop-shadow-[0_1px_4px_rgba(0,0,0,0.3)] sm:text-lg"
          >
            {t("verify.subtitle")}
          </motion.p>

          <motion.div variants={fadeUp}>
            <OrnamentDivider className="mt-2 [&_span]:!to-amber-300/50 [&_svg]:!text-amber-300" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* SEARCH CARD                                                         */
/* ------------------------------------------------------------------ */

function SearchCard({
  query,
  setQuery,
  onSubmit,
  isLoading,
}: {
  query: string;
  setQuery: (v: string) => void;
  onSubmit: () => void;
  isLoading: boolean;
}) {
  const { t } = useI18n();

  return (
    <Card className="relative overflow-hidden border-amber-200/60 bg-background/95 shadow-2xl shadow-emerald-950/15 backdrop-blur-xl dark:border-amber-300/15">
      {/* Top gradient accent */}
      <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-emerald-500 via-amber-400 to-emerald-500" />
      <CardContent className="p-6 sm:p-8">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            onSubmit();
          }}
          className="flex flex-col gap-4"
        >
          <div className="relative">
            <Search className="pointer-events-none absolute start-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t("verify.placeholder")}
              dir="ltr"
              autoComplete="off"
              spellCheck={false}
              className="h-14 rounded-2xl border-2 border-border bg-background/80 ps-12 pe-4 text-base shadow-sm transition-colors focus-visible:border-emerald-500 focus-visible:ring-emerald-500/20"
              aria-label={t("verify.placeholder")}
            />
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="flex items-center gap-1.5 text-xs text-muted-foreground sm:text-sm">
              <BadgeCheck className="h-3.5 w-3.5 text-emerald-500" />
              {t("verify.hint")}
            </p>
            <Button
              type="submit"
              size="lg"
              disabled={isLoading || query.trim().length === 0}
              className="bg-gradient-to-r from-emerald-600 to-emerald-700 text-white shadow-lg shadow-emerald-600/20 hover:from-emerald-500 hover:to-emerald-600 disabled:opacity-60"
            >
              {isLoading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  {t("common.loading")}
                </>
              ) : (
                <>
                  <ShieldCheck className="h-4 w-4" />
                  {t("verify.button")}
                </>
              )}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}

/* ------------------------------------------------------------------ */
/* RESULT CARDS                                                        */
/* ------------------------------------------------------------------ */

function ResultCard({ result }: { result: SearchResult }) {
  const { t, locale } = useI18n();
  const { go } = useNav();

  if (result.kind === "idle") return null;
  if (result.kind === "loading") {
    return (
      <Card className="overflow-hidden border-border/70">
        <CardContent className="p-6 sm:p-8">
          <div className="flex items-center gap-4">
            <Skeleton className="h-14 w-14 rounded-2xl" />
            <div className="flex-1 space-y-2">
              <Skeleton className="h-5 w-1/3" />
              <Skeleton className="h-4 w-2/3" />
            </div>
          </div>
          <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {Array.from({ length: 4 }).map((_, i) => (
              <Skeleton key={i} className="h-16 rounded-xl" />
            ))}
          </div>
        </CardContent>
      </Card>
    );
  }

  if (result.kind === "notfound") {
    return (
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: EASE }}
      >
        <Card className="overflow-hidden border-rose-300/60 bg-rose-50/60 dark:border-rose-500/30 dark:bg-rose-950/20">
          <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-rose-500 to-amber-500" />
          <CardContent className="p-6 sm:p-8">
            <div className="flex flex-col items-start gap-5 sm:flex-row sm:items-center">
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-rose-500/15 text-rose-600 ring-1 ring-inset ring-rose-500/30 dark:text-rose-400">
                <XCircle className="h-8 w-8" />
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-extrabold text-rose-700 dark:text-rose-300">
                  {t("verify.notFound")}
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-rose-700/80 dark:text-rose-200/80">
                  {t("verify.notFound.desc")}
                </p>
              </div>
              <Button
                onClick={() => go({ name: "contact" })}
                className="bg-rose-600 text-white hover:bg-rose-700"
              >
                <PhoneCall className="h-4 w-4" />
                {locale === "ar" ? "اتصل بمورا" : locale === "en" ? "Contact MURA" : "Hubungi MURA"}
              </Button>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    );
  }

  const m = result.member;
  const accent = typeAccent[m.type] ?? typeAccent.PPIU;
  const isActive = m.status === "active";
  const isSuspended = m.status === "suspended";

  // Color theme by status
  const theme = isActive
    ? {
        border: "border-emerald-300/60 dark:border-emerald-500/30",
        bg: "bg-emerald-50/60 dark:bg-emerald-950/20",
        bar: "from-emerald-500 to-teal-500",
        iconWrap: "bg-emerald-500/15 text-emerald-600 ring-emerald-500/30 dark:text-emerald-400",
        title: "text-emerald-700 dark:text-emerald-300",
        body: "text-emerald-700/80 dark:text-emerald-200/80",
        Icon: CheckCircle2,
      }
    : isSuspended
    ? {
        border: "border-amber-300/60 dark:border-amber-500/30",
        bg: "bg-amber-50/60 dark:bg-amber-950/20",
        bar: "from-amber-500 to-amber-600",
        iconWrap: "bg-amber-500/15 text-amber-600 ring-amber-500/30 dark:text-amber-400",
        title: "text-amber-700 dark:text-amber-300",
        body: "text-amber-700/80 dark:text-amber-200/80",
        Icon: AlertTriangle,
      }
    : {
        border: "border-zinc-300/60 dark:border-zinc-500/30",
        bg: "bg-zinc-50/60 dark:bg-zinc-900/20",
        bar: "from-zinc-400 to-zinc-500",
        iconWrap: "bg-zinc-500/15 text-zinc-600 ring-zinc-500/30 dark:text-zinc-400",
        title: "text-zinc-700 dark:text-zinc-300",
        body: "text-zinc-700/80 dark:text-zinc-200/80",
        Icon: Building2,
      };

  const Icon = theme.Icon;
  const rating = Math.round((m.rating ?? 0) * 10) / 10;
  const headline = isActive
    ? t("verify.official")
    : isSuspended
    ? t("verify.suspended")
    : locale === "ar"
    ? "عضوية غير نشطة"
    : locale === "en"
    ? "Inactive Membership"
    : "Keanggotaan Tidak Aktif";
  const subline = isActive
    ? t("verify.official.desc")
    : isSuspended
    ? t("verify.suspended.desc")
    : locale === "ar"
    ? "عضوية هذا المنظم غير نشطة حاليًا."
    : locale === "en"
    ? "This organizer's membership is currently inactive."
    : "Keanggotaan penyelenggara ini sedang tidak aktif.";

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: EASE }}
    >
      <Card className={cn("relative overflow-hidden", theme.border, theme.bg)}>
        <div className={cn("absolute inset-x-0 top-0 h-1 bg-gradient-to-r", theme.bar)} />
        <CardContent className="p-6 sm:p-8">
          {/* Header */}
          <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
            <div className={cn("flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl ring-1 ring-inset", theme.iconWrap)}>
              <Icon className="h-8 w-8" />
            </div>

            <div className="flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <h3 className={cn("text-xl font-extrabold sm:text-2xl", theme.title)}>
                  {headline}
                </h3>
                <StatusBadge status={m.status} t={t} />
              </div>
              <p className={cn("mt-1 text-sm leading-relaxed", theme.body)}>
                {subline}
              </p>
            </div>
          </div>

          <Separator className="my-5 bg-border/60" />

          {/* Member identity block */}
          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
              {/* Initials avatar */}
              <div
                className={cn(
                  "flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br text-lg font-extrabold text-white shadow-md ring-1 ring-inset ring-white/20",
                  accent.gradient
                )}
              >
                {memberInitials(ml(m.name, locale))}
              </div>

              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <h4 className="text-lg font-bold leading-tight text-foreground">
                    {ml(m.name, locale)}
                  </h4>
                  <MemberTypeBadge type={m.type} />
                </div>
                <div className="mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-sm text-muted-foreground">
                  {m.licenseNumber && (
                    <span className="inline-flex items-center gap-1.5" dir="ltr">
                      <BadgeCheck className="h-3.5 w-3.5 text-emerald-500" />
                      <span className="font-medium text-foreground">{m.licenseNumber}</span>
                    </span>
                  )}
                  {(m.city || m.province) && (
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5 text-emerald-500" />
                      <span className="truncate">
                        {[m.city, m.province].filter(Boolean).join(", ")}
                      </span>
                    </span>
                  )}
                  <span className="inline-flex items-center gap-1" dir="ltr">
                    <span className="text-amber-500">★</span>
                    <span className="font-bold text-foreground">{rating.toFixed(1)}</span>
                    <span className="text-xs">/ 5.0</span>
                  </span>
                </div>
              </div>
            </div>

            {isActive && (
              <Button
                onClick={() => go({ name: "member", id: m.id })}
                className="bg-gradient-to-r from-emerald-600 to-emerald-700 text-white shadow-md hover:from-emerald-500 hover:to-emerald-600"
              >
                {locale === "ar" ? "عرض التفاصيل" : locale === "en" ? "View Details" : "Lihat Detail"}
                <ArrowRight className="h-4 w-4 flip-rtl" />
              </Button>
            )}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/* TRUST SECTION — "Mengapa Verifikasi Penting?"                       */
/* ------------------------------------------------------------------ */

function TrustSection() {
  const { t } = useI18n();

  const points = [
    { icon: ShieldCheck, text: t("verify.trust.1"), tint: "text-emerald-600 dark:text-emerald-400", bg: "bg-emerald-500/10 ring-emerald-500/20" },
    { icon: Wallet, text: t("verify.trust.2"), tint: "text-amber-600 dark:text-amber-400", bg: "bg-amber-500/10 ring-amber-500/20" },
    { icon: Scale, text: t("verify.trust.3"), tint: "text-teal-600 dark:text-teal-400", bg: "bg-teal-500/10 ring-teal-500/20" },
    { icon: Gavel, text: t("verify.trust.4"), tint: "text-emerald-600 dark:text-emerald-400", bg: "bg-emerald-500/10 ring-emerald-500/20" },
  ];

  return (
    <section className="relative py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.55, ease: EASE }}
          className="flex flex-col items-center gap-3 text-center"
        >
          <h2 className="text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl">
            {t("verify.trust.title")}
          </h2>
          <OrnamentDivider />
        </motion.div>

        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
        >
          {points.map((p, i) => {
            const Icon = p.icon;
            return (
              <motion.div key={i} variants={fadeUp}>
                <Card className="group relative h-full overflow-hidden border-border/70 p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-emerald-900/5">
                  <div
                    className={cn(
                      "mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl ring-1 ring-inset",
                      p.bg,
                      p.tint
                    )}
                  >
                    <Icon className="h-6 w-6" />
                  </div>
                  <p className="text-sm font-medium leading-relaxed text-foreground">
                    {p.text}
                  </p>
                  <span className="pointer-events-none absolute -bottom-4 end-3 select-none text-6xl font-black leading-none text-foreground/[0.04]">
                    {i + 1}
                  </span>
                </Card>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* MAIN                                                                */
/* ------------------------------------------------------------------ */

export function VerifyView() {
  const { t, dir } = useI18n();
  const { data: members, isLoading: membersLoading } = useMembers();

  const [query, setQuery] = useState("");
  const [result, setResult] = useState<SearchResult>({ kind: "idle" });

  // Lowercased searchable index
  const index = useMemo(() => {
    return (members ?? []).map((m) => {
      const nameLower = ml(m.name, "id").toLowerCase();
      const nameLocalLower = ml(m.name, "en").toLowerCase();
      const license = (m.licenseNumber ?? "").toLowerCase();
      const cityLower = (m.city ?? "").toLowerCase();
      return { m, nameLower, nameLocalLower, license, cityLower };
    });
  }, [members]);

  function handleSearch() {
    const q = query.trim().toLowerCase();
    if (!q) return;

    setResult({ kind: "loading" });

    // Small artificial delay for UX feedback (loading state visible)
    setTimeout(() => {
      const hit = index.find(
        (entry) =>
          entry.nameLower.includes(q) ||
          entry.nameLocalLower.includes(q) ||
          entry.license.includes(q) ||
          entry.cityLower.includes(q)
      );
      setResult(hit ? { kind: "found", member: hit.m } : { kind: "notfound" });
    }, 450);
  }

  return (
    <div dir={dir} className="flex flex-col">
      <HeroHeader />

      <section className="relative -mt-2 pb-8 sm:pb-12">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          {membersLoading ? (
            <Card className="overflow-hidden border-border/70">
              <CardContent className="p-6 sm:p-8">
                <Skeleton className="h-14 w-full rounded-2xl" />
                <div className="mt-4 flex justify-end">
                  <Skeleton className="h-11 w-40 rounded-lg" />
                </div>
              </CardContent>
            </Card>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: EASE }}
            >
              <SearchCard
                query={query}
                setQuery={setQuery}
                onSubmit={handleSearch}
                isLoading={result.kind === "loading"}
              />
            </motion.div>
          )}

          {/* Result */}
          <div className="mt-6">
            <AnimatePresence mode="wait">
              <ResultCard result={result} />
            </AnimatePresence>
          </div>

          {/* Helper note */}
          <p className="mt-6 text-center text-xs text-muted-foreground">
            {t("verify.hint")}
          </p>
        </div>
      </section>

      <TrustSection />
    </div>
  );
}
