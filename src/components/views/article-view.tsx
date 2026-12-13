"use client";

import { useArticle, useRelatedNews } from "@/lib/api";
import { useI18n, ml } from "@/lib/i18n";
import { useNav } from "@/lib/nav-store";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { OrnamentDivider } from "@/components/shared/section";
import ReactMarkdown from "react-markdown";
import { ArrowLeft, CalendarDays, Tag } from "lucide-react";

export function ArticleView({ slug }: { slug: string }) {
  const { data: article, isLoading } = useArticle(slug);
  const { data: related } = useRelatedNews(slug);
  const { locale, dir, t } = useI18n();
  const { go } = useNav();

  if (isLoading) {
    return (
      <div className="container mx-auto max-w-3xl px-4 py-16">
        <Skeleton className="h-80 w-full rounded-xl" />
        <Skeleton className="mt-6 h-10 w-3/4" />
        <Skeleton className="mt-4 h-4 w-full" />
        <Skeleton className="mt-2 h-4 w-5/6" />
      </div>
    );
  }

  if (!article) {
    return (
      <div className="container mx-auto max-w-3xl px-4 py-24 text-center">
        <h1 className="text-2xl font-bold">404</h1>
        <Button onClick={() => go({ name: "news" })} className="mt-6">
          {t("news.back")}
        </Button>
      </div>
    );
  }

  const title = ml(article.title, locale);
  const content = ml(article.content, locale);

  return (
    <article dir={dir}>
      {/* Hero */}
      {article.coverImage && (
        <div className="relative h-[40vh] min-h-[280px] w-full overflow-hidden">
          <img src={article.coverImage} alt={title} className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
          <div className="absolute inset-0 flex items-end">
            <div className="container mx-auto px-4 pb-8">
              <Badge className="mb-3 capitalize">{article.category}</Badge>
              <h1 className="max-w-3xl text-2xl font-extrabold leading-tight text-white sm:text-4xl">
                {title}
              </h1>
              <div className="mt-3 flex items-center gap-2 text-sm text-white/80">
                <CalendarDays className="h-4 w-4" />
                {new Date(article.publishedAt).toLocaleDateString(locale === "ar" ? "ar" : "id-ID", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="container mx-auto max-w-3xl px-4 py-12">
        <Button
          variant="ghost"
          size="sm"
          onClick={() => go({ name: "news" })}
          className="mb-6 gap-1.5 text-muted-foreground"
        >
          <ArrowLeft className="h-4 w-4 flip-rtl" />
          {t("news.back")}
        </Button>

        {!article.coverImage && (
          <header className="mb-8">
            <Badge className="mb-3 capitalize gap-1.5">
              <Tag className="h-3 w-3" />
              {article.category}
            </Badge>
            <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">{title}</h1>
            <div className="mt-3 flex items-center gap-2 text-sm text-muted-foreground">
              <CalendarDays className="h-4 w-4" />
              {new Date(article.publishedAt).toLocaleDateString(locale === "ar" ? "ar" : "id-ID", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </div>
          </header>
        )}

        <p className="mb-8 text-lg font-medium leading-relaxed text-foreground/90">
          {ml(article.excerpt, locale)}
        </p>

        <OrnamentDivider />

        <div className="prose-mura mt-6">
          <ReactMarkdown>{content}</ReactMarkdown>
        </div>

        <div className="mt-12">
          <OrnamentDivider />
        </div>
      </div>

      {/* Related */}
      {related && related.length > 0 && (
        <section className="border-t border-border bg-muted/20">
          <div className="container mx-auto px-4 py-12">
            <h2 className="mb-6 text-xl font-bold">{t("news.related")}</h2>
            <div className="grid gap-4 md:grid-cols-3">
              {related.map((r) => (
                <Card
                  key={r.id}
                  className="group cursor-pointer overflow-hidden p-0 transition-shadow hover:shadow-lg"
                  onClick={() => go({ name: "article", slug: r.slug })}
                >
                  {r.coverImage && (
                    <div className="aspect-[16/10] overflow-hidden">
                      <img
                        src={r.coverImage}
                        alt={ml(r.title, locale)}
                        className="h-full w-full object-cover transition-transform group-hover:scale-105"
                      />
                    </div>
                  )}
                  <div className="p-4">
                    <h3 className="line-clamp-2 font-semibold">{ml(r.title, locale)}</h3>
                    <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">{ml(r.excerpt, locale)}</p>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </section>
      )}
    </article>
  );
}
