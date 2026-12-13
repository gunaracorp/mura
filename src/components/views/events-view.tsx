"use client";

import { useState } from "react";
import { useI18n, ml } from "@/lib/i18n";
import { useNav } from "@/lib/nav-store";
import { useEvents, type EventItem } from "@/lib/api";
import { SectionHeading, OrnamentDivider } from "@/components/shared/section";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { motion } from "framer-motion";
import {
  CalendarDays,
  MapPin,
  Clock,
  ArrowRight,
  CheckCircle2,
  Sparkles,
} from "lucide-react";
import { cn } from "@/lib/utils";

/* ---------------- Helpers ---------------- */

function formatDate(
  iso: string | null,
  locale: string,
  opts: Intl.DateTimeFormatOptions = { year: "numeric", month: "short", day: "numeric" }
): string {
  if (!iso) return "";
  try {
    return new Date(iso).toLocaleDateString(locale === "ar" ? "ar" : "id-ID", opts);
  } catch {
    return "";
  }
}

function dayMonth(iso: string, locale: string) {
  try {
    const d = new Date(iso);
    return {
      day: d.toLocaleDateString(locale === "ar" ? "ar" : "id-ID", { day: "2-digit" }),
      month: d.toLocaleDateString(locale === "ar" ? "ar" : "id-ID", { month: "short" }),
    };
  } catch {
    return { day: "—", month: "" };
  }
}

/* Per-category accent colors (no indigo/blue) */
const categoryAccent: Record<string, { ring: string; chip: string; glow: string }> = {
  rapat: {
    ring: "ring-emerald-500/20",
    chip: "border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300",
    glow: "from-emerald-500/20",
  },
  pelatihan: {
    ring: "ring-amber-500/20",
    chip: "border-amber-500/30 bg-amber-500/10 text-amber-700 dark:text-amber-300",
    glow: "from-amber-500/20",
  },
  seminar: {
    ring: "ring-teal-500/20",
    chip: "border-teal-500/30 bg-teal-500/10 text-teal-700 dark:text-teal-300",
    glow: "from-teal-500/20",
  },
  kegiatan: {
    ring: "ring-amber-500/20",
    chip: "border-amber-500/30 bg-amber-500/10 text-amber-700 dark:text-amber-300",
    glow: "from-amber-500/20",
  },
};

function accentFor(cat: string) {
  return categoryAccent[cat] ?? categoryAccent.rapat;
}

/* ---------------- Event Card ---------------- */

