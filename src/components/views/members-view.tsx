"use client";

import { useEffect, useState, type ComponentType } from "react";
import { useI18n } from "@/lib/i18n";
import { useNav } from "@/lib/nav-store";
import { useMembers, useProvinces, type Member } from "@/lib/api";
import { SectionHeading } from "@/components/shared/section";
import { MemberTypeBadge, StatusBadge } from "@/components/shared/badges";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { motion } from "framer-motion";
import {
  Star,
  Search,
  MapPin,
  ArrowRight,
  BadgeCheck,
  Users,
} from "lucide-react";
import { cn } from "@/lib/utils";

const typeBg: Record<string, string> = {
  PPIU: "bg-gradient-to-br from-emerald-500 to-emerald-700",
  PIHK: "bg-gradient-to-br from-amber-500 to-amber-700",
  BPW: "bg-gradient-to-br from-teal-500 to-teal-700",
};

function getInitials(name: string): string {
  const words = name
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2);
  return words.map((w) => w[0]?.toUpperCase() ?? "").join("");
}

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-1.5" dir="ltr">
      <div className="flex" aria-hidden>
        {[1, 2, 3, 4, 5].map((i) => (
          <Star
            key={i}
            className={cn(
              "h-3.5 w-3.5",
              i <= Math.round(rating)
                ? "fill-amber-400 text-amber-400"
                : "fill-muted-foreground/20 text-muted-foreground/20"
            )}
          />
        ))}
      </div>
      <span className="text-xs font-semibold text-foreground">
        {rating.toFixed(1)}
      </span>
    </div>
  );
}

function MemberCardSkeleton() {
  return (
    <Card className="h-full p-5">
      <div className="flex items-start gap-3">
        <Skeleton className="h-14 w-14 rounded-xl" />
        <div className="flex flex-col gap-2">
          <Skeleton className="h-5 w-16" />
          <Skeleton className="h-5 w-20" />
        </div>
      </div>
      <Skeleton className="mt-4 h-5 w-3/4" />
      <Skeleton className="mt-2 h-4 w-1/2" />
      <Skeleton className="mt-3 h-4 w-24" />
      <Skeleton className="mt-4 h-9 w-full" />
    </Card>
  );
}

interface FilterSelectProps {
  label: string;
  value: string;
  onValueChange: (v: string) => void;
  width?: string;
  children: React.ReactNode;
}

function FilterSelect({
  label,
  value,
  onValueChange,
  width = "sm:w-[150px]",
  children,
}: FilterSelectProps) {
  return (
    <div className="flex items-center gap-2">
      <span className="hidden text-xs font-medium whitespace-nowrap text-muted-foreground sm:inline">
        {label}
      </span>
      <Select value={value} onValueChange={onValueChange}>
        <SelectTrigger
          className={cn("w-full", width)}
          aria-label={label}
        >
          <SelectValue />
        </SelectTrigger>
        <SelectContent>{children}</SelectContent>
      </Select>
    </div>
  );
}

