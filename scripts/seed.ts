import { db } from "../src/lib/db";

const ml = (id: string, en: string, ar: string) => JSON.stringify({ id, en, ar });

async function main() {
  console.log("Seeding MURA database...");

  // Admin user
  await db.adminUser.upsert({
    where: { username: "admin" },
    update: {},
    create: { username: "admin", password: "mura2024", name: "Administrator MURA", role: "admin" },
  });

  // Settings
  await db.setting.upsert({
    where: { id: "site" },
    update: {},
    create: {
      id: "site",
      value: JSON.stringify({
        name: ml("Majelis Umroh Nusantara", "Majelis Umroh Nusantara", "مجلس العمرة النوسانتاري"),
        shortName: ml("MURA", "MURA", "مورا"),
        tagline: ml(
          "Bersatu Membangun Kemuliaan Ibadah",
          "United in Building the Dignity of Worship",
          "متحدون لبناء كرامة العبادة"
        ),
        address: ml(
          "Gedung MURA Lantai 5, Jl. M.H. Thamrin No. 28, Jakarta Pusat 10250",
          "MURA Building 5th Floor, Jl. M.H. Thamrin No. 28, Central Jakarta 10250",
          "مبنى مورا الطابق الخامس، شارع م. ه. ثمرين رقم 28، جاكرتا الوسطى 10250"
        ),
        phone: "+62 21 3148 7700",
        email: "sekretariat@mura.or.id",
        whatsapp: "+62 811 8000 100",
      }),
    },
  });

  // Members
  const members = [
    { name: "Al-Haramain Wisata Ibadah", type: "PPIU", license: "PPIU-778/2019", city: "Jakarta", province: "DKI Jakarta", rating: 4.9, featured: true,
      desc: ml("Spesialis paket umroh premium dengan hotel bintang 5 dekat Haram.", "Specialist in premium umrah packages with 5-star hotels near the Haram.", "متخصص في باقات العمرة المتميزة بفنادق الخمسة نجوم قرب الحرم.") },
    { name: "Nurul Qolbi Travel", type: "PPIU", license: "PPIU-1023/2020", city: "Surabaya", province: "Jawa Timur", rating: 4.8, featured: true,
      desc: ml("Melayani umroh reguler dan plus tur Keliling Madinah.", "Serving regular umrah and plus tours around Madinah.", "يخدم العمرة العادية والجولات السياحية حول المدينة.") },
    { name: "Safar Dunia Islami", type: "PPIU", license: "PPIU-455/2018", city: "Bandung", province: "Jawa Barat", rating: 4.7, featured: true,
      desc: ml("Paket umroh ekonomis dan eksekutif dengan pembimbing berpengalaman.", "Economy and executive umrah packages with experienced guides.", "باقات عمرة اقتصادية وتنفيذية مع مرشدين ذوي خبرة.") },
    { name: "Haramain Indah Tour", type: "PPIU", license: "PPIU-889/2017", city: "Semarang", province: "Jawa Tengah", rating: 4.6,
      desc: ml("Lebih dari 15 tahun melayani jamaah umroh Jawa Tengah.", "Over 15 years serving umrah pilgrims of Central Java.", "أكثر من 15 عامًا في خدمة حجاج عمرة جاوة الوسطى.") },
    { name: "Baitullah Amanah", type: "PPIU", license: "PPIU-1201/2021", city: "Medan", province: "Sumatera Utara", rating: 4.7,
      desc: ml("Mitra umroh terpercaya untuk Sumatera bagian utara.", "Trusted umrah partner for North Sumatra.", "شريك العمرة الموثوق لشمال سومطرة.") },
    { name: "Raudhah Wisata Muslim", type: "PPIU", license: "PPIU-334/2022", city: "Makassar", province: "Sulawesi Selatan", rating: 4.5,
      desc: ml("Melayani jamaah dari Indonesia Timur dengan penerbangan langsung.", "Serving pilgrims from Eastern Indonesia with direct flights.", "يخدم الحجاج من شرق إندونيسيا برحلات مباشرة.") },
    { name: "Mabrur Wisata Ibadah", type: "PIHK", license: "PIHK-208/2020", city: "Jakarta", province: "DKI Jakarta", rating: 4.9, featured: true,
      desc: ml("Penyelenggara haji khusus dengan layanan VIP dan pembimbing dokter.", "Special hajj organizer with VIP service and doctor guides.", "منظم حج خاص بخدمات كبار الشخصيات ومرشدين أطباء.") },
    { name: "Darul Hidayah Haji Khusus", type: "PIHK", license: "PIHK-156/2019", city: "Surabaya", province: "Jawa Timur", rating: 4.8,
      desc: ml("Fokus pada kenyamanan lansia dalam ibadah haji khusus.", "Focused on the comfort of elderly pilgrims in special hajj.", "يركز على راحة كبار السن في الحج الخاص.") },
    { name: "Al-Mutawif Indonesia", type: "PIHK", license: "PIHK-099/2018", city: "Bandung", province: "Jawa Barat", rating: 4.7,
      desc: ml("Tim mutawif berpengalaman lulusan Universitas Madinah.", "Experienced mutawif team, graduates of Madinah University.", "فريق مطوّف ذو خبرة من خريجي جامعة المدينة.") },
    { name: "Wisata Religiku", type: "BPW", license: "BPW-5501/2021", city: "Yogyakarta", province: "DI Yogyakarta", rating: 4.6,
      desc: ml("Paket wisata religi ke Wali Songo dan situs bersejarah.", "Religious tour packages to Wali Songo and historical sites.", "باقات سياحة دينية إلى الأولياء التسعة والمواقع التاريخية.") },
    { name: "Nusantara Halal Tour", type: "BPW", license: "BPW-4477/2020", city: "Jakarta", province: "DKI Jakarta", rating: 4.5,
      desc: ml("Wisata halal domestik dan mancanegara untuk keluarga.", "Domestic and international halal tourism for families.", "سياحة حلال محلية ودولية للعائلات.") },
    { name: "Ziarah Khusus Nusantara", type: "BPW", license: "BPW-6612/2022", city: "Solo", province: "Jawa Tengah", rating: 4.4,
      desc: ml("Ziarah wali dan wisata religi terpadu se-Jawa.", "Wali pilgrimage and integrated religious tourism across Java.", "زيارة الأولياء والسياحة الدينية المتكاملة في جاوة.") },
    { name: "Aceh Mubarok Travel", type: "PPIU", license: "PPIU-1410/2020", city: "Banda Aceh", province: "Aceh", rating: 4.6,
      desc: ml("Serambi Makkah menghadirkan layanan umroh terbaik.", "The Veranda of Mecca presents the best umrah service.", "شرفة مكة تقدم أفضل خدمة عمرة.") },
    { name: "Andalusia Muslim Travel", type: "PPIU", license: "PPIU-2200/2019", city: "Padang", province: "Sumatera Barat", rating: 4.7,
      desc: ml("Paket umroh Minangkabau dengan kuliner halal khas.", "Minangkabau umrah packages with signature halal cuisine.", "باقات عمرة مينانغكابو مع المأكولات الحلال المميزة.") },
    { name: "Banjarmasin Kalimantan Tour", type: "BPW", license: "BPW-7711/2021", city: "Banjarmasin", province: "Kalimantan Selatan", rating: 4.3,
      desc: ml("Wisata religi sungai dan ziarah Kalimantan Selatan.", "River religious tourism and pilgrimage of South Kalimantan.", "سياحة الأنهار الدينية وزيارة كاليمانتان الجنوبية.") },
    { name: "Bali Muslim Holidays", type: "BPW", license: "BPW-8890/2022", city: "Denpasar", province: "Bali", rating: 4.5,
      desc: ml("Wisata halal Bali dengan hotel ramah muslim.", "Halal tourism in Bali with Muslim-friendly hotels.", "سياحة حلال في بالي مع فنادق صديقة للمسلمين.") },
    { name: "Papua Barat Umroh", type: "PPIU", license: "PPIU-3322/2022", city: "Manokwari", province: "Papua Barat", rating: 4.4,
      desc: ml("Melayani jamaah dari Papua Barat dengan transit terpadu.", "Serving pilgrims from West Papua with integrated transit.", "يخدم الحجاج من غرب بابوا مع عبور متكامل.") },
  ];

  for (const m of members) {
    const existing = await db.member.findFirst({ where: { name: m.name } });
    if (existing) {
      await db.member.update({ where: { id: existing.id }, data: { ...m, description: m.desc } });
    } else {
      await db.member.create({
        data: {
          name: m.name,
          type: m.type,
          licenseNumber: m.license,
          city: m.city,
          province: m.province,
          phone: "+62 8" + Math.floor(10000000 + Math.random() * 89999999),
          email: m.name.toLowerCase().replace(/[^a-z]/g, "") + "@mura.or.id",
          website: "https://" + m.name.toLowerCase().replace(/[^a-z]/g, "") + ".id",
          description: m.desc,
          rating: m.rating,
          status: "active",
          featured: m.featured ?? false,
          joinDate: new Date(2018 + Math.floor(Math.random() * 6), Math.floor(Math.random() * 12), 1),
        },
      });
    }
  }

  // CMS Pages
  const pages = [
    {
      slug: "tentang-mura",
      title: ml("Tentang MURA", "About MURA", "عن مورا"),
      excerpt: ml("Sejarah, visi, dan struktur Majelis Umroh Nusantara.", "History, vision, and structure of the Majelis Umroh Nusantara.", "تاريخ ورؤية وهيكل مجلس العمرة النوسانتاري."),
      content: ml(
        "# Tentang Majelis Umroh Nusantara\n\nMajelis Umroh Nusantara (MURA) berdiri pada tahun 2017 sebagai wadah persatuan penyelenggara perjalanan ibadah di Indonesia.\n\n## Visi\nMenjadi majelis penyelenggara perjalanan ibadah terkemuka di Nusantara yang berstandar global dan diridhoi Allah.\n\n## Sejarah Singkat\nMURA lahir dari kepedulian sejumlah pelaku industri umroh dan haji akan pentingnya tata kelola yang baik, transparansi, dan perlindungan jamaah. Kini MURA menghimpun ratusan anggota dari Sabang hingga Merauke.\n\n## Struktur Organisasi\n- **Ketua Umum** — memimpin arah strategis\n- **Sekretariat Jenderal** — mengelola administrasi\n- **Bidang Sertifikasi** — menjaga standar mutu\n- **Bidang Syariah** — mengawal kepatuhan syariah\n- **Bidang Perlindungan Jamaah** — memastikan hak jamaah",
        "# About Majelis Umroh Nusantara\n\nThe Majelis Umroh Nusantara (MURA) was established in 2017 as a unifying body for pilgrimage travel organizers in Indonesia.\n\n## Vision\nTo be the foremost pilgrimage travel council in Nusantara, globally standard and blessed by Allah.\n\n## Brief History\nMURA was born from the concern of umrah and hajj industry players about the importance of good governance, transparency, and pilgrim protection. Today MURA unites hundreds of members from Sabang to Merauke.\n\n## Organizational Structure\n- **Chairperson** — leads strategic direction\n- **Secretary General** — manages administration\n- **Certification Division** — maintains quality standards\n- **Sharia Division** — safeguards sharia compliance\n- **Pilgrim Protection Division** — ensures pilgrim rights",
        "# عن مجلس العمرة النوسانتاري\n\nتأسس مجلس العمرة النوسانتاري (مورا) عام 2017 كإطار موحّد لمنظمي رحلات العبادة في إندونيسيا.\n\n## الرؤية\nأن نكون مجلس رحلات العبادة الرائد في نوسانتارا بمعايير عالمية ورضا الله.\n\n## نبذة تاريخية\nوُلد مورا من اهتمام العاملين في صناعة العمرة والحج بأهمية الحوكمة الجيدة والشفافية وحماية الحجاج. يجمع مورا اليوم مئات الأعضاء من سابانغ إلى ميراوكي.\n\n## الهيكل التنظيمي\n- **الرئيس** — يقود التوجه الاستراتيجي\n- **الأمين العام** — يدير الشؤون الإدارية\n- **قسم الشهادات** — يحافظ على معايير الجودة\n- **قسم الشريعة** — يرعى الالتزام بالشريعة\n- **قسم حماية الحجاج** — يضمن حقوق الحجاج"
      ),
      showInMenu: true,
      menuOrder: 1,
    },
    {
      slug: "visi-misi",
      title: ml("Visi & Misi", "Vision & Mission", "الرؤية والرسالة"),
      excerpt: ml("Arah dan tujuan MURA dalam melayani jamaah.", "Direction and goals of MURA in serving pilgrims.", "اتجاه وأهداف مورا في خدمة الحجاج."),
      content: ml(
        "# Visi & Misi MURA\n\n## Visi\nMenjadi majelis penyelenggara perjalanan ibadah terkemuka di Nusantara yang berstandar global dan diridhoi Allah.\n\n## Misi\n1. Membangun ekosistem industri umroh dan haji yang sehat dan berintegritas.\n2. Menetapkan dan menjaga standar mutu pelayanan anggota.\n3. Mengawal kepatuhan syariah dalam setiap layanan.\n4. Melindungi hak, keamanan, dan kenyamanan jamaah.\n5. Membangun jejaring nasional dan internasional yang bermanfaat.",
        "# MURA Vision & Mission\n\n## Vision\nTo be the foremost pilgrimage travel council in Nusantara, globally standard and blessed by Allah.\n\n## Mission\n1. Build a healthy and integral umrah and hajj industry ecosystem.\n2. Establish and maintain the service quality standards of members.\n3. Safeguard sharia compliance in every service.\n4. Protect the rights, safety, and comfort of pilgrims.\n5. Build beneficial national and international networks.",
        "# رؤية ورسالة مورا\n\n## الرؤية\nأن نكون مجلس رحلات العبادة الرائد في نوسانتارا بمعايير عالمية ورضا الله.\n\n## الرسالة\n1. بناء منظومة صناعة عمرة وحج صحية ونزيهة.\n2. وضع والحفاظ على معايير جودة خدمة الأعضاء.\n3. رعاية الالتزام بالشريعة في كل خدمة.\n4. حماية حقوق وسلامة وراحة الحجاج.\n5. بناء شبكات وطنية ودولية مفيدة."
      ),
      showInMenu: true,
      menuOrder: 2,
    },
    {
      slug: "syarat-keanggotaan",
      title: ml("Syarat Keanggotaan", "Membership Requirements", "شروط العضوية"),
      excerpt: ml("Cara menjadi anggota resmi MURA.", "How to become an official MURA member.", "كيف تصبح عضوًا رسميًا في مورا."),
      content: ml(
        "# Syarat Keanggotaan MURA\n\nUntuk menjadi anggota Majelis Umroh Nusantara, calon anggota wajib memenuhi:\n\n## Persyaratan Umum\n- Badan usaha berbentuk PT atau CV\n- Memiliki izin resmi (PPIU/PIHK/BPW) dari instansi berwenang\n- Bersedia mematuhi kode etik MURA\n- Memiliki minimal 2 tahun pengalaman operasional\n\n## Dokumen yang Diperlukan\n1. Akta pendirian perusahaan\n2. Izin penyelenggaraan\n3. NPWP perusahaan\n4. Daftar pengurus\n5. Pernyataan tunduk pada kode etik\n\n## Proses Pendaftaran\n1. Mengisi formulir pendaftaran online\n2. Mengunggah dokumen persyaratan\n3. Verifikasi oleh tim sekretariat\n4. Wawancara dan kunjungan kantor\n5. Pengesahan oleh Dewan Pengurus\n\nHubungi sekretariat@mura.or.id untuk informasi lebih lanjut.",
        "# MURA Membership Requirements\n\nTo become a member of the Majelis Umroh Nusantara, prospective members must meet:\n\n## General Requirements\n- Business entity in the form of PT or CV\n- Holds an official license (PPIU/PIHK/BPW) from the competent authority\n- Willing to comply with the MURA code of ethics\n- Has at least 2 years of operational experience\n\n## Required Documents\n1. Company deed of establishment\n2. Operating license\n3. Company tax ID (NPWP)\n4. List of officers\n5. Statement of compliance with the code of ethics\n\n## Registration Process\n1. Fill out the online registration form\n2. Upload required documents\n3. Verification by the secretariat team\n4. Interview and office visit\n5. Ratification by the Board\n\nContact sekretariat@mura.or.id for more information.",
        "# شروط عضوية مورا\n\nللانضمام إلى مجلس العمرة النوسانتاري، يجب على العضو المرتقب استيفاء:\n\n## المتطلبات العامة\n- كيان تجاري على شكل شركة محدودة أو تضامنية\n- يحمل ترخيصًا رسميًا (منظم عمرة/حج/وكالة سفر) من الجهة المختصة\n- الاستعداد للالتزام بميثاق مورا الأخلاقي\n- خبرة تشغيلية لا تقل عن سنتين\n\n## المستندات المطلوبة\n1. عقد تأسيس الشركة\n2. ترخيص التشغيل\n3. البطاقة الضريبية للشركة\n4. قائمة المسؤولين\n5. إقرار الالتزام بالميثاق الأخلاقي\n\n## عملية التسجيل\n1. تعبئة نموذج التسجيل الإلكتروني\n2. تحميل المستندات المطلوبة\n3. التحقق من قبل فريق الأمانة\n4. مقابلة وزيارة المكتب\n5. التصديق من قبل المجلس\n\nتواصل مع sekretariat@mura.or.id لمزيد من المعلومات."
      ),
      showInMenu: true,
      menuOrder: 3,
    },
    {
      slug: "kode-etik",
      title: ml("Kode Etik", "Code of Ethics", "الميثاق الأخلاقي"),
      excerpt: ml("Pedoman etika bagi seluruh anggota MURA.", "Ethics guidelines for all MURA members.", "إرشادات الأخلاق لجميع أعضاء مورا."),
      content: ml(
        "# Kode Etik Anggota MURA\n\nSetiap anggota Majelis Umroh Nusantara wajib menjunjung tinggi:\n\n1. **Kejujuran dan Transparansi** — menyampaikan informasi yang benar kepada jamaah.\n2. **Kepatuhan Syariah** — memastikan seluruh layanan sesuai prinsip Islam.\n3. **Amanah** — mengelola dana jamaah dengan jujur dan bertanggung jawab.\n4. **Mutu Pelayanan** — memberikan pelayanan terbaik sesuai standar.\n5. **Solidaritas** — menjaga hubungan baik antar anggota.\n6. **Pengembangan SDM** — meningkatkan kompetensi sumber daya manusia.\n\nPelanggaran kode etik dapat berujung pada peringatan hingga pencabutan keanggotaan.",
        "# MURA Member Code of Ethics\n\nEvery member of the Majelis Umroh Nusantara must uphold:\n\n1. **Honesty and Transparency** — conveying truthful information to pilgrims.\n2. **Sharia Compliance** — ensuring all services align with Islamic principles.\n3. **Trustworthiness** — managing pilgrim funds honestly and responsibly.\n4. **Service Quality** — providing the best service according to standards.\n5. **Solidarity** — maintaining good relations among members.\n6. **HR Development** — enhancing human resource competence.\n\nViolations of the code of ethics may lead to warnings up to revocation of membership.",
        "# ميثاق أعضاء مورا الأخلاقي\n\nيلتزم كل عضو في مجلس العمرة النوسانتاري بـ:\n\n1. **الصدق والشفافية** — نقل معلومات صحيحة للحجاج.\n2. **الالتزام بالشريعة** — ضمان توافق جميع الخدمات مع مبادئ الإسلام.\n3. **الأمانة** — إدارة أموال الحجاج بصدق ومسؤولية.\n4. **جودة الخدمة** — تقديم أفضل خدمة وفق المعايير.\n5. **التضامن** — الحفاظ على علاقات طيبة بين الأعضاء.\n6. **تطوير الموارد البشرية** — تعزيز كفاءة الموارد البشرية.\n\nقد تؤدي مخالفات الميثاق الأخلاقي إلى إنذارات حتى إلغاء العضوية."
      ),
      showInMenu: false,
      menuOrder: 4,
    },
  ];

  for (const p of pages) {
    const existing = await db.page.findUnique({ where: { slug: p.slug } });
    if (!existing) {
      await db.page.create({
        data: {
          slug: p.slug,
          title: p.title,
          excerpt: p.excerpt,
          content: p.content,
          status: "published",
          showInMenu: p.showInMenu,
          menuOrder: p.menuOrder,
        },
      });
    }
  }

  // News
  const news = [
    {
      slug: "mura-gelar-rapat-koordinasi-nasional-2024",
      title: ml("MURA Gelar Rapat Koordinasi Nasional 2024", "MURA Holds 2024 National Coordination Meeting", "مورا يعقد الاجتماع التنسيقي الوطني 2024"),
      excerpt: ml("Ratusan penyelenggara umroh se-Nusantara bertemu membahas standar mutu dan perlindungan jamaah.", "Hundreds of umrah organizers across Nusantara meet to discuss quality standards and pilgrim protection.", "مئات منظمي العمرة في نوسانتارا يجتمعون لمناقشة معايير الجودة وحماية الحجاج."),
      content: ml(
        "# MURA Gelar Rapat Koordinasi Nasional 2024\n\nJakarta — Majelis Umroh Nusantara (MURA) sukses menyelenggarakan Rapat Koordinasi Nasional yang dihadiri oleh ratusan penyelenggara perjalanan ibadah dari seluruh Indonesia.\n\nAcara yang berlangsung selama dua hari ini membahas peningkatan standar mutu pelayanan, kepatuhan syariah, serta penguatan perlindungan jamaah.\n\nKetua Umum MURA dalam sambutannya menekankan pentingnya kolaborasi antar anggota untuk membangun ekosistem umroh yang sehat dan terpercaya.",
        "# MURA Holds 2024 National Coordination Meeting\n\nJakarta — The Majelis Umroh Nusantara (MURA) successfully held a National Coordination Meeting attended by hundreds of pilgrimage travel organizers from across Indonesia.\n\nThe two-day event discussed improving service quality standards, sharia compliance, and strengthening pilgrim protection.\n\nIn his address, the MURA Chairperson emphasized the importance of collaboration among members to build a healthy and trusted umrah ecosystem.",
        "# مورا يعقد الاجتماع التنسيقي الوطني 2024\n\nجاكرتا — نجح مجلس العمرة النوسانتاري (مورا) في عقد الاجتماع التنسيقي الوطني بحضور مئات منظمي رحلات العبادة من جميع أنحاء إندونيسيا.\n\nناقش الحدث على مدى يومين تحسين معايير جودة الخدمة والالتزام بالشريعة وتعزيز حماية الحجاج.\n\nوأكد رئيس مورا في كلمته على أهمية التعاون بين الأعضاء لبناء منظومة عمرة صحية وموثوقة."
      ),
      category: "kegiatan",
    },
    {
      slug: "program-sertifikasi-pemandu-umroh",
      title: ml("MURA Luncurkan Program Sertifikasi Pemandu Umroh", "MURA Launches Umrah Guide Certification Program", "مورا يطلق برنامج شهادة مرشدي العمرة"),
      excerpt: ml("Program baru untuk meningkatkan kualitas pembimbing umroh di seluruh Indonesia.", "New program to improve the quality of umrah guides across Indonesia.", "برنامج جديد لتحسين جودة مرشدي العمرة في جميع أنحاء إندونيسيا."),
      content: ml(
        "# MURA Luncurkan Program Sertifikasi Pemandu Umroh\n\nMajelis Umroh Nusantara (MURA) resmi meluncurkan Program Sertifikasi Pemandu Umroh sebagai bagian dari komitmen meningkatkan kualitas pelayanan.\n\nProgram ini mencakup pelatihan fiqih ibadah, manajemen rombongan, dan penanganan darurat. Para pemandu yang lulus akan mendapatkan sertifikat resmi MURA.\n\nPendaftaran dibuka mulai bulan depan melalui sekretariat MURA.",
        "# MURA Launches Umrah Guide Certification Program\n\nThe Majelis Umroh Nusantara (MURA) has officially launched the Umrah Guide Certification Program as part of its commitment to improving service quality.\n\nThe program includes training in jurisprudence of worship, group management, and emergency handling. Guides who pass will receive an official MURA certificate.\n\nRegistration opens next month through the MURA secretariat.",
        "# مورا يطلق برنامج شهادة مرشدي العمرة\n\nأطلق مجلس العمرة النوسانتاري (مورا) رسميًا برنامج شهادة مرشدي العمرة كجزء من التزامه بتحسين جودة الخدمة.\n\nيشمل البرنامج تدريبًا على فقه العبادات وإدارة المجموعات والتعامل مع الطوارئ. سيحصل المرشدون الناجحون على شهادة مورا الرسمية.\n\nيفتح التسجيل الشهر المقبل عبر أمانة مورا."
      ),
      category: "program",
    },
    {
      slug: "tips-persiapan-umroh-2024",
      title: ml("Tips Persiapan Umroh untuk Jamaah Pemula", "Umrah Preparation Tips for First-Time Pilgrims", "نصائح التحضير للعمرة للحجاج الجدد"),
      excerpt: ml("Panduan lengkap bagi jamaah yang akan pertama kali menjalankan ibadah umroh.", "A complete guide for pilgrims performing umrah for the first time.", "دليل كامل للحجاج الذين يؤدون العمرة لأول مرة."),
      content: ml(
        "# Tips Persiapan Umroh untuk Jamaah Pemula\n\nMenjalankan ibadah umroh untuk pertama kali tentu membawa kekhusyukan sekaligus kekhawatiran. Berikut panduan dari MURA:\n\n## 1. Persiapan Fisik dan Mental\nMulailah rutinitas olahraga ringan 1–2 bulan sebelum keberangkatan.\n\n## 2. Kelengkapan Dokumen\nPastikan paspor masih berlaku minimal 6 bulan, vaksin meningitis, dan tiket.\n\n## 3. Pilih Penyelenggara Resmi\nGunakan anggota MURA berizin untuk keamanan dan kenyamanan Anda.\n\n## 4. Pelajari Manasik\nIkuti bimbingan manasik agar ibadah berjalan khusyuk.\n\n## 5. Kelola Keuangan dengan Bijak\nSisihkan dana untuk perlengkapan dan oleh-oleh secara proporsional.",
        "# Umrah Preparation Tips for First-Time Pilgrims\n\nPerforming umrah for the first time brings devotion along with some anxiety. Here is a guide from MURA:\n\n## 1. Physical and Mental Preparation\nStart a light exercise routine 1–2 months before departure.\n\n## 2. Document Completeness\nEnsure your passport is valid for at least 6 months, meningitis vaccine, and tickets.\n\n## 3. Choose an Official Organizer\nUse a licensed MURA member for your safety and comfort.\n\n## 4. Learn the Manasik\nAttend manasik guidance so your worship is devoted.\n\n## 5. Manage Finances Wisely\nSet aside funds for supplies and souvenirs proportionally.",
        "# نصائح التحضير للعمرة للحجاج الجدد\n\nأداء العمرة لأول مرة يجلب الخشوع مع بعض القلق. إليك دليلًا من مورا:\n\n## 1. التحضير البدني والنفسي\nابدأ روتين تمارين خفيفة قبل السفر بـ 1–2 شهر.\n\n## 2. اكتمال المستندات\nتأكد من صلاحية جواز السفر 6 أشهر على الأقل، ولقاح التهاب السحايا، والتذاكر.\n\n## 3. اختر منظمًا رسميًا\nاستخدم عضو مورا المرخّص لسلامتك وراحتك.\n\n## 4. تعلّم المناسك\nاحضر إرشاد المناسك ليكون عبادك خاشعًا.\n\n## 5. أدر المال بحكمة\nخصّص أموالًا للمستلزمات والهدايا بشكل متناسب."
      ),
      category: "edukasi",
    },
  ];

  for (const n of news) {
    const existing = await db.news.findUnique({ where: { slug: n.slug } });
    if (!existing) {
      const cover = n.slug.includes("rapat") ? "/mura/news-1.png" : n.slug.includes("sertifikasi") ? "/mura/news-2.png" : "/mura/news-3.png";
      await db.news.create({
        data: {
          slug: n.slug,
          title: n.title,
          excerpt: n.excerpt,
          content: n.content,
          coverImage: cover,
          category: n.category,
          status: "published",
          publishedAt: new Date(2024, Math.floor(Math.random() * 6) + 5, Math.floor(Math.random() * 28) + 1),
        },
      });
    }
  }

  console.log("Seed complete! Admin login: admin / mura2024");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await db.$disconnect();
  });