function EventCard({
  event,
  isPast,
  index,
  locale,
  t,
}: {
  event: EventItem;
  isPast: boolean;
  index: number;
  locale: string;
  t: (k: string) => string;
}) {
  const accent = accentFor(event.category);
  const dm = dayMonth(event.startDate, locale);
  const dateRange = event.endDate
    ? `${formatDate(event.startDate, locale)} — ${formatDate(event.endDate, locale)}`
    : formatDate(event.startDate, locale, { year: "numeric", month: "long", day: "numeric" });

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: Math.min(index * 0.05, 0.4), ease: "easeOut" }}
      className="h-full"
    >
      <Card className="group flex h-full flex-col overflow-hidden p-0 transition-all duration-300 hover:-translate-y-1 hover:border-emerald-500/30 hover:shadow-xl">
        {/* Cover image with date badge */}
        <div className="relative aspect-[16/9] overflow-hidden bg-gradient-emerald">
          <img
            src={event.coverImage || "/mura/event-seminar.png"}
            alt={ml(event.title, locale)}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
            onError={(e) => {
              (e.currentTarget as HTMLImageElement).style.display = "none";
            }}
          />
          {/* Pattern + gradient overlay */}
          <div className="pointer-events-none absolute inset-0 pattern-overlay opacity-25" />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent" />

          {/* Date badge */}
          <div
            className={cn(
              "absolute start-3 top-3 flex h-16 w-16 flex-col items-center justify-center rounded-xl bg-white/95 text-center shadow-md ring-1 dark:bg-black/70",
              accent.ring
            )}
            aria-hidden
          >
            <span className="text-xl font-extrabold leading-none text-emerald-700 dark:text-emerald-300">
              {dm.day}
            </span>
            <span className="mt-0.5 text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">
              {dm.month}
            </span>
          </div>

          {/* Category badge */}
          <div className="absolute end-3 top-3">
            <Badge
              variant="outline"
              className={cn(
                "border-none bg-white/95 capitalize backdrop-blur dark:bg-black/70",
                accent.chip.split(" ").filter((c) => c.startsWith("text-")).join(" ")
              )}
            >
              {event.category}
            </Badge>
          </div>

          {/* Status pill for past events */}
          {isPast && (
            <div className="absolute bottom-3 end-3">
              <Badge
                variant="outline"
                className="gap-1 border-emerald-500/30 bg-emerald-500/90 text-white backdrop-blur"
              >
                <CheckCircle2 className="h-3 w-3" />
                {t("events.past")}
              </Badge>
            </div>
          )}
        </div>

        {/* Body */}
        <div className="flex flex-1 flex-col gap-3 p-5">
          <h3 className="line-clamp-2 text-lg font-bold leading-snug text-foreground">
            {ml(event.title, locale)}
          </h3>

          <p className="line-clamp-3 text-sm leading-relaxed text-muted-foreground">
            {ml(event.description, locale)}
          </p>

          {/* Meta */}
          <div className="mt-1 flex flex-col gap-1.5 text-sm text-muted-foreground">
            {event.location && (
              <div className="flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                <span className="truncate">{event.location}</span>
              </div>
            )}
            <div className="flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5 shrink-0 text-amber-600 dark:text-amber-400" />
              <span className="truncate" dir="ltr">{dateRange}</span>
            </div>
          </div>

          <div className="flex-1" />

          {/* CTA */}
          {isPast ? (
            <div className="inline-flex items-center justify-center gap-1.5 rounded-md border border-emerald-500/20 bg-emerald-500/5 px-3 py-2 text-xs font-medium text-emerald-700 dark:text-emerald-300">
              <CheckCircle2 className="h-3.5 w-3.5" />
              {t("events.past")}
            </div>
          ) : (
            <Button className="w-full">
              <Sparkles className="ms-0 h-4 w-4 flip-rtl" />
              {t("events.register")}
              <ArrowRight className="ms-1.5 h-4 w-4 flip-rtl" />
            </Button>
          )}
        </div>
      </Card>
    </motion.div>
  );
}

/* ---------------- Skeletons ---------------- */

function EventCardSkeleton() {
  return (
    <Card className="flex h-full flex-col overflow-hidden p-0">
      <Skeleton className="aspect-[16/9] w-full rounded-none" />
      <div className="flex flex-1 flex-col gap-3 p-5">
        <Skeleton className="h-5 w-3/4" />
        <Skeleton className="h-3 w-full" />
        <Skeleton className="h-3 w-5/6" />
        <Skeleton className="h-3 w-2/3" />
        <div className="mt-2 flex flex-col gap-1.5">
          <Skeleton className="h-3 w-1/2" />
          <Skeleton className="h-3 w-2/5" />
        </div>
        <div className="flex-1" />
        <Skeleton className="h-9 w-full" />
      </div>
    </Card>
  );
}

function EventListSkeleton() {
  return (
    <div className="grid gap-6 lg:grid-cols-2">
      {Array.from({ length: 4 }).map((_, i) => (
        <EventCardSkeleton key={i} />
      ))}
    </div>
  );
}

function EmptyState({ t }: { t: (k: string) => string }) {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-emerald-500/20 bg-emerald-500/[0.03] py-20 text-center">
      <div className="mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-emerald-500/10">
        <CalendarDays className="h-10 w-10 text-emerald-600 dark:text-emerald-400" />
      </div>
      <p className="max-w-md text-base text-muted-foreground">{t("events.empty")}</p>
    </div>
  );
}

/* ---------------- Main View ---------------- */

