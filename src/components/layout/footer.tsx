"use client";

import { useI18n } from "@/lib/i18n";
import { useNav } from "@/lib/nav-store";
import { useSettings, useMenuPages } from "@/lib/api";
import { Logo } from "./logo";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { MapPin, Phone, Mail, Clock, Facebook, Instagram, Youtube, Send, ShieldCheck, Code2, Server } from "lucide-react";
import { ml } from "@/lib/i18n";
import { toast } from "sonner";
import { PartnersLogos } from "@/components/shared/partners-logos";

export function Footer() {
  const { t, locale } = useI18n();
  const { go } = useNav();
  const { data: settings } = useSettings();
  const { data: menuPages } = useMenuPages();

  const onSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success(t("contact.form.success"));
    (e.currentTarget as HTMLFormElement).reset();
  };

  return (
    <footer className="mt-auto border-t border-border bg-gradient-to-b from-background to-muted/30">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="space-y-4">
            <Logo />
            <p className="text-sm leading-relaxed text-muted-foreground">
              {t("footer.about")}
            </p>
            <div className="flex gap-2">
              {[Facebook, Instagram, Youtube].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-primary hover:bg-primary hover:text-primary-foreground"
                  aria-label="social"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <div className="space-y-3">
            <h3 className="text-sm font-bold uppercase tracking-wider text-foreground">
              {t("footer.quicklinks")}
            </h3>
            <ul className="space-y-2 text-sm">
              {[
                { label: t("nav.home"), view: { name: "home" as const } },
                { label: t("nav.members"), view: { name: "members" as const } },
                { label: t("nav.events"), view: { name: "events" as const } },
                { label: t("nav.certifications"), view: { name: "certifications" as const } },
                { label: t("nav.verify"), view: { name: "verify" as const } },
                { label: t("nav.registry"), view: { name: "registry" as const } },
                { label: t("nav.complaint"), view: { name: "complaint" as const } },
                { label: t("nav.gallery"), view: { name: "gallery" as const } },
                { label: t("nav.faq"), view: { name: "faq" as const } },
                { label: t("nav.contact"), view: { name: "contact" as const } },
              ].map((item) => (
                <li key={item.label}>
                  <button
                    onClick={() => go(item.view)}
                    className="text-muted-foreground transition-colors hover:text-primary"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
              {menuPages?.map((p) => (
                <li key={p.slug}>
                  <button
                    onClick={() => go({ name: "page", slug: p.slug })}
                    className="text-muted-foreground transition-colors hover:text-primary"
                  >
                    {ml(p.title, locale)}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-3">
            <h3 className="text-sm font-bold uppercase tracking-wider text-foreground">
              {t("footer.connect")}
            </h3>
            <ul className="space-y-2.5 text-sm text-muted-foreground">
              <li className="flex gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                <span>{ml(settings?.address, locale)}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-primary" />
                <span dir="ltr">{settings?.phone}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-primary" />
                <span dir="ltr">{settings?.email}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Clock className="h-4 w-4 shrink-0 text-primary" />
                <span>{t("contact.hours.value")}</span>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="space-y-3">
            <h3 className="text-sm font-bold uppercase tracking-wider text-foreground">
              {t("footer.newsletter")}
            </h3>
            <p className="text-sm text-muted-foreground">{t("footer.newsletter.desc")}</p>
            <form onSubmit={onSubscribe} className="flex gap-2">
              <Input
                type="email"
                required
                placeholder={t("footer.email.placeholder")}
                className="h-9 bg-background"
              />
              <Button type="submit" size="sm" className="shrink-0 gap-1">
                <Send className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">{t("footer.subscribe")}</span>
              </Button>
            </form>
          </div>
        </div>

        <Separator className="my-8" />

        {/* Partners & Association logos */}
        <div className="mb-8 flex flex-col items-center gap-4">
          <div className="flex items-center gap-2 text-center">
            <ShieldCheck className="h-4 w-4 text-emerald-brand" />
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-muted-foreground">
              {t("footer.partners")}
            </span>
            <ShieldCheck className="h-4 w-4 text-emerald-brand" />
          </div>
          <PartnersLogos />
        </div>

        <Separator className="mb-6" />

        {/* Developer credit + copyright */}
        <div className="flex flex-col items-center gap-4 text-center">
          <div className="flex flex-col items-center gap-3 sm:flex-row sm:gap-6">
            <div className="flex items-center gap-2">
              <Code2 className="h-4 w-4 text-emerald-brand" />
              <span className="text-xs text-muted-foreground">
                {t("footer.developed")}:{" "}
                <span className="font-semibold text-foreground">PT Digital Bisnis Manajemen</span>
                <span className="ml-1 rounded bg-emerald-500/10 px-1.5 py-0.5 text-[10px] font-bold text-emerald-brand">Digiman</span>
              </span>
            </div>
            <span className="hidden h-4 w-px bg-border sm:block" />
            <div className="flex items-center gap-2">
              <Server className="h-4 w-4 text-gold-brand" />
              <span className="text-xs text-muted-foreground">
                {t("footer.serviceProvider")}:{" "}
                <span className="font-semibold text-foreground">JuraganWebsite</span>
              </span>
            </div>
          </div>
          <div className="flex flex-col items-center justify-between gap-2 text-center text-xs text-muted-foreground sm:flex-row sm:text-start">
            <p>
              © {new Date().getFullYear()} {ml(settings?.name, locale, "MURA")}. {t("footer.rights")}
            </p>
            <p className="flex items-center gap-1.5">
              <span className="text-gold-brand">✦</span>
              {t("footer.made")}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
