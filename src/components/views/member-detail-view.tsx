"use client";

import { type ComponentType } from "react";
import { useI18n, ml } from "@/lib/i18n";
import { useNav } from "@/lib/nav-store";
import { useMember } from "@/lib/api";
import { OrnamentDivider } from "@/components/shared/section";
import { MemberTypeBadge, StatusBadge } from "@/components/shared/badges";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Separator } from "@/components/ui/separator";
import { motion } from "framer-motion";
import {
  Star,
  MapPin,
  Phone,
  Mail,
  Globe,
  CalendarDays,
  ArrowLeft,
  BadgeCheck,
  Building2,
  ShieldCheck,
} from "lucide-react";
import { cn } from "@/lib/utils";

type IconType = ComponentType<{ className?: string }>;

const typeBg: Record<string, string> = {
  PPIU: "bg-gradient-to-br from-emerald-500 to-emerald-700",
  PIHK: "bg-gradient-to-br from-amber-500 to-amber-700",
  BPW: "bg-gradient-to-br from-teal-500 to-teal-700",
};

const typeFullKey: Record<string, string> = {
  PPIU: "types.ppiu.full",
  PIHK: "types.pihk.full",
  BPW: "types.bpw.full",
};

function getInitials(name: string): string {
  const words = name
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2);
  return words.map((w) => w[0]?.toUpperCase() ?? "").join("");
}

function formatJoinDate(
  dateStr: string | null,
  locale: "id" | "en" | "ar"
): string {
  if (!dateStr) return "—";
  try {
    return new Date(dateStr).toLocaleDateString(
      locale === "ar" ? "ar" : "id-ID",
      { year: "numeric", month: "long", day: "numeric" }
    );
  } catch {
    return "—";
  }
}

function DetailSkeleton() {
  return (
    <div className="container mx-auto px-4 py-10">
      <Skeleton className="mb-6 h-9 w-32" />
      <Skeleton className="mb-6 h-56 w-full rounded-2xl" />
      <div className="grid gap-6 lg:grid-cols-3">
        <Skeleton className="h-96 rounded-2xl lg:col-span-2" />
        <Skeleton className="h-96 rounded-2xl" />
      </div>
    </div>
  );
}

function InfoRow({
  icon: Icon,
  label,
  value,
}: {
  icon: IconType;
  label: string;
  value: string | null;
}) {
  return (
    <div className="flex items-start gap-3">
      <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
        <Icon className="h-4 w-4" />
      </div>
      <div className="min-w-0">
        <dt className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          {label}
        </dt>
        <dd className="mt-0.5 break-words text-sm font-medium text-foreground">
          {value || "—"}
        </dd>
      </div>
    </div>
  );
}

function ContactItem({
  icon: Icon,
  label,
  value,
  href,
  external,
}: {
  icon: IconType;
  label: string;
  value: string;
  href?: string;
  external?: boolean;
}) {
  const content = (
    <div className="flex items-start gap-3">
      <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
        <Icon className="h-4 w-4" />
      </div>
      <div className="min-w-0 flex-1">
        <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          {label}
        </p>
        <p
          className="mt-0.5 break-all text-sm font-medium text-foreground"
          dir="ltr"
        >
          {value}
        </p>
      </div>
    </div>
  );

  if (href) {
    return (
      <a
        href={href}
        target={external ? "_blank" : undefined}
        rel={external ? "noopener noreferrer" : undefined}
        className="-m-1 block rounded-lg p-1 transition-colors hover:bg-accent/60"
      >
        {content}
      </a>
    );
  }
  return content;
}

