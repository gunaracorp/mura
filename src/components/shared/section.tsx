"use client";

import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";

export function SectionTag({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={cn("inline-flex items-center gap-2", className)}>
      <span className="h-px w-8 bg-gradient-to-r from-transparent to-gold-brand" />
      <Badge variant="secondary" className="border-gold-brand/30 bg-gold-brand/10 text-accent-foreground font-semibold uppercase tracking-wider text-xs">
        {children}
      </Badge>
      <span className="h-px w-8 bg-gradient-to-l from-transparent to-gold-brand" />
    </div>
  );
}

export function OrnamentDivider({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center justify-center gap-3 py-2", className)}>
      <span className="h-px w-16 bg-gradient-to-r from-transparent to-gold-brand/50" />
      <svg viewBox="0 0 24 24" className="h-5 w-5 text-gold-brand" aria-hidden>
        <path
          d="M12 2 L14 9 L22 12 L14 15 L12 22 L10 15 L2 12 L10 9 Z"
          fill="currentColor"
          opacity="0.9"
        />
      </svg>
      <span className="h-px w-16 bg-gradient-to-l from-transparent to-gold-brand/50" />
    </div>
  );
}

export function SectionHeading({
  tag,
  title,
  subtitle,
  align = "center",
  className,
}: {
  tag?: string;
  title: string;
  subtitle?: string;
  align?: "center" | "start";
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex flex-col gap-3",
        align === "center" ? "items-center text-center" : "items-start text-start",
        className
      )}
    >
      {tag && <SectionTag>{tag}</SectionTag>}
      <h2 className="text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
        {title}
      </h2>
      {subtitle && (
        <p className={cn("text-base text-muted-foreground", align === "center" ? "max-w-2xl" : "max-w-2xl")}>
          {subtitle}
        </p>
      )}
    </div>
  );
}

export function memberTypeColor(type: string) {
  switch (type) {
    case "PPIU":
      return "emerald";
    case "PIHK":
      return "gold";
    case "BPW":
      return "teal";
    default:
      return "emerald";
  }
}
