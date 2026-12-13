"use client";

import { usePage } from "@/lib/api";
import { useI18n, ml } from "@/lib/i18n";
import { useNav } from "@/lib/nav-store";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import { OrnamentDivider } from "@/components/shared/section";
import ReactMarkdown from "react-markdown";
import { ArrowLeft, CalendarDays, FileText } from "lucide-react";

export function PageView({ slug }: { slug: string }) {
  const { data: page, isLoading } = usePage(slug);
  const { locale, dir, t } = useI18n();
  const { go } = useNav();

  if (isLoading) {
    return (
      <div className="container mx-auto max-w-3xl px-4 py-16">
        <Skeleton className="h-10 w-2/3" />
        <Skeleton className="mt-4 h-4 w-full" />
        <Skeleton className="mt-2 h-4 w-5/6" />
      </div>
    );
  }

  if (!page) {
    return (
      <div className="container mx-auto max-w-3xl px-4 py-24 text-center">
        <FileText className="mx-auto h-12 w-12 text-muted-foreground" />
        <h1 className="mt-4 text-2xl font-bold">404</h1>
        <p className="mt-2 text-muted-foreground">Page not found</p>
        <Button onClick={() => go({ name: "home" })} className="mt-6">
          {t("nav.home")}
        </Button>
      </div>
    );
  }

  const title = ml(page.title, locale);
  const content = ml(page.content, locale);

  return (
    <article dir={dir} className="container mx-auto max-w-3xl px-4 py-12 sm:py-16">
      <Button
        variant="ghost"
        size="sm"
        onClick={() => go({ name: "home" })}
        className="mb-6 gap-1.5 text-muted-foreground"
      >
        <ArrowLeft className="h-4 w-4 flip-rtl" />
        {t("nav.home")}
      </Button>

      <header className="mb-8 text-center">
        <OrnamentDivider />
        <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
          {title}
        </h1>
        {page.excerpt && (
          <p className="mt-3 text-base text-muted-foreground">{ml(page.excerpt, locale)}</p>
        )}
        <div className="mt-4 flex items-center justify-center gap-2 text-xs text-muted-foreground">
          <CalendarDays className="h-3.5 w-3.5" />
          {new Date(page.updatedAt).toLocaleDateString(locale === "ar" ? "ar" : "id-ID", {
            year: "numeric",
            month: "long",
            day: "numeric",
          })}
        </div>
      </header>

      {page.featuredImage && (
        <div className="mb-8 overflow-hidden rounded-xl border border-border">
          <img src={page.featuredImage} alt={title} className="h-full w-full object-cover" />
        </div>
      )}

      <div className="prose-mura">
        <ReactMarkdown>{content}</ReactMarkdown>
      </div>

      <div className="mt-12">
        <OrnamentDivider />
      </div>
    </article>
  );
}
