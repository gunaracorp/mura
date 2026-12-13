"use client";

import { useMemo, useState } from "react";
import { useI18n, ml } from "@/lib/i18n";
import { useNav } from "@/lib/nav-store";
import { useFaq, type FaqItem } from "@/lib/api";
import { SectionHeading, OrnamentDivider } from "@/components/shared/section";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { motion } from "framer-motion";
import {
  HelpCircle,
  MessageCircle,
  ArrowRight,
  Phone,
  Mail,
  ChevronRight,
} from "lucide-react";
import { cn } from "@/lib/utils";
import ReactMarkdown from "react-markdown";

/* ---------------- Category metadata ---------------- */

interface CategoryMeta {
  key: string;
  label: { id: string; en: string; ar: string };
  icon: typeof HelpCircle;
  chip: string;
  dot: string;
  accent: string;
}

const categoryOrder: string[] = ["umum", "keanggotaan", "perlindungan", "sertifikasi"];

const categoryMeta: Record<string, CategoryMeta> = {
  umum: {
    key: "umum",
    label: { id: "Umum", en: "General", ar: "عام" },
    icon: HelpCircle,
    chip: "border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300",
    dot: "bg-emerald-500",
    accent: "text-emerald-600 dark:text-emerald-400",
  },
  keanggotaan: {
    key: "keanggotaan",
    label: { id: "Keanggotaan", en: "Membership", ar: "العضوية" },
    icon: HelpCircle,
    chip: "border-amber-500/30 bg-amber-500/10 text-amber-700 dark:text-amber-300",
    dot: "bg-amber-500",
    accent: "text-amber-600 dark:text-amber-400",
  },
  perlindungan: {
    key: "perlindungan",
    label: { id: "Perlindungan", en: "Protection", ar: "الحماية" },
    icon: HelpCircle,
    chip: "border-teal-500/30 bg-teal-500/10 text-teal-700 dark:text-teal-300",
    dot: "bg-teal-500",
    accent: "text-teal-600 dark:text-teal-400",
  },
  sertifikasi: {
    key: "sertifikasi",
    label: { id: "Sertifikasi", en: "Certification", ar: "الشهادات" },
    icon: HelpCircle,
    chip: "border-amber-500/30 bg-amber-500/10 text-amber-700 dark:text-amber-300",
    dot: "bg-amber-500",
    accent: "text-amber-600 dark:text-amber-400",
  },
};

function metaFor(cat: string): CategoryMeta {
  return (
    categoryMeta[cat] ?? {
      key: cat,
      label: { id: cat, en: cat, ar: cat },
      icon: HelpCircle,
      chip: "border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300",
      dot: "bg-emerald-500",
      accent: "text-emerald-600 dark:text-emerald-400",
    }
  );
}

function localizeCategoryLabel(cat: string, locale: "id" | "en" | "ar"): string {
  return metaFor(cat).label[locale] ?? cat;
}

/* ---------------- Skeleton ---------------- */

function FaqSkeleton() {
  return (
    <div className="space-y-4">
      {Array.from({ length: 5 }).map((_, i) => (
        <Card key={i} className="p-5">
          <div className="flex items-center gap-3">
            <Skeleton className="h-9 w-9 rounded-full" />
            <div className="flex-1 space-y-2">
              <Skeleton className="h-4 w-3/4" />
              <Skeleton className="h-3 w-1/2" />
            </div>
          </div>
        </Card>
      ))}
    </div>
  );
}

/* Locale-aware count label (e.g. "5 pertanyaan" / "5 questions" / "5 أسئلة") */
function questionsLabel(locale: "id" | "en" | "ar", count: number): string {
  if (locale === "ar") return count === 1 ? "سؤال" : "أسئلة";
  if (locale === "en") return count === 1 ? "question" : "questions";
  return count === 1 ? "pertanyaan" : "pertanyaan";
}

function EmptyState({ t }: { t: (k: string) => string }) {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-emerald-500/20 bg-emerald-500/[0.03] py-20 text-center">
      <div className="mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-emerald-500/10">
        <HelpCircle className="h-10 w-10 text-emerald-600 dark:text-emerald-400" />
      </div>
      <p className="max-w-md text-base text-muted-foreground">{t("faq.empty")}</p>
    </div>
  );
}

