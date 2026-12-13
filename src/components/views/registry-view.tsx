"use client";

import { useI18n } from "@/lib/i18n";
import {
  useRegistry,
  useRegistryStats,
  type RegistryItem,
} from "@/lib/api";
import {
  SectionHeading,
  OrnamentDivider,
} from "@/components/shared/section";
import { MemberTypeBadge, StatusBadge } from "@/components/shared/badges";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";
import { motion } from "framer-motion";
import {
  Search,
  MapPin,
  Building2,
  MoonStar,
  Landmark,
  CheckCircle2,
  AlertTriangle,
  Calendar,
  ExternalLink,
  Phone,
  Mail,
  Globe,
  Info,
  ChevronRight,
} from "lucide-react";
import { useState, useEffect, type ComponentType } from "react";
import { cn } from "@/lib/utils";

/* ---------------------------------------------------------------- helpers */

/** Locale-branched literal label (for strings without dedicated i18n keys). */
function useL() {
  const { locale } = useI18n();
  return (id: string, en: string, ar: string) =>
    locale === "id" ? id : locale === "ar" ? ar : en;
}

type IconType = ComponentType<{ className?: string }>;

/* ----------------------------------------------------------------- pieces */

function StatCard({
  icon: Icon,
  label,
  value,
  loading,
  accent,
  delay,
}: {
  icon: IconType;
  label: string;
  value: number;
  loading: boolean;
  accent: string;
  delay: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay }}
    >
      <Card className="flex items-center gap-3 p-4 sm:gap-4 sm:p-5">
        <div
          className={cn(
            "flex h-11 w-11 shrink-0 items-center justify-center rounded-xl sm:h-12 sm:w-12",
            accent
          )}
        >
          <Icon className="h-5 w-5 sm:h-6 sm:w-6" />
        </div>
        <div className="min-w-0 flex-1">
          {loading ? (
            <Skeleton className="h-7 w-16" />
          ) : (
            <div className="text-2xl font-extrabold tabular-nums text-foreground sm:text-3xl">
              {value.toLocaleString()}
            </div>
          )}
          <p className="mt-0.5 truncate text-xs text-muted-foreground sm:text-sm">
            {label}
          </p>
        </div>
      </Card>
    </motion.div>
  );
}

function FilterSelect({
  label,
  value,
  onValueChange,
  width = "sm:w-[150px]",
  children,
}: {
  label: string;
  value: string;
  onValueChange: (v: string) => void;
  width?: string;
  children: React.ReactNode;
}) {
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

function MuraMemberBadge({
  isMember,
  label,
}: {
  isMember: boolean;
  label: string;
}) {
  return isMember ? (
    <Badge
      variant="outline"
      className="gap-1 border-emerald-500/40 bg-emerald-500/10 font-semibold text-emerald-700 dark:text-emerald-400"
    >
      <CheckCircle2 className="h-3.5 w-3.5" />
      {label}
    </Badge>
  ) : (
    <Badge
      variant="outline"
      className="gap-1.5 border-zinc-400/30 bg-zinc-400/10 font-medium text-zinc-500 dark:text-zinc-400"
    >
      <span className="h-1.5 w-1.5 rounded-full bg-zinc-400" />
      {label}
    </Badge>
  );
}

function DetailRow({
  icon: Icon,
  label,
  value,
  href,
}: {
  icon: IconType;
  label: string;
  value: string | null;
  href?: string;
}) {
  if (!value) return null;
  return (
    <div className="flex items-start gap-3 py-2.5">
      <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
        <Icon className="h-4 w-4" />
      </div>
      <div className="min-w-0 flex-1">
        <p className="text-xs text-muted-foreground">{label}</p>
        {href ? (
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="block break-all text-sm font-medium text-foreground hover:text-emerald-600 dark:hover:text-emerald-400"
            dir="ltr"
          >
            {value}
          </a>
        ) : (
          <p className="break-words text-sm font-medium text-foreground">
            {value}
          </p>
        )}
      </div>
    </div>
  );
}

function TableSkeleton() {
  return (
    <Card className="hidden overflow-hidden p-0 md:block">
      <div className="flex gap-4 border-b bg-muted/30 px-4 py-3">
        {Array.from({ length: 7 }).map((_, i) => (
          <Skeleton key={i} className="h-3.5 flex-1" />
        ))}
      </div>
      <div className="divide-y">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="flex items-center gap-4 px-4 py-4">
            <Skeleton className="h-4 w-40" />
            <Skeleton className="h-5 w-14" />
            <Skeleton className="h-4 w-24" />
            <Skeleton className="h-4 w-32" />
            <Skeleton className="h-4 w-12" />
            <Skeleton className="h-5 w-16" />
            <Skeleton className="h-5 w-24" />
          </div>
        ))}
      </div>
    </Card>
  );
}

