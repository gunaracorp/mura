"use client";

/**
 * MURA — ComplaintView (Lapor Jamaah)
 * Pilgrim protection: a confidential complaint portal where pilgrims can
 * submit reports about travel organizers. Includes a vertical stepper,
 * emergency contact, and partner trust badges.
 *
 * Design language: Nusantara Emerald (emerald / gold / sand / teal).
 * RTL-aware, fully responsive, motion-rich. NO indigo/blue.
 */

import { useMemo, useState } from "react";
import { useI18n, ml } from "@/lib/i18n";
import { useNav } from "@/lib/nav-store";
import { useMembers, useSettings } from "@/lib/api";
import { SectionHeading, OrnamentDivider } from "@/components/shared/section";
import { PartnersLogos } from "@/components/shared/partners-logos";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { motion, type Variants } from "framer-motion";
import { toast } from "sonner";
import {
  Lock,
  ShieldCheck,
  Phone,
  MessageSquareWarning,
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  Loader2,
  AlertTriangle,
  PhoneCall,
  Building2,
  User,
  Mail,
} from "lucide-react";
import { cn } from "@/lib/utils";

/* ------------------------------------------------------------------ */
/* Animation primitives                                                */
/* ------------------------------------------------------------------ */

const EASE = [0.22, 1, 0.36, 1] as const;

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: EASE } },
};

const stagger: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.04 } },
};

/* ------------------------------------------------------------------ */
/* Form state                                                          */
/* ------------------------------------------------------------------ */

interface ComplaintForm {
  memberName: string;
  pilgrimName: string;
  email: string;
  phone: string;
  category: string;
  subject: string;
  message: string;
}

const emptyForm: ComplaintForm = {
  memberName: "",
  pilgrimName: "",
  email: "",
  phone: "",
  category: "",
  subject: "",
  message: "",
};

/* ------------------------------------------------------------------ */
/* HERO HEADER                                                         */
/* ------------------------------------------------------------------ */

