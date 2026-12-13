"use client";

import { useI18n, ml } from "@/lib/i18n";
import { useSettings } from "@/lib/api";
import { SectionHeading } from "@/components/shared/section";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { MapPin, Phone, Mail, Clock, Send, MessageCircle } from "lucide-react";
import { toast } from "sonner";
import { useState } from "react";

export function ContactView() {
  const { t, locale, dir } = useI18n();
  const { data: settings } = useSettings();
  const [loading, setLoading] = useState(false);

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    const form = new FormData(e.currentTarget);
    try {
      await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(form)),
      });
      toast.success(t("contact.form.success"));
      e.currentTarget.reset();
    } catch {
      toast.error(t("common.error"));
    } finally {
      setLoading(false);
    }
  };

  const infoItems = [
    { icon: MapPin, label: t("contact.address"), value: ml(settings?.address, locale) },
    { icon: Phone, label: t("contact.phone"), value: settings?.phone, ltr: true },
    { icon: Mail, label: t("contact.email"), value: settings?.email, ltr: true },
    { icon: Clock, label: t("contact.hours"), value: t("contact.hours.value") },
  ];

  return (
    <div dir={dir}>
      <section className="relative overflow-hidden border-b border-border bg-gradient-to-b from-emerald-500/5 to-background">
        <div className="pattern-overlay absolute inset-0 opacity-60" />
        <div className="container mx-auto px-4 py-16 text-center">
          <SectionHeading tag={t("nav.contact")} title={t("contact.title")} subtitle={t("contact.subtitle")} />
        </div>
      </section>

      <section className="container mx-auto px-4 py-12">
        <div className="grid gap-8 lg:grid-cols-2">
          {/* Info */}
          <div className="space-y-4">
            {infoItems.map((item) => (
              <Card key={item.label} className="flex items-start gap-4 p-5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-500/10">
                  <item.icon className="h-5 w-5 text-emerald-brand" />
                </div>
                <div>
                  <div className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    {item.label}
                  </div>
                  <div className="mt-1 text-sm font-medium" dir={item.ltr ? "ltr" : undefined}>
                    {item.value}
                  </div>
                </div>
              </Card>
            ))}
            {settings?.whatsapp && (
              <a
                href={`https://wa.me/${settings.whatsapp.replace(/[^0-9]/g, "")}`}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-emerald-600 to-emerald-700 p-4 text-white shadow-lg transition-transform hover:scale-[1.02]"
              >
                <MessageCircle className="h-5 w-5" />
                <span className="font-semibold">WhatsApp MURA</span>
              </a>
            )}
          </div>

          {/* Form */}
          <Card className="p-6 sm:p-8">
            <form onSubmit={onSubmit} className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="name">{t("contact.form.name")}</Label>
                  <Input id="name" name="name" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">{t("contact.form.phone")}</Label>
                  <Input id="phone" name="phone" dir="ltr" />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">{t("contact.form.email")}</Label>
                <Input id="email" name="email" type="email" required dir="ltr" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="subject">{t("contact.form.subject")}</Label>
                <Input id="subject" name="subject" required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="message">{t("contact.form.message")}</Label>
                <Textarea id="message" name="message" required rows={5} />
              </div>
              <Button type="submit" disabled={loading} className="w-full gap-2">
                <Send className="h-4 w-4 flip-rtl" />
                {loading ? t("common.loading") : t("contact.form.send")}
              </Button>
            </form>
          </Card>
        </div>
      </section>
    </div>
  );
}
