import { db } from "../src/lib/db";

const ml = (id: string, en: string, ar: string) => JSON.stringify({ id, en, ar });

async function main() {
  console.log("Seeding MURA extended data (events, gallery, faq, testimonials)...");

  // Events
  const now = new Date();
  const future = (days: number) => new Date(now.getTime() + days * 86400000);
  const past = (days: number) => new Date(now.getTime() - days * 86400000);

  const events = [
    {
      title: ml("Rapat Koordinasi Nasional MURA 2025", "2025 MURA National Coordination Meeting", "الاجتماع التنسيقي الوطني لمورا 2025"),
      description: ml(
        "Pertemuan tahunan seluruh anggota MURA untuk evaluasi dan perumusan program kerja.",
        "Annual meeting of all MURA members for evaluation and program planning.",
        "اللقاء السنوي لجميع أعضاء مورا للتقييم والتخطيط."
      ),
      location: "Hotel Pullman Jakarta, Indonesia",
      coverImage: "/mura/event-meeting.png",
      startDate: future(45),
      endDate: future(46),
      category: "rapat",
      status: "upcoming",
    },
    {
      title: ml("Pelatihan Sertifikasi Pemandu Umroh Angkatan VII", "Umrah Guide Certification Training Batch VII", "تدريب شهادة مرشدي العمرة الدفعة السابعة"),
      description: ml(
        "Program pelatihan intensif fiqih ibadah, manajemen rombongan, dan penanganan darurat.",
        "Intensive training in worship jurisprudence, group management, and emergency handling.",
        "تدريب مكثف في فقه العبادات وإدارة المجموعات والتعامل مع الطوارئ."
      ),
      location: "Jakarta Training Center",
      coverImage: "/mura/event-training.png",
      startDate: future(20),
      endDate: future(24),
      category: "pelatihan",
      status: "upcoming",
    },
    {
      title: ml("Seminar Syariah & Tata Kelola Penyelenggaraan Umroh", "Sharia & Governance Seminar for Umrah Organizers", "ندوة الشريعة والحوكمة لمنظمي العمرة"),
      description: ml(
        "Seminar nasional membahas aspek syariah dan tata kelola industri perjalanan ibadah.",
        "National seminar discussing sharia aspects and governance of the pilgrimage industry.",
        "ندوة وطنية تناقش الجوانب الشرعية وحوكمة صناعة رحلات العبادة."
      ),
      location: "Convention Center Bandung",
      coverImage: "/mura/event-seminar.png",
      startDate: future(60),
      endDate: null,
      category: "seminar",
      status: "upcoming",
    },
    {
      title: ml("Workshop Perlindungan Jamaah & Penanganan Pengaduan", "Pilgrim Protection & Complaint Handling Workshop", "ورشة حماية الحجاج ومعالجة الشكاوى"),
      description: ml(
        "Pelatihan bagi anggota tentang mekanisme perlindungan jamaah dan penanganan pengaduan.",
        "Training for members on pilgrim protection mechanisms and complaint handling.",
        "تدريب للأعضاء حول آليات حماية الحجاج ومعالجة الشكاوى."
      ),
      location: "Surabaya",
      coverImage: "/mura/event-training.png",
      startDate: past(30),
      endDate: past(30),
      category: "pelatihan",
      status: "past",
    },
    {
      title: ml("Bakti Sosial & Safari Ramadan MURA", "MURA Ramadan Safari & Social Service", "سفاري رمضان والخدمة الاجتماعية لمورا"),
      description: ml(
        "Kegiatan bakti sosial dan safari Ramadan ke berbagai daerah Nusantara.",
        "Social service and Ramadan safari activities across Nusantara.",
        "أنشطة خدمة اجتماعية وسفاري رمضان في أنحاء نوسانتارا."
      ),
      location: "10 Kota di Indonesia",
      coverImage: "/mura/gallery-3.png",
      startDate: past(90),
      endDate: past(75),
      category: "kegiatan",
      status: "past",
    },
  ];

  for (const e of events) {
    const existing = await db.event.findFirst({ where: { title: e.title } });
    if (!existing) {
      await db.event.create({
        data: {
          title: e.title,
          description: e.description,
          location: e.location,
          coverImage: e.coverImage,
          startDate: e.startDate,
          endDate: e.endDate,
          category: e.category,
          status: e.status,
        },
      });
    }
  }

  // Gallery
  const gallery = [
    { title: ml("Suasana Ka'bah Saat Fajar", "Kaaba at Dawn", "الكعبة عند الفجر"), image: "/mura/hero-kaaba.png", category: "ibadah" },
    { title: ml("Masjid Nabawi Green Dome", "Masjid Nabawi Green Dome", "القبة الخضراء للمسجد النبوي"), image: "/mura/gallery-2.png", category: "ibadah" },
    { title: ml("Jamaah Indonesia di Tanah Suci", "Indonesian Pilgrims in the Holy Land", "الحجاج الإندونيسيون في الأرض المقدسة"), image: "/mura/gallery-3.png", category: "ibadah" },
    { title: ml("Seminar Nasional MURA", "MURA National Seminar", "الندوة الوطنية لمورا"), image: "/mura/event-seminar.png", category: "kegiatan" },
    { title: ml("Pelatihan Pemandu Umroh", "Umrah Guide Training", "تدريب مرشدي العمرة"), image: "/mura/event-training.png", category: "kegiatan" },
    { title: ml("Rapat Koordinasi Anggota", "Member Coordination Meeting", "اجتماع تنسيق الأعضاء"), image: "/mura/event-meeting.png", category: "kegiatan" },
    { title: ml("Tentang MURA", "About MURA", "عن مورا"), image: "/mura/about-pilgrims.png", category: "kegiatan" },
    { title: ml("Berita & Kabar MURA", "MURA News", "أخبار مورا"), image: "/mura/news-1.png", category: "kegiatan" },
  ];

  for (const g of gallery) {
    const existing = await db.galleryItem.findFirst({ where: { image: g.image } });
    if (!existing) {
      await db.galleryItem.create({
        data: { title: g.title, image: g.image, category: g.category, eventDate: past(Math.floor(Math.random() * 120)) },
      });
    }
  }

  // FAQ
  const faqs = [
    {
      q: ml("Apa itu Majelis Umroh Nusantara (MURA)?", "What is the Majelis Umroh Nusantara (MURA)?", "ما هو مجلس العمرة النوسانتاري؟"),
      a: ml(
        "MURA adalah organisasi profesi yang menghimpun penyelenggara perjalanan ibadah umroh (PPIU), penyelenggara ibadah haji khusus (PIHK), dan biro perjalanan wisata (BPW) di seluruh Indonesia.",
        "MURA is a professional association that unites umrah travel organizers (PPIU), special hajj organizers (PIHK), and travel bureaus (BPW) across Indonesia.",
        "مورا هي هيئة مهنية تجمع منظمي رحلات العمرة والحج الخاص ووكالات السفر في جميع أنحاء إندونيسيا."
      ),
      category: "umum",
    },
    {
      q: ml("Bagaimana cara menjadi anggota MURA?", "How do I become a MURA member?", "كيف أصبح عضوًا في مورا؟"),
      a: ml(
        "Calon anggota wajib memiliki izin resmi (PPIU/PIHK/BPW), badan usaha PT/CV, minimal 2 tahun pengalaman, dan menyetujui kode etik MURA. Pendaftaran dilakukan melalui formulir online dan verifikasi sekretariat.",
        "Prospective members must hold an official license (PPIU/PIHK/BPW), be a PT/CV entity, have at least 2 years of experience, and agree to the MURA code of ethics. Registration is via an online form and secretariat verification.",
        "يجب أن يحمل العضو المرتقب ترخيصًا رسميًا وكيانًا تجاريًا وخبرة لا تقل عن سنتين وأن يوافق على ميثاق مورا. يتم التسجيل عبر نموذج إلكتروني وتحقق الأمانة."
      ),
      category: "keanggotaan",
    },
    {
      q: ml("Apa perbedaan PPIU, PIHK, dan BPW?", "What is the difference between PPIU, PIHK, and BPW?", "ما الفرق بين منظمي العمرة والحج الخاص ووكالات السفر؟"),
      a: ml(
        "PPIU menyelenggarakan perjalanan ibadah umroh, PIHK menyelenggarakan ibadah haji khusus, sedangkan BPW adalah biro perjalanan wisata yang dapat menyediakan paket wisata religi. Ketiganya berbeda dalam izin dan ruang lingkup layanan.",
        "PPIU organizes umrah pilgrimage, PIHK organizes special hajj, while BPW is a travel bureau that may provide religious tour packages. They differ in licensing and service scope.",
        "منظمو العمرة ينظّمون رحلات العمرة، ومنظمو الحج الخاص ينظّمون الحج، بينما وكالات السفر قد تقدم باقات سياحة دينية. تختلف في الترخيص ونطاق الخدمة."
      ),
      category: "umum",
    },
    {
      q: ml("Bagaimana cara memverifikasi keanggotaan penyelenggara?", "How can I verify an organizer's membership?", "كيف أتحقق من عضوية منظم؟"),
      a: ml(
        "Gunakan fitur Cek Keanggotaan di website MURA dengan memasukkan nama penyelenggara atau nomor izin. Sistem akan menampilkan status keanggotaan secara real-time.",
        "Use the Verify Membership feature on the MURA website by entering the organizer name or license number. The system shows membership status in real time.",
        "استخدم ميزة التحقق من العضوية في موقع مورا بإدخال اسم المنظم أو رقم الترخيص. يعرض النظام حالة العضوية في الوقت الفعلي."
      ),
      category: "perlindungan",
    },
    {
      q: ml("Bagaimana jika saya memiliki keluhan terhadap penyelenggara?", "What if I have a complaint against an organizer?", "ماذا لو كان لدي شكوى ضد منظم؟"),
      a: ml(
        "Sampaikan pengaduan melalui fitur Lapor Jamaah di website MURA. Identitas Anda dirahasiakan dan tim MURA akan menindaklanjuti dalam 3 hari kerja melalui mekanisme mediasi independen.",
        "Submit a complaint via the Pilgrim Report feature on the MURA website. Your identity is confidential and the MURA team follows up within 3 business days through an independent mediation mechanism.",
        "قدّم شكواك عبر ميزة إبلاغ الحاج في موقع مورا. هويتك سرية ويتابع فريق مورا خلال 3 أيام عمل عبر آلية وساطة مستقلة."
      ),
      category: "perlindungan",
    },
    {
      q: ml("Apakah MURA menerbitkan sertifikat?", "Does MURA issue certifications?", "هل يصدر مورا شهادات؟"),
      a: ml(
        "Ya, MURA menerbitkan sertifikat keanggotaan dan sertifikasi pemandu umroh bagi yang lulus program pelatihan resmi.",
        "Yes, MURA issues membership certificates and umrah guide certifications for those who pass the official training program.",
        "نعم، يصدر مورا شهادات العضوية وشهادات مرشدي العمرة لمن يجتازون برنامج التدريب الرسمي."
      ),
      category: "sertifikasi",
    },
    {
      q: ml("Apakah ada biaya keanggotaan?", "Is there a membership fee?", "هل هناك رسوم عضوية؟"),
      a: ml(
        "Ya, ada iuran keanggotaan tahunan yang besarnya disesuaikan dengan jenis dan skala penyelenggara. Detail dapat ditanyakan ke sekretariat.",
        "Yes, there is an annual membership fee adjusted to the type and scale of the organizer. Details can be asked at the secretariat.",
        "نعم، هناك رسوم عضوية سنوية تتناسب مع نوع وحجم المنظم. يمكن الاستفسار عن التفاصيل من الأمانة."
      ),
      category: "keanggotaan",
    },
  ];

  for (const f of faqs) {
    const existing = await db.faq.findFirst({ where: { question: f.q } });
    if (!existing) {
      await db.faq.create({
        data: { question: f.q, answer: f.a, category: f.category, order: faqs.indexOf(f) },
      });
    }
  }

  // Testimonials
  const testimonials = [
    {
      name: "Ahmad Fauzi", role: "Direktur", company: "Al-Haramain Wisata Ibadah",
      quote: ml(
        "Bergabung dengan MURA membuat kredibilitas perusahaan kami diakui. Standar mutu dan pendampingan syariahnya luar biasa.",
        "Joining MURA has made our company's credibility recognized. The quality standards and sharia guidance are outstanding.",
        "انضمامي إلى مورا جعل مصداقية شركتنا معترفًا بها. معايير الجودة والإرشاد الشرعي فيهما رائعة."
      ),
      rating: 5, featured: true,
    },
    {
      name: "Hj. Siti Aminah", role: "Jamaah Umroh", company: "",
      quote: ml(
        "Saya memverifikasi penyelenggara di website MURA sebelum mendaftar. Alhamdulillah, perjalanan ibadah saya aman dan nyaman.",
        "I verified the organizer on the MURA website before registering. Alhamdulillah, my pilgrimage was safe and comfortable.",
        "تحققت من المنظم في موقع مورا قبل التسجيل. والحمد لله كانت رحلتي آمنة ومريحة."
      ),
      rating: 5, featured: true,
    },
    {
      name: "Bambang Sutrisno", role: "Pengurus PIHK", company: "Mabrur Wisata Ibadah",
      quote: ml(
        "MURA bukan sekadar asosiasi, tapi keluarga. Kolaborasi antar anggota sangat membantu pengembangan bisnis kami.",
        "MURA is not just an association, but a family. Collaboration among members greatly helps our business development.",
        "مورا ليس مجرد جمعية بل عائلة. التعاون بين الأعضاء يساعد كثيرًا في تطوير أعمالنا."
      ),
      rating: 5, featured: true,
    },
    {
      name: "Rina Wijayanti", role: "Manajer Operasional", company: "Nurul Qolbi Travel",
      quote: ml(
        "Pelatihan sertifikasi MURA meningkatkan kualitas pemandu kami secara signifikan. Jamaah lebih puas dengan layanan.",
        "MURA certification training significantly improved our guides' quality. Pilgrims are more satisfied with the service.",
        "تدريب شهادة مورا حسّن جودة مرشدينا بشكل كبير. الحجاج أكثر رضا عن الخدمة."
      ),
      rating: 5,
    },
    {
      name: "Abdul Rahman", role: "Jamaah Haji Khusus", company: "",
      quote: ml(
        "Sistem pengaduan MURA responsif. Ketika ada kendala, tim MURA segera memediasi dengan adil.",
        "The MURA complaint system is responsive. When there was an issue, the MURA team immediately mediated fairly.",
        "نظام الشكاوى في مورا متجاوب. عند وجود مشكلة تدخل فريق مورا فورًا للوساطة العادلة."
      ),
      rating: 5,
    },
  ];

  for (const t of testimonials) {
    const existing = await db.testimonial.findFirst({ where: { name: t.name } });
    if (!existing) {
      await db.testimonial.create({
        data: { name: t.name, role: t.role, company: t.company, quote: t.quote, rating: t.rating, featured: t.featured, order: testimonials.indexOf(t) },
      });
    }
  }

  console.log("Extended seed complete!");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await db.$disconnect();
  });