/* ---------------- Category sidebar item ---------------- */

function CategoryTab({
  meta,
  count,
  active,
  onClick,
  locale,
}: {
  meta: CategoryMeta;
  count: number;
  active: boolean;
  onClick: () => void;
  locale: "id" | "en" | "ar";
}) {
  const Icon = meta.icon;
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        "flex w-full items-center gap-3 rounded-lg border px-3 py-2.5 text-start transition-all",
        active
          ? "border-emerald-500/30 bg-emerald-500/10 shadow-sm"
          : "border-transparent bg-transparent hover:bg-muted/60"
      )}
    >
      <span
        className={cn(
          "flex h-9 w-9 shrink-0 items-center justify-center rounded-full",
          active ? meta.chip : "bg-muted text-muted-foreground"
        )}
      >
        <Icon className="h-4 w-4" />
      </span>
      <span className="flex-1 min-w-0">
        <span
          className={cn(
            "block text-sm font-semibold",
            active ? "text-foreground" : "text-foreground/80"
          )}
        >
          {meta.label[locale] ?? meta.label.id}
        </span>
        <span className="block text-xs text-muted-foreground">
          {count} {questionsLabel(locale, count)}
        </span>
      </span>
      <ChevronRight
        className={cn(
          "h-4 w-4 shrink-0 transition-opacity flip-rtl",
          active ? "opacity-100 text-emerald-600 dark:text-emerald-400" : "opacity-0"
        )}
      />
    </button>
  );
}

/* ---------------- Main View ---------------- */

