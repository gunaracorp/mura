"use client";

/**
 * MURA — HomeView
 * Landing page for Majelis Umroh Nusantara.
 * Sections: Hero · Services Strip · Trust Marquee · Stats · Partners · About ·
 *           Three Pillars · Featured Members · News · Events Teaser ·
 *           Testimonials · CTA
 *
 * Design language: Nusantara Emerald (emerald + gold + sand + teal).
 * RTL-aware, fully responsive, motion-rich, defensive against missing assets.
 */

import { useEffect, useRef, useState } from "react";
import { useI18n, ml } from "@/lib/i18n";
import { useNav } from "@/lib/nav-store";
import {
  useStats,
  useMembers,
  useNews,
  useTestimonials,
  useEvents,
  type EventItem,
  type TestimonialItem,
} from "@/lib/api";
import { SectionHeading, OrnamentDivider } from "@/components/shared/section";
import { MemberTypeBadge } from "@/components/shared/badges";
import { PartnersLogos } from "@/components/shared/partners-logos";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Separator } from "@/components/ui/separator";
import { motion, useInView, type Variants } from "framer-motion";
import {
  ArrowRight,
  Award,
  BadgeCheck,
  CalendarDays,
  CheckCircle2,
  Compass,
  FileText,
  Globe2,
  Heart,
  HelpCircle,
  MapPin,
  MapPinned,
  MessageSquareWarning,
  Plane,
  Quote,
  Scale,
  Shield,
  ShieldCheck,
  Sparkles,
  Star,
  Users,
} from "lucide-react";
import { cn } from "@/lib/utils";

/* ------------------------------------------------------------------ */
/* Animation primitives                                                */
/* ------------------------------------------------------------------ */

const EASE = [0.22, 1, 0.36, 1] as const;

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 26 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: EASE },
  },
};

const stagger: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1, delayChildren: 0.05 } },
};

