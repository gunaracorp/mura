"use client";

import { useMemo, useState } from "react";
import { useI18n, ml } from "@/lib/i18n";
import { useNav } from "@/lib/nav-store";
import { useGallery, type GalleryItemData } from "@/lib/api";
import { SectionHeading, OrnamentDivider } from "@/components/shared/section";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { motion } from "framer-motion";
import {
  Images,
  CalendarDays,
  ArrowRight,
  Maximize2,
  X,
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

/* Per-category accent colors (no indigo/blue) */
const categoryAccent: Record<string, { chip: string; tint: string }> = {
  ibadah: {
    chip: "border-emerald-500/30 bg-emerald-500/15 text-emerald-700 dark:text-emerald-300",
    tint: "from-emerald-900/80",
  },
  kegiatan: {
    chip: "border-amber-500/30 bg-amber-500/15 text-amber-700 dark:text-amber-300",
    tint: "from-amber-900/80",
  },
};

function accentFor(cat: string) {
  return categoryAccent[cat] ?? categoryAccent.kegiatan;
}

/* ---------------- Gallery Item ---------------- */

function GalleryCard({
  item,
  index,
  locale,
  onOpen,
}: {
  item: GalleryItemData;
  index: number;
  locale: string;
  onOpen: () => void;
}) {
  const accent = accentFor(item.category);
  const title = ml(item.title, locale);

  return (
    <motion.button
      type="button"
      onClick={onOpen}
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: Math.min(index * 0.04, 0.4), ease: "easeOut" }}
      className="group relative block w-full overflow-hidden rounded-xl border border-border bg-card text-start shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-emerald-500/30 hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500/40 focus-visible:ring-offset-2"
      aria-label={title}
    >
      {/* Image */}
      <div className="relative aspect-[4/3] overflow-hidden bg-gradient-emerald">
        <img
          src={item.image}
          alt={title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
          onError={(e) => {
            (e.currentTarget as HTMLImageElement).style.display = "none";
          }}
        />
        {/* Pattern + tint overlay */}
        <div className="pointer-events-none absolute inset-0 pattern-overlay opacity-20" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-100" />

        {/* Category badge */}
        <div className="absolute start-3 top-3">
          <Badge
            variant="outline"
            className={cn(
              "border-none bg-white/95 capitalize backdrop-blur dark:bg-black/70",
              accent.chip.split(" ").filter((c) => c.startsWith("text-")).join(" ")
            )}
          >
            {item.category}
          </Badge>
        </div>

        {/* Zoom indicator */}
        <div className="absolute end-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-emerald-700 opacity-0 shadow-sm transition-all duration-300 group-hover:opacity-100 dark:bg-black/70 dark:text-emerald-300">
          <Maximize2 className="h-4 w-4" />
        </div>

        {/* Bottom overlay with title + date */}
        <div className="absolute inset-x-0 bottom-0 p-3">
          <h3 className="line-clamp-2 text-sm font-bold leading-snug text-white drop-shadow">
            {title}
          </h3>
          {item.eventDate && (
            <div className="mt-1 flex items-center gap-1.5 text-[11px] font-medium text-white/85">
              <CalendarDays className="h-3 w-3" />
              <time dateTime={item.eventDate}>{formatDate(item.eventDate, locale)}</time>
            </div>
          )}
        </div>
      </div>
    </motion.button>
  );
}

/* ---------------- Skeleton ---------------- */

function GallerySkeleton({ count = 8 }: { count?: number }) {
  return (
    <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
      {Array.from({ length: count }).map((_, i) => (
        <Skeleton key={i} className="aspect-[4/3] w-full rounded-xl" />
      ))}
    </div>
  );
}

function EmptyState({ t }: { t: (k: string) => string }) {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-emerald-500/20 bg-emerald-500/[0.03] py-20 text-center">
      <div className="mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-emerald-500/10">
        <Images className="h-10 w-10 text-emerald-600 dark:text-emerald-400" />
      </div>
      <p className="max-w-md text-base text-muted-foreground">{t("gallery.empty")}</p>
    </div>
  );
}

/* ---------------- Main View ---------------- */