function MobileCardSkeleton() {
  return (
    <Card className="p-4">
      <div className="flex items-start justify-between gap-2">
        <Skeleton className="h-5 w-32" />
        <Skeleton className="h-5 w-14" />
      </div>
      <Skeleton className="mt-3 h-3.5 w-24" />
      <Skeleton className="mt-2 h-3.5 w-40" />
      <div className="mt-3 flex gap-2">
        <Skeleton className="h-5 w-16" />
        <Skeleton className="h-5 w-20" />
      </div>
    </Card>
  );
}

/* ---------------------------------------------------- mobile registry card */

function RegistryMobileCard({
  item,
  index,
  t,
  l,
  muraYesLabel,
  muraNoLabel,
  onClick,
}: {
  item: RegistryItem;
  index: number;
  t: (k: string) => string;
  l: (id: string, en: string, ar: string) => string;
  muraYesLabel: string;
  muraNoLabel: string;
  onClick: () => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25, delay: Math.min(index * 0.04, 0.3) }}
    >
      <Card
        className="cursor-pointer p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-emerald-500/30 hover:shadow-md"
        onClick={onClick}
      >
        <div className="flex items-start justify-between gap-2">
          <h3 className="line-clamp-2 flex-1 text-sm font-bold text-foreground">
            {item.name}
          </h3>
          <MemberTypeBadge type={item.type} />
        </div>

        {/* Location */}
        <div className="mt-2 flex items-center gap-1.5 text-xs text-muted-foreground">
          <MapPin className="h-3.5 w-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" />
          <span className="truncate">
            {[item.city, item.province].filter(Boolean).join(", ") || "—"}
          </span>
        </div>

        {/* License + Year */}
        <div className="mt-2 flex flex-wrap items-center gap-2 text-xs">
          {item.licenseNumber && (
            <span className="inline-flex items-center gap-1 rounded-md border border-emerald-500/20 bg-emerald-500/5 px-1.5 py-0.5 font-medium text-foreground">
              <span className="text-muted-foreground">
                {t("registry.license")}
              </span>{" "}
              <span className="font-mono">{item.licenseNumber}</span>
            </span>
          )}
          {item.licenseYear && (
            <span className="inline-flex items-center gap-1 text-muted-foreground">
              <Calendar className="h-3 w-3" />
              {item.licenseYear}
            </span>
          )}
        </div>

        {/* Bottom row */}
        <div className="mt-3 flex items-center justify-between gap-2">
          <StatusBadge status={item.status} t={t} />
          <MuraMemberBadge
            isMember={item.isMuraMember}
            label={item.isMuraMember ? muraYesLabel : muraNoLabel}
          />
        </div>
      </Card>
    </motion.div>
  );
}

/* --------------------------------------------------------- desktop row */

function RegistryDesktopRow({
  item,
  t,
  muraYesLabel,
  muraNoLabel,
  onClick,
}: {
  item: RegistryItem;
  t: (k: string) => string;
  muraYesLabel: string;
  muraNoLabel: string;
  onClick: () => void;
}) {
  return (
    <TableRow
      onClick={onClick}
      className="cursor-pointer transition-colors hover:bg-emerald-500/5"
    >
      <TableCell className="ps-4 py-3">
        <div className="flex items-center gap-2">
          <span className="line-clamp-1 max-w-[220px] font-bold text-foreground">
            {item.name}
          </span>
        </div>
      </TableCell>
      <TableCell className="py-3">
        <MemberTypeBadge type={item.type} />
      </TableCell>
      <TableCell className="py-3">
        {item.licenseNumber ? (
          <span className="font-mono text-xs text-foreground">
            {item.licenseNumber}
          </span>
        ) : (
          <span className="text-muted-foreground">—</span>
        )}
      </TableCell>
      <TableCell className="py-3">
        <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
          <MapPin className="h-3.5 w-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" />
          <span className="line-clamp-1 max-w-[180px]">
            {[item.city, item.province].filter(Boolean).join(", ") || "—"}
          </span>
        </div>
      </TableCell>
      <TableCell className="py-3 text-sm tabular-nums text-foreground">
        {item.licenseYear ?? "—"}
      </TableCell>
      <TableCell className="py-3">
        <StatusBadge status={item.status} t={t} />
      </TableCell>
      <TableCell className="py-3 pe-4">
        <div className="flex items-center justify-between gap-2">
          <MuraMemberBadge
            isMember={item.isMuraMember}
            label={item.isMuraMember ? muraYesLabel : muraNoLabel}
          />
          <ChevronRight className="h-4 w-4 shrink-0 text-muted-foreground flip-rtl" />
        </div>
      </TableCell>
    </TableRow>
  );
}

