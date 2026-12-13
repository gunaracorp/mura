"use client";

import { useI18n, ml } from "@/lib/i18n";
import { useNav } from "@/lib/nav-store";
import { useCertifications, type Certification } from "@/lib/api";
import { SectionHeading, OrnamentDivider } from "@/components/shared/section";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { motion } from "framer-motion";
import {
  MoonStar,
  Landmark,
  Plane,
  Award,
  Building2,
  Clock,
  ArrowRight,
  ArrowLeft,
  BadgeCheck,
  Network,
  ShieldCheck,
  GraduationCap,
  TrendingUp,
  Scale,
  LifeBuoy,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";

/* ---------------- Helpers ---------------- */

const CERT_ICONS: Record<string, LucideIcon> = {
  "moon-star": MoonStar,
  kaaba: Landmark,
  plane: Plane,
  award: Award,
};

/* Wrapper so icon is rendered via a stable component (not constructed during render) */
function CertIcon({
  name,
  className,
  strokeWidth,
}: {
  name: string;
  className?: string;
  strokeWidth?: number;
}) {
  const Icon = CERT_ICONS[name] ?? Award;
  return <Icon className={className} strokeWidth={strokeWidth} />;
}

function NavArrow({ isRTL, className }: { isRTL: boolean; className?: string }) {
  const Icon = isRTL ? ArrowLeft : ArrowRight;
  return <Icon className={className} />;
}

interface CertColor {
  bg: string;
  text: string;
  border: string;
  grad: string;
  ring: string;
  hoverBorder: string;
  hoverBg: string;
  shadow: string;
}

function certColor(color: string): CertColor {
  switch (color) {
    case "emerald":
      return {
        bg: "bg-emerald-500/10",
        text: "text-emerald-600 dark:text-emerald-400",
        border: "border-emerald-500/30",
        grad: "from-emerald-600 to-emerald-700",
        ring: "ring-emerald-500/20",
        hoverBorder: "hover:border-emerald-500/60",
        hoverBg: "hover:bg-emerald-500/10",
        shadow: "hover:shadow-emerald-500/20",
      };
    case "gold":
    case "amber":
      return {
        bg: "bg-amber-500/10",
        text: "text-amber-600 dark:text-amber-400",
        border: "border-amber-500/30",
        grad: "from-amber-500 to-amber-600",
        ring: "ring-amber-500/20",
        hoverBorder: "hover:border-amber-500/60",
        hoverBg: "hover:bg-amber-500/10",
        shadow: "hover:shadow-amber-500/20",
      };
    case "teal":
      return {
        bg: "bg-teal-500/10",
        text: "text-teal-600 dark:text-teal-400",
        border: "border-teal-500/30",
        grad: "from-teal-600 to-teal-700",
        ring: "ring-teal-500/20",
        hoverBorder: "hover:border-teal-500/60",
        hoverBg: "hover:bg-teal-500/10",
        shadow: "hover:shadow-teal-500/20",
      };
    default:
      return {
        bg: "bg-emerald-500/10",
        text: "text-emerald-600 dark:text-emerald-400",
        border: "border-emerald-500/30",
        grad: "from-emerald-600 to-emerald-700",
        ring: "ring-emerald-500/20",
        hoverBorder: "hover:border-emerald-500/60",
        hoverBg: "hover:bg-emerald-500/10",
        shadow: "hover:shadow-emerald-500/20",
      };
  }
}

const benefits: { icon: LucideIcon; key: string; accent: string }[] = [
  { icon: BadgeCheck, key: "cert.benefit.1", accent: "text-emerald-600 dark:text-emerald-400 bg-emerald-500/10" },
  { icon: Network, key: "cert.benefit.2", accent: "text-teal-600 dark:text-teal-400 bg-teal-500/10" },
  { icon: ShieldCheck, key: "cert.benefit.3", accent: "text-emerald-600 dark:text-emerald-400 bg-emerald-500/10" },
  { icon: GraduationCap, key: "cert.benefit.4", accent: "text-amber-600 dark:text-amber-400 bg-amber-500/10" },
  { icon: TrendingUp, key: "cert.benefit.5", accent: "text-teal-600 dark:text-teal-400 bg-teal-500/10" },
  { icon: Scale, key: "cert.benefit.6", accent: "text-amber-600 dark:text-amber-400 bg-amber-500/10" },
];

/* ---------------- Cert Card ---------------- */

function CertCard({
  cert,
  index,
  locale,
  t,
  isRTL,
  onOpen,
}: {
  cert: Certification;
  index: number;
  locale: "id" | "en" | "ar";
  t: (k: string) => string;
  isRTL: boolean;
  onOpen: (code: string) => void;
}) {
  const c = certColor(cert.color);

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: Math.min(index * 0.08, 0.4), ease: "easeOut" }}
      className="h-full"
    >
      <Card
        className={cn(
          "group flex h-full flex-col overflow-hidden p-0 transition-all duration-300",
          "hover:-translate-y-1.5 hover:shadow-xl",
          c.shadow,
          c.hoverBorder
        )}
      >
        {/* Top accent strip */}
        <div className={cn("h-1.5 w-full bg-gradient-to-r", c.grad)} aria-hidden />

        <CardContent className="flex flex-1 flex-col gap-4 p-6">
          {/* Header row: icon medallion + code badge */}
          <div className="flex items-start justify-between gap-3">
            <div
              className={cn(
                "flex h-14 w-14 items-center justify-center rounded-xl ring-1",
                c.bg,
                c.ring
              )}
            >
              <CertIcon name={cert.icon} className={cn("h-7 w-7", c.text)} strokeWidth={1.75} />
            </div>
            <Badge
              variant="outline"
              className={cn("border font-extrabold uppercase tracking-wider", c.border, c.text, c.bg)}
            >
              {cert.code}
            </Badge>
          </div>

          {/* Full name */}
          <div className="space-y-1">
            <h3 className="text-lg font-extrabold leading-snug text-foreground">
              {ml(cert.fullName, locale)}
            </h3>
            <p className={cn("text-xs font-semibold uppercase tracking-wide", c.text)}>
              {ml(cert.name, locale)}
            </p>
          </div>

          {/* Short description */}
          <p className="line-clamp-3 text-sm leading-relaxed text-muted-foreground">
            {ml(cert.shortDesc, locale)}
          </p>

          {/* Meta row: regulator + validity */}
          <div className="space-y-2 border-t border-border/60 pt-3 text-sm">
            <div className="flex items-start gap-2">
              <Building2 className={cn("mt-0.5 h-4 w-4 shrink-0", c.text)} />
              <div className="min-w-0 flex-1">
                <div className="text-[11px] font-medium uppercase tracking-wide text-muted-foreground/80">
                  {t("cert.regulator")}
                </div>
                <div className="truncate font-medium text-foreground">
                  {ml(cert.regulator, locale)}
                </div>
              </div>
            </div>
            <div className="flex items-start gap-2">
              <Clock className={cn("mt-0.5 h-4 w-4 shrink-0", c.text)} />
              <div className="min-w-0 flex-1">
                <div className="text-[11px] font-medium uppercase tracking-wide text-muted-foreground/80">
                  {t("cert.validity")}
                </div>
                <div className="truncate font-medium text-foreground">
                  {ml(cert.validity, locale)}
                </div>
              </div>
            </div>
          </div>

          <div className="flex-1" />

          {/* CTA */}
          <Button
            variant="outline"
            className={cn(
              "w-full justify-between gap-2 border bg-transparent font-semibold transition-colors",
              c.border,
              c.text,
              c.hoverBg
            )}
            onClick={() => onOpen(cert.code)}
          >
            <span>{t("cert.viewDetail")}</span>
            <NavArrow isRTL={isRTL} className="h-4 w-4 flip-rtl" />
          </Button>
        </CardContent>
      </Card>
    </motion.div>
  );
}