export function GalleryView() {
  const { t, locale, dir } = useI18n();
  const { go } = useNav();
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [lightboxId, setLightboxId] = useState<string | null>(null);

  const { data: items, isLoading } = useGallery();

  /* Build unique categories from data */
  const categories = useMemo(() => {
    const set = new Set<string>();
    (items ?? []).forEach((i) => {
      if (i.category) set.add(i.category);
    });
    return Array.from(set);
  }, [items]);

  const filtered = useMemo(() => {
    if (activeCategory === "all") return items ?? [];
    return (items ?? []).filter((i) => i.category === activeCategory);
  }, [items, activeCategory]);

  const activeItem = filtered.find((i) => i.id === lightboxId) ?? null;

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
            tag={t("gallery.tag")}
            title={t("gallery.title")}
            subtitle={t("gallery.subtitle")}
          />
          <OrnamentDivider className="mt-6 [&_span]:from-gold-brand/40 [&_span]:to-transparent [&_svg]:text-gold-brand/90" />
        </div>
      </section>

      {/* Content */}
      <section className="container mx-auto px-4 py-10 sm:py-12">
        {/* Category filter pills */}
        <div className="mb-8 flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setActiveCategory("all")}
            className={cn(
              "rounded-full px-4 py-1.5 text-sm font-medium transition-all",
              activeCategory === "all"
                ? "bg-primary text-primary-foreground shadow-sm"
                : "bg-muted text-muted-foreground hover:bg-accent hover:text-accent-foreground"
            )}
            aria-pressed={activeCategory === "all"}
          >
            {t("members.all")}
          </button>
          {categories.map((c) => {
            const isActive = activeCategory === c;
            return (
              <button
                key={c}
                type="button"
                onClick={() => setActiveCategory(c)}
                aria-pressed={isActive}
                className={cn(
                  "rounded-full px-4 py-1.5 text-sm font-medium capitalize transition-all",
                  isActive
                    ? "bg-primary text-primary-foreground shadow-sm"
                    : "bg-muted text-muted-foreground hover:bg-accent hover:text-accent-foreground"
                )}
              >
                {c}
              </button>
            );
          })}

          {/* Result count */}
          <div className="ms-auto whitespace-nowrap text-sm text-muted-foreground">
            <span className="font-semibold text-foreground">{filtered.length}</span>{" "}
            {t("common.results")}
          </div>
        </div>

        {/* Grid */}
        {isLoading ? (
          <GallerySkeleton />
        ) : filtered.length === 0 ? (
          <EmptyState t={t} />
        ) : (
          <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
            {filtered.map((item, i) => (
              <GalleryCard
                key={item.id}
                item={item}
                index={i}
                locale={locale}
                onOpen={() => setLightboxId(item.id)}
              />
            ))}
          </div>
        )}

        {/* Bottom CTA — invite to events */}
        <div className="mt-16">
          <div className="relative overflow-hidden rounded-2xl border border-emerald-500/15 bg-gradient-to-br from-emerald-500/[0.07] via-card to-amber-500/[0.05] p-8 sm:p-12">
            <div className="absolute inset-0 pattern-overlay opacity-50" />
            <div className="relative flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="max-w-xl">
                <div className="mb-2 inline-flex items-center gap-2">
                  <span className="h-px w-6 bg-gold-brand/60" />
                  <Badge className="border-gold-brand/30 bg-gold-brand/10 text-accent-foreground font-semibold uppercase tracking-wider text-xs">
                    {t("events.tag")}
                  </Badge>
                </div>
                <h3 className="text-xl font-extrabold text-foreground sm:text-2xl">
                  {t("events.title")}
                </h3>
                <p className="mt-1 text-sm text-muted-foreground">{t("events.subtitle")}</p>
              </div>
              <Button
                size="lg"
                onClick={() => go({ name: "events" })}
                className="shrink-0"
              >
                {t("nav.events")}
                <ArrowRight className="ms-1.5 h-4 w-4 flip-rtl" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Lightbox Dialog */}
      <Dialog open={!!lightboxId} onOpenChange={(o) => !o && setLightboxId(null)}>
        <DialogContent
          className="max-w-4xl gap-0 overflow-hidden bg-black/95 p-0 sm:max-w-5xl"
          showCloseButton={false}
        >
          {/* Visually-hidden title for a11y; visually we show overlay */}
          <DialogTitle className="sr-only">
            {activeItem ? ml(activeItem.title, locale) : ""}
          </DialogTitle>

          {/* Custom close button */}
          <DialogPrimitiveCloseButton onClose={() => setLightboxId(null)} />

          {activeItem && (
            <div className="relative flex flex-col">
              {/* Image */}
              <div className="relative max-h-[75vh] w-full overflow-hidden bg-black">
                <img
                  src={activeItem.image}
                  alt={ml(activeItem.title, locale)}
                  className="mx-auto max-h-[75vh] w-auto object-contain"
                />
                {/* Gradient fade to caption */}
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black/90 to-transparent" />
              </div>

              {/* Caption */}
              <div className="flex flex-col gap-2 bg-black p-5 text-white sm:flex-row sm:items-center sm:justify-between sm:gap-4">
                <div className="min-w-0">
                  <div className="mb-1.5 flex flex-wrap items-center gap-2">
                    <Badge
                      variant="outline"
                      className="border-none bg-white/10 capitalize text-white"
                    >
                      {activeItem.category}
                    </Badge>
                    {activeItem.eventDate && (
                      <span className="inline-flex items-center gap-1 text-xs text-white/80">
                        <CalendarDays className="h-3 w-3" />
                        <time dateTime={activeItem.eventDate}>
                          {formatDate(activeItem.eventDate, locale, {
                            year: "numeric",
                            month: "long",
                            day: "numeric",
                          })}
                        </time>
                      </span>
                    )}
                  </div>
                  <h3 className="text-base font-bold leading-snug sm:text-lg">
                    {ml(activeItem.title, locale)}
                  </h3>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}

/* Small helper component to render a custom close button inside the dialog */
function DialogPrimitiveCloseButton({ onClose }: { onClose: () => void }) {
  return (
    <button
      type="button"
      onClick={onClose}
      aria-label="Close"
      className="absolute end-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur transition-colors hover:bg-white/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
    >
      <X className="h-4 w-4" />
    </button>
  );
}
