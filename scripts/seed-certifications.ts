import { db } from "../src/lib/db";

const ml = (id: string, en: string, ar: string) => JSON.stringify({ id, en, ar });

async function main() {
  console.log("Seeding MURA certification data...");

  // PPIU
  const ppiu = await db.certification.upsert({
    where: { code: "PPIU" },
    update: {},
    create: {
      code: "PPIU",
      order: 1,
      name: ml("Sertifikasi PPIU", "PPIU Certification", "شهادة منظمي العمرة"),
      fullName: ml(
        "Sertifikasi Penyelenggara Perjalanan Ibadah Umroh",
        "Certification of Umrah Pilgrimage Travel Organizer",
        "شهادة منظم رحلات العمرة"
      ),
      shortDesc: ml(
        "Sertifikasi resmi bagi penyelenggara perjalanan ibadah umroh berdasarkan KMA No. 1251 Tahun 2021.",
        "Official certification for umrah pilgrimage travel organizers based on Ministerial Decree No. 1251 of 2021.",
        "شهادة رسمية لمنظمي رحلات العمرة بناءً على قرار الوزير رقم 1251 لسنة 2021."
      ),
      description: ml(
        "# Sertifikasi Penyelenggara Perjalanan Ibadah Umroh (PPIU)\n\nSertifikasi PPIU adalah pengakuan formal bahwa sebuah perusahaan memenuhi standar sebagai **Penyelenggara Perjalanan Ibadah Umroh** yang diakui Kementerian Agama Republik Indonesia. Sertifikasi ini wajib dimiliki oleh setiap badan usaha yang menyelenggarakan keberangkatan jamaah umroh.\n\n## Dasar Hukum\nSertifikasi PPIU berdasarkan **Keputusan Menteri Agama (KMA) Nomor 1251 Tahun 2021** tentang Skema dan Kriteria Akreditasi serta Sertifikasi Usaha Penyelenggaraan Perjalanan Ibadah Umrah dan Ibadah Haji Khusus.\n\n## Mengapa Wajib?\n- Menjamin kepatuhan terhadap standar pelayanan minimal\n- Melindungi hak dan dana jamaah\n- Memastikan keberangkatan yang aman dan sesuai syariah\n- Syarat operasional legal sebagai penyelenggara umroh",
        "# Umrah Pilgrimage Travel Organizer (PPIU) Certification\n\nPPIU certification is formal recognition that a company meets the standards as an **Umrah Pilgrimage Travel Organizer** recognized by the Ministry of Religious Affairs of the Republic of Indonesia. This certification is mandatory for every business entity organizing umrah pilgrim departures.\n\n## Legal Basis\nPPIU certification is based on **Ministerial Decree (KMA) No. 1251 of 2021** on the Scheme and Criteria for Accreditation and Certification of Umrah and Special Hajj Pilgrimage Travel Businesses.\n\n## Why Mandatory?\n- Ensures compliance with minimum service standards\n- Protects pilgrim rights and funds\n- Ensures safe, sharia-compliant departures\n- Legal operational requirement as an umrah organizer",
        "# شهادة منظم رحلات العمرة (PPIU)\n\nشهادة منظمي العمرة هي اعتراف رسمي بأن الشركة تستوفي المعايير كمنظم لرحلات العمرة معترف به من قبل وزارة الشؤون الدينية في جمهورية إندونيسيا. هذه الشهادة إلزامية لكل كيان تجاري ينظم رحلات الحجاج.\n\n## الأساس القانوني\nتستند شهادة منظمي العمرة إلى **قرار الوزير رقم 1251 لسنة 2021** بشأن مخطط ومعايير الاعتماد والشهادة لمنظمي رحلات العمرة والحج الخاص.\n\n## لماذا هي إلزامية؟\n- ضمان الامتثال لمعايير الخدمة الدنيا\n- حماية حقوق وأموال الحجاج\n- ضمان رحلات آمنة ومتوافقة مع الشريعة\n- شرط تشغيلي قانوني كمنظم عمرة"
      ),
      regulator: ml("Kementerian Agama Republik Indonesia", "Ministry of Religious Affairs of Indonesia", "وزارة الشؤون الدينية الإندونيسية"),
      legalBasis: ml("KMA No. 1251 Tahun 2021", "Ministerial Decree No. 1251 of 2021", "قرار الوزير رقم 1251 لسنة 2021"),
      validity: ml("5 Tahun", "5 Years", "5 سنوات"),
      icon: "moon-star",
      color: "emerald",
    },
  });

  await db.certificationStep.deleteMany({ where: { certificationId: ppiu.id } });
  const ppiuSteps = [
    { title: ml("Pendirian PT dengan KBLI BPW", "Establish PT with BPW KBLI", "تأسيس شركة محدودة برمز نشاط وكالة السفر"), desc: ml("Badan usaha berbentuk PT dengan KBLI 79120 (Biro Perjalanan Wisata untuk Perjalanan Ibadah Haji dan Umrah).", "Business entity as PT with KBLI 79120.", "كيان تجاري كشركة محدودة برمز النشاط 79120.") },
    { title: ml("Permohonan Rekomendasi ke Kanwil Kemenag", "Apply for Recommendation to Kemenag Regional Office", "طلب التوصية من المكتب الإقليمي"), desc: ml("Mengajukan surat permohonan rekomendasi PPIU ke Kantor Wilupaten Kementerian Agama setempat.", "Submit recommendation request to the regional Ministry of Religious Affairs office.", "تقديم طلب التوصية إلى المكتب الإقليمي.") },
    { title: ml("Penilaian Dokumen & Verifikasi Lapangan", "Document Assessment & Field Verification", "تقييم المستندات والتحقق الميداني"), desc: ml("Tim Kemenag melakukan verifikasi dokumen dan kunjungan ke kantor perusahaan (minimal 60 m², domisili 3 tahun).", "Kemenag team verifies documents and visits the office (min 60 m², 3-year domicile).", "يقوم فريق الوزارة بالتحقق وزيارة المكتب.") },
    { title: ml("Penerbitan Izin Operasional", "Issuance of Operational License", "إصدار ترخيص التشغيل"), desc: ml("Setelah dinyatakan memenuhi syarat, Kemenag menerbitkan Izin Operasional PPIU.", "After meeting requirements, Kemenag issues the PPIU Operational License.", "بعد استيفاء الشروط تصدر الوزارة الترخيص.") },
    { title: ml("Sertifikasi oleh LSUHK", "Certification by LSUHK", "الشهادة من قبل هيئة الشهادات"), desc: ml("Lembaga Sertifikasi Usaha Haji dan Umrah (LSUHK) yang ditunjuk melakukan audit dan menerbitkan sertifikat (berlaku 5 tahun).", "The designated Hajj & Umrah Business Certification Body audits and issues the certificate (valid 5 years).", "تجري هيئة الشهادات المعتمدة التدقيق وتصدر الشهادة لمدة 5 سنوات.") },
  ];
  for (let i = 0; i < ppiuSteps.length; i++) {
    await db.certificationStep.create({ data: { certificationId: ppiu.id, step: i + 1, title: ppiuSteps[i].title, description: ppiuSteps[i].desc } });
  }
  await db.certificationRequirement.deleteMany({ where: { certificationId: ppiu.id } });
  const ppiuReq = [
    ml("PT dengan KBLI BPW untuk perjalanan ibadah haji & umrah", "PT with BPW KBLI for hajj & umrah travel", "شركة محدودة برمز نشاط وكالة السفر"),
    ml("Akta pendirian & pengesahan Kemenkumham", "Deed of establishment & Ministry of Law endorsement", "عقد التأسيس وتصديق وزارة القانون"),
    ml("NIB & TDUP (Tanda Daftar Usaha Pariwisata)", "NIB & Tourism Business Registration", "رقم الأعمال وتسجيل السياحة"),
    ml("Kantor domisili minimal 3 tahun, luas minimal 60 m²", "Office domicile min 3 years, area min 60 m²", "مقر لمدة 3 سنوات ومساحة 60 م²"),
    ml("Sarana prasarana operasional yang memadai", "Adequate operational facilities", "مرافق تشغيلية كافية"),
    ml("Minimal 2 tenaga kerja tetap dengan sertifikat kompetensi", "Min 2 permanent staff with competency certificates", "موظفان دائمان بشهادات كفاءة"),
    ml("Pernyataan tunduk pada kode etik & syariah", "Statement of compliance with code of ethics & sharia", "إقرار الالتزام بالميثاق والشريعة"),
    ml("Rekening bank khusus penyelenggaraan", "Dedicated organizer bank account", "حساب بنكي مخصص"),
  ];
  for (const r of ppiuReq) {
    await db.certificationRequirement.create({ data: { certificationId: ppiu.id, requirement: r } });
  }

  // PIHK
  const pihk = await db.certification.upsert({
    where: { code: "PIHK" },
    update: {},
    create: {
      code: "PIHK",
      order: 2,
      name: ml("Sertifikasi PIHK", "PIHK Certification", "شهادة منظمي الحج الخاص"),
      fullName: ml(
        "Sertifikasi Penyelenggara Ibadah Haji Khusus",
        "Certification of Special Hajj Organizer",
        "شهادة منظم الحج الخاص"
      ),
      shortDesc: ml(
        "Sertifikasi resmi bagi penyelenggara ibadah haji khusus (haji plus) berdasarkan KMA No. 1251 Tahun 2021.",
        "Official certification for special hajj organizers (haji plus) based on Ministerial Decree No. 1251 of 2021.",
        "شهادة رسمية لمنظمي الحج الخاص بناءً على قرار الوزير رقم 1251 لسنة 2021."
      ),
      description: ml(
        "# Sertifikasi Penyelenggara Ibadah Haji Khusus (PIHK)\n\nSertifikasi PIHK adalah pengakuan formal bagi badan usaha yang menyelenggarakan **ibadah haji khusus (haji plus)** — layanan haji premium dengan fasilitas dan pendampingan terpandu.\n\n## Dasar Hukum\nBerdasarkan **KMA Nomor 1251 Tahun 2021** dan diatur pula dalam Peraturan Menteri Agama tentang Penyelenggaraan Ibadah Haji Khusus.\n\n## Karakteristik Khas\n- Kuota terpisah dari haji reguler\n- Biaya BPIH ditanggung jamaah secara penuh\n- Layanan VIP: hotel dekat Haram, pembimbing dokter, transportasi eksklusif\n- Pendaftaran melalui SISKOHAT dengan nomor porsi khusus",
        "# Special Hajj Organizer (PIHK) Certification\n\nPIHK certification is formal recognition for business entities organizing **special hajj (haji plus)** — premium hajj services with guided facilities.\n\n## Legal Basis\nBased on **KMA No. 1251 of 2021** and further regulated in the Ministerial Regulation on Special Hajj.\n\n## Distinctive Characteristics\n- Separate quota from regular hajj\n- Full BPIH costs borne by pilgrims\n- VIP services: hotels near Haram, doctor guides, exclusive transport\n- Registration via SISKOHAT with a special portion number",
        "# شهادة منظم الحج الخاص (PIHK)\n\nشهادة منظمي الحج الخاص هي اعتراف رسمي للكيانات التجارية التي تنظم **الحج الخاص** — خدمات حج متميزة بمرافق موجهة.\n\n## الأساس القانوني\nمستندة إلى **قرار الوزير رقم 1251 لسنة 2021** ومنظمة أيضًا بلائحة وزارة الشؤون الدينية.\n\n## الخصائص المميزة\n- حصة منفصلة عن الحج العادي\n- تتحمل التكاليف كاملة من قبل الحجاج\n- خدمات كبار الشخصيات: فنادق قرب الحرم ومرشدين أطباء ونقل حصري\n- التسجيل عبر نظام سيسكوهات برقم حصة خاص"
      ),
      regulator: ml("Kementerian Agama Republik Indonesia", "Ministry of Religious Affairs of Indonesia", "وزارة الشؤون الدينية الإندونيسية"),
      legalBasis: ml("KMA No. 1251 Tahun 2021 + PMA Haji Khusus", "KMA No. 1251/2021 + Min. Reg. on Special Hajj", "قرار الوزير 1251/2021 + لائحة الحج الخاص"),
      validity: ml("5 Tahun", "5 Years", "5 سنوات"),
      icon: "kaaba",
      color: "gold",
    },
  });

  await db.certificationStep.deleteMany({ where: { certificationId: pihk.id } });
  const pihkSteps = [
    { title: ml("Memiliki Izin PPIU Aktif", "Hold Active PPIU License", "حيازة ترخيص منظمي العمرة ساري"), desc: ml("Prasyarat: sudah memiliki izin PPIU yang aktif sebagai dasar penyelenggaraan.", "Prerequisite: already hold an active PPIU license.", "شرط مسبق: حيازة ترخيص منظمي العمرة.") },
    { title: ml("Permohonan Kuota Haji Khusus", "Apply for Special Hajj Quota", "طلب حصة الحج الخاص"), desc: ml("Mengajukan permohonan kuota PIHK ke Direktorat Bina Haji Kemenag setiap musim haji.", "Apply for PIHK quota to the Kemenag Directorate of Hajj each season.", "تقديم طلب الحصة سنويًا.") },
    { title: ml("Verifikasi Kapasitas & Keuangan", "Capacity & Financial Verification", "التحقق من القدرة والمالية"), desc: ml("Kemenag memverifikasi kapasitas layanan,_modal, dan pengalaman penyelenggaraan.", "Kemenag verifies service capacity, capital, and operational experience.", "تتحقق الوزارة من القدرة ورأس المال والخبرة.") },
    { title: ml("Penunjukan sebagai PIHK", "Appointment as PIHK", "التعيين كمنظم حج خاص"), desc: ml("Diterbitkan Surat Keputusan Penunjukan PIHK dengan kuota jamaah tertentu.", "An appointment decree is issued with a specific pilgrim quota.", "يصدر قرار التعيين بحصة محددة.") },
    { title: ml("Sertifikasi oleh LSUHK", "Certification by LSUHK", "الشهادة من هيئة الشهادات"), desc: ml("LSUHK melakukan audit & menerbitkan sertifikat (berlaku 5 tahun).", "LSUHK audits & issues certificate (5-year validity).", "تجري الهيئة التدقيق وتصدر الشهادة لمدة 5 سنوات.") },
  ];
  for (let i = 0; i < pihkSteps.length; i++) {
    await db.certificationStep.create({ data: { certificationId: pihk.id, step: i + 1, title: pihkSteps[i].title, description: pihkSteps[i].desc } });
  }
  await db.certificationRequirement.deleteMany({ where: { certificationId: pihk.id } });
  const pihkReq = [
    ml("Memiliki izin PPIU aktif", "Hold active PPIU license", "حيازة ترخيص منظمي العمرة ساري"),
    ml("Pengalaman menyelenggarakan umroh minimal 2 tahun", "Min 2 years umrah organizing experience", "خبرة سنتين في تنظيم العمرة"),
    ml("Modal disetor minimal Rp 5 miliar", "Paid-up capital min IDR 5 billion", "رأس مال مدفوع 5 مليار روبية"),
    ml("Jaringan akomodasi & transportasi di Arab Saudi", "Accommodation & transport network in Saudi Arabia", "شبكة إقامة ونقل في السعودية"),
    ml("Tenaga medis & pembimbing ibadah bersertifikat", "Certified medical & worship guide staff", "موظفون طبيون ومرشدون معتمدون"),
    ml("Sistem pencatatan keuangan yang auditable", "Auditable financial recording system", "نظام مالي قابل للتدقيق"),
    ml("Persetujuan kuota dari Dirjen Bina Haji", "Quota approval from Director General of Hajj", "موافقة الحصة من المديرية"),
  ];
  for (const r of pihkReq) {
    await db.certificationRequirement.create({ data: { certificationId: pihk.id, requirement: r } });
  }

  // BPW
  const bpw = await db.certification.upsert({
    where: { code: "BPW" },
    update: {},
    create: {
      code: "BPW",
      order: 3,
      name: ml("Sertifikasi BPW", "BPW Certification", "شهادة وكالات السفر"),
      fullName: ml(
        "Sertifikasi Biro Perjalanan Wisata",
        "Certification of Travel Bureau",
        "شهادة وكالة السفر السياحي"
      ),
      shortDesc: ml(
        "Sertifikasi usaha pariwisata untuk biro perjalanan wisata berdasarkan UU Kepariwisataan & standar LSP Pariwisata.",
        "Tourism business certification for travel bureaus based on Tourism Law & LSP Tourism standards.",
        "شهادة سياحية لوكالات السفر بناءً على قانون السياحة ومعايير هيئة السياحة."
      ),
      description: ml(
        "# Sertifikasi Biro Perjalanan Wisata (BPW)\n\nSertifikasi BPW adalah pengakuan formal bagi badan usaha yang menyelenggarakan jasa **perencanaan, pengorganisasian, dan pelayanan perjalanan wisata** — termasuk paket tur, tiket, dan akomodasi.\n\n## Dasar Hukum\n- **Undang-Undang Nomor 10 Tahun 2009** tentang Kepariwisataan\n- **Peraturan Pemerintah No. 42 Tahun 2023** tentang Kewajiban dan Hak Serta Perizinan Berusaha Berbasis Risiko di Bidang Pariwisata\n- Standar Lembaga Sertifikasi Profesi (LSP) Pariwisata\n\n## Tiga Lapis Izin\n1. **NIB** (Nomor Induk Berusaha) — via OSS\n2. **TDUP** (Tanda Daftar Usaha Pariwisata)\n3. **Sertifikat Usaha** — diterbitkan LSP Pariwisata setelah audit",
        "# Travel Bureau (BPW) Certification\n\nBPW certification is formal recognition for business entities providing **travel planning, organization, and service** — including tour packages, tickets, and accommodation.\n\n## Legal Basis\n- **Law No. 10 of 2009** on Tourism\n- **Government Regulation No. 42 of 2023** on tourism business licensing\n- Tourism Professional Certification Body (LSP) standards\n\n## Three Licensing Layers\n1. **NIB** (Business Identification Number) — via OSS\n2. **TDUP** (Tourism Business Registration)\n3. **Business Certificate** — issued by LSP after audit",
        "# شهادة وكالة السفر السياحي (BPW)\n\nشهادة وكالات السفر هي اعتراف رسمي للكيانات التجارية التي تقدم **تخطيط وتنظيم وخدمات السفر** — بما في ذلك باقات الجولات والتذاكر والإقامة.\n\n## الأساس القانوني\n- **القانون رقم 10 لسنة 2009** بشأن السياحة\n- **اللائحة الحكومية رقم 42 لسنة 2023** بشأن ترخيص الأعمال السياحية\n- معايير هيئة شهادات السياحة\n\n## ثلاث طبقات ترخيص\n1. **رقم الأعمال** — عبر النظام الإلكتروني\n2. **تسجيل الأعمال السياحية**\n3. **شهادة الأعمال** — تصدرها هيئة الشهادات بعد التدقيق"
      ),
      regulator: ml("Kementerian Pariwisata & Ekonomi Kreatif RI", "Ministry of Tourism & Creative Economy of Indonesia", "وزارة السياحة والاقتصاد الإبداعي"),
      legalBasis: ml("UU No. 10/2009 + PP No. 42/2023", "Law No. 10/2009 + GR No. 42/2023", "القانون 10/2009 + اللائحة 42/2023"),
      validity: ml("5 Tahun", "5 Years", "5 سنوات"),
      icon: "plane",
      color: "teal",
    },
  });

  await db.certificationStep.deleteMany({ where: { certificationId: bpw.id } });
  const bpwSteps = [
    { title: ml("Pendaftaran NIB via OSS", "Register NIB via OSS", "تسجيل رقم الأعمال عبر النظام"), desc: ml("Membuat Nomor Induk Berusaha melalui Online Single Submission (OSS-RBA).", "Create Business Identification Number via Online Single Submission.", "إنشاء رقم الأعمال عبر النظام الإلكتروني.") },
    { title: ml("Pengajuan TDUP", "Apply for TDUP", "التقدم لتسجيل السياحة"), desc: ml("Mengajukan Tanda Daftar Usaha Pariwisata ke Dinas Pariwisata daerah.", "Apply for Tourism Business Registration to the local Tourism Office.", "التقدم للتسجيل لدى دائرة السياحة المحلية.") },
    { title: ml("Verifikasi Dokumen & Sarana", "Document & Facility Verification", "التحقق من المستندات والمرافق"), desc: ml("Dinas Pariwisata memverifikasi dokumen perusahaan dan sarana operasional.", "Tourism Office verifies company documents and operational facilities.", "تتحقق الدائرة من المستندات والمرافق.") },
    { title: ml("Audit oleh LSP Pariwisata", "Audit by Tourism LSP", "تدقيق هيئة السياحة"), desc: ml("Lembaga Sertifikasi Profesi Pariwisata melakukan audit kompetensi & standar pelayanan.", "Tourism Professional Certification Body audits competency & service standards.", "تجري الهيئة تدقيق الكفاءة ومعايير الخدمة.") },
    { title: ml("Penerbitan Sertifikat Usaha", "Issuance of Business Certificate", "إصدار شهادة الأعمال"), desc: ml("Sertifikat Usaha BPW diterbitkan (berlaku 5 tahun, dapat diperpanjang).", "BPW Business Certificate issued (5-year validity, renewable).", "تصدر شهادة الأعمال لمدة 5 سنوات قابلة للتجديد.") },
  ];
  for (let i = 0; i < bpwSteps.length; i++) {
    await db.certificationStep.create({ data: { certificationId: bpw.id, step: i + 1, title: bpwSteps[i].title, description: bpwSteps[i].desc } });
  }
  await db.certificationRequirement.deleteMany({ where: { certificationId: bpw.id } });
  const bpwReq = [
    ml("PT/CV dengan KBLI 79120 (Biro Perjalanan Wisata)", "PT/CV with KBLI 79120", "شركة برمز نشاط 79120"),
    ml("NIB dari OSS-RBA", "NIB from OSS-RBA", "رقم الأعمال من النظام الإلكتروني"),
    ml("TDUP dari Dinas Pariwisata", "TDUP from Tourism Office", "تسجيل السياحة"),
    ml("Akta pendirian & pengesahan Kemenkumham", "Deed & Ministry of Law endorsement", "عقد التأسيس وتصديق الوزارة"),
    ml("Kantor perwakilan dengan sarana operasional", "Representative office with operational facilities", "مكتب تمثيلي بمرافق تشغيلية"),
    ml("Tenaga kerja dengan sertifikat kompetensi pariwisata", "Staff with tourism competency certificates", "موظفون بشهادات كفاءة سياحية"),
    ml("SOP pelayanan & manajemen mutu", "Service SOP & quality management", "إجراءات تشغيلية وإدارة جودة"),
    ml("Asuransi tanggung jawab profesi", "Professional liability insurance", "تأمين المسؤولية المهنية"),
  ];
  for (const r of bpwReq) {
    await db.certificationRequirement.create({ data: { certificationId: bpw.id, requirement: r } });
  }

  // KAN
  const kan = await db.certification.upsert({
    where: { code: "KAN" },
    update: {},
    create: {
      code: "KAN",
      order: 4,
      name: ml("Akreditasi KAN", "KAN Accreditation", "اعتماد كان"),
      fullName: ml(
        "Akreditasi Komite Akreditasi Nasional",
        "National Accreditation Committee Accreditation",
        "اعتماد اللجنة الوطنية للاعتماد"
      ),
      shortDesc: ml(
        "Akreditasi lembaga sertifikasi berdasarkan standar ISO/IEC 17011 — kerangka mutu tertinggi untuk lembaga sertifikasi profesi di Indonesia.",
        "Accreditation of certification bodies based on ISO/IEC 17011 — the highest quality framework for professional certification bodies in Indonesia.",
        "اعتماد هيئات الشهادات بناءً على معيار ISO/IEC 17011 — الإطار الأعلى جودة لهيئات الشهادات المهنية في إندونيسيا."
      ),
      description: ml(
        "# Akreditasi Komite Akreditasi Nasional (KAN)\n\n**KAN** adalah lembaga nasional tunggal di Indonesia yang berwenang memberikan **akreditasi** kepada lembaga sertifikasi (profesi, sistem manajemen, produk), laboratorium, dan lembaga inspeksi.\n\n## Dasar Hukum & Standar\n- **Peraturan Pemerintah No. 2 Tahun 2021** tentang KAN\n- Standar **ISO/IEC 17011** (kompetensi lembaga akreditasi)\n- KAN berlokasi di Jakarta dan diakui internasional melalui MRA ILAC & IAF\n\n## Peran dalam Ekosistem Sertifikasi\nKAN **mengakreditasi LSP** (Lembaga Sertifikasi Profesi) seperti LSP Pariwisata, LSUHK. Artinya:\n- Sertifikasi yang dikeluarkan LSP terakreditasi KAN memiliki **pengakuan internasional**\n- MURA mengarahkan anggotanya untuk menggunakan LSP yang **terakreditasi KAN**\n- Ini menjamin validitas, kompetensi, dan kredibilitas sertifikat\n\n## Manfaat Akreditasi KAN\n1. Pengakuan internasional via MRA ILAC/IAF\n2. Kompetensi teknis yang terbukti\n3. Kepercayaan publik & regulator\n4. Dasar penilaian kualitas yang objektif",
        "# National Accreditation Committee (KAN) Accreditation\n\n**KAN** is the sole national body in Indonesia authorized to grant **accreditation** to certification bodies (professional, management system, product), laboratories, and inspection bodies.\n\n## Legal Basis & Standards\n- **Government Regulation No. 2 of 2021** on KAN\n- **ISO/IEC 17011** standard (competence of accreditation bodies)\n- KAN is based in Jakarta and internationally recognized via ILAC & IAF MRA\n\n## Role in the Certification Ecosystem\nKAN **accredits LSP** (Professional Certification Bodies) such as the Tourism LSP and LSUHK. This means:\n- Certificates issued by KAN-accredited LSPs carry **international recognition**\n- MURA directs members to use **KAN-accredited LSPs**\n- This ensures validity, competence, and credibility of certificates\n\n## Benefits of KAN Accreditation\n1. International recognition via ILAC/IAF MRA\n2. Proven technical competence\n3. Public & regulator trust\n4. Objective quality assessment basis",
        "# اعتماد اللجنة الوطنية للاعتماد (KAN)\n\n**كان** هي الهيئة الوطنية الوحيدة في إندونيسيا المخوّلة بمنح **الاعتماد** لهيئات الشهادات والمختبرات وهيئات التفتيش.\n\n## الأساس القانوني والمعايير\n- **اللائحة الحكومية رقم 2 لسنة 2021** بشأن كان\n- معيار **ISO/IEC 17011** (كفاءة هيئات الاعتماد)\n- كان مقرها جاكرتا ومعترف بها دوليًا عبر اتفاقيات ILAC و IAF\n\n## الدور في منظومة الشهادات\nتعتمد كان **هيئات الشهادات المهنية** مثل هيئة السياحة وهيئة الحج والعمرة. وهذا يعني:\n- الشهادات الصادرة عن هيئات معتمدة من كان تحمل **اعترافًا دوليًا**\n- يوجه مورا أعضاءه لاستخدام الهيئات **المعتمدة من كان**\n- يضمن الصلاحية والكفاءة والمصداقية\n\n## فوائد اعتماد كان\n1. اعتراف دولي عبر اتفاقيات ILAC/IAF\n2. كفاءة تقنية مثبتة\n3. ثقة العامة والجهات التنظيمية\n4. أساس موضوعي لتقييم الجودة"
      ),
      regulator: ml("Komite Akreditasi Nasional (KAN)", "National Accreditation Committee (KAN)", "اللجنة الوطنية للاعتماد"),
      legalBasis: ml("PP No. 2 Tahun 2021 + ISO/IEC 17011", "GR No. 2/2021 + ISO/IEC 17011", "اللائحة 2/2021 + ISO/IEC 17011"),
      validity: ml("5 Tahun (dapat diperpanjang)", "5 Years (renewable)", "5 سنوات قابلة للتجديد"),
      icon: "award",
      color: "amber",
    },
  });

  await db.certificationStep.deleteMany({ where: { certificationId: kan.id } });
  const kanSteps = [
    { title: ml("Aplikasi Akreditasi ke KAN", "Apply for Accreditation to KAN", "التقدم للاعتماد لدى كان"), desc: ml("Lembaga sertifikasi mengajukan permohonan akreditasi ke KAN dengan dokumen aplikasi.", "Certification body submits accreditation application to KAN with documentation.", "تقدم الهيئة بطلب الاعتماد مع المستندات.") },
    { title: ml("Review Dokumen", "Document Review", "مراجعة المستندات"), desc: ml("KAN melakukan review dokumen sistem manajemen & prosedur sertifikasi.", "KAN reviews management system & certification procedure documents.", "تراجع كان نظام الإدارة والإجراءات.") },
    { title: ml("Assessment Lapangan (On-site Audit)", "On-site Assessment", "التقييم الميداني"), desc: ml("Tim assessor KAN melakukan kunjungan lapangan untuk verifikasi kompetensi & kepatuhan ISO/IEC 17024.", "KAN assessor team visits to verify competence & ISO/IEC 17024 compliance.", "يقوم فريق كان بزيارة ميدانية للتحقق من الكفاءة والامتثال.") },
    { title: ml("Keputusan Akreditasi", "Accreditation Decision", "قرار الاعتماد"), desc: ml("Komite Akreditasi KAN mengambil keputusan berdasarkan laporan assessment.", "KAN Accreditation Committee decides based on the assessment report.", "تتخذ اللجنة قرارها بناءً على التقرير.") },
    { title: ml("Penerbitan Sertifikat Akreditasi", "Issuance of Accreditation Certificate", "إصدار شهادة الاعتماد"), desc: ml("Sertifikat akreditasi KAN diterbitkan (berlaku 5 tahun, surveillance tiap tahun).", "KAN accreditation certificate issued (5-year validity, annual surveillance).", "تصدر شهادة الاعتماد لمدة 5 سنوات مع رقابة سنوية.") },
  ];
  for (let i = 0; i < kanSteps.length; i++) {
    await db.certificationStep.create({ data: { certificationId: kan.id, step: i + 1, title: kanSteps[i].title, description: kanSteps[i].desc } });
  }
  await db.certificationRequirement.deleteMany({ where: { certificationId: kan.id } });
  const kanReq = [
    ml("Lembaga sertifikasi yang telah berbadan hukum", "Legally established certification body", "هيئة شهادات ذات كيان قانوني"),
    ml("Sistem manajemen mutu terdokumentasi (ISO/IEC 17011)", "Documented quality management system (ISO/IEC 17011)", "نظام إدارة جودة موثق"),
    ml("Tenaga assessor kompeten & tersertifikasi", "Competent & certified assessor staff", "مقيّمون أكفاء ومعتمدون"),
    ml("Skema sertifikasi yang jelas & terdokumentasi", "Clear & documented certification scheme", "مخطط شهادة واضح وموثق"),
    ml("Prosedur banding & pengaduan", "Appeal & complaint procedures", "إجراءات الطعن والشكاوى"),
    ml("Kepatuhan ISO/IEC 17024 (untuk LSP)", "ISO/IEC 17024 compliance (for LSP)", "الامتثال لمعيار ISO/IEC 17024"),
    ml("Ruang lingkup akreditasi yang didefinisikan", "Defined accreditation scope", "نطاق اعتماد محدد"),
    ml("Pemeliharaan kompetensi berkelanjutan", "Continuing competence maintenance", "صيانة الكفاءة المستمرة"),
  ];
  for (const r of kanReq) {
    await db.certificationRequirement.create({ data: { certificationId: kan.id, requirement: r } });
  }

  console.log("Certification seed complete! 4 certifications with steps & requirements.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await db.$disconnect();
  });