/* ---------------- Skeleton ---------------- */

function CertCardSkeleton() {
  return (
    <Card className="flex h-full flex-col overflow-hidden p-0">
      <Skeleton className="h-1.5 w-full rounded-none" />
      <CardContent className="flex flex-1 flex-col gap-4 p-6">
        <div className="flex items-start justify-between gap-3">
          <Skeleton className="h-14 w-14 rounded-xl" />
          <Skeleton className="h-6 w-16 rounded-full" />
        </div>
        <div className="space-y-2">
          <Skeleton className="h-5 w-5/6" />
          <Skeleton className="h-3 w-2/5" />
        </div>
        <Skeleton className="h-3 w-full" />
        <Skeleton className="h-3 w-4/5" />
        <Skeleton className="h-3 w-3/5" />
        <div className="space-y-2 border-t border-border/60 pt-3">
          <Skeleton className="h-3 w-1/2" />
          <Skeleton className="h-3 w-2/3" />
        </div>
        <div className="flex-1" />
        <Skeleton className="h-9 w-full" />
      </CardContent>
    </Card>
  );
}

function CertGridSkeleton() {
  return (
    <div className="grid gap-6 lg:grid-cols-2">
      {Array.from({ length: 4 }).map((_, i) => (
        <CertCardSkeleton key={i} />
      ))}
    </div>
  );
}

function EmptyState({ t }: { t: (k: string) => string }) {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-emerald-500/20 bg-emerald-500/[0.03] py-20 text-center">
      <div className="mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-emerald-500/10">
        <Award className="h-10 w-10 text-emerald-600 dark:text-emerald-400" />
      </div>
      <p className="max-w-md text-base text-muted-foreground">{t("common.error")}</p>
    </div>
  );
}

/* ---------------- Main View ---------------- */

