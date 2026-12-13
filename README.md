<div align="center">

# 🕌 Majelis Umroh Nusantara (MURA)

### Platform Web Organisasi Penyelenggara Perjalanan Ibadah — PPIU · PIHK · BPW

**Situs web resmi Majelis Umroh Nusantara** — organisasi profesi yang menghimpun penyelenggara perjalanan ibadah umroh (PPIU), penyelenggara ibadah haji khusus (PIHK), dan biro perjalanan wisata (BPW) di seluruh Indonesia.

Dibangun dengan **Next.js 16 · TypeScript · Prisma · Tailwind CSS 4 · shadcn/ui** — multibahasa penuh (Indonesia · English · العربية dengan RTL), CMS seperti WordPress, panel admin command center, dan database resmi Kemenag.

</div>

---

## 📑 Daftar Isi

- [Tentang MURA](#-tentang-mura)
- [Fitur Utama](#-fitur-utama)
- [Halaman Publik](#-halaman-publik)
- [Panel Admin (CMS)](#-panel-admin-cms)
- [Database Resmi Kemenag](#-database-resmi-kemenag)
- [Layanan Sertifikasi](#-layanan-sertifikasi)
- [Tema & Desain](#-tema--desain)
- [Tumpukan Teknologi](#-tumpukan-teknologi)
- [Struktur Proyek](#-struktur-proyek)
- [Model Database](#-model-database)
- [API Endpoints](#-api-endpoints)
- [Mulai Cepat](#-mulai-cepat)
- [Kredensial Admin](#-kredensial-admin)
- [Data Seed](#-data-seed)
- [Aset Gambar](#-aset-gambar)
- [Multibahasa & RTL](#-multibahasa--rtl)
- [Pengembang & Penyedia Layanan](#-pengembang--penyedia-layanan)
- [Lisensi](#-lisensi)

---

## 🕌 Tentang MURA

**Majelis Umroh Nusantara (MURA)** adalah organisasi profesi yang berdiri pada tahun 2017 sebagai wadah persatuan penyelenggara perjalanan ibadah di Indonesia. MURA menghimpun tiga pilar penyelenggara:

| Singkatan | Nama Lengkap | Regulator |
|-----------|--------------|-----------|
| **PPIU** | Penyelenggara Perjalanan Ibadah Umroh | Kementerian Agama RI |
| **PIHK** | Penyelenggara Ibadah Haji Khusus | Kementerian Agama RI |
| **BPW** | Biro Perjalanan Wisata | Kementerian Pariwisata & Ekonomi Kreatif RI |

**Visi:** Menjadi majelis penyelenggara perjalanan ibadah terkemuka di Nusantara yang berstandar global dan diridhoi Allah.

**Misi:** Membangun ekosistem industri umroh dan haji yang sehat dan berintegritas, menjaga standar mutu, mengawal kepatuhan syariah, melindungi hak jamaah, dan membangun jejaring nasional-internasional.

---

## ✨ Fitur Utama

### 🌐 Multibahasa Penuh (3 Bahasa)
- **Bahasa Indonesia** (default)
- **English** (internasional)
- **العربية** (Arab) dengan **RTL otomatis** — `dir="rtl"`, font Amiri, layout flip
- Persistensi pilihan bahasa via `localStorage`
- 600+ kunci terjemahan (UI) + konten data multibahasa (JSON `{id, en, ar}`)

### 🎨 Tema "Nusantara Emerald"
- Palet **emerald + emas + sand** (estetika Islami-Nusantara, **tanpa indigo/biru**)
- Mode **gelap/terang** dengan `next-themes`
- Font: **Geist** (Latin) + **Amiri** (Arab)
- Ornamen Islami (bintang 8, motif arabesque, divider)
- Animasi `framer-motion` (entrance, stagger, hover)

### 📱 Responsif & Aksesibel
- Mobile-first dengan breakpoint `sm:`, `md:`, `lg:`
- Hamburger menu mobile dengan semua navigasi
- Komponen shadcn/ui aksesibel (ARIA, keyboard nav)
- Sticky footer (menempel di bawah, terdorong natural saat panjang)

### 🛡️ Perlindungan Jamaah
- **Cek Keanggotaan** — verifikasi penyelenggara resmi MURA
- **Lapor Jamaah** — portal pengaduan dengan alur 4-langkah
- Badge status (active/suspended/inactive)
- Identitas pelapor dirahasiakan

### 🎛️ CMS WordPress-like
- Editor halaman dengan **markdown live preview** per bahasa
- Editor berita dengan cover image + multibahasa
- Manajemen anggota dengan deskripsi 3-bahasa
- Manajemen sertifikasi, events, gallery, FAQ, testimoni

---

## 📄 Halaman Publik

Total **17 halaman publik** diakses via SPA view-router (single `/` route):

| # | Halaman | Deskripsi |
|---|---------|-----------|
| 1 | **Beranda** | Hero Kaaba, marquee anggota, statistik, tentang, tiga pilar PPIU/PIHK/BPW, anggota unggulan, berita, agenda, testimoni, CTA |
| 2 | **Tentang** | Visi-misi, sejarah, fitur (syariah, mutu, perlindungan, amanah) |
| 3 | **Direktori Anggota** | Cari + filter (jenis/provinsi/status) + kartu anggota MURA |
| 4 | **Detail Anggota** | Profil lengkap: kontak, lisensi, rating, status, lokasi |
| 5 | **Berita** | Filter kategori, kartu artikel |
| 6 | **Artikel** | Full article + related news |
| 7 | **Halaman CMS** | Dinamis (Tentang MURA, Visi-Misi, Syarat Keanggotaan, Kode Etik) |
| 8 | **Kontak** | Form + info + WhatsApp |
| 9 | **Agenda** | Kalender kegiatan (Mendatang/Selesai) |
| 10 | **Sertifikasi** | Overview 4 sertifikasi + manfaat |
| 11 | **Detail Sertifikasi** | PPIU/PIHK/BPW/KAN: regulator, dasar hukum, proses 5-langkah, persyaratan |
| 12 | **Direktori Kemenag** | Database resmi 63 PPIU/PIHK (BUKAN anggota MURA) |
| 13 | **Cek Keanggotaan** | Verifikasi penyelenggara MURA |
| 14 | **Lapor Jamaah** | Portal pengaduan + alur penanganan |
| 15 | **Galeri** | Grid foto + lightbox |
| 16 | **FAQ** | Accordion 4 kategori |
| 17 | **Panel Admin** | Login + dashboard CMS |

---

## 🎛️ Panel Admin (CMS)

Login dengan kredensial di [bawah](#-kredensial-admin). Dashboard command center dengan **8 section**:

### 1. Dasbor (Analytics)
- **10 kartu statistik**: MURA (Total, Aktif, PPIU, PIHK, BPW, Provinsi) + Kemenag Registry (Total, Aktif) + Pengaduan (Total, Baru)
- **3 chart analitik** (recharts):
  - Bar chart: Anggota per jenis (PPIU/PIHK/BPW)
  - Bar chart horizontal: Registry per provinsi (top 8)
  - Donut chart: Pengaduan per status
- **Aktivitas Terbaru** — feed 10 aktivitas terakhir
- **Quick Actions** — tombol akses cepat

### 2. Anggota (Members CRUD)
- Tabel anggota MURA dengan search
- Tambah/Edit/Delete via Dialog
- Form lengkap: nama, jenis, lisensi, kota, provinsi, kontak, rating, status, featured
- **Deskripsi multibahasa** (3 textarea ID/EN/AR)

### 3. Reg. Kemenag (Registry CRUD) 🆕
- Manajemen database resmi PPIU/PIHK (63 entri seeded)
- Filter: jenis, provinsi, status, search
- Tabel: nama, jenis, lisensi, kota/provinsi, tahun, status, badge MURA
- Tambah/Edit/Delete
- **isMuraMember flag** — bedakan dari anggota MURA

### 4. Halaman (Pages CMS)
- Editor **WordPress-like** dengan markdown
- **Multibahasa**: 3 editor (ID/EN/AR) + live preview per bahasa
- Slug auto-suggest, menu toggle, urutan menu, status published/draft
- Ini fitur inti: "tinggal nambah halaman" seperti WordPress

### 5. Berita (News CRUD)
- Tabel berita dengan cover thumbnail
- Form: slug, kategori, cover image, status, tanggal publikasi
- **Multibahasa**: judul, ringkasan, konten markdown (3 bahasa) + preview

### 6. Pengaduan (Complaints) 🆕
- List pengaduan jamaah dengan filter status
- Stat: Total, Baru, Diproses, Selesai
- Dialog detail: pesan lengkap + kontak jamaah + **update status inline** (received→in_progress→resolved/rejected)

### 7. Aktivitas (Activity Log) 🆕
- Timeline 30 aktivitas terakhir
- Color-code: created (emerald), updated (amber), deleted (rose), login (teal)
- Audit trail untuk semua aksi CRUD

### 8. Pengaturan (Settings)
- Identitas situs multibahasa (nama, tagline, alamat)
- Kontak: telepon, email, WhatsApp
- Info admin user

---

## 📊 Database Resmi Kemenag

Database **terpisah** dari anggota MURA — berisi penyelenggara berizin resmi dari Kementerian Agama RI.

| Data | Jumlah | Sumber |
|------|--------|--------|
| **PPIU** | 45 entri | Kemenag + HIMPUH (nama real: PT Absas Al Rahalah, PT Adzikra, PT Afi Tour, PT Menara Makkah, PT Goenawan Erawisata, PT Jejak Imani, PT Alhijaz Indowisata, dll) |
| **PIHK** | 18 entri | Kemenag (PT Asphurindo, PT Rabbanitour, PT Almiratravel, PT Palumatravel, dll) |
| **Total** | **63 entri** | Sebaran: Aceh, Sumatera, Jawa, Bali, Nusa Tenggara, Kalimantan, Sulawesi, Maluku, Papua |

**Penting:** Setiap entri punya flag `isMuraMember` (default `false`). Halaman publik menampilkan banner catatan: *"Data ini BUKAN daftar anggota MURA"*.

---

## 🎓 Layanan Sertifikasi

4 sertifikasi resmi dengan info lengkap dari riset web (Kemenag, Sucofindo, LSUHK, OSS, BNSP, KAN):

| Sertifikasi | Regulator | Dasar Hukum | Masa Berlaku | Konten |
|-------------|-----------|-------------|--------------|--------|
| **PPIU** 🟢 | Kementerian Agama RI | KMA No. 1251/2021 | 5 tahun | 5 langkah proses, 8 persyaratan |
| **PIHK** 🟡 | Kementerian Agama RI | KMA 1251/2021 + PMA Haji Khusus | 5 tahun | 5 langkah, 7 persyaratan (modal min Rp 5M) |
| **BPW** 🔵 | Kementerian Pariwisata | UU 10/2009 + PP 42/2023 | 5 tahun | 5 langkah (NIB+TDUP+Sertifikat LSP), 8 persyaratan |
| **KAN** 🟠 | Komite Akreditasi Nasional | PP 2/2021 + ISO/IEC 17011 | 5 tahun | 5 langkah, 8 persyaratan, pengakuan internasional ILAC/IAF |

Setiap sertifikasi memiliki: deskripsi markdown multibahasa, regulator, dasar hukum, masa berlaku, **5 langkah proses** (stepper visual), **7-8 persyaratan**, 6 manfaat, dan CTA pengajuan.

---

## 🎨 Tema & Desain

### Palet Warna "Nusantara Emerald"
```
Light Mode:
- Background: warm cream/sand (oklch 0.985 0.008 85)
- Primary: deep emerald (oklch 0.42 0.09 165)
- Accent: warm gold (oklch 0.78 0.13 80)

Dark Mode:
- Background: deep teal-emerald night (oklch 0.17 0.02 170)
- Primary: emerald light (oklch 0.7 0.12 162)
- Accent: gold (oklch 0.8 0.13 80)
```

### Logo MURA (SVG)
Logo kustom: lingkaran emerald + bintang 8 emas + kubah masjid + bulan sabit — melambangkan persatuan penyelenggara ibadah Nusantara.

### Logo Mitra & Asosiasi (10 SVG inline)
Kemenag RI · BPKH · AMPHURI · HIMPUH · ASITA · MUI Halal · Bank Syariah (BSI) · Garuda · Saudia · Sertifikasi MURA

### Utilities Kustom
- `pattern-overlay` — motif titik Islami
- `glass` — efek kaca blur
- `text-gradient-emerald` — gradien teks emerald→gold
- `bg-gradient-emerald` / `bg-gradient-gold`
- `prose-mura` — styling markdown konten CMS
- `animate-marquee` — scrolling anggota (auto-reverse RTL)
- `divider-ornament` — divider berbintang
- `flip-rtl` — flip ikon directional di RTL

---

## 🛠️ Tumpukan Teknologi

| Kategori | Teknologi |
|----------|-----------|
| **Framework** | Next.js 16 (App Router) |
| **Bahasa** | TypeScript 5 |
| **Styling** | Tailwind CSS 4 + shadcn/ui (New York) |
| **Database** | Prisma ORM + SQLite |
| **State (client)** | Zustand (nav store) |
| **State (server)** | TanStack Query v5 |
| **Form** | React Hook Form + Zod |
| **i18n** | Custom context (ID/EN/AR) + JSON dictionaries |
| **Tema** | next-themes (dark/light) |
| **Animasi** | framer-motion |
| **Chart** | recharts |
| **Markdown** | react-markdown + @mdxeditor/editor |
| **Ikon** | lucide-react |
| **Toast** | sonner |
| **Auth** | Cookie-based session (custom) |
| **Font** | Geist (Latin) + Amiri (Arab) via next/font |

---

## 📁 Struktur Proyek

```
mura/
├── prisma/
│   └── schema.prisma              # 15 model database
├── public/
│   └── mura/                      # 11 gambar AI (hero, event, gallery, news)
├── scripts/
│   ├── seed.ts                    # Seed awal (members, pages, news, settings)
│   ├── seed-extended.ts           # Events, gallery, FAQ, testimonials
│   ├── seed-certifications.ts     # 4 sertifikasi + steps + requirements
│   ├── seed-registry.ts           # 63 PPIU/PIHK dari Kemenag
│   ├── add-arofah.ts              # Anggota pertama PT Arofah
│   └── gen-images*.ts             # Generate gambar AI
├── src/
│   ├── app/
│   │   ├── layout.tsx             # Root layout (font Amiri + providers)
│   │   ├── page.tsx               # SPA view router (17 views)
│   │   ├── globals.css            # Tema Nusantara Emerald + utilities
│   │   └── api/                   # 25 API routes
│   │       ├── auth/              # Login/logout session
│   │       ├── members/           # CRUD anggota MURA
│   │       ├── pages/             # CRUD halaman CMS
│   │       ├── news/              # CRUD berita + related
│   │       ├── events/            # CRUD agenda
│   │       ├── gallery/           # CRUD galeri
│   │       ├── faq/               # CRUD FAQ
│   │       ├── testimonials/      # CRUD testimoni
│   │       ├── certifications/    # CRUD sertifikasi
│   │       ├── registry/          # CRUD + stats Kemenag registry
│   │       ├── complaint/         # Submit pengaduan (public)
│   │       ├── contact/           # Submit kontak (public)
│   │       ├── settings/          # Site settings
│   │       ├── stats/             # MURA stats
│   │       └── admin/
│   │           ├── activity/      # Activity log
│   │           └── complaints/    # Admin complaint management
│   ├── components/
│   │   ├── layout/
│   │   │   ├── header.tsx         # Sticky nav + Services dropdown + mobile
│   │   │   ├── footer.tsx         # 4-col + partners + Digiman/JuraganWebsite
│   │   │   ├── logo.tsx           # SVG emblem MURA
│   │   │   ├── language-switcher.tsx
│   │   │   └── theme-toggle.tsx
│   │   ├── shared/
│   │   │   ├── section.tsx        # SectionHeading, OrnamentDivider
│   │   │   ├── badges.tsx         # MemberTypeBadge, StatusBadge
│   │   │   └── partners-logos.tsx # 10 SVG logo mitra
│   │   ├── views/                 # 17 view components
│   │   │   ├── home-view.tsx
│   │   │   ├── members-view.tsx
│   │   │   ├── member-detail-view.tsx
│   │   │   ├── registry-view.tsx
│   │   │   ├── certifications-view.tsx
│   │   │   ├── certification-detail-view.tsx
│   │   │   ├── verify-view.tsx
│   │   │   ├── complaint-view.tsx
│   │   │   ├── events-view.tsx
│   │   │   ├── gallery-view.tsx
│   │   │   ├── faq-view.tsx
│   │   │   ├── news-view.tsx
│   │   │   ├── article-view.tsx
│   │   │   ├── page-view.tsx
│   │   │   ├── about-view.tsx
│   │   │   ├── contact-view.tsx
│   │   │   └── admin-view.tsx     # Command center (8 sections)
│   │   └── ui/                    # shadcn/ui (50+ components)
│   ├── lib/
│   │   ├── db.ts                  # Prisma client
│   │   ├── api.ts                 # React Query hooks + types
│   │   ├── i18n.tsx               # I18nProvider + useI18n + ml()
│   │   ├── translations.ts        # 600+ keys (ID/EN/AR)
│   │   ├── nav-store.ts           # Zustand SPA router
│   │   ├── auth.ts                # Cookie session
│   │   ├── providers.tsx          # Theme + Query + I18n
│   │   └── utils.ts
│   └── hooks/
│       ├── use-toast.ts
│       └── use-mobile.ts
├── package.json
├── next.config.ts
├── tailwind.config.ts
├── tsconfig.json
├── components.json                # shadcn/ui config
└── README.md                      # File ini
```

---

## 🗄️ Model Database

15 model Prisma:

| Model | Deskripsi | Field Multibahasa |
|-------|-----------|-------------------|
| `Member` | Anggota MURA (PPIU/PIHK/BPW) | description |
| `Page` | Halaman CMS dinamis | title, excerpt, content |
| `News` | Artikel berita | title, excerpt, content |
| `Setting` | Pengaturan situs (key-value) | value (JSON) |
| `AdminUser` | User admin CMS | — |
| `Event` | Agenda kegiatan | title, description |
| `GalleryItem` | Foto galeri | title |
| `Faq` | FAQ | question, answer |
| `Testimonial` | Testimoni | quote |
| `Complaint` | Pengaduan jamaah | — |
| `OfficialRegistry` | Database Kemenag (PPIU/PIHK) | — |
| `ActivityLog` | Audit trail aktivitas admin | — |
| `Certification` | Layanan sertifikasi | name, fullName, shortDesc, description, regulator, legalBasis, validity |
| `CertificationStep` | Langkah proses sertifikasi | title, description |
| `CertificationRequirement` | Persyaratan sertifikasi | requirement |

**Catatan:** Field multibahasa disimpan sebagai JSON string `{"id":"...","en":"...","ar":"..."}` dan di-parse dengan helper `ml(value, locale)`.

---

## 🔌 API Endpoints

### Public APIs
| Endpoint | Method | Deskripsi |
|----------|--------|-----------|
| `/api/members` | GET, POST | List/create anggota MURA |
| `/api/members/[id]` | GET, PUT, DELETE | CRUD anggota |
| `/api/pages` | GET, POST | List/create halaman CMS |
| `/api/pages/[slug]` | GET, PUT, DELETE | CRUD halaman |
| `/api/news` | GET, POST | List/create berita |
| `/api/news/[slug]` | GET, PUT, DELETE | CRUD berita |
| `/api/news/[slug]/related` | GET | Berita terkait |
| `/api/events` | GET, POST | List/create agenda |
| `/api/gallery` | GET, POST | List/create galeri |
| `/api/faq` | GET, POST | List/create FAQ |
| `/api/testimonials` | GET, POST | List/create testimoni |
| `/api/certifications` | GET, POST | List/create sertifikasi |
| `/api/certifications/[code]` | GET | Detail sertifikasi |
| `/api/registry` | GET, POST | List/create registry Kemenag |
| `/api/registry/[id]` | GET, PUT, DELETE | CRUD registry |
| `/api/registry/stats` | GET | Statistik registry |
| `/api/stats` | GET | Statistik MURA |
| `/api/settings` | GET, PUT | Site settings |
| `/api/contact` | POST | Submit form kontak |
| `/api/complaint` | GET, POST | Submit pengaduan jamaah |
| `/api/auth` | GET, POST | Login/logout session |

### Admin APIs
| Endpoint | Method | Deskripsi |
|----------|--------|-----------|
| `/api/admin/complaints` | GET | List pengaduan (admin) |
| `/api/admin/complaints/[id]` | PUT | Update status pengaduan |
| `/api/admin/activity` | GET | Activity log |

---

## 🚀 Mulai Cepat

### Prasyarat
- Node.js 18+ / Bun
- SQLite (sudah termasuk)

### Instalasi

```bash
# Clone repository
git clone https://github.com/gunaracorp/mura.git
cd mura

# Install dependencies
bun install
# atau: npm install

# Setup environment
echo "DATABASE_URL=file:./db/custom.db" > .env

# Push schema database & generate Prisma client
bun run db:push
bun run db:generate

# Jalankan seed (urutan penting)
bun run scripts/seed.ts                  # Members, pages, news, settings, admin
bun run scripts/seed-extended.ts          # Events, gallery, FAQ, testimonials
bun run scripts/seed-certifications.ts    # 4 sertifikasi
bun run scripts/seed-registry.ts          # 63 PPIU/PIHK Kemenag
bun run scripts/add-arofah.ts             # Anggota pertama PT Arofah

# Jalankan dev server
bun run dev
```

Buka `http://localhost:3000` di browser.

### Scripts Tersedia

```bash
bun run dev        # Dev server (port 3000)
bun run lint       # ESLint check
bun run db:push    # Push schema ke SQLite
bun run db:generate # Generate Prisma client
bun run db:migrate # Migrasi database
bun run db:reset   # Reset database
```

---

## 🔐 Kredensial Admin

Panel admin dapat diakses dengan:

```
URL:      klik tombol "Panel Admin" di header
Username: admin
Password: mura2024
```

> ⚠️ **Penting:** Ganti password default di production! Edit via seed atau langsung di database (`AdminUser` table).

---

## 🌱 Data Seed

Database sudah ter-seed dengan data realistis:

| Data | Jumlah |
|------|--------|
| Anggota MURA | 18 (termasuk PT AROFAH GLOBAL SISTEM sebagai anggota pertama) |
| Halaman CMS | 4 (Tentang, Visi-Misi, Syarat Keanggotaan, Kode Etik) |
| Berita | 3 |
| Agenda | 5 (3 mendatang, 2 selesai) |
| Galeri | 8 foto |
| FAQ | 7 pertanyaan (4 kategori) |
| Testimoni | 5 |
| Sertifikasi | 4 (PPIU/PIHK/BPW/KAN) dengan 5 langkah + 7-8 persyaratan |
| Registry Kemenag | 63 (45 PPIU + 18 PIHK) |
| Admin User | 1 (admin/mura2024) |
| Site Settings | lengkap (nama, tagline, alamat, kontak) |

---

## 🖼️ Aset Gambar

11 gambar AI di-generate dengan `z-ai-web-dev-sdk` di `public/mura/`:

| File | Deskripsi |
|------|-----------|
| `hero-kaaba.png` | Kaaba fajar (hero home) |
| `about-pilgrims.png` | Jamaah Indonesia (section about) |
| `news-1.png` | Cover berita masjid |
| `news-2.png` | Cover berita Nusantara |
| `news-3.png` | Cover berita tasbih |
| `event-seminar.png` | Seminar nasional |
| `event-training.png` | Pelatihan pemandu |
| `event-meeting.png` | Rapat koordinasi |
| `gallery-1.png` | Kaaba malam |
| `gallery-2.png` | Masjid Nabawi |
| `gallery-3.png` | Jamaah keluarga |

Regenerate: `bun run scripts/gen-images.ts`

---

## 🌍 Multibahasa & RTL

### Bahasa Didukung
- 🇮🇩 **Indonesia** (default)
- 🇬🇧 **English**
- 🇸🇦 **العربية** (Arab)

### Implementasi
- **UI strings**: 600+ kunci terjemahan di `src/lib/translations.ts`
- **Konten data**: disimpan sebagai JSON `{id, en, ar}`, di-parse dengan `ml(value, locale)`
- **RTL otomatis**: saat Arab dipilih, `document.documentElement.dir = "rtl"` + `lang = "ar"`
- **Font Arab**: Amiri (Google Fonts) via `next/font`
- **Logical CSS**: `ps-`/`pe-`/`ms-`/`me-`/`start-`/`end-` (bukan left/right)
- **Ikon flip**: class `flip-rtl` untuk ikon directional
- **Persistensi**: pilihan bahasa disimpan di `localStorage` key `mura-locale`

### Helper
```tsx
import { useI18n, ml } from "@/lib/i18n";

const { t, locale, dir, isRTL } = useI18n();
t("hero.title");              // string UI
ml(member.description, locale); // konten data multibahasa
```

---

## 🏢 Pengembang & Penyedia Layanan

<div align="center">

**Dikembangkan oleh**

### PT Digital Bisnis Manajemen
#### (Digiman)

**Penyedia Layanan**

### JuraganWebsite

</div>

---

## 📜 Lisensi

© 2024 Majelis Umroh Nusantara (MURA). Hak cipta dilindungi.

Dibuat dengan dedikasi untuk jamaah Nusantara. ✦

---

<div align="center">

**بسم الله الرحمن الرحيم**

*Bersatu membangun kemuliaan ibadah dan kemaslahatan jamaah Nusantara.*

🤲 *Semoga amal jariyah bagi seluruh tim pengembang.*

</div>
