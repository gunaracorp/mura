"use client";

import { useState, useEffect } from "react";
import { useI18n } from "@/lib/i18n";
import { useNav } from "@/lib/nav-store";
import { useMenuPages } from "@/lib/api";
import { Logo } from "./logo";
import { LanguageSwitcher } from "./language-switcher";
import { ThemeToggle } from "./theme-toggle";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";
import { cn } from "@/lib/utils";
import { Menu, Shield, Home, Users, Newspaper, Phone, FileText, ChevronLeft, CalendarDays, ShieldCheck, MessageSquareWarning, Images, HelpCircle, Award, Landmark } from "lucide-react";

export function Header() {
  const { t, locale, dir } = useI18n();
  const { view, go } = useNav();
  const { data: menuPages } = useMenuPages();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isActive = (name: string) => view.name === name;
  const BackIcon = dir === "rtl" ? ChevronLeft : ChevronLeft;

  const navItems = [
    { label: t("nav.home"), icon: Home, view: { name: "home" as const } },
    { label: t("nav.members"), icon: Users, view: { name: "members" as const } },
    { label: t("nav.news"), icon: Newspaper, view: { name: "news" as const } },
    { label: t("nav.events"), icon: CalendarDays, view: { name: "events" as const } },
    { label: t("nav.certifications"), icon: Award, view: { name: "certifications" as const } },
    { label: t("nav.verify"), icon: ShieldCheck, view: { name: "verify" as const } },
    { label: t("nav.registry"), icon: Landmark, view: { name: "registry" as const } },
    { label: t("nav.complaint"), icon: MessageSquareWarning, view: { name: "complaint" as const } },
    { label: t("nav.gallery"), icon: Images, view: { name: "gallery" as const } },
    { label: t("nav.faq"), icon: HelpCircle, view: { name: "faq" as const } },
    { label: t("nav.contact"), icon: Phone, view: { name: "contact" as const } },
  ];

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full border-b transition-all duration-300",
        scrolled
          ? "glass border-border shadow-sm backdrop-blur-xl"
          : "bg-background/80 border-transparent backdrop-blur-md"
      )}
    >
      <div className="container mx-auto flex h-16 items-center justify-between gap-4 px-4">
        {/* Logo */}
        <button
          onClick={() => go({ name: "home" })}
          className="shrink-0 transition-opacity hover:opacity-80"
          aria-label="MURA home"
        >
          <Logo />
        </button>

        {/* Desktop nav */}
        <NavigationMenu className="hidden lg:flex">
          <NavigationMenuList>
            <NavigationMenuItem>
              <button
                onClick={() => go({ name: "home" })}
                className={navigationMenuTriggerStyle({
                  className: cn(
                    "cursor-pointer bg-transparent px-3",
                    isActive("home") && "text-primary font-semibold"
                  ),
                })}
              >
                {t("nav.home")}
              </button>
            </NavigationMenuItem>

            <NavigationMenuItem>
              <button
                onClick={() => go({ name: "about" })}
                className={navigationMenuTriggerStyle({
                  className: cn(
                    "cursor-pointer bg-transparent px-3",
                    (isActive("about") || isActive("page")) && "text-primary font-semibold"
                  ),
                })}
              >
                {t("nav.about")}
              </button>
              {menuPages && menuPages.length > 0 && (
                <NavigationMenuContent>
                  <ul className="grid w-[320px] gap-1 p-2">
                    {menuPages.map((p) => (
                      <li key={p.slug}>
                        <button
                          onClick={() => go({ name: "page", slug: p.slug })}
                          className="flex w-full flex-col items-start gap-1 rounded-md p-2 text-start transition-colors hover:bg-accent"
                        >
                          <span className="text-sm font-medium">
                            {safeParse(p.title, locale)}
                          </span>
                          <span className="line-clamp-1 text-xs text-muted-foreground">
                            {safeParse(p.excerpt, locale)}
                          </span>
                        </button>
                      </li>
                    ))}
                  </ul>
                </NavigationMenuContent>
              )}
            </NavigationMenuItem>

            <NavigationMenuItem>
              <button
                onClick={() => go({ name: "members" })}
                className={navigationMenuTriggerStyle({
                  className: cn(
                    "cursor-pointer bg-transparent px-3",
                    (isActive("members") || isActive("member")) && "text-primary font-semibold"
                  ),
                })}
              >
                {t("nav.members")}
              </button>
            </NavigationMenuItem>

            <NavigationMenuItem>
              <button
                onClick={() => go({ name: "news" })}
                className={navigationMenuTriggerStyle({
                  className: cn(
                    "cursor-pointer bg-transparent px-3",
                    (isActive("news") || isActive("article")) && "text-primary font-semibold"
                  ),
                })}
              >
                {t("nav.news")}
              </button>
            </NavigationMenuItem>

            <NavigationMenuItem>
              <button
                onClick={() => go({ name: "events" })}
                className={navigationMenuTriggerStyle({
                  className: cn(
                    "cursor-pointer bg-transparent px-3",
                    isActive("events") && "text-primary font-semibold"
                  ),
                })}
              >
                {t("nav.events")}
              </button>
            </NavigationMenuItem>

            <NavigationMenuItem>
              <button
                onClick={() => go({ name: "certifications" })}
                className={navigationMenuTriggerStyle({
                  className: cn(
                    "cursor-pointer bg-transparent px-3",
                    (isActive("certifications") || isActive("certification")) && "text-primary font-semibold"
                  ),
                })}
              >
                {t("nav.certifications")}
              </button>
            </NavigationMenuItem>

            <NavigationMenuItem>
              <NavigationMenuTrigger
                className={cn(
                  "bg-transparent data-[state=open]:bg-transparent",
                  ["verify", "complaint", "gallery", "faq"].includes(view.name) && "text-primary font-semibold"
                )}
              >
                {locale === "ar" ? "الخدمات" : locale === "en" ? "Services" : "Layanan"}
              </NavigationMenuTrigger>
              <NavigationMenuContent>
                <ul className="grid w-[340px] gap-1 p-2">
                  {[
                    { view: { name: "verify" as const }, icon: ShieldCheck, title: t("nav.verify"), desc: locale === "ar" ? "تحقق من عضوية المنظم" : locale === "en" ? "Verify organizer membership" : "Verifikasi penyelenggara" },
                    { view: { name: "registry" as const }, icon: Landmark, title: t("nav.registry"), desc: locale === "ar" ? "سجل الوزارة الرسمي" : locale === "en" ? "Official Kemenag database" : "Database resmi Kemenag" },
                    { view: { name: "complaint" as const }, icon: MessageSquareWarning, title: t("nav.complaint"), desc: locale === "ar" ? "أبلغ عن مشكلة" : locale === "en" ? "Report an issue" : "Sampaikan pengaduan" },
                    { view: { name: "gallery" as const }, icon: Images, title: t("nav.gallery"), desc: locale === "ar" ? "صور الأنشطة" : locale === "en" ? "Activity photos" : "Foto kegiatan" },
                    { view: { name: "faq" as const }, icon: HelpCircle, title: t("nav.faq"), desc: locale === "ar" ? "أسئلة شائعة" : locale === "en" ? "Common questions" : "Pertanyaan umum" },
                  ].map((item) => (
                    <li key={item.title}>
                      <button
                        onClick={() => go(item.view)}
                        className="flex w-full items-start gap-3 rounded-md p-2.5 text-start transition-colors hover:bg-accent"
                      >
                        <item.icon className="mt-0.5 h-4 w-4 shrink-0 text-emerald-brand" />
                        <span className="flex flex-col">
                          <span className="text-sm font-medium">{item.title}</span>
                          <span className="text-xs text-muted-foreground">{item.desc}</span>
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>
              </NavigationMenuContent>
            </NavigationMenuItem>

            <NavigationMenuItem>
              <button
                onClick={() => go({ name: "contact" })}
                className={navigationMenuTriggerStyle({
                  className: cn(
                    "cursor-pointer bg-transparent px-3",
                    isActive("contact") && "text-primary font-semibold"
                  ),
                })}
              >
                {t("nav.contact")}
              </button>
            </NavigationMenuItem>
          </NavigationMenuList>
        </NavigationMenu>

        {/* Right actions */}
        <div className="flex items-center gap-1">
          <LanguageSwitcher />
          <ThemeToggle />
          <Button
            variant={isActive("admin") ? "default" : "outline"}
            size="sm"
            className="hidden md:inline-flex gap-1.5"
            onClick={() => go({ name: "admin" })}
          >
            <Shield className="h-3.5 w-3.5" />
            <span className="text-xs">{t("nav.admin")}</span>
          </Button>

          {/* Mobile menu */}
          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="lg:hidden h-9 w-9">
                <Menu className="h-5 w-5" />
                <span className="sr-only">Menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side={dir === "rtl" ? "right" : "left"} className="w-[300px] sm:w-[340px] flex flex-col">
              <SheetHeader>
                <SheetTitle className="flex items-center justify-between">
                  <Logo />
                </SheetTitle>
              </SheetHeader>
              <nav className="mt-4 flex flex-col gap-1">
                {navItems.map((item) => (
                  <button
                    key={item.label}
                    onClick={() => {
                      go(item.view);
                      setMobileOpen(false);
                    }}
                    className={cn(
                      "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors hover:bg-accent",
                      isActive(item.view.name) && "bg-accent text-primary"
                    )}
                  >
                    <item.icon className="h-4 w-4" />
                    {item.label}
                  </button>
                ))}
                {menuPages && menuPages.length > 0 && (
                  <>
                    <div className="my-2 flex items-center gap-2 px-3">
                      <FileText className="h-3.5 w-3.5 text-muted-foreground" />
                      <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                        {t("nav.pages")}
                      </span>
                    </div>
                    {menuPages.map((p) => (
                      <button
                        key={p.slug}
                        onClick={() => {
                          go({ name: "page", slug: p.slug });
                          setMobileOpen(false);
                        }}
                        className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors hover:bg-accent"
                      >
                        <BackIcon className="h-3.5 w-3.5 rotate-180 text-muted-foreground" />
                        <span className="line-clamp-1">{safeParse(p.title, locale)}</span>
                      </button>
                    ))}
                  </>
                )}
                <Button
                  variant={isActive("admin") ? "default" : "outline"}
                  className="mt-3 gap-1.5"
                  onClick={() => {
                    go({ name: "admin" });
                    setMobileOpen(false);
                  }}
                >
                  <Shield className="h-3.5 w-3.5" />
                  {t("nav.admin")}
                </Button>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}

function safeParse(value: string, locale: "id" | "en" | "ar"): string {
  if (!value) return "";
  try {
    const parsed = JSON.parse(value);
    if (parsed && typeof parsed === "object") return parsed[locale] || parsed.id || parsed.en || "";
    return value;
  } catch {
    return value;
  }
}
