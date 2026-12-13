"use client";

import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

const typeConfig: Record<string, { label: string; className: string; dot: string }> = {
  PPIU: {
    label: "PPIU",
    className: "border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400",
    dot: "bg-emerald-500",
  },
  PIHK: {
    label: "PIHK",
    className: "border-amber-500/30 bg-amber-500/10 text-amber-700 dark:text-amber-400",
    dot: "bg-amber-500",
  },
  BPW: {
    label: "BPW",
    className: "border-teal-500/30 bg-teal-500/10 text-teal-700 dark:text-teal-400",
    dot: "bg-teal-500",
  },
};

export function MemberTypeBadge({ type, className }: { type: string; className?: string }) {
  const cfg = typeConfig[type] ?? typeConfig.PPIU;
  return (
    <Badge variant="outline" className={cn("gap-1.5 font-semibold", cfg.className, className)}>
      <span className={cn("h-1.5 w-1.5 rounded-full", cfg.dot)} />
      {cfg.label}
    </Badge>
  );
}

export function StatusBadge({ status, t }: { status: string; t: (k: string) => string }) {
  const map: Record<string, string> = {
    active: "border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400",
    suspended: "border-red-500/30 bg-red-500/10 text-red-700 dark:text-red-400",
    inactive: "border-zinc-500/30 bg-zinc-500/10 text-zinc-600 dark:text-zinc-400",
  };
  const labelMap: Record<string, string> = {
    active: t("members.active"),
    suspended: t("members.suspended"),
    inactive: t("members.inactive"),
  };
  return (
    <Badge variant="outline" className={cn("font-medium", map[status] ?? map.inactive)}>
      {labelMap[status] ?? status}
    </Badge>
  );
}