/* ----------------------------------------------------------------- view */

export function RegistryView() {
  const { t, dir } = useI18n();
  const l = useL();

  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [type, setType] = useState("all");
  const [province, setProvince] = useState("all");
  const [status, setStatus] = useState("all");
  const [selected, setSelected] = useState<RegistryItem | null>(null);

  const { data: items, isLoading } = useRegistry({
    type,
    province,
    status,
    search: debouncedSearch,
  });
  const { data: stats, isLoading: statsLoading } = useRegistryStats();

  // Debounce search 300ms
  useEffect(() => {
    const timer = setTimeout(() => setDebouncedSearch(search.trim()), 300);
    return () => clearTimeout(timer);
  }, [search]);

  // Provinces derived from currently filtered data
  const provinces = items
    ? Array.from(
        new Set(items.map((it) => it.province).filter(Boolean) as string[])
      ).sort()
    : [];

  // Top 10 provinces by count
  const topProvinces = (stats?.byProvince ?? [])
    .slice()
    .sort((a, b) => b.count - a.count)
    .slice(0, 10);
  const maxProvinceCount = topProvinces[0]?.count ?? 0;

  const resetFilters = () => {
    setSearch("");
    setType("all");
    setProvince("all");
    setStatus("all");
  };
  const hasActiveFilters =
    !!search || type !== "all" || province !== "all" || status !== "all";

  const muraYesLabel = t("registry.viewMura");
  const muraNoLabel = t("registry.notMura");

  return (
    <div dir={dir} className="flex flex-col">
      {/* ---------- Hero header band ---------- */}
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
            tag={t("registry.tag")}
            title={t("registry.title")}
            subtitle={t("registry.subtitle")}
          />
        </div>
      </section>

      {/* ---------- Important note banner ---------- */}
      <div className="container mx-auto px-4 pt-6 sm:pt-8">
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
        >
          <Card className="border-amber-500/40 bg-amber-50/80 dark:bg-amber-950/20">
            <div className="flex items-start gap-3 p-4 sm:p-5">
              <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-amber-500/20 text-amber-600 dark:text-amber-400">
                <AlertTriangle className="h-5 w-5" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-bold text-amber-800 dark:text-amber-300 sm:text-base">
                  {t("registry.note.title")}
                </p>
                <p className="mt-1 text-sm leading-relaxed text-amber-900/80 dark:text-amber-200/70">
                  {t("registry.note.desc")}
                </p>
              </div>
            </div>
          </Card>
        </motion.div>
      </div>

      {/* ---------- Stats row ---------- */}
      <div className="container mx-auto px-4 py-6 sm:py-8">
        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          <StatCard
            icon={Building2}
            label={t("registry.total")}
            value={stats?.total ?? 0}
            loading={statsLoading}
            accent="bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
            delay={0}
          />
          <StatCard
            icon={MoonStar}
            label="PPIU"
            value={stats?.ppiu ?? 0}
            loading={statsLoading}
            accent="bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
            delay={0.06}
          />
          <StatCard
            icon={Landmark}
            label="PIHK"
            value={stats?.pihk ?? 0}
            loading={statsLoading}
            accent="bg-amber-500/10 text-amber-600 dark:text-amber-400"
            delay={0.12}
          />
          <StatCard
            icon={CheckCircle2}
            label={t("registry.active")}
            value={stats?.active ?? 0}
            loading={statsLoading}
            accent="bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
            delay={0.18}
          />
        </div>
      </div>

      {/* ---------- Sticky filter bar ---------- */}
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
                  placeholder={t("registry.search")}
                  className="ps-9"
                  aria-label={t("common.search")}
                />
              </div>

              {/* Type filter */}
              <FilterSelect
                label={t("registry.filter.type")}
                value={type}
                onValueChange={setType}
                width="sm:w-[140px]"
              >
                <SelectItem value="all">{t("members.all")}</SelectItem>
                <SelectItem value="PPIU">PPIU</SelectItem>
                <SelectItem value="PIHK">PIHK</SelectItem>
              </FilterSelect>

              {/* Province filter */}
              <FilterSelect
                label={t("registry.filter.province")}
                value={province}
                onValueChange={setProvince}
                width="sm:w-[170px]"
              >
                <SelectItem value="all">{t("members.all")}</SelectItem>
                {provinces.map((p) => (
                  <SelectItem key={p} value={p}>
                    {p}
                  </SelectItem>
                ))}
              </FilterSelect>

              {/* Status filter */}
              <FilterSelect
                label={t("registry.filter.status")}
                value={status}
                onValueChange={setStatus}
                width="sm:w-[140px]"
              >
                <SelectItem value="all">{t("members.all")}</SelectItem>
                <SelectItem value="active">{t("members.active")}</SelectItem>
                <SelectItem value="suspended">
                  {t("members.suspended")}
                </SelectItem>
                <SelectItem value="revoked">
                  {l("Dicabut", "Revoked", "ملغى")}
                </SelectItem>
                <SelectItem value="expired">
                  {l("Kedaluwarsa", "Expired", "منتهي")}
                </SelectItem>
              </FilterSelect>

              {/* Result count */}
              <div className="ms-auto whitespace-nowrap text-sm text-muted-foreground">
                <span className="font-semibold text-foreground">
                  {items?.length ?? 0}
                </span>{" "}
                {t("common.results")}
              </div>
            </div>
          </Card>
        </div>
      </div>

      {/* ---------- Registry table/list ---------- */}
      <div className="container mx-auto px-4 py-8 sm:py-10">
        {isLoading ? (
          <>
            <TableSkeleton />
            <div className="mt-4 grid gap-3 md:hidden">
              {Array.from({ length: 4 }).map((_, i) => (
                <MobileCardSkeleton key={i} />
              ))}
            </div>
          </>
        ) : !items || items.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <div className="mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-emerald-500/10">
              <Building2 className="h-10 w-10 text-emerald-600 dark:text-emerald-400" />
            </div>
            <p className="max-w-md text-lg text-muted-foreground">
              {t("members.empty")}
            </p>
            {hasActiveFilters && (
              <Button
                variant="outline"
                className="mt-5"
                onClick={resetFilters}
              >
                {t("common.retry")}
              </Button>
            )}
          </div>
        ) : (
          <>
            {/* Desktop table */}
            <Card className="hidden overflow-hidden p-0 md:block">
              <ScrollArea className="max-h-[640px] scroll-emerald">
                <Table>
                  <TableHeader className="sticky top-0 z-10 bg-muted/70 backdrop-blur">
                    <TableRow className="hover:bg-transparent">
                      <TableHead className="ps-4 text-xs uppercase tracking-wide">
                        {l("Penyelenggara", "Organizer", "المنظم")}
                      </TableHead>
                      <TableHead className="text-xs uppercase tracking-wide">
                        {t("registry.filter.type")}
                      </TableHead>
                      <TableHead className="text-xs uppercase tracking-wide">
                        {t("registry.license")}
                      </TableHead>
                      <TableHead className="text-xs uppercase tracking-wide">
                        {l("Lokasi", "Location", "الموقع")}
                      </TableHead>
                      <TableHead className="text-xs uppercase tracking-wide">
                        {t("registry.year")}
                      </TableHead>
                      <TableHead className="text-xs uppercase tracking-wide">
                        {t("registry.filter.status")}
                      </TableHead>
                      <TableHead className="pe-4 text-xs uppercase tracking-wide">
                        MURA
                      </TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {items.map((it) => (
                      <RegistryDesktopRow
                        key={it.id}
                        item={it}
                        t={t}
                        muraYesLabel={muraYesLabel}
                        muraNoLabel={muraNoLabel}
                        onClick={() => setSelected(it)}
                      />
                    ))}
                  </TableBody>
                </Table>
              </ScrollArea>
            </Card>

            {/* Mobile cards */}
            <div className="grid gap-3 md:hidden">
              {items.map((it, i) => (
                <RegistryMobileCard
                  key={it.id}
                  item={it}
                  index={i}
                  t={t}
                  l={l}
                  muraYesLabel={muraYesLabel}
                  muraNoLabel={muraNoLabel}
                  onClick={() => setSelected(it)}
                />
              ))}
            </div>
          </>
        )}
      </div>

      {/* ---------- By province ---------- */}
      {topProvinces.length > 0 && (
        <div className="container mx-auto px-4 pb-8 sm:pb-10">
          <OrnamentDivider className="mb-6" />
          <SectionHeading
            tag={t("registry.tag")}
            title={t("registry.byProvince")}
            align="start"
            className="mb-6"
          />
          <Card className="p-5 sm:p-6">
            <div className="space-y-3">
              {topProvinces.map((p, i) => {
                const pct =
                  maxProvinceCount > 0
                    ? Math.max((p.count / maxProvinceCount) * 100, 6)
                    : 0;
                return (
                  <motion.div
                    key={p.province}
                    initial={{ opacity: 0, x: -8 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.3,
                      delay: Math.min(i * 0.05, 0.4),
                    }}
                    className="flex items-center gap-3"
                  >
                    <div className="w-24 shrink-0 truncate text-xs font-medium text-foreground sm:w-44 sm:text-sm">
                      {p.province}
                    </div>
                    <div className="relative h-7 flex-1 overflow-hidden rounded-md bg-muted">
                      <div
                        className="absolute inset-y-0 start-0 rounded-md bg-gradient-to-r from-emerald-600 to-emerald-400"
                        style={{ width: `${pct}%` }}
                      />
                      <div className="absolute inset-0 flex items-center justify-end pe-3 text-xs font-bold text-emerald-50 mix-blend-difference">
                        {p.count}
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </Card>
        </div>
      )}

      {/* ---------- Footer note ---------- */}
      <div className="container mx-auto px-4 pb-12">
        <Card className="border-muted bg-muted/30 p-4 sm:p-5">
          <div className="flex items-start gap-3">
            <Info className="mt-0.5 h-5 w-5 shrink-0 text-muted-foreground" />
            <div className="space-y-1">
              <p className="text-xs font-semibold text-foreground sm:text-sm">
                {t("registry.dataSource")}
              </p>
              <p className="text-xs text-muted-foreground">
                {t("registry.disclaimer")}
              </p>
            </div>
          </div>
        </Card>
      </div>

      {/* ---------- Details dialog ---------- */}
      <Dialog
        open={!!selected}
        onOpenChange={(o) => !o && setSelected(null)}
      >
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 pr-8">
              <Building2 className="h-5 w-5 shrink-0 text-emerald-600 dark:text-emerald-400" />
              <span className="line-clamp-1">{selected?.name}</span>
            </DialogTitle>
          </DialogHeader>
          {selected && (
            <div className="space-y-1">
              {/* Badges row */}
              <div className="flex flex-wrap gap-2 py-2">
                <MemberTypeBadge type={selected.type} />
                <StatusBadge status={selected.status} t={t} />
                <MuraMemberBadge
                  isMember={selected.isMuraMember}
                  label={
                    selected.isMuraMember ? muraYesLabel : muraNoLabel
                  }
                />
              </div>

              {/* License + year */}
              <div className="grid grid-cols-2 gap-3 py-2">
                <div className="rounded-lg border border-emerald-500/20 bg-emerald-500/5 p-3">
                  <p className="text-xs text-muted-foreground">
                    {t("registry.license")}
                  </p>
                  <p className="mt-0.5 font-semibold text-foreground">
                    {selected.licenseNumber ?? "—"}
                  </p>
                </div>
                <div className="rounded-lg border border-amber-500/20 bg-amber-500/5 p-3">
                  <p className="text-xs text-muted-foreground">
                    {t("registry.year")}
                  </p>
                  <p className="mt-0.5 font-semibold text-foreground">
                    {selected.licenseYear ?? "—"}
                  </p>
                </div>
              </div>

              {/* Contact rows */}
              <div className="divide-y">
                {selected.address && (
                  <DetailRow
                    icon={MapPin}
                    label={l("Alamat", "Address", "العنوان")}
                    value={selected.address}
                  />
                )}
                {selected.phone && (
                  <DetailRow
                    icon={Phone}
                    label={l("Telepon", "Phone", "هاتف")}
                    value={selected.phone}
                    href={`tel:${selected.phone}`}
                  />
                )}
                {selected.email && (
                  <DetailRow
                    icon={Mail}
                    label={l("Email", "Email", "البريد")}
                    value={selected.email}
                    href={`mailto:${selected.email}`}
                  />
                )}
                {selected.website && (
                  <DetailRow
                    icon={Globe}
                    label={l("Website", "Website", "الموقع الإلكتروني")}
                    value={selected.website}
                    href={
                      selected.website.startsWith("http")
                        ? selected.website
                        : `https://${selected.website}`
                    }
                  />
                )}
              </div>

              {/* Source */}
              {selected.source && (
                <div className="mt-3 flex items-start gap-2 rounded-lg bg-muted/50 p-3 text-xs text-muted-foreground">
                  <ExternalLink className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                  <span>
                    <span className="font-medium">
                      {t("registry.source")}:
                    </span>{" "}
                    {selected.source}
                  </span>
                </div>
              )}
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
