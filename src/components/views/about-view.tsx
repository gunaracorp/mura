"use client";

import { useI18n } from "@/lib/i18n";
import { useNav } from "@/lib/nav-store";
import { useStats, useMembers } from "@/lib/api";
import { SectionHeading, OrnamentDivider } from "@/components/shared/section";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Eye, Heart, Shield, Sparkles, BookOpen, Users, Scale, HandCoins } from "lucide-react";
import { motion } from "framer-motion";

export function AboutView() {
  const { t, locale, dir } = useI18n();
  const { go } = useNav();
  const { data: stats } = useStats();
  const { data: members } = useMembers();

  const features = [
    { icon: Scale, title: t("about.feature.syariah"), desc: t("about.feature.syariah.desc") },
    { icon: Sparkles, title: t("about.feature.quality"), desc: t("about.feature.quality.desc") },
    { icon: Shield, title: t("about.feature.protection"), desc: t("about.feature.protection.desc") },
    { icon: HandCoins, title: t("about.feature.finance"), desc: t("about.feature.finance.desc") },
  ];

  return (
    <div dir={dir}>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-border bg-gradient-to-b from-emerald-500/5 to-background">
        <div className="pattern-overlay absolute inset-0 opacity-60" />
        <div className="container mx-auto px-4 py-16 sm:py-24">
          <div className="mx-auto max-w-3xl text-center">
            <SectionHeading tag={t("about.tag")} title={t("about.title")} align="center" />
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">{t("about.desc")}</p>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="container mx-auto px-4 py-16">
        <div className="grid gap-6 md:grid-cols-2">
          <Card className="relative overflow-hidden p-8">
            <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-emerald-500/5" />
            <Eye className="h-8 w-8 text-emerald-brand" />
            <h3 className="mt-4 text-xl font-bold">{t("about.vision.title")}</h3>
            <OrnamentDivider className="!justify-start [&_span]:!w-8" />
            <p className="text-muted-foreground">{t("about.vision.desc")}</p>
          </Card>
          <Card className="relative overflow-hidden p-8">
            <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-gold-brand/10" />
            <Heart className="h-8 w-8 text-gold-brand" />
            <h3 className="mt-4 text-xl font-bold">{t("about.mission.title")}</h3>
            <OrnamentDivider className="!justify-start [&_span]:!w-8" />
            <p className="text-muted-foreground">{t("about.desc")}</p>
          </Card>
        </div>
      </section>

      {/* Features */}
      <section className="border-y border-border bg-muted/20">
        <div className="container mx-auto px-4 py-16">
          <SectionHeading tag={t("types.tag")} title={t("about.feature.syariah")} align="center" />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
              >
                <Card className="h-full p-6 transition-shadow hover:shadow-lg">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-500/10">
                    <f.icon className="h-6 w-6 text-emerald-brand" />
                  </div>
                  <h4 className="mt-4 font-bold">{f.title}</h4>
                  <p className="mt-2 text-sm text-muted-foreground">{f.desc}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      {stats && (
        <section className="container mx-auto px-4 py-16">
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            {[
              { label: t("hero.stat.members"), value: stats.total, icon: Users },
              { label: t("hero.stat.provinces"), value: stats.provinces, icon: Shield },
              { label: "PPIU", value: stats.ppiu, icon: BookOpen },
              { label: "PIHK + BPW", value: stats.pihk + stats.bpw, icon: Sparkles },
            ].map((s) => (
              <Card key={s.label} className="p-6 text-center">
                <s.icon className="mx-auto h-6 w-6 text-gold-brand" />
                <div className="mt-2 text-3xl font-extrabold text-emerald-brand">{s.value}</div>
                <div className="mt-1 text-xs text-muted-foreground">{s.label}</div>
              </Card>
            ))}
          </div>
        </section>
      )}

      {/* Featured members preview */}
      {members && members.filter((m) => m.featured).length > 0 && (
        <section className="container mx-auto px-4 pb-16">
          <SectionHeading tag={t("members.featured")} title={t("members.title")} align="center" />
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {members.filter((m) => m.featured).slice(0, 3).map((m) => (
              <Card key={m.id} className="cursor-pointer p-5 transition-shadow hover:shadow-md" onClick={() => go({ name: "member", id: m.id })}>
                <Badge className="mb-2">{m.type}</Badge>
                <h4 className="font-bold">{m.name}</h4>
                <p className="mt-1 text-sm text-muted-foreground">{m.city}, {m.province}</p>
              </Card>
            ))}
          </div>
          <div className="mt-8 text-center">
            <Button onClick={() => go({ name: "members" })} variant="outline">
              {t("cta.explore")}
            </Button>
          </div>
        </section>
      )}
    </div>
  );
}
