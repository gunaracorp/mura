"use client";

import { useNav } from "@/lib/nav-store";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { HomeView } from "@/components/views/home-view";
import { AboutView } from "@/components/views/about-view";
import { MembersView } from "@/components/views/members-view";
import { MemberDetailView } from "@/components/views/member-detail-view";
import { NewsView } from "@/components/views/news-view";
import { ArticleView } from "@/components/views/article-view";
import { PageView } from "@/components/views/page-view";
import { ContactView } from "@/components/views/contact-view";
import { AdminView } from "@/components/views/admin-view";
import { EventsView } from "@/components/views/events-view";
import { VerifyView } from "@/components/views/verify-view";
import { ComplaintView } from "@/components/views/complaint-view";
import { GalleryView } from "@/components/views/gallery-view";
import { FaqView } from "@/components/views/faq-view";
import { CertificationsView } from "@/components/views/certifications-view";
import { CertificationDetailView } from "@/components/views/certification-detail-view";
import { RegistryView } from "@/components/views/registry-view";
import { AnimatePresence, motion } from "framer-motion";
import { useI18n } from "@/lib/i18n";

export default function Home() {
  const { view } = useNav();
  const { dir } = useI18n();

  const renderView = () => {
    switch (view.name) {
      case "home":
        return <HomeView />;
      case "about":
        return <AboutView />;
      case "members":
        return <MembersView />;
      case "member":
        return <MemberDetailView id={view.id} />;
      case "news":
        return <NewsView />;
      case "article":
        return <ArticleView slug={view.slug} />;
      case "page":
        return <PageView slug={view.slug} />;
      case "contact":
        return <ContactView />;
      case "admin":
        return <AdminView />;
      case "events":
        return <EventsView />;
      case "verify":
        return <VerifyView />;
      case "complaint":
        return <ComplaintView />;
      case "gallery":
        return <GalleryView />;
      case "faq":
        return <FaqView />;
      case "certifications":
        return <CertificationsView />;
      case "certification":
        return <CertificationDetailView code={view.code} />;
      case "registry":
        return <RegistryView />;
      default:
        return <HomeView />;
    }
  };

  const key =
    view.name === "member"
      ? `member-${view.id}`
      : view.name === "article"
      ? `article-${view.slug}`
      : view.name === "page"
      ? `page-${view.slug}`
      : view.name === "certification"
      ? `cert-${view.code}`
      : view.name;

  return (
    <div dir={dir} className="flex min-h-screen flex-col bg-background">
      <Header />
      <main className="flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={key}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
          >
            {renderView()}
          </motion.div>
        </AnimatePresence>
      </main>
      <Footer />
    </div>
  );
}