function HeroHeader() {
  const { t } = useI18n();
  return (
    <section className="relative isolate overflow-hidden">
      <div className="absolute inset-0 -z-10 bg-gradient-emerald" />
      <div className="absolute inset-0 -z-10 pattern-overlay opacity-40" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-transparent via-transparent to-background" />
      <div className="absolute -top-24 end-1/4 -z-10 h-72 w-72 rounded-full bg-amber-400/20 blur-3xl" />
      <div className="absolute -bottom-24 start-1/4 -z-10 h-72 w-72 rounded-full bg-emerald-400/15 blur-3xl" />

      <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <motion.div
          initial="hidden"
          animate="show"
          variants={stagger}
          className="flex flex-col items-center gap-4 text-center"
        >
          <motion.div variants={fadeUp}>
            <div className="inline-flex items-center gap-2 rounded-full border border-amber-300/40 bg-amber-300/10 px-4 py-1.5 backdrop-blur-md">
              <MessageSquareWarning className="h-3.5 w-3.5 text-amber-300" />
              <span className="text-xs font-semibold uppercase tracking-wider text-amber-100">
                {t("complaint.tag")}
              </span>
            </div>
          </motion.div>

          <motion.h1
            variants={fadeUp}
            className="text-balance text-3xl font-extrabold leading-[1.15] text-white drop-shadow-[0_2px_8px_rgba(0,0,0,0.35)] sm:text-4xl lg:text-5xl"
          >
            {t("complaint.title")}
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="max-w-2xl text-pretty text-base leading-relaxed text-emerald-50/90 drop-shadow-[0_1px_4px_rgba(0,0,0,0.3)] sm:text-lg"
          >
            {t("complaint.subtitle")}
          </motion.p>

          <motion.div variants={fadeUp}>
            <OrnamentDivider className="mt-2 [&_span]:!to-amber-300/50 [&_svg]:!text-amber-300" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* COMPLAINT FORM                                                      */
/* ------------------------------------------------------------------ */

const categoryKeys = [
  "finance",
  "service",
  "fraud",
  "facility",
  "syariah",
  "other",
] as const;

function ComplaintFormCard({
  form,
  setForm,
  submitting,
  onSubmit,
  success,
}: {
  form: ComplaintForm;
  setForm: (f: ComplaintForm) => void;
  submitting: boolean;
  onSubmit: () => void;
  success: boolean;
}) {
  const { t, locale } = useI18n();
  const { data: members } = useMembers();

  // Build a datalist of member names for the optional "memberName" field
  const memberNames = useMemo(
    () =>
      (members ?? [])
        .map((m) => ml(m.name, locale))
        .filter(Boolean)
        .slice(0, 200),
    [members, locale]
  );

  const datalistId = "complaint-member-list";

  function setField<K extends keyof ComplaintForm>(key: K, value: ComplaintForm[K]) {
    setForm({ ...form, [key]: value });
  }

  if (success) {
    return (
      <Card className="relative overflow-hidden border-emerald-300/60 bg-emerald-50/60 dark:border-emerald-500/30 dark:bg-emerald-950/20">
        <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-emerald-500 to-teal-500" />
        <CardContent className="flex flex-col items-center gap-4 p-8 text-center sm:p-12">
          <motion.div
            initial={{ scale: 0, rotate: -20 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: "spring", stiffness: 220, damping: 16 }}
            className="flex h-20 w-20 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-600 ring-1 ring-inset ring-emerald-500/30 dark:text-emerald-400"
          >
            <CheckCircle2 className="h-12 w-12" />
          </motion.div>
          <h3 className="text-2xl font-extrabold text-emerald-700 dark:text-emerald-300">
            {t("complaint.form.success")}
          </h3>
          <p className="max-w-md text-sm leading-relaxed text-emerald-700/80 dark:text-emerald-200/80">
            {t("complaint.anonymous")}
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="relative overflow-hidden border-border/70 shadow-xl shadow-emerald-950/5">
      <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-emerald-500 via-amber-400 to-emerald-500" />
      <CardHeader className="border-b border-border/60 pb-5">
        <CardTitle className="flex items-center gap-2 text-xl">
          <MessageSquareWarning className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
          {t("complaint.title")}
        </CardTitle>
        <CardDescription>
          {t("complaint.subtitle")}
        </CardDescription>
      </CardHeader>

      <CardContent className="p-6 sm:p-8">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            onSubmit();
          }}
          className="flex flex-col gap-5"
        >
          {/* Member name (optional) with datalist suggestions */}
          <div className="flex flex-col gap-2">
            <Label htmlFor="memberName" className="flex items-center gap-1.5">
              <Building2 className="h-3.5 w-3.5 text-emerald-500" />
              {t("complaint.form.member")}
              <span className="text-xs font-normal text-muted-foreground">
                ({locale === "ar" ? "اختياري" : locale === "en" ? "optional" : "opsional"})
              </span>
            </Label>
            <Input
              id="memberName"
              list={datalistId}
              value={form.memberName}
              onChange={(e) => setField("memberName", e.target.value)}
              placeholder={t("complaint.form.member")}
              autoComplete="off"
            />
            <datalist id={datalistId}>
              {memberNames.map((n, i) => (
                <option key={i} value={n} />
              ))}
            </datalist>
          </div>

          <Separator className="bg-border/50" />

          {/* Pilgrim name + email + phone */}
          <div className="grid gap-5 sm:grid-cols-2">
            <div className="flex flex-col gap-2 sm:col-span-2">
              <Label htmlFor="pilgrimName" className="flex items-center gap-1.5">
                <User className="h-3.5 w-3.5 text-emerald-500" />
                {t("complaint.form.name")}
                <span className="text-rose-500">*</span>
              </Label>
              <Input
                id="pilgrimName"
                required
                value={form.pilgrimName}
                onChange={(e) => setField("pilgrimName", e.target.value)}
                placeholder={t("complaint.form.name")}
              />
            </div>

            <div className="flex flex-col gap-2">
              <Label htmlFor="email" className="flex items-center gap-1.5">
                <Mail className="h-3.5 w-3.5 text-emerald-500" />
                {t("complaint.form.email")}
                <span className="text-rose-500">*</span>
              </Label>
              <Input
                id="email"
                type="email"
                required
                dir="ltr"
                value={form.email}
                onChange={(e) => setField("email", e.target.value)}
                placeholder="nama@email.com"
              />
            </div>

            <div className="flex flex-col gap-2">
              <Label htmlFor="phone" className="flex items-center gap-1.5">
                <Phone className="h-3.5 w-3.5 text-emerald-500" />
                {t("complaint.form.phone")}
              </Label>
              <Input
                id="phone"
                type="tel"
                dir="ltr"
                value={form.phone}
                onChange={(e) => setField("phone", e.target.value)}
                placeholder="+62 812-3456-7890"
              />
            </div>
          </div>

          {/* Category */}
          <div className="flex flex-col gap-2">
            <Label htmlFor="category" className="flex items-center gap-1.5">
              <ShieldCheck className="h-3.5 w-3.5 text-emerald-500" />
              {t("complaint.form.category")}
              <span className="text-rose-500">*</span>
            </Label>
            <Select value={form.category} onValueChange={(v) => setField("category", v)}>
              <SelectTrigger id="category" className="h-11 w-full">
                <SelectValue placeholder={t("complaint.form.category")} />
              </SelectTrigger>
              <SelectContent>
                {categoryKeys.map((k) => (
                  <SelectItem key={k} value={k}>
                    {t(`complaint.cat.${k}`)}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Subject */}
          <div className="flex flex-col gap-2">
            <Label htmlFor="subject" className="flex items-center gap-1.5">
              <AlertTriangle className="h-3.5 w-3.5 text-amber-500" />
              {t("complaint.form.subject")}
              <span className="text-rose-500">*</span>
            </Label>
            <Input
              id="subject"
              required
              value={form.subject}
              onChange={(e) => setField("subject", e.target.value)}
              placeholder={t("complaint.form.subject")}
            />
          </div>

          {/* Message */}
          <div className="flex flex-col gap-2">
            <Label htmlFor="message" className="flex items-center gap-1.5">
              <MessageSquareWarning className="h-3.5 w-3.5 text-emerald-500" />
              {t("complaint.form.message")}
              <span className="text-rose-500">*</span>
            </Label>
            <Textarea
              id="message"
              required
              rows={6}
              value={form.message}
              onChange={(e) => setField("message", e.target.value)}
              placeholder={t("complaint.form.message")}
              className="resize-y"
            />
          </div>

          {/* Confidentiality note */}
          <div className="flex items-start gap-2.5 rounded-xl border border-emerald-200/60 bg-emerald-50/60 p-3.5 dark:border-emerald-500/20 dark:bg-emerald-950/20">
            <Lock className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
            <p className="text-xs leading-relaxed text-emerald-700/90 dark:text-emerald-200/90">
              {t("complaint.anonymous")}
            </p>
          </div>

          {/* Submit */}
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs text-muted-foreground">
              <span className="text-rose-500">*</span>{" "}
              {locale === "ar" ? "الحقول المطلوبة" : locale === "en" ? "Required fields" : "Wajib diisi"}
            </p>
            <Button
              type="submit"
              size="lg"
              disabled={submitting}
              className="bg-gradient-to-r from-emerald-600 to-emerald-700 text-white shadow-lg shadow-emerald-600/20 hover:from-emerald-500 hover:to-emerald-600 disabled:opacity-60"
            >
              {submitting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  {t("common.loading")}
                </>
              ) : (
                <>
                  <ShieldCheck className="h-4 w-4" />
                  {t("complaint.form.submit")}
                </>
              )}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}

/* ------------------------------------------------------------------ */
/* SIDEBAR: Stepper                                                    */
/* ------------------------------------------------------------------ */

function StepperCard() {
  const { t } = useI18n();
  const steps = [1, 2, 3, 4];

  return (
    <Card className="overflow-hidden border-border/70">
      <CardHeader className="border-b border-border/60 pb-4">
        <CardTitle className="flex items-center gap-2 text-base">
          <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
            <ArrowRight className="h-4 w-4 flip-rtl" />
          </span>
          {t("complaint.steps.title")}
        </CardTitle>
      </CardHeader>
      <CardContent className="p-6">
        <ol className="relative flex flex-col gap-5">
          {/* Vertical connecting line */}
          <span
            aria-hidden
            className="absolute start-[15px] top-2 bottom-2 w-px bg-gradient-to-b from-emerald-500/50 via-emerald-500/30 to-amber-500/30"
          />
          {steps.map((n, i) => (
            <motion.li
              key={n}
              initial={{ opacity: 0, x: 12 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1, ease: EASE }}
              className="relative flex items-start gap-3"
            >
              <span className="relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-emerald-500 to-emerald-700 text-sm font-bold text-white shadow-md ring-4 ring-background">
                {n}
              </span>
              <div className="pt-1">
                <p className="text-sm font-medium leading-relaxed text-foreground">
                  {t(`complaint.steps.${n}`)}
                </p>
              </div>
            </motion.li>
          ))}
        </ol>
      </CardContent>
    </Card>
  );
}

/* ------------------------------------------------------------------ */
/* SIDEBAR: Emergency contact                                          */
/* ------------------------------------------------------------------ */

function EmergencyCard() {
  const { t, locale } = useI18n();
  const { data: settings } = useSettings();

  const phone = settings?.phone || "+62 21 555-0199";
  const whatsapp = settings?.whatsapp || "+62 812-3000-1000";
  const email = settings?.email || "info@mura.or.id";

  const emergencyTitle =
    locale === "ar" ? "تحتاج مساعدة عاجلة؟" : locale === "en" ? "Need emergency help?" : "Butuh bantuan darurat?";
  const emergencyDesc =
    locale === "ar"
      ? "فريق حماية الحجاج متاح للرد على البلاغات العاجلة."
      : locale === "en"
      ? "Our pilgrim protection team is available to respond to urgent reports."
      : "Tim perlindungan jamaah siap menanggapi laporan mendesak.";

  return (
    <Card className="overflow-hidden border-amber-200/60 bg-gradient-to-br from-amber-50/60 via-background to-emerald-50/40 dark:border-amber-300/20 dark:from-amber-950/15 dark:via-card dark:to-emerald-950/15">
      <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-amber-500 to-emerald-500" />
      <CardContent className="p-6">
        <div className="flex items-center gap-3">
          <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-amber-500/15 text-amber-600 ring-1 ring-inset ring-amber-500/25 dark:text-amber-400">
            <PhoneCall className="h-5 w-5" />
          </span>
          <div>
            <h3 className="text-base font-bold leading-tight text-foreground">
              {emergencyTitle}
            </h3>
            <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">
              {emergencyDesc}
            </p>
          </div>
        </div>

        <Separator className="my-4 bg-border/50" />

        <div className="flex flex-col gap-3">
          <a
            href={`tel:${phone.replace(/[^\d+]/g, "")}`}
            dir="ltr"
            className="group flex items-center justify-between gap-3 rounded-xl border border-border/60 bg-background/60 p-3 transition-all hover:border-emerald-300/60 hover:bg-emerald-50/40 dark:hover:bg-emerald-950/20"
          >
            <span className="flex items-center gap-2.5">
              <Phone className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
              <span className="flex flex-col">
                <span className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                  {locale === "ar" ? "هاتف" : locale === "en" ? "Phone" : "Telepon"}
                </span>
                <span className="text-sm font-bold text-foreground">{phone}</span>
              </span>
            </span>
            <ArrowLeft className="h-4 w-4 text-muted-foreground transition-transform group-hover:-translate-x-0.5 rtl:group-hover:translate-x-0.5" />
          </a>

          <a
            href={`https://wa.me/${whatsapp.replace(/[^\d]/g, "")}`}
            target="_blank"
            rel="noopener noreferrer"
            dir="ltr"
            className="group flex items-center justify-between gap-3 rounded-xl border border-border/60 bg-background/60 p-3 transition-all hover:border-emerald-300/60 hover:bg-emerald-50/40 dark:hover:bg-emerald-950/20"
          >
            <span className="flex items-center gap-2.5">
              <MessageSquareWarning className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
              <span className="flex flex-col">
                <span className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                  WhatsApp
                </span>
                <span className="text-sm font-bold text-foreground">{whatsapp}</span>
              </span>
            </span>
            <ArrowLeft className="h-4 w-4 text-muted-foreground transition-transform group-hover:-translate-x-0.5 rtl:group-hover:translate-x-0.5" />
          </a>

          <a
            href={`mailto:${email}`}
            dir="ltr"
            className="group flex items-center justify-between gap-3 rounded-xl border border-border/60 bg-background/60 p-3 transition-all hover:border-emerald-300/60 hover:bg-emerald-50/40 dark:hover:bg-emerald-950/20"
          >
            <span className="flex items-center gap-2.5">
              <Mail className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
              <span className="flex flex-col">
                <span className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                  Email
                </span>
                <span className="text-sm font-bold text-foreground">{email}</span>
              </span>
            </span>
            <ArrowLeft className="h-4 w-4 text-muted-foreground transition-transform group-hover:-translate-x-0.5 rtl:group-hover:translate-x-0.5" />
          </a>
        </div>
      </CardContent>
    </Card>
  );
}

/* ------------------------------------------------------------------ */
/* SIDEBAR: Partners trust card                                        */
/* ------------------------------------------------------------------ */

function PartnersCard() {
  const { t, locale } = useI18n();
  const title = locale === "ar" ? "MURA تحت إشراف" : locale === "en" ? "MURA is backed by" : "MURA didukung oleh";

  return (
    <Card className="overflow-hidden border-border/70">
      <CardContent className="p-6">
        <div className="mb-4 flex items-center gap-2">
          <ShieldCheck className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
          <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
            {title}
          </h3>
        </div>
        <PartnersLogos compact />
        <p className="mt-5 text-center text-xs leading-relaxed text-muted-foreground">
          {t("partners.subtitle")}
        </p>
      </CardContent>
    </Card>
  );
}

/* ------------------------------------------------------------------ */
/* MAIN                                                                */
/* ------------------------------------------------------------------ */

export function ComplaintView() {
  const { t, dir } = useI18n();
  const { go } = useNav();

  const [form, setForm] = useState<ComplaintForm>(emptyForm);
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  async function handleSubmit() {
    // Basic validation
    if (!form.pilgrimName.trim() || !form.email.trim() || !form.category || !form.subject.trim() || !form.message.trim()) {
      toast.error(t("common.error"));
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/complaint", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          memberName: form.memberName.trim() || null,
          pilgrimName: form.pilgrimName.trim(),
          email: form.email.trim(),
          phone: form.phone.trim() || null,
          category: form.category,
          subject: form.subject.trim(),
          message: form.message.trim(),
        }),
      });
      if (!res.ok) throw new Error("Network error");
      toast.success(t("complaint.form.success"));
      setForm(emptyForm);
      setSuccess(true);
    } catch {
      toast.error(t("common.error"));
    } finally {
      setSubmitting(false);
    }
  }

  function resetForm() {
    setSuccess(false);
    setForm(emptyForm);
  }

  return (
    <div dir={dir} className="flex flex-col">
      <HeroHeader />

      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 lg:grid-cols-5 lg:gap-8">
            {/* Main — 3/5 */}
            <motion.div
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: EASE }}
              className="lg:col-span-3"
            >
              <ComplaintFormCard
                form={form}
                setForm={setForm}
                submitting={submitting}
                onSubmit={handleSubmit}
                success={success}
              />
              {success && (
                <div className="mt-4 flex justify-center">
                  <Button
                    variant="outline"
                    onClick={resetForm}
                    className="border-emerald-500/40 text-emerald-700 hover:bg-emerald-500/10 dark:text-emerald-300"
                  >
                    <ArrowLeft className="h-4 w-4 flip-rtl" />
                    {t("complaint.form.submit")}
                  </Button>
                </div>
              )}
            </motion.div>

            {/* Sidebar — 2/5 */}
            <motion.div
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.1, ease: EASE }}
              className="flex flex-col gap-6 lg:col-span-2"
            >
              <StepperCard />
              <EmergencyCard />
              <PartnersCard />
            </motion.div>
          </div>

          {/* Bottom helper CTA */}
          <div className="mt-12 flex flex-col items-center gap-3 text-center">
            <Badge variant="outline" className="border-emerald-500/30 bg-emerald-500/5 text-emerald-700 dark:text-emerald-300">
              <ShieldCheck className="h-3 w-3" />
              {t("complaint.tag")}
            </Badge>
            <p className="max-w-xl text-sm text-muted-foreground">
              {t("complaint.subtitle")}
            </p>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => go({ name: "home" })}
              className="text-muted-foreground"
            >
              <ArrowLeft className="h-4 w-4 flip-rtl" />
              {t("common.close")}
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