export function MembersView() {
  const { t, dir } = useI18n();
  const { go } = useNav();
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [type, setType] = useState("all");
  const [province, setProvince] = useState("all");
  const [status, setStatus] = useState("all");

  const { data: members, isLoading } = useMembers({
    type,
    province,
    status,
    search: debouncedSearch,
  });
  const { data: provinces } = useProvinces();

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedSearch(search.trim()), 300);
    return () => clearTimeout(timer);
  }, [search]);

  const resetFilters = () => {
    setSearch("");
    setType("all");
    setProvince("all");
    setStatus("all");
  };

  const hasActiveFilters =
    !!search || type !== "all" || province !== "all" || status !== "all";

  return (
    <div dir={dir}>
      {/* Hero header band */}
      <section className="relative overflow-hidden bg-gradient-emerald text-white">
        <div className="absolute inset-0 pattern-overlay opacity-30" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/30" />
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
            tag={t("members.tag")}
            title={t("members.title")}
            subtitle={t("members.subtitle")}
          />
        </div>
      </section>

      {/* Sticky filter bar */}
      <div className="sticky top-16 z-30 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80">
        <div className="container mx-auto px-4 py-3">
          <Card className="gap-0 p-3 shadow-sm sm:p-4">
            <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:gap-3">
              {/* Search */}
              <div className="relative min-w-0 flex-1">
                <Search className="pointer-events-none absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder={t("members.search")}
                  className="ps-9"
                  aria-label={t("common.search")}
                />
              </div>

              {/* Type filter */}
              <FilterSelect
                label={t("members.filter.type")}
                value={type}
                onValueChange={setType}
                width="sm:w-[150px]"
              >
                <SelectItem value="all">{t("members.all")}</SelectItem>
                <SelectItem value="PPIU">PPIU</SelectItem>
                <SelectItem value="PIHK">PIHK</SelectItem>
                <SelectItem value="BPW">BPW</SelectItem>
              </FilterSelect>

              {/* Province filter */}
              <FilterSelect
                label={t("members.filter.province")}
                value={province}
                onValueChange={setProvince}
                width="sm:w-[170px]"
              >
                <SelectItem value="all">{t("members.all")}</SelectItem>
                {provinces?.map((p) => (
                  <SelectItem key={p} value={p}>
                    {p}
                  </SelectItem>
                ))}
              </FilterSelect>

              {/* Status filter */}
              <FilterSelect
                label={t("members.filter.status")}
                value={status}
                onValueChange={setStatus}
                width="sm:w-[140px]"
              >
                <SelectItem value="all">{t("members.all")}</SelectItem>
                <SelectItem value="active">{t("members.active")}</SelectItem>
                <SelectItem value="suspended">
                  {t("members.suspended")}
                </SelectItem>
                <SelectItem value="inactive">
                  {t("members.inactive")}
                </SelectItem>
              </FilterSelect>

              {/* Result count */}
              <div className="ms-auto whitespace-nowrap text-sm text-muted-foreground">
                <span className="font-semibold text-foreground">
                  {members?.length ?? 0}
                </span>{" "}
                {t("common.results")}
              </div>
            </div>
          </Card>
        </div>
      </div>

      {/* Grid */}
      <div className="container mx-auto px-4 py-8 sm:py-10">
        {isLoading ? (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, i) => (
              <MemberCardSkeleton key={i} />
            ))}
          </div>
        ) : !members || members.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <div className="mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-emerald-500/10">
              <Users className="h-10 w-10 text-emerald-600 dark:text-emerald-400" />
            </div>
            <p className="max-w-md text-lg text-muted-foreground">
              {t("members.empty")}
            </p>
            {hasActiveFilters && (
              <Button variant="outline" className="mt-5" onClick={resetFilters}>
                {t("common.retry")}
              </Button>
            )}
          </div>
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {members.map((m: Member, i: number) => (
              <motion.div
                key={m.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: Math.min(i * 0.04, 0.4) }}
                className="h-full"
              >
                <Card className="group flex h-full flex-col p-5 transition-all duration-300 hover:-translate-y-1 hover:border-emerald-500/30 hover:shadow-xl">
                  {/* Top: logo + badges */}
                  <div className="flex items-start justify-between gap-3">
                    {m.logo ? (
                      <img
                        src={m.logo}
                        alt={m.name}
                        className="h-14 w-14 shrink-0 rounded-xl object-cover ring-1 ring-border"
                      />
                    ) : (
                      <div
                        className={cn(
                          "flex h-14 w-14 shrink-0 items-center justify-center rounded-xl text-lg font-bold text-white shadow-sm",
                          typeBg[m.type] ?? typeBg.PPIU
                        )}
                        aria-hidden
                      >
                        {getInitials(m.name)}
                      </div>
                    )}
                    <div className="flex flex-wrap justify-end gap-1.5">
                      <MemberTypeBadge type={m.type} />
                      <StatusBadge status={m.status} t={t} />
                    </div>
                  </div>

                  {/* Name */}
                  <h3 className="mt-4 line-clamp-1 text-lg font-bold text-foreground">
                    {m.name}
                  </h3>

                  {/* Location */}
                  <div className="mt-1.5 flex items-center gap-1.5 text-sm text-muted-foreground">
                    <MapPin className="h-3.5 w-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                    <span className="truncate">
                      {[m.city, m.province].filter(Boolean).join(", ") || "—"}
                    </span>
                  </div>

                  {/* Rating */}
                  <div className="mt-3">
                    <StarRating rating={m.rating} />
                  </div>

                  {/* License */}
                  {m.licenseNumber && (
                    <div className="mt-3 inline-flex items-center gap-1.5 self-start rounded-md border border-emerald-500/20 bg-emerald-500/5 px-2 py-1 text-xs">
                      <BadgeCheck className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                      <span className="text-muted-foreground">
                        {t("members.license")}:
                      </span>
                      <span className="font-semibold text-foreground">
                        {m.licenseNumber}
                      </span>
                    </div>
                  )}

                  {/* Spacer pushes button to bottom */}
                  <div className="flex-1" />

                  {/* CTA */}
                  <Button
                    className="mt-4 w-full"
                    onClick={() => go({ name: "member", id: m.id })}
                  >
                    {t("cta.learnMore")}
                    <ArrowRight className="ms-1.5 h-4 w-4 flip-rtl" />
                  </Button>
                </Card>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
