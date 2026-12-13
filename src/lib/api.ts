"use client";

import { useQuery } from "@tanstack/react-query";

export interface Member {
  id: string;
  name: string;
  type: "PPIU" | "PIHK" | "BPW";
  licenseNumber: string | null;
  city: string | null;
  province: string | null;
  address: string | null;
  phone: string | null;
  email: string | null;
  website: string | null;
  logo: string | null;
  description: string;
  rating: number;
  status: "active" | "suspended" | "inactive";
  featured: boolean;
  joinDate: string | null;
  createdAt: string;
}

export interface CmsPage {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  featuredImage: string | null;
  status: "published" | "draft";
  showInMenu: boolean;
  menuOrder: number;
  layout: string;
  createdAt: string;
  updatedAt: string;
}

export interface NewsArticle {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  coverImage: string | null;
  category: string;
  status: string;
  publishedAt: string;
  createdAt: string;
}

export interface Stats {
  total: number;
  active: number;
  ppiu: number;
  pihk: number;
  bpw: number;
  provinces: number;
  news: number;
}

async function fetcher<T>(url: string): Promise<T> {
  const res = await fetch(url);
  if (!res.ok) throw new Error("Network error");
  return res.json();
}

export function useMembers(params?: { type?: string; province?: string; status?: string; search?: string; featured?: boolean }) {
  const qs = new URLSearchParams();
  if (params?.type && params.type !== "all") qs.set("type", params.type);
  if (params?.province && params.province !== "all") qs.set("province", params.province);
  if (params?.status && params.status !== "all") qs.set("status", params.status);
  if (params?.search) qs.set("search", params.search);
  if (params?.featured) qs.set("featured", "true");
  return useQuery<Member[]>({
    queryKey: ["members", qs.toString()],
    queryFn: () => fetcher<{ members: Member[] }>(`/api/members?${qs}`).then((r) => r.members),
  });
}

export function useMember(id: string | null) {
  return useQuery<Member>({
    queryKey: ["member", id],
    queryFn: () => fetcher<{ member: Member }>(`/api/members/${id}`).then((r) => r.member),
    enabled: !!id,
  });
}

export function useMenuPages() {
  return useQuery<CmsPage[]>({
    queryKey: ["pages", "menu"],
    queryFn: () => fetcher<{ pages: CmsPage[] }>(`/api/pages?menu=true`).then((r) => r.pages),
    staleTime: 60_000,
  });
}

export function useAllPages() {
  return useQuery<CmsPage[]>({
    queryKey: ["pages", "all"],
    queryFn: () => fetcher<{ pages: CmsPage[] }>(`/api/pages`).then((r) => r.pages),
  });
}

export function usePage(slug: string | null) {
  return useQuery<CmsPage>({
    queryKey: ["page", slug],
    queryFn: () => fetcher<{ page: CmsPage }>(`/api/pages/${slug}`).then((r) => r.page),
    enabled: !!slug,
  });
}

export function useNews(limit = 20) {
  return useQuery<NewsArticle[]>({
    queryKey: ["news", limit],
    queryFn: () => fetcher<{ news: NewsArticle[] }>(`/api/news?limit=${limit}`).then((r) => r.news),
  });
}

export function useArticle(slug: string | null) {
  return useQuery<NewsArticle>({
    queryKey: ["article", slug],
    queryFn: () => fetcher<{ article: NewsArticle }>(`/api/news/${slug}`).then((r) => r.article),
    enabled: !!slug,
  });
}

export function useRelatedNews(slug: string | null) {
  return useQuery<NewsArticle[]>({
    queryKey: ["related", slug],
    queryFn: () => fetcher<{ news: NewsArticle[] }>(`/api/news/${slug}/related`).then((r) => r.news),
    enabled: !!slug,
  });
}

export function useStats() {
  return useQuery<Stats>({
    queryKey: ["stats"],
    queryFn: () => fetcher<Stats>(`/api/stats`),
    staleTime: 60_000,
  });
}

export interface SiteSettings {
  name: string;
  shortName: string;
  tagline: string;
  address: string;
  phone: string;
  email: string;
  whatsapp: string;
}

export function useSettings() {
  return useQuery<SiteSettings>({
    queryKey: ["settings"],
    queryFn: () => fetcher<{ settings: Record<string, unknown> }>(`/api/settings`).then((r) => r.settings.site as SiteSettings),
    staleTime: 120_000,
  });
}

export function useProvinces() {
  return useQuery<string[]>({
    queryKey: ["provinces"],
    queryFn: async () => {
      const data = await fetcher<{ members: Member[] }>(`/api/members`);
      const provinces = Array.from(new Set(data.members.map((m) => m.province).filter(Boolean))) as string[];
      return provinces.sort();
    },
    staleTime: 120_000,
  });
}

// Events
export interface EventItem {
  id: string;
  title: string;
  description: string;
  location: string | null;
  coverImage: string | null;
  startDate: string;
  endDate: string | null;
  category: string;
  status: string;
  createdAt: string;
}

export function useEvents(status?: string) {
  const qs = new URLSearchParams();
  if (status && status !== "all") qs.set("status", status);
  return useQuery<EventItem[]>({
    queryKey: ["events", qs.toString()],
    queryFn: () => fetcher<{ events: EventItem[] }>(`/api/events?${qs}`).then((r) => r.events),
  });
}

