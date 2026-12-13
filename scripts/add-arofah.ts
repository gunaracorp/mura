import { db } from "../src/lib/db";

const ml = (id: string, en: string, ar: string) => JSON.stringify({ id, en, ar });

async function main() {
  console.log("Adding PT AROFAH GLOBAL SISTEM as first member...");

  const existing = await db.member.findFirst({ where: { name: "PT AROFAH GLOBAL SISTEM" } });
  if (existing) {
    await db.member.update({
      where: { id: existing.id },
      data: {
        name: "PT AROFAH GLOBAL SISTEM",
        type: "PPIU",
        licenseNumber: "PPIU-MURA-001/2017",
        city: "Jakarta",
        province: "DKI Jakarta",
        address: "Jakarta, Indonesia",
        phone: "+62 21 0000 0000",
        email: "info@arofahajj.com",
        website: "https://arofahajj.com",
        description: ml(
          "PT Arofah Global Sistem — penyelenggara perjalanan ibadah umroh dan haji khusus terpercaya. Anggota pertama dan pendiri Majelis Umroh Nusantara (MURA) dengan komitmen pada pelayanan premium, kepatuhan syariah, dan perlindungan jamaah.",
          "PT Arofah Global Sistem — trusted organizer of umrah and special hajj pilgrimage. The first and founding member of the Majelis Umroh Nusantara (MURA), committed to premium service, sharia compliance, and pilgrim protection.",
          "PT Arofah Global Sistem — منظم موثوق لرحلات العمرة والحج الخاص. العضو الأول والمؤسس لمجلس العمرة النوسانتاري (مورا)، ملتزم بالخدمة المتميزة والالتزام بالشريعة وحماية الحجاج."
        ),
        rating: 5.0,
        status: "active",
        featured: true,
        joinDate: new Date(2017, 0, 1),
      },
    });
    console.log("Updated existing PT AROFAH GLOBAL SISTEM as featured first member.");
  } else {
    await db.member.create({
      data: {
        name: "PT AROFAH GLOBAL SISTEM",
        type: "PPIU",
        licenseNumber: "PPIU-MURA-001/2017",
        city: "Jakarta",
        province: "DKI Jakarta",
        address: "Jakarta, Indonesia",
        phone: "+62 21 0000 0000",
        email: "info@arofahajj.com",
        website: "https://arofahajj.com",
        description: ml(
          "PT Arofah Global Sistem — penyelenggara perjalanan ibadah umroh dan haji khusus terpercaya. Anggota pertama dan pendiri Majelis Umroh Nusantara (MURA) dengan komitmen pada pelayanan premium, kepatuhan syariah, dan perlindungan jamaah.",
          "PT Arofah Global Sistem — trusted organizer of umrah and special hajj pilgrimage. The first and founding member of the Majelis Umroh Nusantara (MURA), committed to premium service, sharia compliance, and pilgrim protection.",
          "PT Arofah Global Sistem — منظم موثوق لرحلات العمرة والحج الخاص. العضو الأول والمؤسس لمجلس العمرة النوسانتاري (مورا)، ملتزم بالخدمة المتميزة والالتزام بالشريعة وحماية الحجاج."
        ),
        rating: 5.0,
        status: "active",
        featured: true,
        joinDate: new Date(2017, 0, 1),
      },
    });
    console.log("Created PT AROFAH GLOBAL SISTEM as featured first member.");
  }

  const count = await db.member.count();
  console.log(`Total members now: ${count}`);
}

main().catch((e) => { console.error(e); process.exit(1); }).finally(async () => { await db.$disconnect(); });