function Reveal({
  children,
  className,
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/* CountUp — animates a number from 0 to value when scrolled in view  */
/* ------------------------------------------------------------------ */

function CountUp({
  value,
  duration = 1.8,
  className,
}: {
  value: number;
  duration?: number;
  className?: string;
}) {
  const { locale } = useI18n();
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let raf = 0;
    let startTs: number | null = null;
    const step = (ts: number) => {
      if (startTs === null) startTs = ts;
      const p = Math.min((ts - startTs) / (duration * 1000), 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setDisplay(Math.floor(eased * value));
      if (p < 1) raf = requestAnimationFrame(step);
      else setDisplay(value);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [inView, value, duration]);

  const localeStr = locale === "ar" ? "ar-EG" : locale === "en" ? "en-US" : "id-ID";
  return (
    <span ref={ref} className={className}>
      {display.toLocaleString(localeStr)}
    </span>
  );
}

/* ------------------------------------------------------------------ */
/* Helpers                                                             */
/* ------------------------------------------------------------------ */

function formatDate(iso: string, locale: string) {
  try {
    return new Date(iso).toLocaleDateString(
      locale === "ar" ? "ar" : "id-ID",
      { day: "numeric", month: "long", year: "numeric" }
    );
  } catch {
    return iso;
  }
}

function memberInitials(name: string) {
  const cleaned = name.replace(/[^\p{L}\s]/gu, "").trim();
  const parts = cleaned.split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "M";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[1][0]).toUpperCase();
}

const typeAccent: Record<
  string,
  { ring: string; chipBg: string; chipText: string; gradient: string; iconText: string }
> = {
  PPIU: {
    ring: "ring-emerald-500/25",
    chipBg: "bg-emerald-500/10",
    chipText: "text-emerald-700 dark:text-emerald-300",
    gradient: "from-emerald-500 to-emerald-700",
    iconText: "text-emerald-600 dark:text-emerald-400",
  },
  PIHK: {
    ring: "ring-amber-500/25",
    chipBg: "bg-amber-500/10",
    chipText: "text-amber-700 dark:text-amber-300",
    gradient: "from-amber-400 to-amber-600",
    iconText: "text-amber-600 dark:text-amber-400",
  },
  BPW: {
    ring: "ring-teal-500/25",
    chipBg: "bg-teal-500/10",
    chipText: "text-teal-700 dark:text-teal-300",
    gradient: "from-teal-400 to-teal-600",
    iconText: "text-teal-600 dark:text-teal-400",
  },
};

function localeTag(locale: string, id: string, en: string, ar: string) {
  return locale === "ar" ? ar : locale === "en" ? en : id;
}

/* ------------------------------------------------------------------ */
/* 1. HERO                                                             */
/* ------------------------------------------------------------------ */

function HeroSection() {
  const { t } = useI18n();
  const { go } = useNav();
  const { data: stats, isLoading } = useStats();

  const heroStats = [
    { icon: Users, value: stats?.total, label: t("hero.stat.members"), tint: "text-amber-200" },
    { icon: Globe2, value: stats?.provinces, label: t("hero.stat.provinces"), tint: "text-emerald-200" },
    { icon: Award, value: stats?.ppiu, label: "PPIU", tint: "text-amber-100" },
    { icon: Plane, value: (stats?.pihk ?? 0) + (stats?.bpw ?? 0), label: "PIHK + BPW", tint: "text-emerald-100" },
  ];

  return (
    <section className="relative isolate overflow-hidden">
      {/* Background image with defensive gradient fallback */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-emerald-900 via-emerald-950 to-emerald-900">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url(/mura/hero-kaaba.png)" }}
        />
        {/* Multi-layer overlay for text legibility */}
        <div className="absolute inset-0 bg-gradient-to-b from-emerald-950/85 via-emerald-950/55 to-emerald-950/90" />
        <div className="absolute inset-0 bg-gradient-to-tr from-black/45 via-transparent to-black/25" />
        <div className="absolute inset-0 pattern-overlay opacity-30" />
        {/* Subtle gold glow at top */}
        <div className="absolute -top-32 left-1/2 h-72 w-[40rem] -translate-x-1/2 rounded-full bg-amber-400/15 blur-3xl" />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex min-h-[calc(100vh-4rem)] flex-col items-center justify-center py-20 text-center">
          <motion.div
            initial="hidden"
            animate="show"
            variants={stagger}
            className="flex max-w-4xl flex-col items-center gap-6"
          >
            {/* Gold badge */}
            <motion.div variants={fadeUp}>
              <div className="inline-flex items-center gap-2 rounded-full border border-amber-300/40 bg-amber-300/10 px-4 py-1.5 backdrop-blur-md">
                <Sparkles className="h-3.5 w-3.5 text-amber-300" />
                <span className="text-sm font-semibold tracking-wide text-amber-100">
                  {t("hero.badge")}
                </span>
              </div>
            </motion.div>

            {/* Title */}
            <motion.h1
              variants={fadeUp}
              className="text-balance text-4xl font-extrabold leading-[1.1] text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.55)] sm:text-5xl lg:text-6xl"
            >
              {t("hero.title")}
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              variants={fadeUp}
              className="max-w-2xl text-pretty text-base leading-relaxed text-emerald-50/90 drop-shadow-[0_1px_4px_rgba(0,0,0,0.4)] sm:text-lg"
            >
              {t("hero.subtitle")}
            </motion.p>

            {/* CTA buttons */}
            <motion.div
              variants={fadeUp}
              className="mt-2 flex w-full flex-col gap-3 sm:w-auto sm:flex-row"
            >
              <Button
                size="lg"
                onClick={() => go({ name: "members" })}
                className="bg-gradient-to-r from-amber-400 to-amber-500 text-amber-950 shadow-lg shadow-amber-500/25 transition-all hover:from-amber-300 hover:to-amber-400 hover:text-amber-950 hover:shadow-amber-400/40"
              >
                {t("cta.explore")}
                <ArrowRight className="h-4 w-4 flip-rtl" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                onClick={() => go({ name: "contact" })}
                className="border-white/30 bg-white/5 text-white backdrop-blur-md transition-all hover:bg-white/15 hover:text-white"
              >
                {t("cta.contact")}
              </Button>
            </motion.div>
          </motion.div>

          {/* Floating stat cards */}
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.35, ease: EASE }}
            className="mt-16 grid w-full max-w-5xl grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4"
          >
            {heroStats.map((s, i) => {
              const Icon = s.icon;
              return (
                <div
                  key={i}
                  className="glass rounded-2xl border border-white/20 p-4 text-center shadow-xl shadow-emerald-950/25 transition-transform duration-300 hover:-translate-y-1 sm:p-5"
                >
                  <Icon className={cn("mx-auto mb-2 h-6 w-6", s.tint)} />
                  <div className="text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                    {isLoading || s.value === undefined ? (
                      <Skeleton className="mx-auto h-7 w-12 bg-white/20" />
                    ) : (
                      <CountUp value={s.value} />
                    )}
                  </div>
                  <div className="mt-1 text-[11px] font-medium uppercase tracking-wider text-emerald-100/80 sm:text-xs">
                    {s.label}
                  </div>
                </div>
              );
            })}
          </motion.div>
        </div>
      </div>

      {/* Bottom hairline ornament */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-amber-300/50 to-transparent" />
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 2. TRUST MARQUEE                                                    */
/* ------------------------------------------------------------------ */

function TrustMarquee() {
  const { t, locale } = useI18n();
  const { data: members, isLoading } = useMembers();

  const names = (members ?? []).map((m) => ml(m.name, locale)).filter(Boolean);
  const list = names.length > 0 ? names : ["MURA"];
  const loop = [...list, ...list];

  return (
    <section
      aria-label={t("members.featured")}
      className="border-y border-border/60 bg-gradient-to-r from-emerald-50/70 via-amber-50/40 to-emerald-50/70 dark:from-emerald-950/40 dark:via-amber-950/15 dark:to-emerald-950/40"
    >
      <div className="mx-auto max-w-7xl px-4 py-4 sm:py-5">
        <div className="flex items-center gap-4">
          <span className="hidden shrink-0 items-center gap-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground sm:inline-flex">
            <span className="h-1.5 w-1.5 rounded-full bg-gold-brand" />
            {t("members.featured")}
          </span>
          {isLoading ? (
            <div className="flex flex-1 gap-6 overflow-hidden">
              {Array.from({ length: 6 }).map((_, i) => (
                <Skeleton key={i} className="h-4 w-32 shrink-0" />
              ))}
            </div>
          ) : (
            <div className="group relative flex-1 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
              <div className="flex w-max animate-marquee items-center gap-8 pe-8">
                {loop.map((n, i) => (
                  <span
                    key={i}
                    className="flex items-center gap-2 whitespace-nowrap text-sm font-medium text-foreground/70"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-gold-brand/80" />
                    {n}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 3. STATS SECTION — "MURA dalam Angka"                               */
/* ------------------------------------------------------------------ */

function StatsSection() {
  const { t, locale } = useI18n();
  const { data: stats, isLoading } = useStats();

  const tag = localeTag(locale, "Statistik", "Statistics", "إحصائيات");

  const items = [
    {
      icon: Users,
      value: stats?.total,
      label: t("hero.stat.members"),
      iconWrap: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
      bar: "from-emerald-500 to-emerald-700",
    },
    {
      icon: Shield,
      value: stats?.active,
      label: t("members.active"),
      iconWrap: "bg-amber-500/10 text-amber-600 dark:text-amber-400",
      bar: "from-amber-400 to-amber-600",
    },
    {
      icon: Globe2,
      value: stats?.provinces,
      label: t("hero.stat.provinces"),
      iconWrap: "bg-teal-500/10 text-teal-600 dark:text-teal-400",
      bar: "from-teal-400 to-teal-600",
    },
    {
      icon: FileText,
      value: stats?.news,
      label: t("news.tag"),
      iconWrap: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
      bar: "from-emerald-500 to-teal-600",
    },
  ];

  return (
    <section className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading tag={tag} title={t("stats.title")} subtitle={t("stats.subtitle")} />
        </Reveal>

        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          className="mt-14 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4"
        >
          {items.map((it, i) => {
            const Icon = it.icon;
            return (
              <motion.div key={i} variants={fadeUp}>
                <Card className="group relative h-full overflow-hidden border-border/70 p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-emerald-900/5">
                  {/* Top accent bar */}
                  <div
                    className={cn(
                      "absolute inset-x-0 top-0 h-1 bg-gradient-to-r opacity-70 transition-opacity group-hover:opacity-100",
                      it.bar
                    )}
                  />
                  <div className="flex flex-col items-center text-center">
                    <div
                      className={cn(
                        "mb-4 flex h-14 w-14 items-center justify-center rounded-2xl ring-1 ring-inset ring-border/60",
                        it.iconWrap
                      )}
                    >
                      <Icon className="h-7 w-7" />
                    </div>
                    <div className="text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl">
                      {isLoading || it.value === undefined ? (
                        <Skeleton className="h-10 w-16" />
                      ) : (
                        <CountUp value={it.value} />
                      )}
                    </div>
                    <div className="mt-2 text-sm font-medium text-muted-foreground">
                      {it.label}
                    </div>
                  </div>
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
/* 4. ABOUT TEASER                                                     */
/* ------------------------------------------------------------------ */

function AboutTeaser() {
  const { t, locale } = useI18n();
  const { go } = useNav();

  const sinceLabel = localeTag(locale, "Sejak 2017", "Since 2017", "منذ ٢٠١٧");

  const pillars = [
    { icon: Shield, title: t("about.feature.syariah"), desc: t("about.feature.syariah.desc") },
    { icon: Award, title: t("about.feature.quality"), desc: t("about.feature.quality.desc") },
    { icon: Heart, title: t("about.feature.protection"), desc: t("about.feature.protection.desc") },
  ];

  return (
    <section className="relative overflow-hidden py-20 sm:py-24">
      {/* Soft background tint */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-emerald-50/60 to-transparent dark:from-emerald-950/30" />
      <div className="absolute inset-0 -z-10 pattern-overlay opacity-50" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          {/* Image column */}
          <Reveal className="order-1">
            <div className="relative">
              {/* Gold frame accent */}
              <div className="absolute -inset-3 -z-10 rounded-3xl bg-gradient-to-br from-amber-300/40 via-amber-200/10 to-transparent blur-md" />
              <div className="relative overflow-hidden rounded-2xl border-2 border-amber-300/40 bg-gradient-to-br from-emerald-900 to-emerald-950 shadow-2xl shadow-emerald-900/30">
                <div
                  className="aspect-[4/5] w-full bg-cover bg-center sm:aspect-[5/4]"
                  style={{ backgroundImage: "url(/mura/about-pilgrims.png)" }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-emerald-950/40 via-transparent to-transparent" />
              </div>

              {/* Floating "Since 2017" badge */}
              <div className="absolute -bottom-5 end-5 flex items-center gap-3 rounded-2xl border border-amber-300/40 bg-background/95 p-3 shadow-xl backdrop-blur-md sm:end-8">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-amber-400 to-amber-600 text-amber-950">
                  <Award className="h-5 w-5" />
                </div>
                <div className="text-start">
                  <div className="text-xl font-extrabold leading-none text-foreground">
                    2017
                  </div>
                  <div className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
                    {sinceLabel}
                  </div>
                </div>
              </div>

              {/* Decorative dot */}
              <div className="absolute -start-3 -top-3 h-16 w-16 rounded-full border border-amber-300/40 bg-amber-300/5" />
            </div>
          </Reveal>

          {/* Text column */}
          <Reveal className="order-2" delay={0.1}>
            <div className="flex flex-col gap-6">
              <SectionHeading
                tag={t("about.tag")}
                title={t("about.title")}
                align="start"
              />

              <p className="text-base leading-relaxed text-muted-foreground">
                {t("about.desc")}
              </p>

              {/* Mini pillar cards */}
              <div className="grid gap-3 sm:grid-cols-3">
                {pillars.map((p, i) => {
                  const Icon = p.icon;
                  return (
                    <div
                      key={i}
                      className="group rounded-xl border border-border/70 bg-card/60 p-4 transition-all hover:-translate-y-0.5 hover:border-amber-300/50 hover:shadow-md"
                    >
                      <div className="mb-2 inline-flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                        <Icon className="h-5 w-5" />
                      </div>
                      <div className="text-sm font-semibold text-foreground">
                        {p.title}
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                        {p.desc}
                      </p>
                    </div>
                  );
                })}
              </div>

              <div>
                <Button
                  variant="default"
                  onClick={() => go({ name: "about" })}
                  className="bg-gradient-to-r from-emerald-600 to-emerald-700 text-white hover:from-emerald-500 hover:to-emerald-600"
                >
                  {t("cta.learnMore")}
                  <ArrowRight className="h-4 w-4 flip-rtl" />
                </Button>
              </div>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.15}>
          <OrnamentDivider className="mt-16" />
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 5. MEMBER TYPES — "Tiga Pilar"                                      */
/* ------------------------------------------------------------------ */

function MemberTypes() {
  const { t } = useI18n();
  const { go } = useNav();

  const types = [
    {
      key: "ppiu",
      abbr: "PPIU",
      full: t("types.ppiu.full"),
      desc: t("types.ppiu.desc"),
      icon: MapPinned,
      accent: typeAccent.PPIU,
      count: "PPIU",
    },
    {
      key: "pihk",
      abbr: "PIHK",
      full: t("types.pihk.full"),
      desc: t("types.pihk.desc"),
      icon: Plane,
      accent: typeAccent.PIHK,
      count: "PIHK",
    },
    {
      key: "bpw",
      abbr: "BPW",
      full: t("types.bpw.full"),
      desc: t("types.bpw.desc"),
      icon: Compass,
      accent: typeAccent.BPW,
      count: "BPW",
    },
  ];

  return (
    <section className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading tag={t("types.tag")} title={t("types.title")} />
        </Reveal>

        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          className="mt-14 grid gap-6 md:grid-cols-3"
        >
          {types.map((tp) => {
            const Icon = tp.icon;
            return (
              <motion.div key={tp.key} variants={fadeUp}>
                <Card className="group relative h-full overflow-hidden border-border/70 p-7 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-emerald-900/10">
                  {/* Accent glow on hover */}
                  <div
                    className={cn(
                      "pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-gradient-to-br opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-20",
                      tp.accent.gradient
                    )}
                  />
                  {/* Big watermark abbreviation */}
                  <div
                    aria-hidden
                    className={cn(
                      "pointer-events-none absolute -bottom-6 end-4 select-none text-[7rem] font-black leading-none opacity-[0.04]",
                      tp.accent.chipText
                    )}
                  >
                    {tp.abbr}
                  </div>

                  <div className="relative flex flex-col gap-4">
                    <div
                      className={cn(
                        "inline-flex h-14 w-14 items-center justify-center rounded-2xl ring-1 ring-inset",
                        tp.accent.chipBg,
                        tp.accent.ring,
                        tp.accent.iconText
                      )}
                    >
                      <Icon className="h-7 w-7" />
                    </div>

                    <div>
                      <div
                        className={cn(
                          "text-3xl font-extrabold tracking-tight",
                          tp.accent.chipText
                        )}
                      >
                        {tp.abbr}
                      </div>
                      <div className="mt-1 text-sm font-semibold text-foreground">
                        {tp.full}
                      </div>
                    </div>

                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {tp.desc}
                    </p>

                    <div className="mt-2 flex items-center gap-2">
                      <Badge
                        variant="outline"
                        className={cn("border-dashed font-medium", tp.accent.chipBg, tp.accent.chipText)}
                      >
                        {tp.count}
                      </Badge>
                    </div>
                  </div>
                </Card>
              </motion.div>
            );
          })}
        </motion.div>

        <Reveal delay={0.1} className="mt-10 flex justify-center">
          <Button
            size="lg"
            variant="outline"
            onClick={() => go({ name: "members" })}
            className="border-emerald-500/40 text-emerald-700 hover:bg-emerald-500/10 hover:text-emerald-800 dark:text-emerald-300 dark:hover:bg-emerald-500/10"
          >
            {t("cta.explore")}
            <ArrowRight className="h-4 w-4 flip-rtl" />
          </Button>
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 6. FEATURED MEMBERS                                                 */
/* ------------------------------------------------------------------ */

function FeaturedMembers() {
  const { t, locale } = useI18n();
  const { go } = useNav();
  const { data: members, isLoading } = useMembers({ featured: true });

  const featured = (members ?? []).slice(0, 6);

  return (
    <section className="relative py-20 sm:py-24">
      {/* Soft tint background */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-amber-50/40 via-transparent to-transparent dark:from-amber-950/10" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            tag={t("members.tag")}
            title={t("members.title")}
            subtitle={t("members.subtitle")}
          />
        </Reveal>

        {isLoading ? (
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, i) => (
              <Skeleton key={i} className="h-64 rounded-2xl" />
            ))}
          </div>
        ) : featured.length === 0 ? (
          <div className="mt-14 rounded-2xl border border-dashed border-border/70 p-12 text-center text-muted-foreground">
            {t("members.empty")}
          </div>
        ) : (
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-80px" }}
            className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
          >
            {featured.map((m) => {
              const accent = typeAccent[m.type] ?? typeAccent.PPIU;
              const initials = memberInitials(ml(m.name, locale));
              const rating = Math.round((m.rating ?? 0) * 10) / 10;
              return (
                <motion.div key={m.id} variants={fadeUp}>
                  <Card
                    role="button"
                    tabIndex={0}
                    onClick={() => go({ name: "member", id: m.id })}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        go({ name: "member", id: m.id });
                      }
                    }}
                    className="group relative h-full cursor-pointer overflow-hidden border-border/70 p-6 gap-0 transition-all duration-300 hover:-translate-y-1.5 hover:border-amber-300/50 hover:shadow-xl hover:shadow-emerald-900/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                  >
                    {/* Hover accent line */}
                    <div className={cn("absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-gradient-to-r transition-transform duration-300 group-hover:scale-x-100", accent.gradient)} />

                    <div className="flex items-start justify-between gap-4">
                      {/* Initials avatar */}
                      <div
                        className={cn(
                          "flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br text-base font-extrabold text-white shadow-md ring-1 ring-inset ring-white/20",
                          accent.gradient
                        )}
                      >
                        {initials}
                      </div>
                      <MemberTypeBadge type={m.type} />
                    </div>

                    <h3 className="mt-4 line-clamp-2 text-lg font-bold leading-snug text-foreground">
                      {ml(m.name, locale)}
                    </h3>

                    {(m.city || m.province) && (
                      <div className="mt-1.5 flex items-center gap-1.5 text-sm text-muted-foreground">
                        <MapPin className="h-3.5 w-3.5 shrink-0 text-emerald-500" />
                        <span className="truncate">
                          {[m.city, m.province].filter(Boolean).join(", ")}
                        </span>
                      </div>
                    )}

                    <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-muted-foreground/90">
                      {ml(m.description, locale)}
                    </p>

                    {/* Footer: rating + detail link */}
                    <div className="mt-5 flex items-center justify-between border-t border-border/60 pt-4">
                      <div className="flex items-center gap-1.5">
                        <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                        <span className="text-sm font-bold text-foreground">
                          {rating.toFixed(1)}
                        </span>
                        <span className="text-xs text-muted-foreground">/ 5.0</span>
                      </div>
                      <span className="inline-flex items-center gap-1 text-sm font-semibold text-emerald-700 transition-colors group-hover:text-emerald-600 dark:text-emerald-300">
                        {t("cta.learnMore")}
                        <ArrowRight className="h-3.5 w-3.5 flip-rtl transition-transform group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5" />
                      </span>
                    </div>
                  </Card>
                </motion.div>
              );
            })}
          </motion.div>
        )}

        <Reveal delay={0.1} className="mt-10 flex justify-center">
          <Button
            size="lg"
            onClick={() => go({ name: "members" })}
            className="bg-gradient-to-r from-emerald-600 to-emerald-700 text-white hover:from-emerald-500 hover:to-emerald-600"
          >
            {t("cta.viewAll")}
            <ArrowRight className="h-4 w-4 flip-rtl" />
          </Button>
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 7. NEWS TEASER                                                     */
/* ------------------------------------------------------------------ */

function NewsTeaser() {
  const { t, locale } = useI18n();
  const { go } = useNav();
  const { data: news, isLoading } = useNews(3);
  const articles = (news ?? []).slice(0, 3);

  return (
    <section className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading tag={t("news.tag")} title={t("news.title")} subtitle={t("news.subtitle")} />
        </Reveal>

        {isLoading ? (
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {Array.from({ length: 3 }).map((_, i) => (
              <Skeleton key={i} className="h-80 rounded-2xl" />
            ))}
          </div>
        ) : articles.length === 0 ? (
          <div className="mt-14 rounded-2xl border border-dashed border-border/70 p-12 text-center text-muted-foreground">
            —
          </div>
        ) : (
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-80px" }}
            className="mt-14 grid gap-6 md:grid-cols-3"
          >
            {articles.map((a) => {
              const cover = a.coverImage;
              return (
                <motion.article key={a.id} variants={fadeUp}>
                  <Card
                    role="button"
                    tabIndex={0}
                    onClick={() => go({ name: "article", slug: a.slug })}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        go({ name: "article", slug: a.slug });
                      }
                    }}
                    className="group h-full cursor-pointer overflow-hidden border-border/70 p-0 gap-0 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-emerald-900/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                  >
                    {/* Cover */}
                    <div className="relative aspect-[16/10] overflow-hidden bg-gradient-to-br from-emerald-700 via-emerald-800 to-emerald-950">
                      {cover && (
                        <div
                          className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
                          style={{ backgroundImage: `url(${cover})` }}
                        />
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-emerald-950/70 via-emerald-950/10 to-transparent" />
                      {/* Pattern overlay when no image */}
                      {!cover && <div className="absolute inset-0 pattern-overlay opacity-40" />}
                      {/* Category badge */}
                      <Badge className="absolute start-3 top-3 border-amber-300/40 bg-amber-300/20 text-amber-100 backdrop-blur-md uppercase tracking-wider text-[10px]">
                        {a.category}
                      </Badge>
                    </div>

                    {/* Body */}
                    <div className="flex flex-col gap-3 p-5">
                      <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                        <CalendarDays className="h-3.5 w-3.5" />
                        {formatDate(a.publishedAt, locale)}
                      </div>
                      <h3 className="line-clamp-2 text-lg font-bold leading-snug text-foreground transition-colors group-hover:text-emerald-700 dark:group-hover:text-emerald-300">
                        {ml(a.title, locale)}
                      </h3>
                      <p className="line-clamp-2 text-sm leading-relaxed text-muted-foreground">
                        {ml(a.excerpt, locale)}
                      </p>
                      <div className="mt-1 flex items-center gap-1 text-sm font-semibold text-emerald-700 dark:text-emerald-300">
                        {t("cta.readMore")}
                        <ArrowRight className="h-3.5 w-3.5 flip-rtl transition-transform group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5" />
                      </div>
                    </div>
                  </Card>
                </motion.article>
              );
            })}
          </motion.div>
        )}

        <Reveal delay={0.1} className="mt-10 flex justify-center">
          <Button
            size="lg"
            variant="outline"
            onClick={() => go({ name: "news" })}
            className="border-emerald-500/40 text-emerald-700 hover:bg-emerald-500/10 hover:text-emerald-800 dark:text-emerald-300 dark:hover:bg-emerald-500/10"
          >
            {t("cta.viewAll")}
            <ArrowRight className="h-4 w-4 flip-rtl" />
          </Button>
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 8. SERVICES STRIP — Quick-access "Layanan" menu                     */
/* ------------------------------------------------------------------ */

function ServicesStrip() {
  const { t, locale } = useI18n();
  const { go } = useNav();

  const services = [
    {
      icon: ShieldCheck,
      label: locale === "ar" ? "تحقق" : locale === "en" ? "Verify" : "Cek Anggota",
      sub: t("verify.tag"),
      view: { name: "verify" as const },
      tint: "from-emerald-500 to-emerald-700",
      chipBg: "bg-emerald-500/10",
      chipText: "text-emerald-700 dark:text-emerald-300",
    },
    {
      icon: MessageSquareWarning,
      label: locale === "ar" ? "أبلغ" : locale === "en" ? "Report" : "Lapor Jamaah",
      sub: t("complaint.tag"),
      view: { name: "complaint" as const },
      tint: "from-amber-400 to-amber-600",
      chipBg: "bg-amber-500/10",
      chipText: "text-amber-700 dark:text-amber-300",
    },
    {
      icon: CalendarDays,
      label: locale === "ar" ? "الفعاليات" : locale === "en" ? "Events" : "Agenda",
      sub: t("events.tag"),
      view: { name: "events" as const },
      tint: "from-teal-400 to-teal-600",
      chipBg: "bg-teal-500/10",
      chipText: "text-teal-700 dark:text-teal-300",
    },
    {
      icon: HelpCircle,
      label: locale === "ar" ? "الأسئلة" : locale === "en" ? "FAQ" : "FAQ",
      sub: locale === "ar" ? "أسئلة شائعة" : locale === "en" ? "Common questions" : "Pertanyaan Umum",
      view: { name: "faq" as const },
      tint: "from-emerald-500 to-teal-600",
      chipBg: "bg-emerald-500/10",
      chipText: "text-emerald-700 dark:text-emerald-300",
    },
  ];

  const stripTitle =
    locale === "ar" ? "خدمات الحماية" : locale === "en" ? "Protection Services" : "Layanan Perlindungan";

  return (
    <section className="relative -mt-8 sm:-mt-10">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: EASE }}
          className="glass rounded-2xl border border-emerald-500/20 bg-background/80 p-4 shadow-xl shadow-emerald-950/10 backdrop-blur-xl sm:p-5"
        >
          {/* Heading row */}
          <div className="mb-3 flex items-center justify-between px-1">
            <div className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-gold-brand" />
              <span className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground sm:text-xs">
                {stripTitle}
              </span>
            </div>
            <Badge
              variant="outline"
              className="hidden border-emerald-500/30 bg-emerald-500/5 text-emerald-700 dark:text-emerald-300 sm:inline-flex"
            >
              <ShieldCheck className="h-3 w-3" />
              {t("verify.tag")}
            </Badge>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
            {services.map((s, i) => {
              const Icon = s.icon;
              return (
                <motion.button
                  key={i}
                  type="button"
                  onClick={() => go(s.view)}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: i * 0.06, ease: EASE }}
                  whileHover={{ y: -3 }}
                  whileTap={{ y: 0 }}
                  className="group flex flex-col items-start gap-2.5 rounded-xl border border-border/60 bg-background/60 p-3.5 text-start transition-colors hover:border-emerald-400/60 hover:bg-emerald-50/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 dark:hover:bg-emerald-950/20 sm:p-4"
                >
                  <span
                    className={cn(
                      "inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br text-white shadow-md ring-1 ring-inset ring-white/20 transition-transform group-hover:scale-110 sm:h-11 sm:w-11",
                      s.tint
                    )}
                  >
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="flex flex-col">
                    <span className="text-sm font-bold leading-tight text-foreground">
                      {s.label}
                    </span>
                    <span className="mt-0.5 text-[11px] leading-tight text-muted-foreground">
                      {s.sub}
                    </span>
                  </span>
                </motion.button>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 9. PARTNERS & ASSOCIATIONS                                          */
/* ------------------------------------------------------------------ */

function PartnersSection() {
  const { t, locale } = useI18n();

  const trustIndicators = [
    {
      icon: BadgeCheck,
      label: locale === "ar" ? "مرخّص رسميًا" : locale === "en" ? "Officially Licensed" : "Berizin Resmi",
      tint: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
    },
    {
      icon: Scale,
      label: locale === "ar" ? "ملتزم بالشريعة" : locale === "en" ? "Sharia Compliant" : "Patuh Syariah",
      tint: "bg-teal-500/10 text-teal-600 dark:text-teal-400",
    },
    {
      icon: BadgeCheck,
      label: locale === "ar" ? "ضمان حلال" : locale === "en" ? "Halal Guaranteed" : "Jaminan Halal",
      tint: "bg-amber-500/10 text-amber-600 dark:text-amber-400",
    },
    {
      icon: ShieldCheck,
      label: locale === "ar" ? "حماية الحجاج" : locale === "en" ? "Pilgrim Protection" : "Perlindungan Jamaah",
      tint: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
    },
  ];

  return (
    <section className="relative py-20 sm:py-24">
      {/* Soft tint background */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-emerald-50/60 via-amber-50/30 to-transparent dark:from-emerald-950/25 dark:via-amber-950/10" />
      <div className="absolute inset-0 -z-10 pattern-overlay opacity-40" />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            tag={t("partners.tag")}
            title={t("partners.title")}
            subtitle={t("partners.subtitle")}
          />
        </Reveal>

        {/* Partners logos card */}
        <Reveal delay={0.1}>
          <Card className="mt-12 overflow-hidden border-border/70 p-8 shadow-sm sm:p-12">
            <div className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-emerald-500 via-amber-400 to-emerald-500" />
            <PartnersLogos />
          </Card>
        </Reveal>

        {/* Trust indicators */}
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          className="mt-10 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4"
        >
          {trustIndicators.map((it, i) => {
            const Icon = it.icon;
            return (
              <motion.div key={i} variants={fadeUp}>
                <div className="group flex flex-col items-center gap-3 rounded-2xl border border-border/60 bg-card/60 p-5 text-center transition-all hover:-translate-y-1 hover:border-amber-300/50 hover:shadow-md">
                  <span
                    className={cn(
                      "inline-flex h-12 w-12 items-center justify-center rounded-2xl ring-1 ring-inset ring-border/60 transition-transform group-hover:scale-110",
                      it.tint
                    )}
                  >
                    <Icon className="h-6 w-6" />
                  </span>
                  <span className="text-sm font-semibold text-foreground">
                    {it.label}
                  </span>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 10. EVENTS TEASER                                                   */
/* ------------------------------------------------------------------ */

function EventsTeaser() {
  const { t, locale } = useI18n();
  const { go } = useNav();
  const { data: events, isLoading } = useEvents("upcoming");
  const items = (events ?? []).slice(0, 3);

  function formatDateParts(iso: string) {
    try {
      const d = new Date(iso);
      const day = d.toLocaleDateString(locale === "ar" ? "ar" : "id-ID", { day: "2-digit" });
      const month = d.toLocaleDateString(locale === "ar" ? "ar" : "id-ID", { month: "short" });
      return { day, month };
    } catch {
      return { day: "—", month: "—" };
    }
  }

  return (
    <section className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading tag={t("events.tag")} title={t("events.title")} subtitle={t("events.subtitle")} />
        </Reveal>

        {isLoading ? (
          <div className="mt-14 flex flex-col gap-4">
            {Array.from({ length: 3 }).map((_, i) => (
              <Skeleton key={i} className="h-24 rounded-2xl" />
            ))}
          </div>
        ) : items.length === 0 ? (
          <div className="mt-14 rounded-2xl border border-dashed border-border/70 p-12 text-center text-muted-foreground">
            {t("events.empty")}
          </div>
        ) : (
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-80px" }}
            className="mt-14 flex flex-col gap-4"
          >
            {items.map((ev: EventItem) => {
              const { day, month } = formatDateParts(ev.startDate);
              const hasLocation = !!ev.location;
              return (
                <motion.div key={ev.id} variants={fadeUp}>
                  <Card className="group flex items-center gap-4 overflow-hidden border-border/70 p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-emerald-300/50 hover:shadow-lg hover:shadow-emerald-900/5 sm:p-5">
                    {/* Date badge */}
                    <div className="flex h-16 w-16 shrink-0 flex-col items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-500 to-emerald-700 text-white shadow-md ring-1 ring-inset ring-white/20 sm:h-20 sm:w-20">
                      <span className="text-xl font-extrabold leading-none sm:text-2xl">
                        {day}
                      </span>
                      <span className="mt-0.5 text-[10px] font-semibold uppercase tracking-wider opacity-90">
                        {month}
                      </span>
                    </div>

                    {/* Body */}
                    <div className="flex min-w-0 flex-1 flex-col gap-1">
                      <h3 className="line-clamp-1 text-base font-bold leading-tight text-foreground transition-colors group-hover:text-emerald-700 dark:group-hover:text-emerald-300 sm:text-lg">
                        {ml(ev.title, locale)}
                      </h3>
                      {hasLocation ? (
                        <div className="flex items-center gap-1.5 text-xs text-muted-foreground sm:text-sm">
                          <MapPin className="h-3.5 w-3.5 shrink-0 text-emerald-500" />
                          <span className="truncate">{ev.location}</span>
                        </div>
                      ) : (
                        <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                          <CalendarDays className="h-3.5 w-3.5 text-emerald-500" />
                          {formatDate(ev.startDate, locale)}
                        </div>
                      )}
                    </div>

                    {/* CTA */}
                    <Button
                      size="sm"
                      onClick={() => go({ name: "events" })}
                      className="hidden shrink-0 bg-gradient-to-r from-emerald-600 to-emerald-700 text-white shadow-sm hover:from-emerald-500 hover:to-emerald-600 sm:inline-flex"
                    >
                      {t("events.register")}
                      <ArrowRight className="h-3.5 w-3.5 flip-rtl" />
                    </Button>
                  </Card>
                </motion.div>
              );
            })}
          </motion.div>
        )}

        <Reveal delay={0.1} className="mt-10 flex justify-center">
          <Button
            size="lg"
            variant="outline"
            onClick={() => go({ name: "events" })}
            className="border-emerald-500/40 text-emerald-700 hover:bg-emerald-500/10 hover:text-emerald-800 dark:text-emerald-300 dark:hover:bg-emerald-500/10"
          >
            {t("common.viewAll")}
            <ArrowRight className="h-4 w-4 flip-rtl" />
          </Button>
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 11. TESTIMONIALS                                                    */
/* ------------------------------------------------------------------ */

function testimonialInitials(name: string) {
  const cleaned = name.replace(/[^\p{L}\s]/gu, "").trim();
  const parts = cleaned.split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "M";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[1][0]).toUpperCase();
}

const testimonialAvatarColors = [
  "from-emerald-500 to-emerald-700",
  "from-amber-400 to-amber-600",
  "from-teal-400 to-teal-600",
  "from-emerald-500 to-teal-600",
  "from-amber-500 to-emerald-600",
];

function TestimonialsSection() {
  const { t, locale } = useI18n();
  const { data: testimonials, isLoading } = useTestimonials();

  const items = (testimonials ?? [])
    .slice()
    .sort((a: TestimonialItem, b: TestimonialItem) => {
      if (a.featured !== b.featured) return a.featured ? -1 : 1;
      return a.order - b.order;
    })
    .slice(0, 4);

  return (
    <section className="relative overflow-hidden py-20 sm:py-24">
      {/* Soft gradient background */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-amber-50/40 via-emerald-50/30 to-transparent dark:from-amber-950/15 dark:via-emerald-950/10" />
      <div className="absolute inset-0 -z-10 pattern-overlay opacity-30" />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            tag={t("testimonials.tag")}
            title={t("testimonials.title")}
            subtitle={t("testimonials.subtitle")}
          />
        </Reveal>

        {isLoading ? (
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {Array.from({ length: 4 }).map((_, i) => (
              <Skeleton key={i} className="h-72 rounded-2xl" />
            ))}
          </div>
        ) : items.length === 0 ? (
          <div className="mt-14 rounded-2xl border border-dashed border-border/70 p-12 text-center text-muted-foreground">
            —
          </div>
        ) : (
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-80px" }}
            className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
          >
            {items.map((item: TestimonialItem, i: number) => {
              const initials = testimonialInitials(item.name || "M");
              const gradient = testimonialAvatarColors[i % testimonialAvatarColors.length];
              const rating = Math.min(Math.max(Math.round(item.rating ?? 5), 0), 5);
              const role = item.role || "";
              const company = item.company || "";
              return (
                <motion.div key={item.id} variants={fadeUp}>
                  <Card className="group relative flex h-full flex-col gap-4 overflow-hidden border-border/70 p-6 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-emerald-900/10">
                    {/* Top accent */}
                    <div className="absolute inset-x-0 top-0 h-1 origin-left scale-x-75 bg-gradient-to-r from-emerald-500 via-amber-400 to-emerald-500 opacity-60 transition-all group-hover:scale-x-100 group-hover:opacity-100" />

                    {/* Quote mark watermark */}
                    <Quote
                      aria-hidden
                      className="absolute end-4 top-4 h-10 w-10 text-emerald-500/[0.08] transition-colors group-hover:text-emerald-500/15"
                    />

                    {/* Star rating */}
                    <div className="flex items-center gap-0.5" dir="ltr">
                      {Array.from({ length: 5 }).map((_, s) => (
                        <Star
                          key={s}
                          className={cn(
                            "h-4 w-4",
                            s < rating
                              ? "fill-amber-400 text-amber-400"
                              : "fill-transparent text-muted-foreground/30"
                          )}
                        />
                      ))}
                    </div>

                    {/* Quote */}
                    <p className="flex-1 text-sm italic leading-relaxed text-foreground/90">
                      “{ml(item.quote, locale)}”
                    </p>

                    <Separator className="bg-border/50" />

                    {/* Author */}
                    <div className="flex items-center gap-3">
                      {item.avatar ? (
                        <img
                          src={item.avatar}
                          alt={item.name}
                          className="h-11 w-11 shrink-0 rounded-full object-cover ring-2 ring-amber-300/40"
                        />
                      ) : (
                        <div
                          className={cn(
                            "flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-br text-sm font-bold text-white ring-2 ring-white/30",
                            gradient
                          )}
                        >
                          {initials}
                        </div>
                      )}
                      <div className="min-w-0">
                        <div className="truncate text-sm font-bold text-foreground">
                          {item.name}
                        </div>
                        {(role || company) && (
                          <div className="truncate text-[11px] text-muted-foreground">
                            {[role, company].filter(Boolean).join(" · ")}
                          </div>
                        )}
                      </div>
                    </div>
                  </Card>
                </motion.div>
              );
            })}
          </motion.div>
        )}

        <Reveal delay={0.15}>
          <OrnamentDivider className="mt-16" />
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 12. CTA SECTION                                                      */
/* ------------------------------------------------------------------ */

function CTASection() {
  const { t, locale } = useI18n();
  const { go } = useNav();

  const benefits = t("cta.benefits")
    .split("·")
    .map((s) => s.trim())
    .filter(Boolean);

  return (
    <section className="relative overflow-hidden py-20 sm:py-28">
      {/* Emerald gradient background */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-emerald-700 via-emerald-800 to-emerald-950" />
      <div className="absolute inset-0 -z-10 pattern-overlay opacity-40" />
      {/* Decorative glows */}
      <div className="absolute -top-24 start-1/4 -z-10 h-72 w-72 rounded-full bg-amber-400/20 blur-3xl" />
      <div className="absolute -bottom-24 end-1/4 -z-10 h-72 w-72 rounded-full bg-emerald-400/20 blur-3xl" />

      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col items-center gap-6 text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-amber-300/40 bg-amber-300/10 px-4 py-1.5 backdrop-blur-md">
              <Quote className="h-3.5 w-3.5 text-amber-300" />
              <span className="text-xs font-semibold uppercase tracking-wider text-amber-100">
                MURA
              </span>
            </div>

            <h2 className="text-balance text-3xl font-extrabold leading-tight text-white drop-shadow-[0_2px_8px_rgba(0,0,0,0.35)] sm:text-4xl lg:text-5xl">
              {t("cta.title")}
            </h2>

            <p className="max-w-2xl text-pretty text-base leading-relaxed text-emerald-50/90 sm:text-lg">
              {t("cta.subtitle")}
            </p>

            {/* Benefits */}
            <div className="flex flex-wrap items-center justify-center gap-2.5">
              {benefits.map((b, i) => (
                <div
                  key={i}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-xs font-medium text-emerald-50 backdrop-blur-sm sm:text-sm"
                >
                  <CheckCircle2 className="h-3.5 w-3.5 text-amber-300" />
                  {b}
                </div>
              ))}
            </div>

            {/* Gold ornament */}
            <OrnamentDivider className="my-2" />

            {/* Buttons */}
            <div className="mt-2 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
              <Button
                size="lg"
                onClick={() => go({ name: "contact" })}
                className="bg-gradient-to-r from-amber-400 to-amber-500 text-amber-950 shadow-lg shadow-amber-500/25 hover:from-amber-300 hover:to-amber-400 hover:text-amber-950"
              >
                {t("cta.register")}
                <ArrowRight className="h-4 w-4 flip-rtl" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                onClick={() => go({ name: "page", slug: "syarat-keanggotaan" })}
                className="border-white/30 bg-white/5 text-white backdrop-blur-md hover:bg-white/15 hover:text-white"
              >
                {localeTag(locale, "Syarat Keanggotaan", "Membership Requirements", "شروط العضوية")}
              </Button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* MAIN                                                                */
/* ------------------------------------------------------------------ */

export function HomeView() {
  const { dir } = useI18n();
  return (
    <div dir={dir} className="flex flex-col">
      <HeroSection />
      <ServicesStrip />
      <TrustMarquee />
      <StatsSection />
      <PartnersSection />
      <AboutTeaser />
      <MemberTypes />
      <FeaturedMembers />
      <NewsTeaser />
      <EventsTeaser />
      <TestimonialsSection />
      <CTASection />
    </div>
  );
}
