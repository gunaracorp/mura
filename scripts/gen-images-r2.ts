/**
 * Generate missing event/gallery images for MURA Round 2.
 * Run with: bun run scripts/gen-images-r2.ts
 */
import ZAI from "z-ai-web-dev-sdk";
import fs from "fs";
import path from "path";

const OUT_DIR = path.join(process.cwd(), "public", "mura");

const jobs: { name: string; prompt: string; size: string }[] = [
  {
    name: "event-training.png",
    size: "1344x768",
    prompt:
      "Professional umrah guide training session: Indonesian Muslim men and women in modest attire seated in a modern training hall with emerald and gold decorations, an instructor presenting at the front, presentation screen showing pilgrimage route maps, attentive participants taking notes, warm professional lighting, documentary photography style",
  },
  {
    name: "event-meeting.png",
    size: "1344x768",
    prompt:
      "Indonesian association coordination meeting: diverse Indonesian business professionals in modest formal attire seated around a large conference table in a modern hotel ballroom, MURA emblem on backdrop, emerald and gold accent lighting, collaborative discussion atmosphere, professional event photography",
  },
  {
    name: "gallery-1.png",
    size: "1024x768",
    prompt:
      "Indonesian pilgrims in white ihram garments at the Holy Kaaba in Makkah, performing tawaf, soft golden hour light, peaceful spiritual atmosphere, emerald and gold color palette, professional documentary photography, wide angle",
  },
  {
    name: "gallery-2.png",
    size: "1024x768",
    prompt:
      "The green dome of Masjid Nabawi in Madinah at sunset, warm golden light, palm trees, peaceful spiritual atmosphere, deep emerald and gold tones, professional architectural photography, vertical composition",
  },
  {
    name: "gallery-3.png",
    size: "1024x768",
    prompt:
      "Group of Indonesian Muslim pilgrims in white ihram and modest attire smiling together at the Holy Mosque in Makkah, joyful spiritual moment, warm soft light, emerald and gold tones, professional documentary photography",
  },
];

async function main() {
  if (!fs.existsSync(OUT_DIR)) fs.mkdirSync(OUT_DIR, { recursive: true });
  const zai = await ZAI.create();

  for (const job of jobs) {
    const outPath = path.join(OUT_DIR, job.name);
    if (fs.existsSync(outPath)) {
      console.log(`↻ Skipped (exists): ${job.name}`);
      continue;
    }
    try {
      console.log(`⏳ Generating ${job.name} (${job.size})...`);
      const res = await zai.images.generations.create({
        prompt: job.prompt,
        size: job.size as never,
      });
      const b64 = res.data?.[0]?.base64;
      if (!b64) throw new Error("No base64 in response");
      fs.writeFileSync(outPath, Buffer.from(b64, "base64"));
      const kb = Math.round(fs.statSync(outPath).size / 1024);
      console.log(`✓ Saved ${job.name} (${kb} KB)`);
    } catch (e) {
      console.error(`✗ Failed ${job.name}:`, (e as Error).message);
    }
  }
  console.log("Done.");
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