export function MemberDetailView({ id }: { id: string }) {
  const { t, locale, dir } = useI18n();
  const { go, back } = useNav();
  const { data: member, isLoading, isError } = useMember(id);

  if (isLoading) return <DetailSkeleton />;

  if (isError || !member) {
    return (
      <div dir={dir} className="container mx-auto px-4 py-20">
        <Card className="mx-auto max-w-lg p-8 text-center">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-destructive/10">
            <Building2 className="h-7 w-7 text-destructive" />
          </div>
          <h2 className="text-xl font-bold text-foreground">
            {t("common.error")}
          </h2>
          <p className="mt-2 text-muted-foreground">Member not found.</p>
          <Button className="mt-5" onClick={() => go({ name: "members" })}>
            <ArrowLeft className="me-1.5 h-4 w-4 flip-rtl" />
            {t("nav.directory")}
          </Button>
        </Card>
      </div>
    );
  }

  const description = ml(member.description, locale);
  const joinDateLabel = formatJoinDate(member.joinDate, locale);
  const locationText = [member.city, member.province]
    .filter(Boolean)
    .join(", ");

  return (
    <div dir={dir}>
      {/* Back button */}
      <div className="container mx-auto px-4 pt-6">
        <Button variant="ghost" size="sm" onClick={() => back()}>
          <ArrowLeft className="me-1.5 h-4 w-4 flip-rtl" />
          {t("nav.directory")}
        </Button>
      </div>

      {/* Header card */}
      <section className="container mx-auto px-4 pb-2 pt-2">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <Card className="overflow-hidden p-0">
            <div className="relative bg-gradient-emerald px-6 py-8 text-white sm:px-10 sm:py-10">
              <div className="absolute inset-0 pattern-overlay opacity-30" />
              <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/20" />
              <div className="relative">
                {/* Top: logo + identity */}
                <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
                  {member.logo ? (
                    <img
                      src={member.logo}
                      alt={member.name}
                      className="h-24 w-24 shrink-0 rounded-2xl object-cover ring-4 ring-white/20"
                    />
                  ) : (
                    <div
                      className={cn(
                        "flex h-24 w-24 shrink-0 items-center justify-center rounded-2xl text-3xl font-bold text-white shadow-lg ring-4 ring-white/20",
                        typeBg[member.type] ?? typeBg.PPIU
                      )}
                      aria-hidden
                    >
                      {getInitials(member.name)}
                    </div>
                  )}
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <MemberTypeBadge
                        type={member.type}
                        className="border-white/30 bg-white/10 text-white [&>span]:bg-white"
                      />
                      <StatusBadge status={member.status} t={t} />
                    </div>
                    <h1 className="mt-2 text-2xl font-extrabold tracking-tight sm:text-3xl">
                      {member.name}
                    </h1>
                    {locationText && (
                      <div className="mt-1.5 flex items-center gap-1.5 text-white/85">
                        <MapPin className="h-4 w-4 shrink-0" />
                        <span>{locationText}</span>
                      </div>
                    )}
                    {/* Rating + join date */}
                    <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2">
                      <div className="flex items-center gap-2" dir="ltr">
                        <div className="flex" aria-hidden>
                          {[1, 2, 3, 4, 5].map((i) => (
                            <Star
                              key={i}
                              className={cn(
                                "h-4 w-4",
                                i <= Math.round(member.rating)
                                  ? "fill-amber-300 text-amber-300"
                                  : "fill-white/20 text-white/20"
                              )}
                            />
                          ))}
                        </div>
                        <span className="text-sm font-semibold">
                          {member.rating.toFixed(1)}
                        </span>
                      </div>
                      {member.joinDate && (
                        <div className="flex items-center gap-1.5 text-white/85">
                          <CalendarDays className="h-4 w-4" />
                          <span className="text-sm">
                            {locale === "id"
                              ? "Anggota Sejak"
                              : locale === "ar"
                              ? "عضو منذ"
                              : "Member Since"}
                          </span>
                          <span className="text-sm font-semibold" dir="ltr">
                            {joinDateLabel}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Action buttons */}
                <div className="mt-6 flex flex-wrap gap-2">
                  {member.website && (
                    <Button
                      asChild
                      variant="secondary"
                      className="border-white/20 bg-white/15 text-white hover:bg-white/25 hover:text-white"
                    >
                      <a
                        href={member.website}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <Globe className="h-4 w-4" />
                        {t("members.visit")}
                      </a>
                    </Button>
                  )}
                  {member.phone && (
                    <Button
                      asChild
                      variant="secondary"
                      className="border-white/20 bg-white/15 text-white hover:bg-white/25 hover:text-white"
                    >
                      <a href={`tel:${member.phone}`} dir="ltr">
                        <Phone className="h-4 w-4" />
                        {t("cta.contact")}
                      </a>
                    </Button>
                  )}
                  {member.email && !member.phone && (
                    <Button
                      asChild
                      variant="secondary"
                      className="border-white/20 bg-white/15 text-white hover:bg-white/25 hover:text-white"
                    >
                      <a href={`mailto:${member.email}`} dir="ltr">
                        <Mail className="h-4 w-4" />
                        {t("cta.contact")}
                      </a>
                    </Button>
                  )}
                </div>
              </div>
            </div>
          </Card>
        </motion.div>
      </section>

      {/* Two-column layout */}
      <div className="container mx-auto px-4 py-8">
        <div className="grid gap-6 lg:grid-cols-3">
          {/* Left main (2/3) */}
          <div className="space-y-6 lg:col-span-2">
            {/* Tentang */}
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.1 }}
            >
              <Card className="p-6">
                <h2 className="text-xl font-bold text-foreground">
                  {locale === "id"
                    ? "Tentang"
                    : locale === "ar"
                    ? "حول"
                    : "About"}
                </h2>
                <Separator className="my-4" />
                {description ? (
                  <p className="prose-mura whitespace-pre-line leading-relaxed text-muted-foreground">
                    {description}
                  </p>
                ) : (
                  <p className="italic text-muted-foreground">—</p>
                )}
                <OrnamentDivider className="mt-6" />
              </Card>
            </motion.div>

            {/* Informasi Penyelenggara */}
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.2 }}
            >
              <Card className="p-6">
                <h2 className="flex items-center gap-2 text-xl font-bold text-foreground">
                  <Building2 className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
                  {locale === "id"
                    ? "Informasi Penyelenggara"
                    : locale === "ar"
                    ? "معلومات المنظم"
                    : "Organizer Information"}
                </h2>
                <Separator className="my-4" />
                <dl className="grid gap-4 sm:grid-cols-2">
                  <InfoRow
                    icon={BadgeCheck}
                    label={t("members.license")}
                    value={member.licenseNumber}
                  />
                  <InfoRow
                    icon={CalendarDays}
                    label={
                      locale === "id"
                        ? "Anggota Sejak"
                        : locale === "ar"
                        ? "عضو منذ"
                        : "Member Since"
                    }
                    value={joinDateLabel}
                  />
                  <InfoRow
                    icon={Building2}
                    label={t("members.filter.type")}
                    value={t(typeFullKey[member.type])}
                  />
                  <InfoRow
                    icon={MapPin}
                    label={t("members.filter.province")}
                    value={member.province}
                  />
                </dl>
                {member.address && (
                  <div className="mt-4 border-t pt-4">
                    <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                      {t("contact.address")}
                    </p>
                    <p className="mt-1 text-sm text-foreground">
                      {member.address}
                    </p>
                  </div>
                )}
              </Card>
            </motion.div>
          </div>

          {/* Right sidebar (1/3) */}
          <div className="space-y-6">
            {/* Kontak */}
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.15 }}
            >
              <Card className="p-6">
                <h2 className="text-lg font-bold text-foreground">
                  {t("members.contact")}
                </h2>
                <Separator className="my-4" />
                <div className="space-y-3">
                  {member.phone && (
                    <ContactItem
                      icon={Phone}
                      label={t("contact.phone")}
                      value={member.phone}
                      href={`tel:${member.phone}`}
                    />
                  )}
                  {member.email && (
                    <ContactItem
                      icon={Mail}
                      label={t("contact.email")}
                      value={member.email}
                      href={`mailto:${member.email}`}
                    />
                  )}
                  {member.website && (
                    <ContactItem
                      icon={Globe}
                      label={t("members.visit")}
                      value={member.website.replace(/^https?:\/\//, "").replace(/\/$/, "")}
                      href={member.website}
                      external
                    />
                  )}
                  {member.address && (
                    <ContactItem
                      icon={MapPin}
                      label={t("contact.address")}
                      value={member.address}
                    />
                  )}
                  {!member.phone &&
                    !member.email &&
                    !member.website &&
                    !member.address && (
                      <p className="italic text-muted-foreground">—</p>
                    )}
                </div>
              </Card>
            </motion.div>

            {/* Status */}
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.2 }}
            >
              <Card className="p-6">
                <h2 className="text-lg font-bold text-foreground">
                  {t("members.filter.status")}
                </h2>
                <Separator className="my-4" />
                <div className="flex items-center justify-between">
                  <StatusBadge status={member.status} t={t} />
                  <ShieldCheck className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
                </div>
                <p className="mt-3 text-sm text-muted-foreground">
                  {member.status === "active"
                    ? locale === "id"
                      ? "Terdaftar resmi sebagai anggota MURA dengan status aktif."
                      : locale === "ar"
                      ? "مسجل رسميًا كعضو في مورا بحالة نشطة."
                      : "Officially registered as an active MURA member."
                    : member.status === "suspended"
                    ? locale === "id"
                      ? "Status keanggotaan sedang ditangguhkan sementara."
                      : locale === "ar"
                      ? "حالة العضوية موقوفة مؤقتًا."
                      : "Membership is currently suspended."
                    : locale === "id"
                    ? "Status keanggotaan sedang nonaktif."
                    : locale === "ar"
                    ? "حالة العضوية غير نشطة."
                    : "Membership is currently inactive."}
                </p>
              </Card>
            </motion.div>

            {/* Lokasi */}
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.25 }}
            >
              <Card className="overflow-hidden p-0">
                <div className="relative flex h-40 items-center justify-center bg-gradient-to-br from-emerald-100 to-emerald-50 dark:from-emerald-900/30 dark:to-emerald-800/20">
                  <div className="absolute inset-0 pattern-overlay opacity-40" />
                  <div className="relative flex flex-col items-center text-center">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-600 text-white shadow-lg">
                      <MapPin className="h-6 w-6" />
                    </div>
                    <p className="mt-2 px-4 text-sm font-medium text-emerald-800 dark:text-emerald-200">
                      {locationText || "—"}
                    </p>
                  </div>
                </div>
                {member.address && (
                  <div className="p-4">
                    <p className="text-xs text-muted-foreground">
                      {member.address}
                    </p>
                  </div>
                )}
              </Card>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
