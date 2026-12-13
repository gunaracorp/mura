import type { Metadata } from "next";
import { Geist, Geist_Mono, Amiri } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Providers } from "@/lib/providers";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const amiri = Amiri({
  variable: "--font-amiri",
  subsets: ["arabic", "latin"],
  weight: ["400", "700"],
});

export const metadata: Metadata = {
  title: "MURA — Majelis Umroh Nusantara",
  description:
    "Majelis Umroh Nusantara (MURA) — organisasi profesi penyelenggara perjalanan ibadah PPIU, PIHK, dan BPW di Indonesia. Bersatu membangun kemuliaan ibadah.",
  keywords: ["MURA", "Umroh", "Haji", "PPIU", "PIHK", "BPW", "Nusantara", "Indonesia"],
  authors: [{ name: "Majelis Umroh Nusantara" }],
  openGraph: {
    title: "MURA — Majelis Umroh Nusantara",
    description: "Mitra terpercaya penyelenggara perjalanan ibadah Nusantara.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="id" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${amiri.variable} antialiased bg-background text-foreground`}
      >
        <Providers>{children}</Providers>
        <Toaster />
        <Sonner position="top-center" richColors />
      </body>
    </html>
  );
}