export function FaqView() {
  const { t, locale, dir } = useI18n();
  const { go } = useNav();
  const { data: faqs, isLoading } = useFaq();

  /* All categories actually present in the data, ordered by canonical order */
  const categories = useMemo(() => {
    const present = new Set<string>();
    (faqs ?? []).forEach((f) => {
      if (f.category) present.add(f.category);
    });
    // known categories first, then any extras
    const known = categoryOrder.filter((c) => present.has(c));
    const extras = Array.from(present).filter((c) => !categoryOrder.includes(c));
    return [...known, ...extras];
  }, [faqs]);

  const [activeCategory, setActiveCategory] = useState<string>("all");

  /* Reset active when categories load if it's not "all" */
  const visibleCategories = activeCategory === "all" ? categories : [activeCategory];

  const countFor = (cat: string) =>
    (faqs ?? []).filter((f) => f.category === cat).length;

  const totalFaqs = (faqs ?? []).length;

  /* Group FAQs by visible categories */
  const grouped: { cat: string; items: FaqItem[] }[] = visibleCategories.map((cat) => ({
    cat,
    items: (faqs ?? [])
      .filter((f) => f.category === cat)
      .sort((a, b) => (a.order ?? 0) - (b.order ?? 0)),
  }));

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
            tag={t("faq.tag")}
            title={t("faq.title")}
            subtitle={t("faq.subtitle")}
          />
          <OrnamentDivider className="mt-6 [&_span]:from-gold-brand/40 [&_span]:to-transparent [&_svg]:text-gold-brand/90" />
        </div>
      </section>

      {/* Content */}
      <section className="container mx-auto px-4 py-10 sm:py-12">
        {isLoading ? (
          <FaqSkeleton />
        ) : !faqs || faqs.length === 0 ? (
          <EmptyState t={t} />
        ) : (
          <div className="grid gap-8 lg:grid-cols-[280px_1fr]">
            {/* Sidebar / Category pills */}
            <aside className="lg:sticky lg:top-20 lg:self-start">
              <Card className="p-3">
                <div className="mb-2 flex items-center gap-2 px-2 pt-1">
                  <span className="h-px w-6 bg-gradient-to-r from-transparent to-gold-brand" />
                  <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    Kategori
                  </span>
                </div>

                {/* "Semua" pill */}
                <button
                  type="button"
                  onClick={() => setActiveCategory("all")}
                  aria-pressed={activeCategory === "all"}
                  className={cn(
                    "flex w-full items-center gap-3 rounded-lg border px-3 py-2.5 text-start transition-all",
                    activeCategory === "all"
                      ? "border-emerald-500/30 bg-emerald-500/10 shadow-sm"
                      : "border-transparent bg-transparent hover:bg-muted/60"
                  )}
                >
                  <span
                    className={cn(
                      "flex h-9 w-9 shrink-0 items-center justify-center rounded-full",
                      activeCategory === "all"
                        ? "border-emerald-500/30 bg-emerald-500/15 text-emerald-700 dark:text-emerald-300"
                        : "bg-muted text-muted-foreground"
                    )}
                  >
                    <HelpCircle className="h-4 w-4" />
                  </span>
                  <span className="flex-1 min-w-0">
                    <span
                      className={cn(
                        "block text-sm font-semibold",
                        activeCategory === "all" ? "text-foreground" : "text-foreground/80"
                      )}
                    >
                      {t("members.all")}
                    </span>
                    <span className="block text-xs text-muted-foreground">
                      {totalFaqs} {questionsLabel(locale, totalFaqs)}
                    </span>
                  </span>
                </button>

                <div className="mt-1 space-y-1">
                  {categories.map((cat) => {
                    const meta = metaFor(cat);
                    return (
                      <CategoryTab
                        key={cat}
                        meta={meta}
                        count={countFor(cat)}
                        active={activeCategory === cat}
                        onClick={() => setActiveCategory(cat)}
                        locale={locale}
                      />
                    );
                  })}
                </div>
              </Card>

              {/* Contact mini-CTA on desktop */}
              <Card className="mt-4 overflow-hidden p-0">
                <div className="relative bg-gradient-to-br from-emerald-600 to-emerald-800 p-5 text-white">
                  <div className="absolute inset-0 pattern-overlay opacity-30" />
                  <div className="relative">
                    <div className="mb-2 flex h-9 w-9 items-center justify-center rounded-full bg-white/15">
                      <MessageCircle className="h-4 w-4" />
                    </div>
                    <h4 className="text-sm font-bold">{t("contact.title")}</h4>
                    <p className="mt-1 text-xs text-white/85">{t("contact.subtitle")}</p>
                    <Button
                      size="sm"
                      variant="secondary"
                      className="mt-3 w-full bg-gold-brand text-emerald-950 hover:bg-gold-brand/90"
                      onClick={() => go({ name: "contact" })}
                    >
                      {t("cta.contact")}
                      <ArrowRight className="ms-1.5 h-3.5 w-3.5 flip-rtl" />
                    </Button>
                  </div>
                </div>
              </Card>
            </aside>

            {/* Accordion area */}
            <div className="min-w-0 space-y-8">
              {grouped.map((group, gi) => {
                const meta = metaFor(group.cat);
                if (group.items.length === 0) return null;
                return (
                  <motion.div
                    key={group.cat}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.35, delay: Math.min(gi * 0.08, 0.4), ease: "easeOut" }}
                  >
                    {/* Category header */}
                    <div className="mb-4 flex items-center gap-3">
                      <span
                        className={cn(
                          "flex h-10 w-10 items-center justify-center rounded-full border",
                          meta.chip
                        )}
                      >
                        <meta.icon className="h-4 w-4" />
                      </span>
                      <div>
                        <h2 className="text-lg font-bold capitalize text-foreground">
                          {localizeCategoryLabel(group.cat, locale)}
                        </h2>
                        <p className="text-xs text-muted-foreground">
                          {group.items.length} {questionsLabel(locale, group.items.length)}
                        </p>
                      </div>
                      <span className="ms-auto h-px flex-1 bg-gradient-to-r from-gold-brand/40 to-transparent" />
                    </div>

                    {/* Accordion */}
                    <Card className="overflow-hidden p-0">
                      <div className="px-5">
                        <Accordion type="single" collapsible className="w-full">
                          {group.items.map((f) => (
                            <AccordionItem
                              key={f.id}
                              value={f.id}
                              className="border-border/80 last:border-b-0"
                            >
                              <AccordionTrigger className="items-start py-5 text-start hover:no-underline">
                                <span className="flex flex-1 items-start gap-3 pe-2">
                                  <span
                                    className={cn(
                                      "mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[10px] font-bold",
                                      meta.chip
                                    )}
                                    aria-hidden
                                  >
                                    ?
                                  </span>
                                  <span className="text-sm font-semibold text-foreground sm:text-base">
                                    {ml(f.question, locale)}
                                  </span>
                                </span>
                              </AccordionTrigger>
                              <AccordionContent className="ps-9 text-sm leading-relaxed text-muted-foreground">
                                <div className="prose-mura max-w-none pt-1 pb-2">
                                  <ReactMarkdown
                                    components={{
                                      p: ({ children }) => (
                                        <p className="my-1.5 leading-relaxed">{children}</p>
                                      ),
                                      ul: ({ children }) => (
                                        <ul className="my-1.5 list-disc space-y-1 ps-5">
                                          {children}
                                        </ul>
                                      ),
                                      ol: ({ children }) => (
                                        <ol className="my-1.5 list-decimal space-y-1 ps-5">
                                          {children}
                                        </ol>
                                      ),
                                      a: ({ children, href }) => (
                                        <a
                                          href={href}
                                          target="_blank"
                                          rel="noreferrer"
                                          className="text-emerald-600 underline underline-offset-2 hover:text-emerald-700 dark:text-emerald-400"
                                        >
                                          {children}
                                        </a>
                                      ),
                                    }}
                                  >
                                    {ml(f.answer, locale)}
                                  </ReactMarkdown>
                                </div>
                              </AccordionContent>
                            </AccordionItem>
                          ))}
                        </Accordion>
                      </div>
                    </Card>
                  </motion.div>
                );
              })}
            </div>
          </div>
        )}

        {/* Bottom "Still have questions?" CTA */}
        <div className="mt-16">
          <div className="relative overflow-hidden rounded-2xl border border-emerald-500/15 bg-gradient-to-br from-emerald-600 to-emerald-800 p-8 text-center text-white shadow-lg sm:p-12">
            <div className="absolute inset-0 pattern-overlay opacity-30" />
            <div className="pointer-events-none absolute -end-16 -top-16 h-48 w-48 rounded-full bg-amber-400/20 blur-3xl" />
            <div className="pointer-events-none absolute -start-16 -bottom-16 h-48 w-48 rounded-full bg-emerald-400/15 blur-3xl" />
            <div className="relative mx-auto flex max-w-2xl flex-col items-center gap-3">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-white/15">
                <MessageCircle className="h-7 w-7 text-white" />
              </div>
              <h3 className="text-2xl font-extrabold sm:text-3xl">
                {locale === "id"
                  ? "Masih ada pertanyaan?"
                  : locale === "ar"
                  ? "هل ما زال لديك أسئلة؟"
                  : "Still have questions?"}
              </h3>
              <p className="max-w-xl text-sm text-white/85 sm:text-base">
                {t("contact.subtitle")}
              </p>
              <div className="mt-3 flex flex-col gap-3 sm:flex-row">
                <Button
                  variant="secondary"
                  className="bg-gold-brand text-emerald-950 hover:bg-gold-brand/90"
                  onClick={() => go({ name: "contact" })}
                >
                  <MessageCircle className="h-4 w-4" />
                  {t("cta.contact")}
                  <ArrowRight className="ms-1.5 h-4 w-4 flip-rtl" />
                </Button>
                <Button
                  variant="outline"
                  className="border-white/30 bg-white/10 text-white hover:bg-white/20"
                  onClick={() => go({ name: "complaint" })}
                >
                  {t("nav.complaint")}
                </Button>
              </div>

              {/* Contact channels */}
              <div className="mt-5 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs text-white/80">
                <span className="inline-flex items-center gap-1.5">
                  <Phone className="h-3.5 w-3.5" />
                  <span dir="ltr">+62 21 5099 9999</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Mail className="h-3.5 w-3.5" />
                  <span dir="ltr">sekretariat@mura.or.id</span>
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