export function EventsView() {
  const { t, locale, dir } = useI18n();
  const { go } = useNav();
  const [tab, setTab] = useState<"upcoming" | "past">("upcoming");

  const { data: events, isLoading } = useEvents();

  const upcoming = (events ?? [])
    .filter((e) => e.status === "upcoming")
    .sort((a, b) => new Date(a.startDate).getTime() - new Date(b.startDate).getTime());
  const past = (events ?? [])
    .filter((e) => e.status === "past")
    .sort((a, b) => new Date(b.startDate).getTime() - new Date(a.startDate).getTime());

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
            tag={t("events.tag")}
            title={t("events.title")}
            subtitle={t("events.subtitle")}
          />
          <OrnamentDivider className="mt-6 [&_span]:from-gold-brand/40 [&_span]:to-transparent [&_svg]:text-gold-brand/90" />
        </div>
      </section>

      {/* Tabs */}
      <section className="container mx-auto px-4 py-10 sm:py-12">
        <Tabs value={tab} onValueChange={(v) => setTab(v as "upcoming" | "past")} className="gap-6">
          {/* Tabs list — sticky on scroll for accessibility */}
          <div className="flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
            <TabsList className="bg-muted/60 p-1">
              <TabsTrigger value="upcoming" className="gap-1.5 px-4">
                <CalendarDays className="h-3.5 w-3.5" />
                {t("events.upcoming")}
                {!isLoading && upcoming.length > 0 && (
                  <span className="ms-1 rounded-full bg-emerald-500/15 px-1.5 text-xs font-semibold text-emerald-700 dark:text-emerald-300">
                    {upcoming.length}
                  </span>
                )}
              </TabsTrigger>
              <TabsTrigger value="past" className="gap-1.5 px-4">
                <Clock className="h-3.5 w-3.5" />
                {t("events.past")}
                {!isLoading && past.length > 0 && (
                  <span className="ms-1 rounded-full bg-amber-500/15 px-1.5 text-xs font-semibold text-amber-700 dark:text-amber-300">
                    {past.length}
                  </span>
                )}
              </TabsTrigger>
            </TabsList>

            <p className="text-sm text-muted-foreground">
              <span className="font-semibold text-foreground">{tab === "upcoming" ? upcoming.length : past.length}</span>{" "}
              {t("common.results")}
            </p>
          </div>

          {/* Upcoming tab */}
          <TabsContent value="upcoming" className="mt-2">
            {isLoading ? (
              <EventListSkeleton />
            ) : upcoming.length === 0 ? (
              <EmptyState t={t} />
            ) : (
              <div className="grid gap-6 lg:grid-cols-2">
                {upcoming.map((e, i) => (
                  <EventCard
                    key={e.id}
                    event={e}
                    isPast={false}
                    index={i}
                    locale={locale}
                    t={t}
                  />
                ))}
              </div>
            )}
          </TabsContent>

          {/* Past tab */}
          <TabsContent value="past" className="mt-2">
            {isLoading ? (
              <EventListSkeleton />
            ) : past.length === 0 ? (
              <EmptyState t={t} />
            ) : (
              <div className="grid gap-6 lg:grid-cols-2">
                {past.map((e, i) => (
                  <EventCard
                    key={e.id}
                    event={e}
                    isPast
                    index={i}
                    locale={locale}
                    t={t}
                  />
                ))}
              </div>
            )}
          </TabsContent>
        </Tabs>

        {/* Bottom CTA — invite to contact */}
        <div className="mt-16">
          <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-emerald-600 to-emerald-800 p-8 text-center text-white shadow-lg sm:p-12">
            <div className="absolute inset-0 pattern-overlay opacity-30" />
            <div className="pointer-events-none absolute -end-16 -top-16 h-48 w-48 rounded-full bg-amber-400/20 blur-3xl" />
            <div className="relative flex flex-col items-center gap-3">
              <h3 className="text-2xl font-extrabold sm:text-3xl">{t("cta.title")}</h3>
              <p className="max-w-xl text-sm text-white/85 sm:text-base">{t("cta.subtitle")}</p>
              <div className="mt-3 flex flex-col gap-3 sm:flex-row">
                <Button
                  variant="secondary"
                  className="bg-gold-brand text-emerald-950 hover:bg-gold-brand/90"
                  onClick={() => go({ name: "contact" })}
                >
                  {t("cta.contact")}
                  <ArrowRight className="ms-1.5 h-4 w-4 flip-rtl" />
                </Button>
                <Button
                  variant="outline"
                  className="border-white/30 bg-white/10 text-white hover:bg-white/20"
                  onClick={() => go({ name: "members" })}
                >
                  {t("cta.explore")}
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
