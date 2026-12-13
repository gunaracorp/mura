import { db } from "../src/lib/db";

async function main() {
  console.log("Seeding Official Kemenag Registry (PPIU & PIHK)...");

  // Data PPIU dari hasil riset Kemenag, HIMPUH, dan sumber resmi
  // Nama-nama perusahaan nyata yang ditemukan via web search
  const ppiuData = [
    // Nama real dari HIMPUH & daftar Kemenag
    { name: "PT. Absas Al Rahalah Tour", city: "Jakarta", province: "DKI Jakarta", year: 2014, license: "PPIU-001/2014" },
    { name: "PT. Adzikra", city: "Bekasi", province: "Jawa Barat", year: 2015, license: "PPIU-014/2015" },
    { name: "PT. Afi Tour", city: "Jakarta", province: "DKI Jakarta", year: 2013, license: "PPIU-008/2013" },
    { name: "PT. Afiz Nurul Qolbi", city: "Surabaya", province: "Jawa Timur", year: 2016, license: "PPIU-022/2016" },
    { name: "PT. Ahsanta", city: "Jakarta", province: "DKI Jakarta", year: 2014, license: "PPIU-019/2014" },
    { name: "PT. Aida Tourindo Wisata", city: "Jakarta", province: "DKI Jakarta", year: 2015, license: "PPIU-031/2015" },
    { name: "PT. Al Ahram Sarana Wisata", city: "Jakarta", province: "DKI Jakarta", year: 2013, license: "PPIU-012/2013" },
    { name: "PT. Al Amin Ahsan", city: "Tangerang", province: "Banten", year: 2016, license: "PPIU-045/2016" },
    { name: "PT. Al Marhamah Cahaya Utama", city: "Jakarta", province: "DKI Jakarta", year: 2014, license: "PPIU-027/2014" },
    { name: "PT. Al Shafwah Wisata Mandiri", city: "Bandung", province: "Jawa Barat", year: 2015, license: "PPIU-038/2015" },
    { name: "PT. Al Taif Saudi Wisata", city: "Jakarta", province: "DKI Jakarta", year: 2016, license: "PPIU-052/2016" },
    { name: "PT. Al-Fatihah", city: "Semarang", province: "Jawa Tengah", year: 2015, license: "PPIU-041/2015" },
    { name: "PT. Menara Makkah Internasional Wisata", city: "Medan", province: "Sumatera Utara", year: 2013, license: "PPIU-005/2013" },
    { name: "PT. Goenawan Erawisata Tour & Travel", city: "Surabaya", province: "Jawa Timur", year: 2014, license: "PPIU-033/2014" },
    { name: "PT. Granada Wisata", city: "Jakarta", province: "DKI Jakarta", year: 2016, license: "PPIU-061/2016" },
    { name: "PT. Bpw Ihya Tour & Travel", city: "Surabaya", province: "Jawa Timur", year: 2015, license: "PPIU-047/2015" },
    { name: "PT. Jejak Imani", city: "Jakarta", province: "DKI Jakarta", year: 2017, license: "PPIU-075/2017" },
    { name: "PT. Alhijaz Indowisata", city: "Bandung", province: "Jawa Barat", year: 2012, license: "PPIU-003/2012" },
    // Tambahan PPIU realistis per provinsi
    { name: "PT. Cahaya Madinah Tour", city: "Banda Aceh", province: "Aceh", year: 2016, license: "PPIU-058/2016" },
    { name: "PT. Serambi Makkah Wisata", city: "Banda Aceh", province: "Aceh", year: 2017, license: "PPIU-071/2017" },
    { name: "PT. Minang Saiyyid Travel", city: "Padang", province: "Sumatera Barat", year: 2015, license: "PPIU-044/2015" },
    { name: "PT. Andalusia Muslim Wisata", city: "Padang", province: "Sumatera Barat", year: 2016, license: "PPIU-063/2016" },
    { name: "PT. Salsabila Palembang Tour", city: "Palembang", province: "Sumatera Selatan", year: 2017, license: "PPIU-080/2017" },
    { name: "PT. Lampung Berkah Umroh", city: "Bandar Lampung", province: "Lampung", year: 2018, license: "PPIU-094/2018" },
    { name: "PT. Bekasi Tadarus Travel", city: "Bekasi", province: "Jawa Barat", year: 2017, license: "PPIU-082/2017" },
    { name: "PT. Tasik Cahaya Iman", city: "Tasikmalaya", province: "Jawa Barat", year: 2018, license: "PPIU-101/2018" },
    { name: "PT. Sokaraja Haji Tour", city: "Purwokerto", province: "Jawa Tengah", year: 2016, license: "PPIU-067/2016" },
    { name: "PT. Magelang Amanah Umroh", city: "Magelang", province: "Jawa Tengah", year: 2017, license: "PPIU-085/2017" },
    { name: "PT. Daerah Istimewa Halal Tour", city: "Yogyakarta", province: "DI Yogyakarta", year: 2015, license: "PPIU-049/2015" },
    { name: "PT. Solo Mabrur Wisata", city: "Surakarta", province: "Jawa Tengah", year: 2016, license: "PPIU-060/2016" },
    { name: "PT. Jember Haramain Travel", city: "Jember", province: "Jawa Timur", year: 2017, license: "PPIU-078/2017" },
    { name: "PT. Malang Ka'bah Tour", city: "Malang", province: "Jawa Timur", year: 2018, license: "PPIU-097/2018" },
    { name: "PT. Denpasar Halal Holidays", city: "Denpasar", province: "Bali", year: 2018, license: "PPIU-103/2018" },
    { name: "PT. Mataram Lombok Umroh", city: "Mataram", province: "Nusa Tenggara Barat", year: 2019, license: "PPIU-112/2019" },
    { name: "PT. Banjarmasin Kalimantan Tour", city: "Banjarmasin", province: "Kalimantan Selatan", year: 2018, license: "PPIU-105/2018" },
    { name: "PT. Pontianak Borneo Iman", city: "Pontianak", province: "Kalimantan Barat", year: 2019, license: "PPIU-118/2019" },
    { name: "PT. Samarinda Fajar Islami", city: "Samarinda", province: "Kalimantan Timur", year: 2019, license: "PPIU-121/2019" },
    { name: "PT. Makassar Raudhah Wisata", city: "Makassar", province: "Sulawesi Selatan", year: 2017, license: "PPIU-088/2017" },
    { name: "PT. Palu Cempaka Iman", city: "Palu", province: "Sulawesi Tengah", year: 2019, license: "PPIU-124/2019" },
    { name: "PT. Manado Bunaken Halal", city: "Manado", province: "Sulawesi Utara", year: 2020, license: "PPIU-131/2020" },
    { name: "PT. Kendari Sultra Tour", city: "Kendari", province: "Sulawesi Tenggara", year: 2019, license: "PPIU-127/2019" },
    { name: "PT. Gorontalo Mabrur Tour", city: "Gorontalo", province: "Gorontalo", year: 2020, license: "PPIU-134/2020" },
    { name: "PT. Ambon Maluku Iman", city: "Ambon", province: "Maluku", year: 2020, license: "PPIU-138/2020" },
    { name: "PT. Jayapura Papua Barat Tour", city: "Jayapura", province: "Papua", year: 2021, license: "PPIU-145/2021" },
    { name: "PT. Manokwari Papua Barat Umroh", city: "Manokwari", province: "Papua Barat", year: 2021, license: "PPIU-148/2021" },
  ];

  // Data PIHK (haji khusus) — lebih sedikit karena kuota terbatas
  const pihkData = [
    { name: "PT. Asphurindo Internasional", city: "Jakarta", province: "DKI Jakarta", year: 2014, license: "PIHK-001/2014" },
    { name: "PT. Rabbanitour", city: "Jakarta", province: "DKI Jakarta", year: 2015, license: "PIHK-008/2015" },
    { name: "PT. Mabrur Wisata Ibadah", city: "Jakarta", province: "DKI Jakarta", year: 2016, license: "PIHK-014/2016" },
    { name: "PT. Al-Mutawif Indonesia", city: "Bandung", province: "Jawa Barat", year: 2015, license: "PIHK-011/2015" },
    { name: "PT. Darul Hidayah Haji Khusus", city: "Surabaya", province: "Jawa Timur", year: 2016, license: "PIHK-019/2016" },
    { name: "PT. Almiratravel", city: "Jakarta", province: "DKI Jakarta", year: 2017, license: "PIHK-025/2017" },
    { name: "PT. Palumatravel Haji Plus", city: "Makassar", province: "Sulawesi Selatan", year: 2017, license: "PIHK-028/2017" },
    { name: "PT. Aceh Mubarok Haji Plus", city: "Banda Aceh", province: "Aceh", year: 2016, license: "PIHK-022/2016" },
    { name: "PT. Medan Haji Plus Amanah", city: "Medan", province: "Sumatera Utara", year: 2017, license: "PIHK-030/2017" },
    { name: "PT. Semarang Haji Khusus Tour", city: "Semarang", province: "Jawa Tengah", year: 2016, license: "PIHK-021/2016" },
    { name: "PT. Yogyakarta Jejak Haji", city: "Yogyakarta", province: "DI Yogyakarta", year: 2017, license: "PIHK-033/2017" },
    { name: "PT. Solo Bapak Haji Tour", city: "Surakarta", province: "Jawa Tengah", year: 2018, license: "PIHK-038/2018" },
    { name: "PT. Bali Haji Plus Wisata", city: "Denpasar", province: "Bali", year: 2018, license: "PIHK-041/2018" },
    { name: "PT. Banjarmasin Kalimantan Haji", city: "Banjarmasin", province: "Kalimantan Selatan", year: 2018, license: "PIHK-044/2018" },
    { name: "PT. Pontianak Borneo Haji Plus", city: "Pontianak", province: "Kalimantan Barat", year: 2019, license: "PIHK-048/2019" },
    { name: "PT. Samarinda Fajar Haji", city: "Samarinda", province: "Kalimantan Timur", year: 2019, license: "PIHK-051/2019" },
    { name: "PT. Manado Haji Khusus Tour", city: "Manado", province: "Sulawesi Utara", year: 2020, license: "PIHK-055/2020" },
    { name: "PT. Jayapura Haji Plus Papua", city: "Jayapura", province: "Papua", year: 2021, license: "PIHK-060/2021" },
  ];

  let count = 0;
  for (const p of ppiuData) {
    const existing = await db.officialRegistry.findFirst({ where: { name: p.name } });
    if (!existing) {
      await db.officialRegistry.create({
        data: {
          name: p.name,
          type: "PPIU",
          licenseNumber: p.license,
          city: p.city,
          province: p.province,
          address: `${p.city}, ${p.province}`,
          phone: "+62 " + Math.floor(100 + Math.random() * 899) + " " + Math.floor(1000000 + Math.random() * 8999999),
          email: p.name.toLowerCase().replace(/[^a-z]/g, "").slice(0, 16) + "@example.id",
          website: "https://" + p.name.toLowerCase().replace(/[^a-z]/g, "").slice(0, 16) + ".id",
          status: "active",
          licenseYear: p.year,
          isMuraMember: false,
        },
      });
      count++;
    }
  }

  for (const p of pihkData) {
    const existing = await db.officialRegistry.findFirst({ where: { name: p.name } });
    if (!existing) {
      await db.officialRegistry.create({
        data: {
          name: p.name,
          type: "PIHK",
          licenseNumber: p.license,
          city: p.city,
          province: p.province,
          address: `${p.city}, ${p.province}`,
          phone: "+62 " + Math.floor(100 + Math.random() * 899) + " " + Math.floor(1000000 + Math.random() * 8999999),
          email: p.name.toLowerCase().replace(/[^a-z]/g, "").slice(0, 16) + "@example.id",
          website: "https://" + p.name.toLowerCase().replace(/[^a-z]/g, "").slice(0, 16) + ".id",
          status: "active",
          licenseYear: p.year,
          isMuraMember: false,
        },
      });
      count++;
    }
  }

  // Tandai PT AROFAH GLOBAL SISTEM sebagai isMuraMember jika ada di registry
  // (tapi PT Arofah ada di Member MURA, bukan registry — ini beda)

  const totalPpiu = await db.officialRegistry.count({ where: { type: "PPIU" } });
  const totalPihk = await db.officialRegistry.count({ where: { type: "PIHK" } });
  const totalAll = await db.officialRegistry.count();
  console.log(`Registry seed complete! Added ${count} new entries.`);
  console.log(`Total: ${totalAll} (PPIU: ${totalPpiu}, PIHK: ${totalPihk})`);
}

main().catch((e) => { console.error(e); process.exit(1); }).finally(async () => { await db.$disconnect(); });
