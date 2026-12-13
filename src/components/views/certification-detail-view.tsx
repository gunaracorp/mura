"use client";

import { useI18n, ml } from "@/lib/i18n";
import { useNav } from "@/lib/nav-store";
import { useCertification, type Certification } from "@/lib/api";
import { OrnamentDivider } from "@/components/shared/section";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Separator } from "@/components/ui/separator";
import { motion } from "framer-motion";
import ReactMarkdown from "react-markdown";
import {
  MoonStar,
  Landmark,
  Plane,
  Award,
  Building2,
  Clock,
  Scale,
  CheckCircle2,
  ArrowLeft,
  ArrowRight,
  ArrowUpLeft,
  BadgeCheck,
  Network,
  ShieldCheck,
  GraduationCap,
  TrendingUp,
  LifeBuoy,
  FileText,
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

function BackArrow({ isRTL, className }: { isRTL: boolean; className?: string }) {
  const Icon = isRTL ? ArrowRight : ArrowLeft;
  return <Icon className={className} />;
}

function ExternalArrow({ isRTL, className }: { isRTL: boolean; className?: string }) {
  const Icon = isRTL ? ArrowUpLeft : ArrowRight;
  return <Icon className={className} />;
}

interface CertColor {
  bg: string;
  bgSolid: string;
  text: string;
  textDark: string;
  border: string;
  grad: string;
  gradSolid: string;
  ring: string;
  dot: string;
  line: string;
}

function certColor(color: string): CertColor {
  switch (color) {
    case "emerald":
      return {
        bg: "bg-emerald-500/10",
        bgSolid: "bg-emerald-500",
        text: "text-emerald-600 dark:text-emerald-400",
        textDark: "text-emerald-700 dark:text-emerald-300",
        border: "border-emerald-500/30",
        grad: "from-emerald-600 to-emerald-800",
        gradSolid: "from-emerald-600 to-emerald-700",
        ring: "ring-emerald-500/20",
        dot: "bg-emerald-500",
        line: "bg-emerald-500/30",
      };
    case "gold":
    case "amber":
      return {
        bg: "bg-amber-500/10",
        bgSolid: "bg-amber-500",
        text: "text-amber-600 dark:text-amber-400",
        textDark: "text-amber-700 dark:text-amber-300",
        border: "border-amber-500/30",
        grad: "from-amber-600 to-amber-800",
        gradSolid: "from-amber-500 to-amber-600",
        ring: "ring-amber-500/20",
        dot: "bg-amber-500",
        line: "bg-amber-500/30",
      };
    case "teal":
      return {
        bg: "bg-teal-500/10",
        bgSolid: "bg-teal-500",
        text: "text-teal-600 dark:text-teal-400",
        textDark: "text-teal-700 dark:text-teal-300",
        border: "border-teal-500/30",
        grad: "from-teal-600 to-teal-800",
        gradSolid: "from-teal-600 to-teal-700",
        ring: "ring-teal-500/20",
        dot: "bg-teal-500",
        line: "bg-teal-500/30",
      };
    default:
      return {
        bg: "bg-emerald-500/10",
        bgSolid: "bg-emerald-500",
        text: "text-emerald-600 dark:text-emerald-400",
        textDark: "text-emerald-700 dark:text-emerald-300",
        border: "border-emerald-500/30",
        grad: "from-emerald-600 to-emerald-800",
        gradSolid: "from-emerald-600 to-emerald-700",
        ring: "ring-emerald-500/20",
        dot: "bg-emerald-500",
        line: "bg-emerald-500/30",
      };
  }
}

const benefits: { icon: LucideIcon; key: string }[] = [
  { icon: BadgeCheck, key: "cert.benefit.1" },
  { icon: Network, key: "cert.benefit.2" },
  { icon: ShieldCheck, key: "cert.benefit.3" },
  { icon: GraduationCap, key: "cert.benefit.4" },
  { icon: TrendingUp, key: "cert.benefit.5" },
  { icon: Scale, key: "cert.benefit.6" },
];

/* ---------------- Skeleton ---------------- */

function DetailSkeleton() {
  return (
    <div className="space-y-8">
      <Skeleton className="h-5 w-40" />
      <Skeleton className="h-72 w-full rounded-2xl" />
      <div className="grid gap-8 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <Skeleton className="h-6 w-48" />
          <div className="space-y-3">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-11/12" />
            <Skeleton className="h-4 w-4/5" />
            <Skeleton className="h-4 w-3/5" />
          </div>
          <Skeleton className="h-6 w-40 mt-6" />
          <div className="space-y-4">
            {Array.from({ length: 5 }).map((_, i) => (
              <div key={i} className="flex gap-4">
                <Skeleton className="h-10 w-10 shrink-0 rounded-full" />
                <div className="flex-1 space-y-2 pt-1.5">
                  <Skeleton className="h-4 w-2/5" />
                  <Skeleton className="h-3 w-full" />
                  <Skeleton className="h-3 w-4/5" />
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="space-y-6">
          <Skeleton className="h-64 w-full rounded-2xl" />
          <Skeleton className="h-56 w-full rounded-2xl" />
          <Skeleton className="h-32 w-full rounded-2xl" />
        </div>
      </div>
    </div>
  );
}

function NotFound({ t, onBack }: { t: (k: string) => string; onBack: () => void }) {
  return (
    <div className="container mx-auto px-4 py-24">
      <div className="mx-auto flex max-w-md flex-col items-center gap-5 text-center">
        <div className="flex h-20 w-20 items-center justify-center rounded-full bg-emerald-500/10">
          <Award className="h-10 w-10 text-emerald-600 dark:text-emerald-400" />
        </div>
        <h1 className="text-2xl font-extrabold text-foreground">404</h1>
        <p className="text-sm text-muted-foreground">{t("common.error")}</p>
        <Button variant="outline" onClick={onBack}>
          <BackArrow isRTL={false} className="me-1.5 h-4 w-4 flip-rtl" />
          {t("cert.back")}
        </Button>
      </div>
    </div>
  );
}

/* ---------------- Sub-components ---------------- */

function MetaCard({
  icon: Icon,
  label,
  value,
  c,
}: {
  icon: LucideIcon;
  label: string;
  value: string;
  c: CertColor;
}) {
  return (
    <div className="flex items-start gap-3 rounded-xl border border-white/20 bg-white/10 p-3 backdrop-blur-sm">
      <div className={cn("flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/15")}>
        <Icon className="h-4 w-4 text-white" strokeWidth={1.85} />
      </div>
      <div className="min-w-0 flex-1">
        <div className="text-[11px] font-medium uppercase tracking-wider text-white/70">
          {label}
        </div>
        <div className="line-clamp-2 text-sm font-semibold leading-snug text-white">
          {value}
        </div>
      </div>
    </div>
  );
}

function ProcessStep({
  step,
  total,
  c,
  locale,
  t,
  isLast,
}: {
  step: Certification["steps"][number];
  total: number;
  c: CertColor;
  locale: "id" | "en" | "ar";
  t: (k: string) => string;
  isLast: boolean;
}) {
  return (
    <motion.li
      initial={{ opacity: 0, x: -8 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.35, ease: "easeOut" }}
      className="relative flex gap-4 ps-1"
    >
      {/* Numbered circle + connecting line */}
      <div className="relative flex flex-col items-center">
        <div
          className={cn(
            "z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-sm font-extrabold text-white shadow-md ring-4 ring-background",
            c.bgSolid
          )}
        >
          {step.step}
        </div>
        {!isLast && (
          <div className={cn("absolute top-10 h-[calc(100%-1.5rem)] w-0.5", c.line)} aria-hidden />
        )}
      </div>

      {/* Content */}
      <div className={cn("flex-1 pb-8", isLast && "pb-0")}>
        <div className="mb-1 flex items-center gap-2">
          <span className={cn("text-[11px] font-bold uppercase tracking-wider", c.text)}>
            {t("cert.step")} {step.step} / {total}
          </span>
        </div>
        <h4 className="text-base font-bold leading-snug text-foreground">
          {ml(step.title, locale)}
        </h4>
        <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
          {ml(step.description, locale)}
        </p>
      </div>
    </motion.li>
  );
}

/* ---------------- Main View ---------------- */

export function CertificationDetailView({ code }: { code: string }) {
  const { t, locale, dir, isRTL } = useI18n();
  const { go, back } = useNav();
  const { data: cert, isLoading, isError } = useCertification(code);

  if (isLoading) {
    return (
      <div dir={dir}>
        <div className="container mx-auto px-4 py-10 sm:py-12">
          <DetailSkeleton />
        </div>
      </div>
    );
  }

  if (isError || !cert) {
    return (
      <div dir={dir}>
        <NotFound t={t} onBack={() => go({ name: "certifications" })} />
      </div>
    );
  }

  const c = certColor(cert.color);
  const description = ml(cert.description, locale);
  const sortedSteps = cert.steps.slice().sort((a, b) => a.step - b.step);

  return (
    <div dir={dir}>
      {/* Back button row */}
      <div className="container mx-auto px-4 pt-8">
        <Button
          variant="ghost"
          size="sm"
          className="gap-1.5 text-muted-foreground hover:bg-muted/60 hover:text-foreground"
          onClick={() => back()}
        >
          <BackArrow isRTL={isRTL} className="h-4 w-4 flip-rtl" />
          {t("cert.back")}
        </Button>
      </div>

      {/* Header card */}
      <section className="container mx-auto px-4 pt-4">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className={cn(
            "relative overflow-hidden rounded-2xl bg-gradient-to-br p-6 text-white shadow-xl sm:p-10",
            c.grad
          )}
        >
          {/* Decorative overlays */}
          <div className="absolute inset-0 pattern-overlay opacity-30" />
          <div className="pointer-events-none absolute -end-24 -top-24 h-72 w-72 rounded-full bg-white/10 blur-3xl" />
          <div className="pointer-events-none absolute -start-24 -bottom-24 h-64 w-64 rounded-full bg-black/15 blur-3xl" />

          <div className="relative flex flex-col gap-6">
            {/* Top row: icon medallion + code badge */}
            <div className="flex items-start justify-between gap-4">
              <div
                className={cn(
                  "flex h-16 w-16 items-center justify-center rounded-2xl bg-white/15 ring-1 ring-white/25 backdrop-blur-sm sm:h-20 sm:w-20",
                )}
              >
                <CertIcon name={cert.icon} className="h-9 w-9 sm:h-11 sm:w-11" strokeWidth={1.6} />
              </div>
              <Badge
                variant="outline"
                className="border-white/30 bg-white/15 px-3 py-1 text-sm font-extrabold uppercase tracking-wider text-white backdrop-blur-sm"
              >
                {cert.code}
              </Badge>
            </div>

            {/* Title + short desc */}
            <div className="space-y-2">
              <div className="text-xs font-semibold uppercase tracking-wider text-white/70">
                {ml(cert.name, locale)}
              </div>
              <h1 className="text-2xl font-extrabold leading-tight sm:text-3xl md:text-4xl">
                {ml(cert.fullName, locale)}
              </h1>
              <p className="max-w-3xl text-sm text-white/85 sm:text-base">
                {ml(cert.shortDesc, locale)}
              </p>
            </div>

            {/* Meta cards */}
            <div className="grid gap-3 sm:grid-cols-3">
              <MetaCard
                icon={Building2}
                label={t("cert.regulator")}
                value={ml(cert.regulator, locale)}
                c={c}
              />
              <MetaCard
                icon={Scale}
                label={t("cert.legalBasis")}
                value={ml(cert.legalBasis, locale)}
                c={c}
              />
              <MetaCard
                icon={Clock}
                label={t("cert.validity")}
                value={ml(cert.validity, locale)}
                c={c}
              />
            </div>
          </div>
        </motion.div>
      </section>

      {/* Two-column body */}
      <section className="container mx-auto px-4 py-10 sm:py-14">
        <div className="grid gap-8 lg:grid-cols-3">
          {/* Main column */}
          <div className="space-y-10 lg:col-span-2">
            {/* Overview */}
            <div>
              <div className="mb-4 flex items-center gap-2">
                <FileText className={cn("h-5 w-5", c.text)} strokeWidth={1.85} />
                <h2 className="text-xl font-extrabold text-foreground sm:text-2xl">
                  {t("cert.overview")}
                </h2>
              </div>
              <div
                className={cn(
                  "rounded-xl border bg-card p-5 sm:p-6",
                  c.border
                )}
              >
                <div className="prose-mura max-w-none">
                  <ReactMarkdown>{description}</ReactMarkdown>
                </div>
              </div>
            </div>

            <OrnamentDivider />

            {/* Process */}
            <div>
              <div className="mb-6 flex items-center gap-2">
                <BadgeCheck className={cn("h-5 w-5", c.text)} strokeWidth={1.85} />
                <h2 className="text-xl font-extrabold text-foreground sm:text-2xl">
                  {t("cert.process")}
                </h2>
              </div>
              <ol className="ps-0">
                {sortedSteps.map((step, i) => (
                  <ProcessStep
                    key={step.id}
                    step={step}
                    total={sortedSteps.length}
                    c={c}
                    locale={locale}
                    t={t}
                    isLast={i === sortedSteps.length - 1}
                  />
                ))}
              </ol>
            </div>
          </div>

          {/* Sidebar */}
          <aside className="space-y-6 lg:sticky lg:top-20 lg:self-start">
            {/* Requirements */}
            <Card className="overflow-hidden">
              <CardHeader className={cn("border-b pb-4", c.border, "bg-muted/40")}>
                <div className="flex items-center gap-2">
                  <div className={cn("flex h-9 w-9 items-center justify-center rounded-lg", c.bg)}>
                    <CheckCircle2 className={cn("h-5 w-5", c.text)} strokeWidth={1.85} />
                  </div>
                  <div>
                    <CardTitle className="text-base font-bold">{t("cert.requirements")}</CardTitle>
                    <CardDescription className="text-xs">
                      {t("cert.requirements.desc")}
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="p-0">
                <ul className="max-h-96 overflow-y-auto scroll-emerald divide-y divide-border/60">
                  {cert.requirements.map((req, i) => (
                    <li
                      key={req.id}
                      className="flex items-start gap-3 px-5 py-3.5 transition-colors hover:bg-muted/40"
                    >
                      <div className={cn("mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full", c.bg)}>
                        <CheckCircle2 className={cn("h-3.5 w-3.5", c.text)} strokeWidth={2.25} />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-start gap-2">
                          <span className={cn("mt-0.5 text-[11px] font-bold", c.text)}>
                            {String(i + 1).padStart(2, "0")}
                          </span>
                          <p className="text-sm leading-snug text-foreground">
                            {ml(req.requirement, locale)}
                          </p>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            {/* Benefits compact */}
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2 text-base">
                  <Award className={cn("h-5 w-5", c.text)} strokeWidth={1.85} />
                  {t("cert.benefits.title")}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2.5">
                {benefits.map(({ icon: Icon, key }) => (
                  <div key={key} className="flex items-center gap-2.5">
                    <div className={cn("flex h-7 w-7 shrink-0 items-center justify-center rounded-md", c.bg)}>
                      <Icon className={cn("h-3.5 w-3.5", c.text)} strokeWidth={2} />
                    </div>
                    <p className="text-xs leading-snug text-foreground sm:text-sm">{t(key)}</p>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Apply CTA */}
            <Card className={cn("overflow-hidden border bg-gradient-to-br text-white", c.border, c.gradSolid)}>
              <div className="absolute inset-0 pattern-overlay opacity-30" />
              <CardContent className="relative flex flex-col items-start gap-3 p-6">
                <div className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/15 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider backdrop-blur-sm">
                  <LifeBuoy className="h-3 w-3" />
                  {t("cert.contactAssist")}
                </div>
                <h3 className="text-lg font-extrabold leading-tight">
                  {t("cert.apply")}
                </h3>
                <p className="text-xs text-white/85">
                  {t("cert.contactAssist.desc")}
                </p>
                <Button
                  variant="secondary"
                  className="w-full bg-white text-foreground hover:bg-white/90"
                  onClick={() => go({ name: "contact" })}
                >
                  {t("cert.apply")}
                  <ExternalArrow isRTL={isRTL} className="ms-1.5 h-4 w-4 flip-rtl" />
                </Button>
              </CardContent>
            </Card>
          </aside>
        </div>
      </section>
    </div>
  );
}
