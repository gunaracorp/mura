"use client";

import { useNews } from "@/lib/api";
import { useI18n, ml } from "@/lib/i18n";
import { useNav } from "@/lib/nav-store";
import { SectionHeading } from "@/components/shared/section";
import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import { CalendarDays, ArrowRight, Newspaper } from "lucide-react";
import { motion } from "framer-motion";
import { useState } from "react";

export function NewsView() {
  const { t, locale, dir } = useI18n();
  const { go } = useNav();
  const { data: news, isLoading } = useNews(30);
  const [category, setCategory] = useState("all");

  const categories = news
    ? Array.from(new Set(news.map((n) => n.category)))
    : [];

  const filtered = news?.filter((n) => category === "all" || n.category === category) ?? [];

  return (
    <div dir={dir}>
      <section className="relative overflow-hidden border-b border-border bg-gradient-to-b from-emerald-500/5 to-background">
        <div className="pattern-overlay absolute inset-0 opacity-60" />
        <div className="container mx-auto px-4 py-16 text-center">
          <SectionHeading tag={t("news.tag")} title={t("news.title")} subtitle={t("news.subtitle")} />
        </div>
      </section>

      <section className="container mx-auto px-4 py-12">
        {/* Category filter */}
        {categories.length > 0 && (
          <div className="mb-8 flex flex-wrap items-center gap-2">
            <button
              onClick={() => setCategory("all")}
              className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
                category === "all" ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground hover:bg-accent"
              }`}
            >
              {t("members.all")}
            </button>
            {categories.map((c) => (
              <button
                key={c}
                onClick={() => setCategory(c)}
                className={`rounded-full px-4 py-1.5 text-sm font-medium capitalize transition-colors ${
                  category === c ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground hover:bg-accent"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        )}

        {isLoading ? (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, i) => (
              <Skeleton key={i} className="h-80 w-full rounded-xl" />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div className="py-16 text-center">
            <Newspaper className="mx-auto h-12 w-12 text-muted-foreground" />
            <p className="mt-4 text-muted-foreground">{t("members.empty")}</p>
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((article, i) => (
              <motion.div
                key={article.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: Math.min(i * 0.05, 0.3) }}
              >
                <Card
                  className="group h-full cursor-pointer overflow-hidden p-0 transition-all hover:shadow-xl hover:-translate-y-1"
                  onClick={() => go({ name: "article", slug: article.slug })}
                >
                  {article.coverImage && (
                    <div className="relative aspect-[16/10] overflow-hidden">
                      <img
                        src={article.coverImage}
                        alt={ml(article.title, locale)}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <Badge className="absolute start-3 top-3 capitalize">{article.category}</Badge>
                    </div>
                  )}
                  <div className="p-5">
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <CalendarDays className="h-3.5 w-3.5" />
                      {new Date(article.publishedAt).toLocaleDateString(locale === "ar" ? "ar" : "id-ID", {
                        year: "numeric",
                        month: "short",
                        day: "numeric",
                      })}
                    </div>
                    <h3 className="mt-2 line-clamp-2 font-bold leading-snug text-foreground">
                      {ml(article.title, locale)}
                    </h3>
                    <p className="mt-2 line-clamp-2 text-sm text-muted-foreground">
                      {ml(article.excerpt, locale)}
                    </p>
                    <div className="mt-4 flex items-center gap-1.5 text-sm font-semibold text-primary">
                      {t("cta.readMore")}
                      <ArrowRight className="h-4 w-4 flip-rtl" />
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