export function CertificationsView() {
  const { t, locale, dir, isRTL } = useI18n();
  const { go } = useNav();
  const { data: certifications, isLoading, isError } = useCertifications();

  const sorted = (certifications ?? []).slice().sort((a, b) => a.order - b.order);

  return (
    <div dir={dir}>
      {/* Hero header band */}
      <section className="relative overflow-hidden bg-gradient-emerald text-white">
        <div className="absolute inset-0 pattern-overlay opacity-30" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/30" />
        {/* Decorative glows */}
        <div className="pointer-events-none absolute -end-24 -top-24 h-72 w-72 rounded-full bg-amber-500/15 blur-3xl" />
        <div className="pointer-events-none absolute -start-24 bottom-0 h-64 w-64 rounded-full bg-emerald-400/15 blur-3xl" />
        <div
          className="
            relative container mx-auto px-4 py-16 sm:py-20
            [&_h2]:text-white [&_p]:text-white/85
            [&_[data-slot=badge]]:border-gold-brand/40
            [&_[data-slot=badge]]:bg-gold-brand/20
            [&_[data-slot=badge]]:text-gold-brand
          "
        >
          <SectionHeading
            tag={t("cert.tag")}
            title={t("cert.title")}
            subtitle={t("cert.subtitle")}
          />
          <OrnamentDivider className="mt-6 [&_span]:from-gold-brand/40 [&_span]:to-transparent [&_svg]:text-gold-brand/90" />
        </div>
      </section>

      {/* Certifications grid */}
      <section className="container mx-auto px-4 py-12 sm:py-16">
        {isLoading ? (
          <CertGridSkeleton />
        ) : isError || sorted.length === 0 ? (
          <EmptyState t={t} />
        ) : (
          <div className="grid gap-6 lg:grid-cols-2">
            {sorted.map((cert, i) => (
              <CertCard
                key={cert.id}
                cert={cert}
                index={i}
                locale={locale}
                t={t}
                isRTL={isRTL}
                onOpen={(code) => go({ name: "certification", code })}
              />
            ))}
          </div>
        )}
      </section>

      {/* Benefits section */}
      <section className="border-y border-border/60 bg-muted/30">
        <div className="container mx-auto px-4 py-14 sm:py-16">
          <SectionHeading
            tag={t("cert.tag")}
            title={t("cert.benefits.title")}
            align="center"
          />
          <OrnamentDivider className="mt-4 mb-10" />

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {benefits.map(({ icon: Icon, key, accent }, i) => (
              <motion.div
                key={key}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.35, delay: Math.min(i * 0.06, 0.36), ease: "easeOut" }}
              >
                <Card className="h-full transition-all duration-300 hover:-translate-y-1 hover:border-emerald-500/30 hover:shadow-lg">
                  <CardContent className="flex items-start gap-4 p-5">
                    <div className={cn("flex h-11 w-11 shrink-0 items-center justify-center rounded-lg", accent)}>
                      <Icon className="h-5 w-5" strokeWidth={1.85} />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                        {String(i + 1).padStart(2, "0")}
                      </div>
                      <p className="text-sm font-semibold leading-snug text-foreground sm:text-base">
                        {t(key)}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Apply CTA */}
      <section className="container mx-auto px-4 py-14 sm:py-16">
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-emerald-700 via-emerald-700 to-emerald-900 p-8 text-white shadow-lg sm:p-12">
          <div className="absolute inset-0 pattern-overlay opacity-30" />
          <div className="pointer-events-none absolute -end-20 -top-20 h-56 w-56 rounded-full bg-amber-400/20 blur-3xl" />
          <div className="pointer-events-none absolute -start-20 -bottom-20 h-56 w-56 rounded-full bg-emerald-400/15 blur-3xl" />
          <div className="relative flex flex-col items-start gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl space-y-3">
              <div className="inline-flex items-center gap-2 rounded-full border border-gold-brand/40 bg-gold-brand/15 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-gold-brand">
                <LifeBuoy className="h-3.5 w-3.5" />
                {t("cert.contactAssist")}
              </div>
              <h3 className="text-2xl font-extrabold leading-tight sm:text-3xl">
                {t("cert.apply")}?
              </h3>
              <p className="text-sm text-white/85 sm:text-base">
                {t("cert.contactAssist.desc")}
              </p>
            </div>
            <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
              <Button
                variant="secondary"
                className="bg-gold-brand text-emerald-950 hover:bg-gold-brand/90"
                onClick={() => go({ name: "contact" })}
              >
                {t("cert.apply")}
                <ArrowRight className="ms-1.5 h-4 w-4 flip-rtl" />
              </Button>
              <Button
                variant="outline"
                className="border-white/30 bg-white/10 text-white hover:bg-white/20"
                onClick={() => go({ name: "contact" })}
              >
                {t("cert.contactAssist")}
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