// Gallery
export interface GalleryItemData {
  id: string;
  title: string;
  image: string;
  category: string;
  eventDate: string | null;
  createdAt: string;
}

export function useGallery(category?: string) {
  const qs = new URLSearchParams();
  if (category && category !== "all") qs.set("category", category);
  return useQuery<GalleryItemData[]>({
    queryKey: ["gallery", qs.toString()],
    queryFn: () => fetcher<{ items: GalleryItemData[] }>(`/api/gallery?${qs}`).then((r) => r.items),
  });
}

// FAQ
export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category: string;
  order: number;
}

export function useFaq() {
  return useQuery<FaqItem[]>({
    queryKey: ["faq"],
    queryFn: () => fetcher<{ faqs: FaqItem[] }>(`/api/faq`).then((r) => r.faqs),
    staleTime: 120_000,
  });
}

// Testimonials
export interface TestimonialItem {
  id: string;
  name: string;
  role: string | null;
  company: string | null;
  avatar: string | null;
  quote: string;
  rating: number;
  featured: boolean;
  order: number;
}

export function useTestimonials() {
  return useQuery<TestimonialItem[]>({
    queryKey: ["testimonials"],
    queryFn: () => fetcher<{ testimonials: TestimonialItem[] }>(`/api/testimonials`).then((r) => r.testimonials),
    staleTime: 120_000,
  });
}

// Certifications
export interface CertificationStep {
  id: string;
  step: number;
  title: string;
  description: string;
}
export interface CertificationRequirement {
  id: string;
  requirement: string;
}
export interface Certification {
  id: string;
  code: string;
  name: string;
  fullName: string;
  shortDesc: string;
  description: string;
  regulator: string;
  legalBasis: string;
  validity: string;
  icon: string;
  color: string;
  order: number;
  steps: CertificationStep[];
  requirements: CertificationRequirement[];
}

export function useCertifications() {
  return useQuery<Certification[]>({
    queryKey: ["certifications"],
    queryFn: () => fetcher<{ certifications: Certification[] }>(`/api/certifications`).then((r) => r.certifications),
    staleTime: 120_000,
  });
}

export function useCertification(code: string | null) {
  return useQuery<Certification>({
    queryKey: ["certification", code],
    queryFn: () => fetcher<{ certification: Certification }>(`/api/certifications/${code}`).then((r) => r.certification),
    enabled: !!code,
  });
}

// Official Kemenag Registry (PPIU & PIHK resmi — BUKAN anggota MURA)
export interface RegistryItem {
  id: string;
  name: string;
  type: "PPIU" | "PIHK";
  licenseNumber: string | null;
  city: string | null;
  province: string | null;
  address: string | null;
  phone: string | null;
  email: string | null;
  website: string | null;
  status: string;
  licenseYear: number | null;
  source: string;
  isMuraMember: boolean;
  createdAt: string;
  updatedAt: string;
}

export function useRegistry(params?: { type?: string; province?: string; status?: string; search?: string }) {
  const qs = new URLSearchParams();
  if (params?.type && params.type !== "all") qs.set("type", params.type);
  if (params?.province && params.province !== "all") qs.set("province", params.province);
  if (params?.status && params.status !== "all") qs.set("status", params.status);
  if (params?.search) qs.set("search", params.search);
  return useQuery<RegistryItem[]>({
    queryKey: ["registry", qs.toString()],
    queryFn: () => fetcher<{ items: RegistryItem[] }>(`/api/registry?${qs}`).then((r) => r.items),
  });
}

export interface RegistryStats {
  total: number;
  ppiu: number;
  pihk: number;
  active: number;
  muraMembers: number;
  byProvince: { province: string; count: number }[];
}

export function useRegistryStats() {
  return useQuery<RegistryStats>({
    queryKey: ["registry-stats"],
    queryFn: () => fetcher<RegistryStats>(`/api/registry/stats`),
    staleTime: 60_000,
  });
}

// Admin: complaints management
export interface ComplaintItem {
  id: string;
  memberName: string | null;
  pilgrimName: string;
  email: string;
  phone: string | null;
  category: string;
  subject: string;
  message: string;
  status: string;
  createdAt: string;
}

export function useAdminComplaints(status?: string) {
  const qs = new URLSearchParams();
  if (status && status !== "all") qs.set("status", status);
  return useQuery<ComplaintItem[]>({
    queryKey: ["admin-complaints", qs.toString()],
    queryFn: () => fetcher<{ complaints: ComplaintItem[] }>(`/api/admin/complaints?${qs}`).then((r) => r.complaints),
  });
}

// Admin: activity log
export interface ActivityLogItem {
  id: string;
  action: string;
  entity: string;
  entityId: string | null;
  detail: string | null;
  actor: string;
  createdAt: string;
}

export function useActivityLog() {
  return useQuery<ActivityLogItem[]>({
    queryKey: ["activity-log"],
    queryFn: () => fetcher<{ logs: ActivityLogItem[] }>(`/api/admin/activity`).then((r) => r.logs),
    staleTime: 15_000,
  });
}
